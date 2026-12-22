import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "@supabase/supabase-js";
import {
  AUTH_REQUIRED_MESSAGE,
  COVER_THEMES,
  DEMO_CUSTOMER_PASSWORD,
  DEMO_PARTNER_PASSWORD,
  POINT_RULES,
  SEED_APPLICATIONS,
  SEED_CUSTOMERS,
  SEED_PARTNERS,
} from "./seed.ts";

const SUPABASE_URL = Deno.env.get("SUPABASE_URL") || "";
const SUPABASE_SERVICE_ROLE_KEY =
  Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") || "";
const SESSION_TTL_MS = 7 * 24 * 60 * 60 * 1000;

const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, {
  auth: { persistSession: false, autoRefreshToken: false },
});

const ALLOWED_HEADERS = [
  "Content-Type",
  "Authorization",
  "apikey",
  "x-client-info",
  "X-ArkMed-Customer-Token",
  "X-ArkMed-Partner-Token",
  "X-ArkMed-Admin-Token",
].join(", ");

const ALLOWED_METHODS = "GET, POST, PATCH, PUT, DELETE, OPTIONS";

/* -------------------------------------------------------------------------- */
/*  Helpers: Encoding, Crypto, PBKDF2 Passwords & Signed Session Tokens       */
/* -------------------------------------------------------------------------- */

const enc = new TextEncoder();
const dec = new TextDecoder();

function bytesToHex(bytes: Uint8Array): string {
  return Array.from(bytes)
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

function hexToBytes(hex: string): Uint8Array {
  const out = new Uint8Array(hex.length / 2);
  for (let i = 0; i < out.length; i++) {
    out[i] = parseInt(hex.slice(i * 2, i * 2 + 2), 16);
  }
  return out;
}

function toBase64Url(input: Uint8Array | string): string {
  const bytes = typeof input === "string" ? enc.encode(input) : input;
  let binary = "";
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary)
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/g, "");
}

function fromBase64Url(str: string): string {
  const padded = str
    .replace(/-/g, "+")
    .replace(/_/g, "/")
    .padEnd(Math.ceil(str.length / 4) * 4, "=");
  const binary = atob(padded);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  return dec.decode(bytes);
}

function timingSafeEqualStr(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) {
    diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return diff === 0;
}

async function hashPassword(password: string): Promise<string> {
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const keyMaterial = await crypto.subtle.importKey(
    "raw",
    enc.encode(String(password || "")),
    { name: "PBKDF2" },
    false,
    ["deriveBits"]
  );
  const bits = await crypto.subtle.deriveBits(
    { name: "PBKDF2", salt, iterations: 100000, hash: "SHA-256" },
    keyMaterial,
    256
  );
  return `pbkdf2$${bytesToHex(salt)}$${bytesToHex(new Uint8Array(bits))}`;
}

async function verifyPassword(
  password: string,
  storedHash: string
): Promise<boolean> {
  if (!password || !storedHash) return false;
  const parts = storedHash.split("$");
  if (parts.length !== 3 || parts[0] !== "pbkdf2") return false;
  try {
    const salt = hexToBytes(parts[1]);
    const keyMaterial = await crypto.subtle.importKey(
      "raw",
      enc.encode(String(password)),
      { name: "PBKDF2" },
      false,
      ["deriveBits"]
    );
    const bits = await crypto.subtle.deriveBits(
      { name: "PBKDF2", salt, iterations: 100000, hash: "SHA-256" },
      keyMaterial,
      256
    );
    return timingSafeEqualStr(bytesToHex(new Uint8Array(bits)), parts[2]);
  } catch {
    return false;
  }
}

let cachedHmacKey: CryptoKey | null = null;
async function getHmacKey(): Promise<CryptoKey> {
  if (cachedHmacKey) return cachedHmacKey;
  const seed =
    Deno.env.get("ARKMED_SESSION_SECRET") ||
    `${SUPABASE_SERVICE_ROLE_KEY}:arkmed-session-v1`;
  cachedHmacKey = await crypto.subtle.importKey(
    "raw",
    enc.encode(seed),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  return cachedHmacKey;
}

async function signSessionToken(
  payload: Record<string, unknown>
): Promise<string> {
  const body = {
    ...payload,
    iat: Date.now(),
    exp: Date.now() + SESSION_TTL_MS,
  };
  const encoded = toBase64Url(JSON.stringify(body));
  const key = await getHmacKey();
  const sig = new Uint8Array(
    await crypto.subtle.sign("HMAC", key, enc.encode(encoded))
  );
  return `${encoded}.${toBase64Url(sig)}`;
}

async function verifySessionToken(
  token: string | null
): Promise<Record<string, unknown> | null> {
  if (!token || !token.includes(".")) return null;
  const [encoded, sig] = token.split(".");
  if (!encoded || !sig) return null;
  try {
    const key = await getHmacKey();
    const expectedSig = toBase64Url(
      new Uint8Array(await crypto.subtle.sign("HMAC", key, enc.encode(encoded)))
    );
    if (!timingSafeEqualStr(sig, expectedSig)) return null;
    const parsed = JSON.parse(fromBase64Url(encoded));
    if (!parsed || typeof parsed !== "object") return null;
    if (parsed.exp && Date.now() > Number(parsed.exp)) return null;
    return parsed;
  } catch {
    return null;
  }
}

function parseCookies(header: string): Record<string, string> {
  const out: Record<string, string> = {};
  for (const part of header.split(";")) {
    const idx = part.indexOf("=");
    if (idx === -1) continue;
    const k = part.slice(0, idx).trim();
    const v = part.slice(idx + 1).trim();
    if (k) out[k] = decodeURIComponent(v);
  }
  return out;
}

async function getAuthContext(req: Request) {
  const cookies = parseCookies(req.headers.get("cookie") || "");
  const adminTok =
    req.headers.get("x-arkmed-admin-token") ||
    cookies["arkmed_super_admin_session"] ||
    null;
  const partnerTok =
    req.headers.get("x-arkmed-partner-token") ||
    cookies["arkmed_partner_session"] ||
    null;
  const customerTok =
    req.headers.get("x-arkmed-customer-token") ||
    cookies["arkmed_customer_session"] ||
    null;

  const [adminSess, partnerSess, customerSess] = await Promise.all([
    verifySessionToken(adminTok),
    verifySessionToken(partnerTok),
    verifySessionToken(customerTok),
  ]);

  return {
    isSuperAdmin: Boolean(adminSess && adminSess.role === "super_admin"),
    adminEmail:
      adminSess && adminSess.role === "super_admin" && adminSess.email
        ? String(adminSess.email)
        : "",
    partnerSession:
      partnerSess && partnerSess.role === "partner" && partnerSess.partnerId
        ? {
            partnerId: String(partnerSess.partnerId),
            accountId: String(partnerSess.accountId || ""),
            email: String(partnerSess.email || ""),
          }
        : null,
    customerSession:
      customerSess &&
      customerSess.role === "customer" &&
      customerSess.customerId
        ? {
            customerId: String(customerSess.customerId),
            email: String(customerSess.email || ""),
          }
        : null,
  };
}

function getReqMeta(req: Request) {
  const forwarded = req.headers.get("x-forwarded-for") || "";
  const realIp =
    req.headers.get("x-real-ip") ||
    req.headers.get("cf-connecting-ip") ||
    "";
  const ip = forwarded.split(",")[0]?.trim() || realIp.trim() || "web";
  const ua = (req.headers.get("user-agent") || "").slice(0, 220);
  return { ipAddress: ip.slice(0, 80), userAgent: ua };
}

function normalizeEmail(email: unknown): string {
  return String(email || "")
    .trim()
    .toLowerCase();
}

function parseOptionalRate(val: unknown): number | null {
  if (val === null || val === undefined || val === "") return null;
  const n = Number(val);
  if (!Number.isFinite(n)) return null;
  return Math.max(0, Math.min(100, Number(n.toFixed(2))));
}

function slugifyHandle(input: unknown): string {
  const clean = String(input || "")
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/\b(prof|dr|md|phd)\b/g, "")
    .replace(/[^a-z0-9]+/g, "")
    .slice(0, 40);
  return clean || `partner${Date.now().toString().slice(-5)}`;
}

function randHex(bytes = 3): string {
  return bytesToHex(crypto.getRandomValues(new Uint8Array(bytes)));
}

function corsHeaders(req: Request): Headers {
  const h = new Headers();
  const origin = req.headers.get("origin");
  if (origin) {
    h.set("Access-Control-Allow-Origin", origin);
    h.set("Access-Control-Allow-Credentials", "true");
    h.set("Vary", "Origin");
  } else {
    h.set("Access-Control-Allow-Origin", "*");
  }
  h.set("Access-Control-Allow-Methods", ALLOWED_METHODS);
  h.set("Access-Control-Allow-Headers", ALLOWED_HEADERS);
  return h;
}

function jsonResponse(
  req: Request,
  body: unknown,
  status = 200
): Response {
  const headers = corsHeaders(req);
  headers.set("Content-Type", "application/json; charset=utf-8");
  headers.set("Cache-Control", "no-store");
  return new Response(JSON.stringify(body), { status, headers });
}

/* -------------------------------------------------------------------------- */
/*  Audit Logging                                                             */
/* -------------------------------------------------------------------------- */

async function logAuthEvent(entry: {
  actorType: string;
  actorId?: string | null;
  email?: string;
  fullName?: string;
  eventType: string;
  ipAddress?: string;
  userAgent?: string;
  metadata?: Record<string, unknown>;
}) {
  try {
    await supabase.from("auth_audit_logs").insert({
      id: `auth-${Date.now()}-${randHex(3)}`,
      actor_type: entry.actorType || "system",
      actor_id: entry.actorId || null,
      email: normalizeEmail(entry.email || ""),
      full_name: String(entry.fullName || "").trim(),
      event_type: entry.eventType,
      ip_address: String(entry.ipAddress || "").slice(0, 80),
      user_agent: String(entry.userAgent || "").slice(0, 220),
      metadata: entry.metadata || {},
      created_at: new Date().toISOString(),
    });
  } catch {
    // Non-fatal
  }
}

/* -------------------------------------------------------------------------- */
/*  Idempotent One-Time Seeding (Never Overwrites Live Data)                  */
/* -------------------------------------------------------------------------- */

let seedChecked = false;

async function seedAllTables() {
  const demoPartnerHash = await hashPassword(DEMO_PARTNER_PASSWORD);
  const demoCustomerHash = await hashPassword(DEMO_CUSTOMER_PASSWORD);

  for (const p of SEED_PARTNERS) {
    await supabase.from("partners").upsert(
      {
        id: p.id,
        slug: p.slug,
        application_id: null,
        type: p.type,
        name: p.name,
        title: p.title,
        specialty: p.specialty,
        expertise: p.expertise,
        experience_years: p.experienceYears,
        beds_count: p.bedsCount ?? null,
        specialists_count: p.specialistsCount ?? null,
        country: p.country,
        city: p.city,
        address: p.address,
        email: normalizeEmail(p.email),
        phone: p.phone,
        website: p.website,
        languages: p.languages,
        accreditation: p.accreditation,
        license_number: p.licenseNumber,
        consultation_fee: p.consultationFee,
        response_time: p.responseTime,
        bio: p.bio,
        avatar: "",
        cover_image: "",
        gallery: [],
        cover_theme: p.coverTheme,
        verified_badge: p.verifiedBadge,
        featured: p.featured,
        active: p.active,
        likes: p.likes,
        followers: p.followers,
        commission_rate: p.commissionRate,
        client_discount_rate: p.clientDiscountRate,
        outreach_notes: p.outreachNotes,
        privacy_accepted: p.privacyAccepted,
        privacy_accepted_at: p.privacyAcceptedAt,
        agreement_signature: p.agreementSignature,
        approved_at: p.approvedAt,
        archived_at: null,
      },
      { onConflict: "id" }
    );

    await supabase.from("partner_accounts").upsert(
      {
        id: `acc-${p.id}`,
        partner_id: p.id,
        email: normalizeEmail(p.email),
        password_hash: demoPartnerHash,
        created_at: p.approvedAt,
      },
      { onConflict: "id", ignoreDuplicates: true }
    );

    for (const r of p.reviews || []) {
      await supabase.from("reviews").upsert(
        {
          id: r.id,
          partner_id: p.id,
          author: r.author,
          rating: r.rating,
          procedure: r.procedure,
          comment: r.comment,
          date: r.date,
          helpful: r.helpful,
          verified_patient: r.verifiedPatient,
        },
        { onConflict: "id", ignoreDuplicates: true }
      );
    }
  }

  for (const a of SEED_APPLICATIONS) {
    await supabase.from("applications").upsert(
      {
        id: a.id,
        slug: a.slug,
        status: a.status,
        submitted_at: a.submittedAt,
        type: a.type,
        name: a.name,
        title: a.title,
        specialty: a.specialty,
        expertise: a.expertise,
        experience_years: a.experienceYears,
        beds_count: a.bedsCount ?? null,
        specialists_count: a.specialistsCount ?? null,
        country: a.country,
        city: a.city,
        address: a.address,
        email: normalizeEmail(a.email),
        phone: a.phone,
        website: a.website,
        languages: a.languages,
        accreditation: a.accreditation,
        license_number: a.licenseNumber,
        consultation_fee: a.consultationFee,
        response_time: a.responseTime,
        bio: a.bio,
        avatar: "",
        cover_image: "",
        gallery: [],
        cover_theme: a.coverTheme,
        admin_note: "",
        password_hash: demoPartnerHash,
        privacy_accepted: a.privacyAccepted,
        privacy_accepted_at: a.privacyAcceptedAt,
        agreement_signature: a.agreementSignature,
      },
      { onConflict: "id", ignoreDuplicates: true }
    );
  }

  for (const c of SEED_CUSTOMERS) {
    await supabase.from("customer_accounts").upsert(
      {
        id: c.id,
        name: c.name,
        email: normalizeEmail(c.email),
        password_hash: demoCustomerHash,
        phone: c.phone,
        country: c.country,
        city: c.city,
        bio: c.bio,
        points: c.points,
        seed_consults: c.consultsCount,
        seed_reviews: c.reviewsCount,
        created_at: c.createdAt,
      },
      { onConflict: "id", ignoreDuplicates: true }
    );

    for (const pid of c.followedIds) {
      await supabase.from("customer_interactions").upsert(
        {
          customer_id: c.id,
          partner_id: pid,
          kind: "follow",
          created_at: c.createdAt,
        },
        { onConflict: "customer_id,partner_id,kind", ignoreDuplicates: true }
      );
    }
    for (const pid of c.likedIds) {
      await supabase.from("customer_interactions").upsert(
        {
          customer_id: c.id,
          partner_id: pid,
          kind: "like",
          created_at: c.createdAt,
        },
        { onConflict: "customer_id,partner_id,kind", ignoreDuplicates: true }
      );
    }
    for (const pid of c.savedIds) {
      await supabase.from("customer_interactions").upsert(
        {
          customer_id: c.id,
          partner_id: pid,
          kind: "save",
          created_at: c.createdAt,
        },
        { onConflict: "customer_id,partner_id,kind", ignoreDuplicates: true }
      );
    }

    await supabase.from("customer_point_events").upsert(
      {
        id: `pts-${c.id}-welcome`,
        customer_id: c.id,
        action: "signup",
        points: POINT_RULES.signup.points,
        description: "Joined ArkMed Customer Network",
        created_at: c.createdAt,
      },
      { onConflict: "id", ignoreDuplicates: true }
    );
  }
}

async function ensureSeeded() {
  if (seedChecked) return;
  const { count } = await supabase
    .from("partners")
    .select("id", { count: "exact", head: true });
  if ((count ?? 0) === 0) {
    await seedAllTables();
  }
  seedChecked = true;
}

/* -------------------------------------------------------------------------- */
/*  Row Mappers (Exact Match to Frontend Contract)                            */
/* -------------------------------------------------------------------------- */

function mapReview(r: any) {
  return {
    id: r.id,
    author: r.author,
    rating: Number(r.rating || 5),
    procedure: r.procedure || "",
    comment: r.comment,
    date: r.date,
    helpful: Number(r.helpful || 0),
    verifiedPatient: Boolean(r.verified_patient),
  };
}

function mapInquiry(r: any) {
  return {
    id: r.id,
    partnerId: r.partner_id || null,
    partnerName: r.partner_name || r.service_name || "ArkMED Medical Tourism",
    serviceName: r.service_name || "",
    source: r.source || "network",
    attachments: Array.isArray(r.attachments) ? r.attachments : [],
    patientName: r.patient_name,
    email: r.email,
    phone: r.phone || "",
    message: r.message,
    status: r.status || "pending_admin",
    adminNote: r.admin_note || "",
    reviewedAt: r.reviewed_at || undefined,
    createdAt: r.created_at,
  };
}

function mapSiteSubmission(r: any) {
  return {
    id: r.id,
    category: r.category,
    source: r.source || "main_site",
    organization: r.organization || "",
    contactName: r.contact_name || "",
    email: r.email || "",
    phone: r.phone || "",
    roleOrTopic: r.role_or_topic || "",
    message: r.message || "",
    metadata: r.metadata && typeof r.metadata === "object" ? r.metadata : {},
    status: r.status || "new",
    adminNote: r.admin_note || "",
    reviewedAt: r.reviewed_at || undefined,
    createdAt: r.created_at,
  };
}

function mapReviewDeletionReq(r: any) {
  return {
    id: r.id,
    reviewId: r.review_id,
    partnerId: r.partner_id,
    partnerName: r.partner_name,
    partnerSlug: r.partner_slug || "",
    reviewAuthor: r.review_author || "",
    reviewRating: Number(r.review_rating || 5),
    reviewProcedure: r.review_procedure || "",
    reviewComment: r.review_comment || "",
    reviewDate: r.review_date || "",
    reason: r.reason || "",
    status: r.status || "pending",
    adminNote: r.admin_note || "",
    submittedAt: r.submitted_at,
    reviewedAt: r.reviewed_at || undefined,
  };
}

function mapUpdateReq(r: any) {
  return {
    id: r.id,
    partnerId: r.partner_id,
    partnerSlug: r.partner_slug,
    partnerName: r.partner_name,
    partnerType: r.partner_type,
    previous: r.previous_data || {},
    proposed: r.proposed_data || {},
    changedFields: Array.isArray(r.changed_fields) ? r.changed_fields : [],
    partnerNote: r.partner_note || "",
    status: r.status,
    adminNote: r.admin_note || "",
    submittedAt: r.submitted_at,
    reviewedAt: r.reviewed_at || undefined,
  };
}

function mapCustomer(r: any) {
  if (!r) return null;
  return {
    id: r.id,
    name: r.name,
    email: r.email,
    phone: r.phone || "",
    country: r.country || "Azerbaijan",
    city: r.city || "Baku",
    bio: r.bio || "",
    points: Number(r.points || 0),
    createdAt: r.created_at,
    lastLoginAt: r.last_login_at || null,
    loginCount: Number(r.login_count || 0),
    lastLoginIp: r.last_login_ip || "",
  };
}

function mapPartner(
  r: any,
  reviews: any[],
  opts: { includeCommercial?: boolean; account?: any } = {}
) {
  const base: Record<string, unknown> = {
    id: r.id,
    slug: r.slug,
    applicationId: r.application_id || undefined,
    type: r.type,
    name: r.name,
    title: r.title || "",
    specialty: r.specialty,
    expertise: Array.isArray(r.expertise) ? r.expertise : [],
    experienceYears: Number(r.experience_years || 0),
    bedsCount: r.beds_count ?? undefined,
    specialistsCount: r.specialists_count ?? undefined,
    country: r.country,
    city: r.city,
    address: r.address || "",
    email: r.email,
    phone: r.phone,
    website: r.website || "",
    languages: Array.isArray(r.languages) ? r.languages : [],
    accreditation: r.accreditation || "",
    licenseNumber: r.license_number || "",
    consultationFee: r.consultation_fee || "",
    responseTime: r.response_time || "~2 hrs",
    bio: r.bio || "",
    avatar: r.avatar || "",
    coverImage: r.cover_image || "",
    gallery: Array.isArray(r.gallery) ? r.gallery : [],
    coverTheme: r.cover_theme || COVER_THEMES[0],
    verifiedBadge: r.verified_badge || "ArkMed Verified",
    featured: Boolean(r.featured),
    active: r.active !== false,
    likes: Number(r.likes || 0),
    followers: Number(r.followers || 0),
    approvedAt: r.approved_at,
    uploadFolder: `partner-media/${r.slug}`,
    supplyProfile:
      r.supply_profile && typeof r.supply_profile === "object"
        ? r.supply_profile
        : {},
    clientDiscountRate:
      r.client_discount_rate !== null && r.client_discount_rate !== undefined
        ? Number(r.client_discount_rate)
        : null,
    reviews,
  };

  if (opts.includeCommercial) {
    base.commissionRate =
      r.commission_rate !== null && r.commission_rate !== undefined
        ? Number(r.commission_rate)
        : null;
    base.outreachNotes = r.outreach_notes || "";
    base.privacyAccepted = Boolean(r.privacy_accepted);
    base.privacyAcceptedAt = r.privacy_accepted_at || r.approved_at;
    base.agreementSignature = r.agreement_signature || "";
    if (opts.account) {
      base.portalEmail = opts.account.email;
      base.lastLoginAt = opts.account.last_login_at || null;
    }
  }
  return base;
}

function mapApplication(r: any) {
  return {
    id: r.id,
    slug: r.slug,
    status: r.status,
    submittedAt: r.submitted_at,
    reviewedAt: r.reviewed_at || undefined,
    partnerId: r.partner_id || undefined,
    type: r.type,
    name: r.name,
    title: r.title || "",
    specialty: r.specialty,
    expertise: Array.isArray(r.expertise) ? r.expertise : [],
    experienceYears: Number(r.experience_years || 0),
    bedsCount: r.beds_count ?? undefined,
    specialistsCount: r.specialists_count ?? undefined,
    country: r.country,
    city: r.city,
    address: r.address || "",
    email: r.email,
    phone: r.phone,
    website: r.website || "",
    languages: Array.isArray(r.languages) ? r.languages : [],
    accreditation: r.accreditation || "",
    licenseNumber: r.license_number || "",
    consultationFee: r.consultation_fee || "",
    responseTime: r.response_time || "~2 hrs",
    bio: r.bio || "",
    avatar: r.avatar || "",
    coverImage: r.cover_image || "",
    gallery: Array.isArray(r.gallery) ? r.gallery : [],
    coverTheme: r.cover_theme || COVER_THEMES[0],
    adminNote: r.admin_note || "",
    hasAccountCredentials: Boolean(r.password_hash),
    commissionRate:
      r.commission_rate !== null && r.commission_rate !== undefined
        ? Number(r.commission_rate)
        : null,
    clientDiscountRate:
      r.client_discount_rate !== null && r.client_discount_rate !== undefined
        ? Number(r.client_discount_rate)
        : null,
    outreachNotes: r.outreach_notes || "",
    privacyAccepted: Boolean(r.privacy_accepted),
    privacyAcceptedAt: r.privacy_accepted_at || r.submitted_at,
    agreementSignature: r.agreement_signature || "",
    supplyProfile:
      r.supply_profile && typeof r.supply_profile === "object"
        ? r.supply_profile
        : {},
    uploadFolder: `partner-media/${r.slug}`,
  };
}

function mapAuthLog(r: any) {
  return {
    id: r.id,
    actorType: r.actor_type,
    actorId: r.actor_id || null,
    email: r.email || "",
    fullName: r.full_name || "",
    eventType: r.event_type,
    ipAddress: r.ip_address || "",
    userAgent: r.user_agent || "",
    metadata: r.metadata || {},
    createdAt: r.created_at,
  };
}

/* -------------------------------------------------------------------------- */
/*  Data Loaders                                                              */
/* -------------------------------------------------------------------------- */

async function getLeaderboard(limit = 30) {
  const [{ data: custs }, { data: inters }, { data: inqs }, { data: revs }] =
    await Promise.all([
      supabase
        .from("customer_accounts")
        .select("id,name,country,city,points,seed_consults,seed_reviews,created_at")
        .order("points", { ascending: false })
        .order("created_at", { ascending: true })
        .limit(limit),
      supabase.from("customer_interactions").select("customer_id,kind"),
      supabase
        .from("inquiries")
        .select("customer_id")
        .not("customer_id", "is", null),
      supabase
        .from("reviews")
        .select("customer_id")
        .not("customer_id", "is", null),
    ]);

  const interMap: Record<string, { follow: number; like: number; save: number }> = {};
  for (const r of inters || []) {
    if (!interMap[r.customer_id]) {
      interMap[r.customer_id] = { follow: 0, like: 0, save: 0 };
    }
    if (r.kind === "follow" || r.kind === "like" || r.kind === "save") {
      interMap[r.customer_id][r.kind] += 1;
    }
  }
  const inqMap: Record<string, number> = {};
  for (const r of inqs || []) {
    inqMap[r.customer_id] = (inqMap[r.customer_id] || 0) + 1;
  }
  const revMap: Record<string, number> = {};
  for (const r of revs || []) {
    revMap[r.customer_id] = (revMap[r.customer_id] || 0) + 1;
  }

  return (custs || []).map((c, idx) => {
    const ic = interMap[c.id] || { follow: 0, like: 0, save: 0 };
    return {
      rank: idx + 1,
      id: c.id,
      name: c.name,
      country: c.country || "Azerbaijan",
      city: c.city || "Baku",
      points: Number(c.points || 0),
      followsCount: ic.follow,
      likesCount: ic.like,
      savesCount: ic.save,
      consultsCount: (inqMap[c.id] || 0) + Number(c.seed_consults || 0),
      reviewsCount: (revMap[c.id] || 0) + Number(c.seed_reviews || 0),
    };
  });
}

async function getCustomerProfile(customerId: string) {
  const { data: row } = await supabase
    .from("customer_accounts")
    .select("*")
    .eq("id", customerId)
    .maybeSingle();
  if (!row) return null;

  const [{ data: inters }, { data: events }, { data: inqs }, { data: revs }, leaderboard] =
    await Promise.all([
      supabase
        .from("customer_interactions")
        .select("partner_id,kind")
        .eq("customer_id", customerId)
        .order("created_at", { ascending: false }),
      supabase
        .from("customer_point_events")
        .select("*")
        .eq("customer_id", customerId)
        .order("created_at", { ascending: false })
        .limit(40),
      supabase
        .from("inquiries")
        .select("*")
        .eq("customer_id", customerId)
        .order("created_at", { ascending: false }),
      supabase
        .from("reviews")
        .select("*, partners(name,slug)")
        .eq("customer_id", customerId)
        .order("created_at", { ascending: false }),
      getLeaderboard(50),
    ]);

  const followedIds: string[] = [];
  const likedIds: string[] = [];
  const savedIds: string[] = [];
  for (const r of inters || []) {
    if (r.kind === "follow") followedIds.push(r.partner_id);
    else if (r.kind === "like") likedIds.push(r.partner_id);
    else if (r.kind === "save") savedIds.push(r.partner_id);
  }
  const rankEntry = leaderboard.find((l) => l.id === customerId);

  return {
    customer: {
      ...mapCustomer(row),
      rank: rankEntry?.rank || leaderboard.length + 1,
    },
    interactions: { followedIds, likedIds, savedIds },
    pointEvents: (events || []).map((e) => ({
      id: e.id,
      action: e.action,
      points: Number(e.points || 0),
      partnerId: e.partner_id || undefined,
      partnerName: e.partner_name || "",
      description: e.description || "",
      createdAt: e.created_at,
    })),
    inquiries: (inqs || []).map(mapInquiry),
    reviews: (revs || []).map((r: any) => ({
      ...mapReview(r),
      partnerId: r.partner_id,
      partnerName: r.partners?.name || "",
      partnerSlug: r.partners?.slug || "",
    })),
    leaderboard,
  };
}

async function getPartnerPortalData(partnerId: string) {
  const { data: partnerRow } = await supabase
    .from("partners")
    .select("*")
    .eq("id", partnerId)
    .maybeSingle();
  if (!partnerRow) return null;

  const [{ data: acc }, { data: revs }, { data: reqs }, { data: inqs }, { data: delReqs }] =
    await Promise.all([
      supabase
        .from("partner_accounts")
        .select("id,partner_id,email,created_at,last_login_at,login_count,last_login_ip")
        .eq("partner_id", partnerId)
        .maybeSingle(),
      supabase
        .from("reviews")
        .select("*")
        .eq("partner_id", partnerId)
        .order("date", { ascending: false }),
      supabase
        .from("profile_update_requests")
        .select("*")
        .eq("partner_id", partnerId)
        .order("submitted_at", { ascending: false }),
      supabase
        .from("inquiries")
        .select("*")
        .eq("partner_id", partnerId)
        .eq("status", "approved")
        .order("created_at", { ascending: false }),
      supabase
        .from("review_deletion_requests")
        .select("*")
        .eq("partner_id", partnerId)
        .order("submitted_at", { ascending: false }),
    ]);

  return {
    partner: mapPartner(partnerRow, (revs || []).map(mapReview), {
      includeCommercial: true,
      account: acc,
    }),
    account: acc
      ? {
          id: acc.id,
          partnerId: acc.partner_id,
          email: acc.email,
          createdAt: acc.created_at,
          lastLoginAt: acc.last_login_at || null,
          loginCount: Number(acc.login_count || 0),
          lastLoginIp: acc.last_login_ip || "",
        }
      : null,
    updateRequests: (reqs || []).map(mapUpdateReq),
    inquiries: (inqs || []).map(mapInquiry),
    reviewDeletionRequests: (delReqs || []).map(mapReviewDeletionReq),
  };
}

async function getFullNetworkState(auth: {
  isSuperAdmin: boolean;
  partnerId: string | null;
  partnerEmail: string | null;
  customerId: string | null;
  customerEmail: string | null;
}) {
  await ensureSeeded();

  const [
    { data: partnerRows },
    { data: reviewRows },
    leaderboard,
    customerProfile,
  ] = await Promise.all([
    supabase
      .from("partners")
      .select("*")
      .is("archived_at", null)
      .order("approved_at", { ascending: false }),
    supabase
      .from("reviews")
      .select("*")
      .order("date", { ascending: false })
      .order("created_at", { ascending: false }),
    getLeaderboard(30),
    auth.customerId ? getCustomerProfile(auth.customerId) : Promise.resolve(null),
  ]);

  let appRows: any[] = [];
  let inqRows: any[] = [];
  let siteSubRows: any[] = [];
  let updateReqRows: any[] = [];
  let reviewDelReqRows: any[] = [];
  let customerRows: any[] = [];
  let partnerAccRows: any[] = [];
  let authLogRows: any[] = [];

  if (auth.isSuperAdmin) {
    const [apps, inqs, siteSubs, upd, delReqs, custs, accs, logs] = await Promise.all([
      supabase
        .from("applications")
        .select("*")
        .order("submitted_at", { ascending: false }),
      supabase
        .from("inquiries")
        .select("*")
        .order("created_at", { ascending: false }),
      supabase
        .from("site_submissions")
        .select("*")
        .order("created_at", { ascending: false }),
      supabase
        .from("profile_update_requests")
        .select("*")
        .order("submitted_at", { ascending: false }),
      supabase
        .from("review_deletion_requests")
        .select("*")
        .order("submitted_at", { ascending: false }),
      supabase
        .from("customer_accounts")
        .select("id,name,email,phone,country,city,bio,points,created_at,last_login_at,login_count,last_login_ip,archived_at")
        .order("created_at", { ascending: false }),
      supabase
        .from("partner_accounts")
        .select("id,partner_id,email,created_at,last_login_at,login_count,last_login_ip,partners(name,type,slug,active,archived_at)")
        .order("created_at", { ascending: false }),
      supabase
        .from("auth_audit_logs")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(250),
    ]);
    appRows = apps.data || [];
    inqRows = inqs.data || [];
    siteSubRows = siteSubs.data || [];
    updateReqRows = upd.data || [];
    reviewDelReqRows = delReqs.data || [];
    customerRows = custs.data || [];
    partnerAccRows = accs.data || [];
    authLogRows = logs.data || [];
  } else if (auth.partnerId) {
    const [upd, delReqs] = await Promise.all([
      supabase
        .from("profile_update_requests")
        .select("*")
        .eq("partner_id", auth.partnerId)
        .order("submitted_at", { ascending: false }),
      supabase
        .from("review_deletion_requests")
        .select("*")
        .eq("partner_id", auth.partnerId)
        .order("submitted_at", { ascending: false }),
    ]);
    updateReqRows = upd.data || [];
    reviewDelReqRows = delReqs.data || [];
  }

  const accByPartner: Record<string, any> = {};
  for (const acc of partnerAccRows) accByPartner[acc.partner_id] = acc;

  const reviewsByPartner: Record<string, any[]> = {};
  for (const r of reviewRows || []) {
    if (!reviewsByPartner[r.partner_id]) reviewsByPartner[r.partner_id] = [];
    reviewsByPartner[r.partner_id].push(mapReview(r));
  }

  return {
    partners: (partnerRows || []).map((p) =>
      mapPartner(p, reviewsByPartner[p.id] || [], {
        includeCommercial:
          auth.isSuperAdmin || (auth.partnerId !== null && p.id === auth.partnerId),
        account: auth.isSuperAdmin ? accByPartner[p.id] || null : null,
      })
    ),
    applications: appRows.map(mapApplication),
    inquiries: inqRows.map(mapInquiry),
    siteSubmissions: siteSubRows.map(mapSiteSubmission),
    updateRequests: updateReqRows.map(mapUpdateReq),
    reviewDeletionRequests: reviewDelReqRows.map(mapReviewDeletionReq),
    customers: customerRows.map(mapCustomer),
    partnerAccounts: partnerAccRows.map((a: any) => ({
      id: a.id,
      partnerId: a.partner_id,
      partnerName: a.partners?.name || "Archived Partner",
      partnerType: a.partners?.type || "doctor",
      partnerSlug: a.partners?.slug || "",
      partnerActive: Boolean(a.partners && a.partners.active !== false && !a.partners.archived_at),
      archivedAt: a.partners?.archived_at || null,
      email: a.email,
      createdAt: a.created_at,
      lastLoginAt: a.last_login_at || null,
      loginCount: Number(a.login_count || 0),
      lastLoginIp: a.last_login_ip || "",
    })),
    authLogs: authLogRows.map(mapAuthLog),
    leaderboard,
    customer: customerProfile?.customer || null,
    customerInteractions: customerProfile?.interactions || {
      followedIds: [],
      likedIds: [],
      savedIds: [],
    },
    auth: {
      isSuperAdmin: auth.isSuperAdmin,
      partnerId: auth.partnerId,
      partnerEmail: auth.partnerEmail,
      customerId: customerProfile?.customer?.id || null,
      customerEmail: customerProfile?.customer?.email || null,
    },
    storageMeta: {
      mode: "server",
      provider: "supabase",
      databaseFile: "Supabase PostgreSQL (eu-central-1 · Cloud Sync)",
      uploadsDir: "Supabase Storage (partner-media/<partner-slug>/)",
      journalMode: "POSTGRES WAL",
      schemaVersion: 3,
      backupsCount: 0,
    },
  };
}

async function awardPoints(
  customerId: string,
  info: {
    action: string;
    points: number;
    partnerId?: string | null;
    partnerName?: string;
    description?: string;
  }
) {
  const { data: row } = await supabase
    .from("customer_accounts")
    .select("points")
    .eq("id", customerId)
    .maybeSingle();
  const nextPts = Math.max(0, Number(row?.points || 0) + Number(info.points || 0));
  await supabase
    .from("customer_accounts")
    .update({ points: nextPts })
    .eq("id", customerId);
  await supabase.from("customer_point_events").insert({
    id: `pts-${Date.now()}-${randHex(2)}`,
    customer_id: customerId,
    action: info.action,
    points: Number(info.points || 0),
    partner_id: info.partnerId || null,
    partner_name: info.partnerName || "",
    description: info.description || "",
    created_at: new Date().toISOString(),
  });
  return nextPts;
}

async function computeUniqueSlug(desired: string, ignoreAppId: string | null = null) {
  const base = slugifyHandle(desired);
  const [{ data: pSlugs }, { data: aSlugs }] = await Promise.all([
    supabase.from("partners").select("slug"),
    supabase.from("applications").select("id,slug"),
  ]);
  const taken = new Set<string>([
    ...(pSlugs || []).map((r) => String(r.slug).toLowerCase()),
    ...(aSlugs || [])
      .filter((r) => r.id !== ignoreAppId)
      .map((r) => String(r.slug).toLowerCase()),
  ]);
  if (!taken.has(base)) return base;
  let n = 2;
  while (taken.has(`${base}${n}`)) n += 1;
  return `${base}${n}`;
}

/* -------------------------------------------------------------------------- */
/*  Main HTTP Router                                                          */
/* -------------------------------------------------------------------------- */

const EDITABLE_PARTNER_FIELDS = [
  "name",
  "title",
  "specialty",
  "expertise",
  "experienceYears",
  "bedsCount",
  "specialistsCount",
  "country",
  "city",
  "address",
  "phone",
  "website",
  "languages",
  "accreditation",
  "licenseNumber",
  "consultationFee",
  "responseTime",
  "bio",
  "avatar",
  "coverImage",
  "gallery",
];

const FIELD_TO_COL: Record<string, string> = {
  name: "name",
  title: "title",
  specialty: "specialty",
  expertise: "expertise",
  experienceYears: "experience_years",
  bedsCount: "beds_count",
  specialistsCount: "specialists_count",
  country: "country",
  city: "city",
  address: "address",
  phone: "phone",
  website: "website",
  languages: "languages",
  accreditation: "accreditation",
  licenseNumber: "license_number",
  consultationFee: "consultation_fee",
  responseTime: "response_time",
  bio: "bio",
  avatar: "avatar",
  coverImage: "cover_image",
  gallery: "gallery",
};

function normalizeFieldVal(field: string, val: unknown) {
  if (field === "expertise" || field === "languages" || field === "gallery") {
    return Array.isArray(val) ? val.filter(Boolean) : [];
  }
  if (field === "experienceYears") return Number(val) || 0;
  if (field === "bedsCount" || field === "specialistsCount") {
    if (val === null || val === undefined || val === "") return null;
    const n = Number(val);
    return Number.isFinite(n) ? n : null;
  }
  return String(val ?? "").trim();
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { status: 204, headers: corsHeaders(req) });
  }

  try {
    await ensureSeeded();
    const url = new URL(req.url);
    // Normalize pathname: strip /functions/v1/arkmed-api or /arkmed-api prefix
    let routePath = url.pathname
      .replace(/^\/functions\/v1\/arkmed-api/, "")
      .replace(/^\/arkmed-api/, "");
    if (!routePath.startsWith("/")) routePath = `/${routePath}`;
    routePath = routePath.replace(/\/+$/, "") || "/";

    const method = req.method.toUpperCase();
    const authCtx = await getAuthContext(req);
    const reqMeta = getReqMeta(req);
    const stateAuth = {
      isSuperAdmin: authCtx.isSuperAdmin,
      partnerId: authCtx.partnerSession?.partnerId || null,
      partnerEmail: authCtx.partnerSession?.email || null,
      customerId: authCtx.customerSession?.customerId || null,
      customerEmail: authCtx.customerSession?.email || null,
    };

    /* -------------------- HEALTH / NETWORK STATE -------------------- */
    if (routePath === "/" || (routePath === "/api/network" && method === "GET")) {
      const state = await getFullNetworkState(stateAuth);
      return jsonResponse(req, state);
    }

    if (routePath === "/api/network" && method === "POST") {
      const body = await req.json().catch(() => ({}));
      if (body.action === "reset") {
        if (!authCtx.isSuperAdmin) {
          return jsonResponse(
            req,
            { error: "Super Admin authorization required" },
            403
          );
        }
        await supabase.from("customer_point_events").delete().neq("id", "");
        await supabase.from("customer_interactions").delete().neq("kind", "");
        await supabase.from("review_deletion_requests").delete().neq("id", "");
        await supabase.from("profile_update_requests").delete().neq("id", "");
        await supabase.from("reviews").delete().neq("id", "");
        await supabase.from("inquiries").delete().neq("id", "");
        await supabase.from("partner_accounts").delete().neq("id", "");
        await supabase.from("customer_accounts").delete().neq("id", "");
        await supabase.from("partners").delete().neq("id", "");
        await supabase.from("applications").delete().neq("id", "");
        seedChecked = false;
        await seedAllTables();
        seedChecked = true;
        await logAuthEvent({
          actorType: "super_admin",
          actorId: "super-admin",
          email: "admin@arkmed.az",
          fullName: "ArkMed Super Admin",
          eventType: "admin_reset_demo",
          ...reqMeta,
        });
        const state = await getFullNetworkState({
          ...stateAuth,
          partnerId: null,
          partnerEmail: null,
          customerId: null,
          customerEmail: null,
        });
        return jsonResponse(req, state);
      }
      return jsonResponse(req, { error: "Unknown action" }, 400);
    }

    /* -------------------- SUPER ADMIN SESSION (SECURED EMAIL + PASSWORD) -------------------- */
    if (routePath === "/api/admin/session") {
      if (method === "GET") {
        return jsonResponse(req, { authenticated: authCtx.isSuperAdmin });
      }
      if (method === "POST") {
        const body = await req.json().catch(() => ({}));
        const normEmail = normalizeEmail(body.email);
        const password = String(body.password || "");

        if (!normEmail || !password) {
          return jsonResponse(
            req,
            { error: "Please enter both Super Admin email and password." },
            401
          );
        }

        const { data: adminRow } = await supabase
          .from("super_admin_accounts")
          .select("id,email,full_name,password_hash,role,active,login_count")
          .ilike("email", normEmail)
          .eq("active", true)
          .maybeSingle();

        if (!adminRow || !(await verifyPassword(password, adminRow.password_hash))) {
          await logAuthEvent({
            actorType: "super_admin",
            actorId: adminRow?.id || null,
            email: normEmail,
            fullName: adminRow?.full_name || "Super Admin Login Attempt",
            eventType: "login_failed",
            ...reqMeta,
            metadata: {
              reason: adminRow ? "invalid_password" : "account_not_found",
            },
          });
          return jsonResponse(
            req,
            { error: "Invalid Super Admin email or password." },
            401
          );
        }

        const now = new Date().toISOString();
        const nextCount = Number(adminRow.login_count || 0) + 1;
        await supabase
          .from("super_admin_accounts")
          .update({
            last_login_at: now,
            login_count: nextCount,
            last_login_ip: reqMeta.ipAddress,
          })
          .eq("id", adminRow.id);

        const token = await signSessionToken({
          role: "super_admin",
          adminId: adminRow.id,
          email: adminRow.email,
        });
        await logAuthEvent({
          actorType: "super_admin",
          actorId: adminRow.id,
          email: adminRow.email,
          fullName: adminRow.full_name || "ArkMED Super Admin",
          eventType: "login_success",
          ...reqMeta,
          metadata: { loginCount: nextCount },
        });
        return jsonResponse(req, {
          authenticated: true,
          sessionToken: token,
          admin: {
            id: adminRow.id,
            email: adminRow.email,
            fullName: adminRow.full_name || "ArkMED Super Admin",
          },
        });
      }
      if (method === "DELETE") {
        if (authCtx.isSuperAdmin) {
          await logAuthEvent({
            actorType: "super_admin",
            actorId: "super-admin-1",
            email: "info@arkmed.az",
            fullName: "ArkMED Super Admin",
            eventType: "logout",
            ...reqMeta,
          });
        }
        return jsonResponse(req, { authenticated: false });
      }
    }

    /* -------------------- SUPER ADMIN BACKUP -------------------- */
    if (routePath === "/api/admin/backup" && method === "GET") {
      if (!authCtx.isSuperAdmin) {
        return jsonResponse(
          req,
          { error: "Super Admin authorization required." },
          403
        );
      }
      const [
        partners,
        applications,
        partnerAccounts,
        customers,
        reviews,
        inquiries,
        siteSubmissions,
        updateRequests,
        reviewDeletionRequests,
        interactions,
        pointEvents,
        authLogs,
      ] = await Promise.all([
        supabase.from("partners").select("*"),
        supabase.from("applications").select("id,slug,status,submitted_at,reviewed_at,partner_id,type,name,title,specialty,expertise,experience_years,beds_count,specialists_count,country,city,address,email,phone,website,languages,accreditation,license_number,consultation_fee,response_time,bio,avatar,cover_image,gallery,cover_theme,admin_note,commission_rate,client_discount_rate,outreach_notes,privacy_accepted,privacy_accepted_at,agreement_signature,supply_profile"),
        supabase.from("partner_accounts").select("id,partner_id,email,created_at,last_login_at,login_count,last_login_ip"),
        supabase.from("customer_accounts").select("id,name,email,phone,country,city,bio,points,created_at,last_login_at,login_count,last_login_ip,archived_at"),
        supabase.from("reviews").select("*"),
        supabase.from("inquiries").select("*"),
        supabase.from("site_submissions").select("*"),
        supabase.from("profile_update_requests").select("*"),
        supabase.from("review_deletion_requests").select("*"),
        supabase.from("customer_interactions").select("*"),
        supabase.from("customer_point_events").select("*"),
        supabase.from("auth_audit_logs").select("*").order("created_at", { ascending: false }).limit(1000),
      ]);

      const stamp = new Date().toISOString().slice(0, 10);
      const filename = `arkmed-supabase-backup-${stamp}.json`;
      await logAuthEvent({
        actorType: "super_admin",
        actorId: "super-admin",
        email: "admin@arkmed.az",
        fullName: "ArkMed Super Admin",
        eventType: "database_backup_downloaded",
        ...reqMeta,
        metadata: { filename },
      });

      const payload = JSON.stringify(
        {
          exportedAt: new Date().toISOString(),
          provider: "Supabase PostgreSQL (eu-central-1)",
          partners: partners.data || [],
          applications: applications.data || [],
          partnerAccounts: partnerAccounts.data || [],
          customers: customers.data || [],
          reviews: reviews.data || [],
          inquiries: inquiries.data || [],
          siteSubmissions: siteSubmissions.data || [],
          updateRequests: updateRequests.data || [],
          reviewDeletionRequests: reviewDeletionRequests.data || [],
          customerInteractions: interactions.data || [],
          customerPointEvents: pointEvents.data || [],
          authAuditLogs: authLogs.data || [],
        },
        null,
        2
      );
      const headers = corsHeaders(req);
      headers.set("Content-Type", "application/json; charset=utf-8");
      headers.set("Content-Disposition", `attachment; filename="${filename}"`);
      headers.set("Cache-Control", "no-store");
      return new Response(payload, { status: 200, headers });
    }

    /* -------------------- CUSTOMER AUTH & PROFILE -------------------- */
    if (routePath === "/api/customer/register" && method === "POST") {
      const body = await req.json().catch(() => ({}));
      const cleanName = String(body.name || "").trim();
      const normEmail = normalizeEmail(body.email);
      const password = String(body.password || "");
      if (!cleanName) return jsonResponse(req, { error: "Full name is required." }, 400);
      if (!normEmail || !normEmail.includes("@")) {
        return jsonResponse(req, { error: "A valid email address is required." }, 400);
      }
      if (password.length < 6) {
        return jsonResponse(req, { error: "Password must be at least 6 characters." }, 400);
      }

      const { data: existing } = await supabase
        .from("customer_accounts")
        .select("id")
        .ilike("email", normEmail)
        .maybeSingle();
      if (existing) {
        return jsonResponse(
          req,
          {
            error:
              "An ArkMed customer account with this email already exists. Please sign in instead.",
          },
          400
        );
      }

      const id = `cust-${Date.now()}`;
      const now = new Date().toISOString();
      const passwordHash = await hashPassword(password);
      const welcomePts = POINT_RULES.signup.points;
      const cleanPhone = String(body.phone || "").trim();
      const cleanCountry = String(body.country || "Azerbaijan").trim();
      const cleanCity = String(body.city || "Baku").trim();

      const { error: insErr } = await supabase.from("customer_accounts").insert({
        id,
        name: cleanName,
        email: normEmail,
        password_hash: passwordHash,
        phone: cleanPhone,
        country: cleanCountry,
        city: cleanCity,
        bio: "",
        points: welcomePts,
        created_at: now,
        last_login_at: now,
        login_count: 1,
        last_login_ip: reqMeta.ipAddress,
      });
      if (insErr) return jsonResponse(req, { error: insErr.message }, 500);

      await supabase.from("customer_point_events").insert({
        id: `pts-${id}-welcome`,
        customer_id: id,
        action: "signup",
        points: welcomePts,
        description: "Welcome to ArkMed — Account Created",
        created_at: now,
      });

      await logAuthEvent({
        actorType: "customer",
        actorId: id,
        email: normEmail,
        fullName: cleanName,
        eventType: "customer_signup",
        ...reqMeta,
        metadata: { phone: cleanPhone, country: cleanCountry, city: cleanCity },
      });

      const token = await signSessionToken({
        role: "customer",
        customerId: id,
        email: normEmail,
      });
      const profile = await getCustomerProfile(id);
      return jsonResponse(
        req,
        { authenticated: true, sessionToken: token, ...profile },
        201
      );
    }

    if (routePath === "/api/customer/login" && method === "POST") {
      const body = await req.json().catch(() => ({}));
      const normEmail = normalizeEmail(body.email);
      const password = String(body.password || "");
      if (!normEmail || !password) {
        return jsonResponse(
          req,
          { error: "Please enter both email and password." },
          401
        );
      }

      const { data: row } = await supabase
        .from("customer_accounts")
        .select("*")
        .ilike("email", normEmail)
        .maybeSingle();

      if (!row || !(await verifyPassword(password, row.password_hash))) {
        await logAuthEvent({
          actorType: "customer",
          actorId: row?.id || null,
          email: normEmail,
          fullName: row?.name || "",
          eventType: "login_failed",
          ...reqMeta,
          metadata: { reason: row ? "invalid_password" : "account_not_found" },
        });
        return jsonResponse(req, { error: "Invalid email or password." }, 401);
      }

      const now = new Date().toISOString();
      const nextCount = Number(row.login_count || 0) + 1;
      await supabase
        .from("customer_accounts")
        .update({
          last_login_at: now,
          login_count: nextCount,
          last_login_ip: reqMeta.ipAddress,
        })
        .eq("id", row.id);

      await logAuthEvent({
        actorType: "customer",
        actorId: row.id,
        email: normEmail,
        fullName: row.name,
        eventType: "login_success",
        ...reqMeta,
        metadata: { loginCount: nextCount },
      });

      const token = await signSessionToken({
        role: "customer",
        customerId: row.id,
        email: normEmail,
      });
      const profile = await getCustomerProfile(row.id);
      return jsonResponse(req, {
        authenticated: true,
        sessionToken: token,
        ...profile,
      });
    }

    if (routePath === "/api/customer/logout" && method === "POST") {
      if (authCtx.customerSession) {
        await logAuthEvent({
          actorType: "customer",
          actorId: authCtx.customerSession.customerId,
          email: authCtx.customerSession.email,
          eventType: "logout",
          ...reqMeta,
        });
      }
      return jsonResponse(req, { authenticated: false });
    }

    if (routePath === "/api/customer/me") {
      if (!authCtx.customerSession) {
        return jsonResponse(req, { authenticated: false }, method === "GET" ? 200 : 401);
      }
      if (method === "GET") {
        const profile = await getCustomerProfile(authCtx.customerSession.customerId);
        if (!profile) return jsonResponse(req, { authenticated: false });
        return jsonResponse(req, { authenticated: true, ...profile });
      }
      if (method === "PATCH") {
        const body = await req.json().catch(() => ({}));
        const { data: cur } = await supabase
          .from("customer_accounts")
          .select("*")
          .eq("id", authCtx.customerSession.customerId)
          .maybeSingle();
        if (!cur) return jsonResponse(req, { error: "Account not found" }, 404);
        await supabase
          .from("customer_accounts")
          .update({
            name: String(body.name ?? cur.name).trim() || cur.name,
            phone: String(body.phone ?? cur.phone ?? "").trim(),
            country: String(body.country ?? cur.country ?? "Azerbaijan").trim(),
            city: String(body.city ?? cur.city ?? "Baku").trim(),
            bio: String(body.bio ?? cur.bio ?? "").trim(),
          })
          .eq("id", cur.id);
        const profile = await getCustomerProfile(cur.id);
        return jsonResponse(req, { authenticated: true, ...profile });
      }
    }

    if (routePath === "/api/customer/interactions" && method === "POST") {
      if (!authCtx.customerSession) {
        return jsonResponse(
          req,
          { error: AUTH_REQUIRED_MESSAGE, code: "CUSTOMER_AUTH_REQUIRED" },
          401
        );
      }
      const body = await req.json().catch(() => ({}));
      const partnerId = String(body.partnerId || "");
      const kind = String(body.kind || "");
      if (!partnerId || !["follow", "like", "save"].includes(kind)) {
        return jsonResponse(req, { error: "Invalid interaction request." }, 400);
      }

      const { data: partner } = await supabase
        .from("partners")
        .select("id,name,followers,likes")
        .eq("id", partnerId)
        .maybeSingle();
      if (!partner) return jsonResponse(req, { error: "Partner not found." }, 404);

      const cid = authCtx.customerSession.customerId;
      const { data: existing } = await supabase
        .from("customer_interactions")
        .select("customer_id")
        .eq("customer_id", cid)
        .eq("partner_id", partnerId)
        .eq("kind", kind)
        .maybeSingle();

      const ptsVal = POINT_RULES[kind]?.points || 5;
      let active = false;
      let delta = 0;

      if (existing) {
        await supabase
          .from("customer_interactions")
          .delete()
          .eq("customer_id", cid)
          .eq("partner_id", partnerId)
          .eq("kind", kind);
        if (kind === "follow") {
          await supabase
            .from("partners")
            .update({ followers: Math.max(0, Number(partner.followers || 0) - 1) })
            .eq("id", partnerId);
        } else if (kind === "like") {
          await supabase
            .from("partners")
            .update({ likes: Math.max(0, Number(partner.likes || 0) - 1) })
            .eq("id", partnerId);
        }
        delta = -ptsVal;
        active = false;
        await awardPoints(cid, {
          action: `un${kind}`,
          points: delta,
          partnerId,
          partnerName: partner.name,
          description:
            kind === "follow"
              ? `Unfollowed ${partner.name}`
              : kind === "like"
              ? `Removed like from ${partner.name}`
              : `Removed ${partner.name} from saved`,
        });
      } else {
        await supabase.from("customer_interactions").insert({
          customer_id: cid,
          partner_id: partnerId,
          kind,
          created_at: new Date().toISOString(),
        });
        if (kind === "follow") {
          await supabase
            .from("partners")
            .update({ followers: Number(partner.followers || 0) + 1 })
            .eq("id", partnerId);
        } else if (kind === "like") {
          await supabase
            .from("partners")
            .update({ likes: Number(partner.likes || 0) + 1 })
            .eq("id", partnerId);
        }
        delta = ptsVal;
        active = true;
        await awardPoints(cid, {
          action: kind,
          points: delta,
          partnerId,
          partnerName: partner.name,
          description:
            kind === "follow"
              ? `Followed ${partner.name}`
              : kind === "like"
              ? `Liked ${partner.name}`
              : `Saved ${partner.name}`,
        });
      }

      const [profile, state] = await Promise.all([
        getCustomerProfile(cid),
        getFullNetworkState(stateAuth),
      ]);
      return jsonResponse(req, {
        active,
        delta,
        partnerName: partner.name,
        ...profile,
        state,
      });
    }

    /* -------------------- PARTNER AUTH & PORTAL -------------------- */
    if (routePath === "/api/partner/login" && method === "POST") {
      const body = await req.json().catch(() => ({}));
      const normEmail = normalizeEmail(body.email);
      const password = String(body.password || "");
      if (!normEmail || !password) {
        return jsonResponse(
          req,
          { error: "Please enter both email and password." },
          401
        );
      }

      const { data: acc } = await supabase
        .from("partner_accounts")
        .select("*")
        .ilike("email", normEmail)
        .maybeSingle();

      if (acc) {
        const { data: partnerRow } = await supabase
          .from("partners")
          .select("*")
          .eq("id", acc.partner_id)
          .maybeSingle();
        if (!(await verifyPassword(password, acc.password_hash))) {
          await logAuthEvent({
            actorType: "partner",
            actorId: acc.partner_id,
            email: normEmail,
            fullName: partnerRow?.name || "",
            eventType: "login_failed",
            ...reqMeta,
            metadata: { reason: "invalid_password" },
          });
          return jsonResponse(req, { error: "Invalid email or password." }, 401);
        }
        if (!partnerRow) {
          return jsonResponse(
            req,
            { error: "Linked partner profile no longer exists." },
            401
          );
        }

        const now = new Date().toISOString();
        const nextCount = Number(acc.login_count || 0) + 1;
        await supabase
          .from("partner_accounts")
          .update({
            last_login_at: now,
            login_count: nextCount,
            last_login_ip: reqMeta.ipAddress,
          })
          .eq("id", acc.id);

        await logAuthEvent({
          actorType: "partner",
          actorId: partnerRow.id,
          email: normEmail,
          fullName: partnerRow.name,
          eventType: "login_success",
          ...reqMeta,
          metadata: { partnerSlug: partnerRow.slug, loginCount: nextCount },
        });

        const portalData = await getPartnerPortalData(partnerRow.id);
        const token = await signSessionToken({
          role: "partner",
          partnerId: partnerRow.id,
          accountId: acc.id,
          email: normEmail,
        });
        return jsonResponse(req, {
          authenticated: true,
          sessionToken: token,
          ...portalData,
        });
      }

      const { data: appRow } = await supabase
        .from("applications")
        .select("*")
        .ilike("email", normEmail)
        .order("submitted_at", { ascending: false })
        .limit(1)
        .maybeSingle();

      if (appRow) {
        if (
          appRow.password_hash &&
          !(await verifyPassword(password, appRow.password_hash))
        ) {
          await logAuthEvent({
            actorType: "partner",
            actorId: appRow.id,
            email: normEmail,
            fullName: appRow.name,
            eventType: "login_failed",
            ...reqMeta,
            metadata: { reason: "invalid_password_application" },
          });
          return jsonResponse(req, { error: "Invalid email or password." }, 401);
        }
        if (appRow.status === "pending") {
          await logAuthEvent({
            actorType: "partner",
            actorId: appRow.id,
            email: normEmail,
            fullName: appRow.name,
            eventType: "login_pending",
            ...reqMeta,
          });
          return jsonResponse(
            req,
            {
              error:
                "Your ArkMed Network registration is currently pending Super Admin approval. Once approved, you can sign in here with these exact credentials.",
              code: "PENDING",
            },
            403
          );
        }
        if (appRow.status === "rejected") {
          await logAuthEvent({
            actorType: "partner",
            actorId: appRow.id,
            email: normEmail,
            fullName: appRow.name,
            eventType: "login_rejected",
            ...reqMeta,
          });
          return jsonResponse(
            req,
            {
              error:
                "Your partner application was not approved. Please contact ArkMed support for details.",
              code: "REJECTED",
            },
            403
          );
        }
      }

      await logAuthEvent({
        actorType: "partner",
        actorId: null,
        email: normEmail,
        eventType: "login_failed",
        ...reqMeta,
        metadata: { reason: "account_not_found" },
      });
      return jsonResponse(req, { error: "Invalid email or password." }, 401);
    }

    if (routePath === "/api/partner/logout" && method === "POST") {
      if (authCtx.partnerSession) {
        await logAuthEvent({
          actorType: "partner",
          actorId: authCtx.partnerSession.partnerId,
          email: authCtx.partnerSession.email,
          eventType: "logout",
          ...reqMeta,
        });
      }
      return jsonResponse(req, { authenticated: false });
    }

    if (routePath === "/api/partner/me" && method === "GET") {
      if (!authCtx.partnerSession) {
        return jsonResponse(req, { authenticated: false });
      }
      const portal = await getPartnerPortalData(authCtx.partnerSession.partnerId);
      if (!portal) return jsonResponse(req, { authenticated: false });
      return jsonResponse(req, { authenticated: true, ...portal });
    }

    if (routePath === "/api/partner/update-requests" && method === "POST") {
      if (!authCtx.partnerSession) {
        return jsonResponse(
          req,
          { error: "Please log in to your Partner Portal account first." },
          401
        );
      }
      const body = await req.json().catch(() => ({}));
      const proposedPayload = body.changes || {};
      const partnerNote = String(body.partnerNote || "").trim();

      const { data: partnerRow } = await supabase
        .from("partners")
        .select("*")
        .eq("id", authCtx.partnerSession.partnerId)
        .maybeSingle();
      if (!partnerRow) {
        return jsonResponse(req, { error: "Partner profile not found." }, 404);
      }
      const curPartner = mapPartner(partnerRow, [], { includeCommercial: false });

      const previous: Record<string, unknown> = {};
      const proposed: Record<string, unknown> = {};
      const changedFields: string[] = [];

      for (const field of EDITABLE_PARTNER_FIELDS) {
        if (!(field in proposedPayload)) continue;
        const curVal = normalizeFieldVal(field, curPartner[field]);
        const nextVal = normalizeFieldVal(field, proposedPayload[field]);
        if (JSON.stringify(curVal) !== JSON.stringify(nextVal)) {
          previous[field] = curVal;
          proposed[field] = nextVal;
          changedFields.push(field);
        }
      }

      if (changedFields.length === 0) {
        return jsonResponse(
          req,
          { error: "No profile changes detected to submit." },
          400
        );
      }

      const id = `UPD-${Math.floor(1000 + Math.random() * 9000)}`;
      const now = new Date().toISOString();
      const { data: inserted, error: insErr } = await supabase
        .from("profile_update_requests")
        .insert({
          id,
          partner_id: partnerRow.id,
          partner_slug: partnerRow.slug,
          partner_name: partnerRow.name,
          partner_type: partnerRow.type,
          previous_data: previous,
          proposed_data: proposed,
          changed_fields: changedFields,
          partner_note: partnerNote,
          status: "pending",
          admin_note: "",
          submitted_at: now,
        })
        .select("*")
        .single();
      if (insErr) return jsonResponse(req, { error: insErr.message }, 500);

      const portal = await getPartnerPortalData(partnerRow.id);
      return jsonResponse(
        req,
        { request: mapUpdateReq(inserted), ...portal },
        201
      );
    }

    /* -------------------- PARTNER REVIEW DELETION REQUESTS -------------------- */
    if (routePath === "/api/partner/review-deletion-requests" && method === "POST") {
      if (!authCtx.partnerSession) {
        return jsonResponse(
          req,
          { error: "Please log in to your Partner Portal account first." },
          401
        );
      }
      const body = await req.json().catch(() => ({}));
      const reviewId = String(body.reviewId || "").trim();
      const reason = String(body.reason || "").trim();
      if (!reviewId) {
        return jsonResponse(req, { error: "Review ID is required." }, 400);
      }

      const [{ data: partnerRow }, { data: revRow }, { data: existingPend }] =
        await Promise.all([
          supabase
            .from("partners")
            .select("id,name,slug")
            .eq("id", authCtx.partnerSession.partnerId)
            .maybeSingle(),
          supabase
            .from("reviews")
            .select("*")
            .eq("id", reviewId)
            .eq("partner_id", authCtx.partnerSession.partnerId)
            .maybeSingle(),
          supabase
            .from("review_deletion_requests")
            .select("id")
            .eq("review_id", reviewId)
            .eq("partner_id", authCtx.partnerSession.partnerId)
            .eq("status", "pending")
            .maybeSingle(),
        ]);

      if (!partnerRow) {
        return jsonResponse(req, { error: "Partner profile not found." }, 404);
      }
      if (!revRow) {
        return jsonResponse(
          req,
          { error: "Review not found for your partner profile." },
          404
        );
      }
      if (existingPend) {
        return jsonResponse(
          req,
          {
            error:
              "A deletion request for this review is already pending Super Admin approval.",
          },
          400
        );
      }

      const id = `RDR-${Math.floor(1000 + Math.random() * 9000)}`;
      const now = new Date().toISOString();
      const { data: inserted, error: insErr } = await supabase
        .from("review_deletion_requests")
        .insert({
          id,
          review_id: revRow.id,
          partner_id: partnerRow.id,
          partner_name: partnerRow.name,
          partner_slug: partnerRow.slug || "",
          review_author: revRow.author || "",
          review_rating: Number(revRow.rating || 5),
          review_procedure: revRow.procedure || "",
          review_comment: revRow.comment || "",
          review_date: revRow.date || "",
          reason,
          status: "pending",
          admin_note: "",
          submitted_at: now,
        })
        .select("*")
        .single();
      if (insErr) return jsonResponse(req, { error: insErr.message }, 500);

      await logAuthEvent({
        actorType: "partner",
        actorId: partnerRow.id,
        email: authCtx.partnerSession.email,
        fullName: partnerRow.name,
        eventType: "review_deletion_requested",
        ...reqMeta,
        metadata: { requestId: id, reviewId: revRow.id },
      });

      const portal = await getPartnerPortalData(partnerRow.id);
      return jsonResponse(
        req,
        { request: mapReviewDeletionReq(inserted), ...portal },
        201
      );
    }

    /* -------------------- APPLICATIONS -------------------- */
    if (routePath === "/api/network/applications" && method === "POST") {
      const body = await req.json().catch(() => ({}));
      const normEmail = normalizeEmail(body.email);
      if (!body.name?.trim() || !normEmail || !body.phone?.trim()) {
        return jsonResponse(
          req,
          { error: "Name, email, and phone are required." },
          400
        );
      }
      if (!body.password || String(body.password).length < 6) {
        return jsonResponse(
          req,
          {
            error:
              "Please choose a Partner Portal password of at least 6 characters.",
          },
          400
        );
      }
      if (!body.privacyAccepted) {
        return jsonResponse(
          req,
          {
            error:
              "You must accept the ArkMed Partner Agreement & Privacy Policy.",
          },
          400
        );
      }
      if (!String(body.agreementSignature || "").trim()) {
        return jsonResponse(
          req,
          { error: "Please enter your full legal name to sign the agreement." },
          400
        );
      }

      const [{ data: existingAcc }, { data: existingPend }] = await Promise.all([
        supabase
          .from("partner_accounts")
          .select("id")
          .ilike("email", normEmail)
          .maybeSingle(),
        supabase
          .from("applications")
          .select("id")
          .ilike("email", normEmail)
          .eq("status", "pending")
          .maybeSingle(),
      ]);
      if (existingAcc) {
        return jsonResponse(
          req,
          {
            error:
              "An approved partner account with this email already exists. Please log in at the Partner Portal.",
          },
          400
        );
      }
      if (existingPend) {
        return jsonResponse(
          req,
          {
            error:
              "A pending application with this email is already awaiting Super Admin review.",
          },
          400
        );
      }

      const id = `APP-${Math.floor(1000 + Math.random() * 9000)}`;
      const slug = await computeUniqueSlug(body.slug || body.name);
      const { count: appsCount } = await supabase
        .from("applications")
        .select("id", { count: "exact", head: true });
      const coverTheme =
        body.coverTheme || COVER_THEMES[(appsCount || 0) % COVER_THEMES.length];
      const submittedAt = new Date().toISOString();
      const type = body.type || "doctor";
      const supplyProfile =
        body.supplyProfile && typeof body.supplyProfile === "object"
          ? body.supplyProfile
          : {};
      const specialty =
        body.specialty ||
        (type === "supply_company"
          ? (Array.isArray(supplyProfile.productCategories) &&
              supplyProfile.productCategories[0]) ||
            "Medical Equipment & Supplies"
          : "Cardiology & Cardiac Surgery");
      const title =
        body.title?.trim() ||
        (type === "doctor"
          ? `${specialty} Specialist`
          : type === "hospital"
          ? "Partner Hospital"
          : type === "supply_company"
          ? (Array.isArray(supplyProfile.activityFields) &&
              supplyProfile.activityFields.slice(0, 2).join(" · ")) ||
            "Medical Equipment & Supply Company"
          : "Medical Clinic");
      const expertise =
        Array.isArray(body.expertise) && body.expertise.length > 0
          ? body.expertise
          : type === "supply_company" &&
            Array.isArray(supplyProfile.productCategories) &&
            supplyProfile.productCategories.length > 0
          ? supplyProfile.productCategories
          : [specialty];
      const languages =
        Array.isArray(body.languages) && body.languages.length > 0
          ? body.languages
          : ["English"];
      const passwordHash = await hashPassword(String(body.password));

      const { data: created, error: insErr } = await supabase
        .from("applications")
        .insert({
          id,
          slug,
          status: "pending",
          submitted_at: submittedAt,
          type,
          name: body.name.trim(),
          title,
          specialty,
          expertise,
          experience_years: Number(body.experienceYears) || 5,
          beds_count: body.bedsCount ? Number(body.bedsCount) : null,
          specialists_count: body.specialistsCount
            ? Number(body.specialistsCount)
            : null,
          country: body.country || "Azerbaijan",
          city: body.city?.trim() || "Baku",
          address: body.address?.trim() || "",
          email: normEmail,
          phone: body.phone.trim(),
          website: body.website?.trim() || "",
          languages,
          accreditation:
            body.accreditation?.trim() ||
            (type === "supply_company" &&
            Array.isArray(supplyProfile.certifications) &&
            supplyProfile.certifications.length > 0
              ? supplyProfile.certifications.join(", ")
              : "ArkMed Verified Applicant"),
          license_number: body.licenseNumber?.trim() || "",
          consultation_fee:
            body.consultationFee?.trim() ||
            (type === "supply_company" ? "B2B Partnership" : "Free 1st Review"),
          response_time: body.responseTime?.trim() || "~2 hrs",
          bio: body.bio?.trim() || "",
          avatar: body.avatar || "",
          cover_image: body.coverImage || "",
          gallery: Array.isArray(body.gallery) ? body.gallery : [],
          cover_theme: coverTheme,
          admin_note: "",
          password_hash: passwordHash,
          privacy_accepted: true,
          privacy_accepted_at: submittedAt,
          agreement_signature: String(body.agreementSignature || "").trim(),
          supply_profile: supplyProfile,
        })
        .select("*")
        .single();
      if (insErr) return jsonResponse(req, { error: insErr.message }, 500);

      // Optional automated confirmation email via Resend if RESEND_API_KEY is configured
      let emailDispatched = false;
      const resendKey = Deno.env.get("RESEND_API_KEY") || "";
      if (resendKey) {
        try {
          const emailRes = await fetch("https://api.resend.com/emails", {
            method: "POST",
            headers: {
              Authorization: `Bearer ${resendKey}`,
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              from: "ArkMED Network <info@arkmed.az>",
              to: [normEmail],
              subject: `ArkMED Network Application Received (${id})`,
              html: `<p>Dear ${body.name.trim()},</p><p>Thank you for applying to join <strong>ArkMED Network</strong>. Your application reference ID is <strong>${id}</strong>.</p><p>Our ArkMED administration team has been notified and will review your credentials and documents shortly.</p><p>Best regards,<br/>ArkMED Global Team</p>`,
            }),
          });
          emailDispatched = emailRes.ok;
        } catch {
          emailDispatched = false;
        }
      }

      await logAuthEvent({
        actorType: "partner",
        actorId: id,
        email: normEmail,
        fullName: body.name.trim(),
        eventType: "partner_signup",
        ...reqMeta,
        metadata: {
          applicationId: id,
          slug,
          partnerType: type,
          phone: body.phone.trim(),
          adminNotified: true,
          confirmationEmailDispatched: emailDispatched,
        },
      });

      const state = await getFullNetworkState(stateAuth);
      return jsonResponse(
        req,
        {
          application: mapApplication(created),
          confirmationReceipt: {
            applicationId: id,
            recipientEmail: normEmail,
            adminNotified: true,
            emailDispatched,
            sentAt: submittedAt,
          },
          state,
        },
        201
      );
    }

    const appMatch = routePath.match(/^\/api\/network\/applications\/([^/]+)$/);
    if (appMatch && method === "PATCH") {
      if (!authCtx.isSuperAdmin) {
        return jsonResponse(
          req,
          { error: "Super Admin authorization required." },
          403
        );
      }
      const appId = decodeURIComponent(appMatch[1]);
      const body = await req.json().catch(() => ({}));
      const { data: appRow } = await supabase
        .from("applications")
        .select("*")
        .eq("id", appId)
        .maybeSingle();
      if (!appRow) return jsonResponse(req, { error: "Application not found" }, 404);

      if (body.action === "update_commercial") {
        const comm =
          body.commissionRate !== undefined
            ? parseOptionalRate(body.commissionRate)
            : appRow.commission_rate;
        const disc =
          body.clientDiscountRate !== undefined
            ? parseOptionalRate(body.clientDiscountRate)
            : appRow.client_discount_rate;
        const notes =
          body.outreachNotes !== undefined
            ? String(body.outreachNotes || "")
            : appRow.outreach_notes || "";
        const { data: updated } = await supabase
          .from("applications")
          .update({
            commission_rate: comm,
            client_discount_rate: disc,
            outreach_notes: notes,
          })
          .eq("id", appId)
          .select("*")
          .single();
        return jsonResponse(req, {
          application: mapApplication(updated),
          state: await getFullNetworkState(stateAuth),
        });
      }

      if (body.action === "approve") {
        const finalSlug = await computeUniqueSlug(
          body.slug || appRow.slug || appRow.name,
          appRow.id
        );
        const comm =
          body.commissionRate !== undefined
            ? parseOptionalRate(body.commissionRate)
            : appRow.commission_rate ?? null;
        const disc =
          body.clientDiscountRate !== undefined
            ? parseOptionalRate(body.clientDiscountRate)
            : appRow.client_discount_rate ?? null;
        const notes =
          body.outreachNotes !== undefined
            ? String(body.outreachNotes || "")
            : appRow.outreach_notes || "";
        const partnerId = `ptr-${Date.now()}`;
        const defaultBadge =
          appRow.type === "hospital"
            ? "JCI Accredited"
            : appRow.type === "clinic"
            ? "Verified Clinic"
            : appRow.type === "supply_company"
            ? "Verified Medical Supplier"
            : "Board Certified";
        const now = new Date().toISOString();

        const { data: createdPartner, error: pErr } = await supabase
          .from("partners")
          .insert({
            id: partnerId,
            slug: finalSlug,
            application_id: appRow.id,
            type: appRow.type,
            name: appRow.name,
            title: appRow.title,
            specialty: appRow.specialty,
            expertise: appRow.expertise,
            experience_years: appRow.experience_years,
            beds_count: appRow.beds_count,
            specialists_count: appRow.specialists_count,
            country: appRow.country,
            city: appRow.city,
            address: appRow.address,
            email: normalizeEmail(appRow.email),
            phone: appRow.phone,
            website: appRow.website,
            languages: appRow.languages,
            accreditation: appRow.accreditation,
            license_number: appRow.license_number,
            consultation_fee: appRow.consultation_fee,
            response_time: appRow.response_time,
            bio: appRow.bio,
            avatar: appRow.avatar,
            cover_image: appRow.cover_image,
            gallery: appRow.gallery,
            cover_theme: appRow.cover_theme || COVER_THEMES[0],
            verified_badge: body.verifiedBadge || defaultBadge,
            featured: body.featured !== false,
            active: true,
            likes: 1,
            followers: 1,
            commission_rate: comm,
            client_discount_rate: disc,
            outreach_notes: notes,
            privacy_accepted: Boolean(appRow.privacy_accepted),
            privacy_accepted_at: appRow.privacy_accepted_at || appRow.submitted_at,
            agreement_signature: appRow.agreement_signature || appRow.name,
            supply_profile:
              appRow.supply_profile && typeof appRow.supply_profile === "object"
                ? appRow.supply_profile
                : {},
            approved_at: now,
          })
          .select("*")
          .single();
        if (pErr) return jsonResponse(req, { error: pErr.message }, 500);

        const pwdHash =
          appRow.password_hash || (await hashPassword(DEMO_PARTNER_PASSWORD));
        await supabase.from("partner_accounts").upsert(
          {
            id: `acc-${partnerId}`,
            partner_id: partnerId,
            email: normalizeEmail(appRow.email),
            password_hash: pwdHash,
            created_at: now,
          },
          { onConflict: "partner_id" }
        );

        await supabase
          .from("applications")
          .update({
            status: "approved",
            slug: finalSlug,
            reviewed_at: now,
            admin_note: body.adminNote ?? appRow.admin_note ?? "",
            commission_rate: comm,
            client_discount_rate: disc,
            outreach_notes: notes,
            partner_id: partnerId,
          })
          .eq("id", appId);

        await logAuthEvent({
          actorType: "partner",
          actorId: partnerId,
          email: normalizeEmail(appRow.email),
          fullName: appRow.name,
          eventType: "partner_approved",
          ...reqMeta,
          metadata: { applicationId: appId, slug: finalSlug, comm, disc },
        });

        return jsonResponse(req, {
          partner: mapPartner(createdPartner, [], { includeCommercial: true }),
          state: await getFullNetworkState(stateAuth),
        });
      }

      if (body.action === "request_info") {
        await supabase
          .from("applications")
          .update({
            status: "info_requested",
            reviewed_at: new Date().toISOString(),
            admin_note: String(
              body.adminNote || "Additional company documents or information requested."
            ),
          })
          .eq("id", appId);
        await logAuthEvent({
          actorType: "super_admin",
          actorId: "super-admin-1",
          email: authCtx.adminEmail || "info@arkmed.az",
          fullName: "ArkMED Super Admin",
          eventType: "application_info_requested",
          ...reqMeta,
          metadata: { applicationId: appId, applicantEmail: appRow.email },
        });
        return jsonResponse(req, { state: await getFullNetworkState(stateAuth) });
      }

      if (body.action === "reject") {
        await supabase
          .from("applications")
          .update({
            status: "rejected",
            reviewed_at: new Date().toISOString(),
            admin_note: String(body.adminNote || ""),
          })
          .eq("id", appId);
        return jsonResponse(req, { state: await getFullNetworkState(stateAuth) });
      }

      if (body.action === "restore") {
        await supabase
          .from("applications")
          .update({ status: "pending" })
          .eq("id", appId);
        return jsonResponse(req, { state: await getFullNetworkState(stateAuth) });
      }

      return jsonResponse(req, { error: "Unknown action" }, 400);
    }

    /* -------------------- UPDATE REQUESTS (SUPER ADMIN) -------------------- */
    const updMatch = routePath.match(/^\/api\/network\/update-requests\/([^/]+)$/);
    if (updMatch && method === "PATCH") {
      if (!authCtx.isSuperAdmin) {
        return jsonResponse(
          req,
          { error: "Super Admin authorization required." },
          403
        );
      }
      const reqId = decodeURIComponent(updMatch[1]);
      const body = await req.json().catch(() => ({}));
      const { data: reqRow } = await supabase
        .from("profile_update_requests")
        .select("*")
        .eq("id", reqId)
        .maybeSingle();
      if (!reqRow) {
        return jsonResponse(req, { error: "Update request not found." }, 404);
      }

      const now = new Date().toISOString();
      if (body.action === "approve") {
        const proposed = reqRow.proposed_data || {};
        const patch: Record<string, unknown> = {};
        for (const [k, v] of Object.entries(proposed)) {
          const col = FIELD_TO_COL[k];
          if (col) patch[col] = v;
        }
        if (Object.keys(patch).length > 0) {
          await supabase
            .from("partners")
            .update(patch)
            .eq("id", reqRow.partner_id);
        }
        const { data: updatedReq } = await supabase
          .from("profile_update_requests")
          .update({
            status: "approved",
            admin_note: String(body.adminNote || "").trim(),
            reviewed_at: now,
          })
          .eq("id", reqId)
          .select("*")
          .single();
        return jsonResponse(req, {
          request: mapUpdateReq(updatedReq),
          state: await getFullNetworkState(stateAuth),
        });
      }

      if (body.action === "reject") {
        const { data: updatedReq } = await supabase
          .from("profile_update_requests")
          .update({
            status: "rejected",
            admin_note: String(body.adminNote || "").trim(),
            reviewed_at: now,
          })
          .eq("id", reqId)
          .select("*")
          .single();
        return jsonResponse(req, {
          request: mapUpdateReq(updatedReq),
          state: await getFullNetworkState(stateAuth),
        });
      }

      return jsonResponse(req, { error: "Unknown action" }, 400);
    }

    /* -------------------- PARTNERS & REVIEWS -------------------- */
    const revMatch = routePath.match(/^\/api\/network\/partners\/([^/]+)\/reviews$/);
    if (revMatch) {
      const partnerId = decodeURIComponent(revMatch[1]);
      if (method === "POST") {
        if (!authCtx.customerSession) {
          return jsonResponse(
            req,
            { error: AUTH_REQUIRED_MESSAGE, code: "CUSTOMER_AUTH_REQUIRED" },
            401
          );
        }
        const body = await req.json().catch(() => ({}));
        if (!body.comment?.trim()) {
          return jsonResponse(req, { error: "Review comment is required." }, 400);
        }
        const { data: partner } = await supabase
          .from("partners")
          .select("id,name")
          .eq("id", partnerId)
          .maybeSingle();
        if (!partner) return jsonResponse(req, { error: "Partner not found" }, 404);

        const id = `rev-${Date.now()}`;
        const date = new Date().toISOString().slice(0, 10);
        const { data: created, error: rErr } = await supabase
          .from("reviews")
          .insert({
            id,
            partner_id: partnerId,
            customer_id: authCtx.customerSession.customerId,
            author: String(body.author || "Verified Patient").trim(),
            rating: Math.min(5, Math.max(1, Number(body.rating) || 5)),
            procedure: String(body.procedure || "Consultation").trim(),
            comment: body.comment.trim(),
            date,
            helpful: 0,
            verified_patient: true,
          })
          .select("*")
          .single();
        if (rErr) return jsonResponse(req, { error: rErr.message }, 500);

        const pts = POINT_RULES.review.points;
        await awardPoints(authCtx.customerSession.customerId, {
          action: "review",
          points: pts,
          partnerId,
          partnerName: partner.name,
          description: `Reviewed ${partner.name}`,
        });

        return jsonResponse(
          req,
          {
            review: mapReview(created),
            pointsAwarded: pts,
            state: await getFullNetworkState(stateAuth),
          },
          201
        );
      }

      if (method === "PATCH") {
        const body = await req.json().catch(() => ({}));
        const reviewId = String(body.reviewId || "");
        const delta = Number(body.delta || 0) > 0 ? 1 : -1;
        const { data: r } = await supabase
          .from("reviews")
          .select("helpful")
          .eq("id", reviewId)
          .maybeSingle();
        if (r) {
          await supabase
            .from("reviews")
            .update({ helpful: Math.max(0, Number(r.helpful || 0) + delta) })
            .eq("id", reviewId);
        }
        return jsonResponse(req, { state: await getFullNetworkState(stateAuth) });
      }

      if (method === "DELETE") {
        if (!authCtx.isSuperAdmin) {
          return jsonResponse(
            req,
            { error: "Super Admin authorization required." },
            403
          );
        }
        const reviewId = url.searchParams.get("reviewId");
        if (reviewId) {
          await supabase.from("reviews").delete().eq("id", reviewId);
        }
        return jsonResponse(req, { state: await getFullNetworkState(stateAuth) });
      }
    }

    const partnerMatch = routePath.match(/^\/api\/network\/partners\/([^/]+)$/);
    if (partnerMatch) {
      const partnerId = decodeURIComponent(partnerMatch[1]);
      if (method === "PATCH") {
        const body = await req.json().catch(() => ({}));
        if (
          ["toggle_featured", "toggle_active", "update_commercial"].includes(
            body.action
          ) &&
          !authCtx.isSuperAdmin
        ) {
          return jsonResponse(
            req,
            { error: "Super Admin authorization required." },
            403
          );
        }
        const { data: row } = await supabase
          .from("partners")
          .select("*")
          .eq("id", partnerId)
          .maybeSingle();
        if (!row) return jsonResponse(req, { error: "Partner not found" }, 404);

        if (body.action === "toggle_featured") {
          await supabase
            .from("partners")
            .update({ featured: !row.featured })
            .eq("id", partnerId);
        } else if (body.action === "toggle_active") {
          await supabase
            .from("partners")
            .update({ active: !row.active })
            .eq("id", partnerId);
        } else if (body.action === "update_commercial") {
          await supabase
            .from("partners")
            .update({
              commission_rate:
                body.commissionRate !== undefined
                  ? parseOptionalRate(body.commissionRate)
                  : row.commission_rate,
              client_discount_rate:
                body.clientDiscountRate !== undefined
                  ? parseOptionalRate(body.clientDiscountRate)
                  : row.client_discount_rate,
              outreach_notes:
                body.outreachNotes !== undefined
                  ? String(body.outreachNotes || "")
                  : row.outreach_notes,
            })
            .eq("id", partnerId);
        }
        return jsonResponse(req, { state: await getFullNetworkState(stateAuth) });
      }

      if (method === "DELETE") {
        if (!authCtx.isSuperAdmin) {
          return jsonResponse(
            req,
            { error: "Super Admin authorization required." },
            403
          );
        }
        const { data: row } = await supabase
          .from("partners")
          .select("id,name,email,slug")
          .eq("id", partnerId)
          .maybeSingle();
        if (row) {
          const now = new Date().toISOString();
          // Soft-archive ONLY — partner_accounts & audit history stay permanent!
          await supabase
            .from("partners")
            .update({ active: false, featured: false, archived_at: now })
            .eq("id", partnerId);
          await logAuthEvent({
            actorType: "super_admin",
            actorId: partnerId,
            email: row.email || "",
            fullName: row.name || "",
            eventType: "partner_archived",
            ...reqMeta,
            metadata: { slug: row.slug, archivedAt: now },
          });
        }
        return jsonResponse(req, { state: await getFullNetworkState(stateAuth) });
      }
    }

    /* -------------------- REVIEW DELETION REQUESTS (SUPER ADMIN) -------------------- */
    const rdrMatch = routePath.match(
      /^\/api\/network\/review-deletion-requests\/([^/]+)$/
    );
    if (rdrMatch && method === "PATCH") {
      if (!authCtx.isSuperAdmin) {
        return jsonResponse(
          req,
          { error: "Super Admin authorization required." },
          403
        );
      }
      const reqId = decodeURIComponent(rdrMatch[1]);
      const body = await req.json().catch(() => ({}));
      const { data: reqRow } = await supabase
        .from("review_deletion_requests")
        .select("*")
        .eq("id", reqId)
        .maybeSingle();
      if (!reqRow) {
        return jsonResponse(
          req,
          { error: "Review deletion request not found." },
          404
        );
      }

      const now = new Date().toISOString();
      if (body.action === "approve") {
        await supabase.from("reviews").delete().eq("id", reqRow.review_id);
        const { data: updatedReq } = await supabase
          .from("review_deletion_requests")
          .update({
            status: "approved",
            admin_note: String(body.adminNote || "").trim(),
            reviewed_at: now,
          })
          .eq("id", reqId)
          .select("*")
          .single();
        await logAuthEvent({
          actorType: "super_admin",
          actorId: "super-admin",
          email: "admin@arkmed.az",
          fullName: "ArkMed Super Admin",
          eventType: "review_deletion_approved",
          ...reqMeta,
          metadata: {
            requestId: reqId,
            reviewId: reqRow.review_id,
            partnerId: reqRow.partner_id,
          },
        });
        return jsonResponse(req, {
          request: mapReviewDeletionReq(updatedReq),
          state: await getFullNetworkState(stateAuth),
        });
      }

      if (body.action === "request_info") {
        await supabase
          .from("applications")
          .update({
            status: "info_requested",
            reviewed_at: new Date().toISOString(),
            admin_note: String(
              body.adminNote || "Additional company documents or information requested."
            ),
          })
          .eq("id", appId);
        await logAuthEvent({
          actorType: "super_admin",
          actorId: "super-admin-1",
          email: authCtx.adminEmail || "info@arkmed.az",
          fullName: "ArkMED Super Admin",
          eventType: "application_info_requested",
          ...reqMeta,
          metadata: { applicationId: appId, applicantEmail: appRow.email },
        });
        return jsonResponse(req, { state: await getFullNetworkState(stateAuth) });
      }

      if (body.action === "reject") {
        const { data: updatedReq } = await supabase
          .from("review_deletion_requests")
          .update({
            status: "rejected",
            admin_note: String(body.adminNote || "").trim(),
            reviewed_at: now,
          })
          .eq("id", reqId)
          .select("*")
          .single();
        await logAuthEvent({
          actorType: "super_admin",
          actorId: "super-admin",
          email: "admin@arkmed.az",
          fullName: "ArkMed Super Admin",
          eventType: "review_deletion_rejected",
          ...reqMeta,
          metadata: {
            requestId: reqId,
            reviewId: reqRow.review_id,
            partnerId: reqRow.partner_id,
          },
        });
        return jsonResponse(req, {
          request: mapReviewDeletionReq(updatedReq),
          state: await getFullNetworkState(stateAuth),
        });
      }

      return jsonResponse(req, { error: "Unknown action" }, 400);
    }

    /* -------------------- SITE-WIDE FORM SUBMISSIONS (RFQ, SUPPLIER, CONSULTING, FAQ) -------------------- */
    if (routePath === "/api/site/submissions" && method === "POST") {
      const body = await req.json().catch(() => ({}));
      const ALLOWED_CATS = [
        "procurement_rfq",
        "procurement_supplier",
        "consulting_marketing",
        "faq_question",
      ];
      const category = String(body.category || "").trim();
      if (!ALLOWED_CATS.includes(category)) {
        return jsonResponse(req, { error: "Invalid submission category." }, 400);
      }

      const organization = String(body.organization || "").trim();
      const contactName = String(body.contactName || "").trim();
      const email = normalizeEmail(body.email || "");
      const phone = String(body.phone || "").trim();
      const roleOrTopic = String(body.roleOrTopic || "").trim();
      const message = String(body.message || "").trim();
      const source = String(body.source || category).trim();
      const metadata =
        body.metadata && typeof body.metadata === "object" ? body.metadata : {};

      if (!message) {
        return jsonResponse(req, { error: "Message or details are required." }, 400);
      }
      if (category !== "faq_question" && !email) {
        return jsonResponse(req, { error: "Email address is required." }, 400);
      }

      const prefixMap: Record<string, string> = {
        procurement_rfq: "RFQ",
        procurement_supplier: "SUP",
        consulting_marketing: "CON",
        faq_question: "FAQ",
      };
      const id = `${prefixMap[category] || "SUB"}-${Math.floor(
        10000 + Math.random() * 90000
      )}`;
      const now = new Date().toISOString();

      const { data: created, error: subErr } = await supabase
        .from("site_submissions")
        .insert({
          id,
          category,
          source,
          organization,
          contact_name: contactName || organization || "Website Visitor",
          email,
          phone,
          role_or_topic: roleOrTopic,
          message,
          metadata,
          status: "new",
          admin_note: "",
          created_at: now,
        })
        .select("*")
        .single();
      if (subErr) return jsonResponse(req, { error: subErr.message }, 500);

      await logAuthEvent({
        actorType: "customer",
        actorId: authCtx.customerSession?.customerId || null,
        email,
        fullName: contactName || organization || "Website Visitor",
        eventType: `site_${category}_submitted`,
        ...reqMeta,
        metadata: { submissionId: id, category, organization, roleOrTopic },
      });

      return jsonResponse(
        req,
        {
          submission: mapSiteSubmission(created),
          state: await getFullNetworkState(stateAuth),
        },
        201
      );
    }

    const siteSubMatch = routePath.match(/^\/api\/site\/submissions\/([^/]+)$/);
    if (siteSubMatch) {
      if (!authCtx.isSuperAdmin) {
        return jsonResponse(
          req,
          { error: "Super Admin authorization required." },
          403
        );
      }
      const subId = decodeURIComponent(siteSubMatch[1]);
      if (method === "PATCH") {
        const body = await req.json().catch(() => ({}));
        const ALLOWED_STATUSES = ["new", "in_progress", "resolved", "archived"];
        const nextStatus = ALLOWED_STATUSES.includes(body.status)
          ? body.status
          : undefined;
        const patch: Record<string, unknown> = {
          reviewed_at: new Date().toISOString(),
        };
        if (nextStatus) patch.status = nextStatus;
        if (body.adminNote !== undefined) {
          patch.admin_note = String(body.adminNote || "").trim();
        }
        const { data: updated, error: upErr } = await supabase
          .from("site_submissions")
          .update(patch)
          .eq("id", subId)
          .select("*")
          .maybeSingle();
        if (upErr) return jsonResponse(req, { error: upErr.message }, 500);
        if (!updated) {
          return jsonResponse(req, { error: "Submission not found." }, 404);
        }
        return jsonResponse(req, {
          submission: mapSiteSubmission(updated),
          state: await getFullNetworkState(stateAuth),
        });
      }
      if (method === "DELETE") {
        await supabase.from("site_submissions").delete().eq("id", subId);
        return jsonResponse(req, { state: await getFullNetworkState(stateAuth) });
      }
    }

    /* -------------------- PUBLIC PATIENT INQUIRIES (MAIN SITE -> SUPER ADMIN) -------------------- */
    if (routePath === "/api/network/patient-inquiries" && method === "POST") {
      const body = await req.json().catch(() => ({}));
      const patientName = String(body.patientName || "").trim();
      const email = normalizeEmail(body.email);
      const phone = String(body.phone || "").trim();
      const serviceName = String(body.serviceName || "Medical Tourism").trim();
      const message = String(body.message || "").trim();
      const attachments = Array.isArray(body.attachments)
        ? body.attachments
            .slice(0, 4)
            .map((a: any) =>
              typeof a === "string"
                ? { name: a }
                : { name: String(a?.name || "document"), size: Number(a?.size || 0) }
            )
        : [];
      const source = String(body.source || "main_site").trim();

      if (!patientName || !email || !message) {
        return jsonResponse(
          req,
          { error: "Please complete your name, email, and medical inquiry details." },
          400
        );
      }

      const id = `PAT-${Math.floor(10000 + Math.random() * 90000)}`;
      const now = new Date().toISOString();
      const { data: created, error: inqErr } = await supabase
        .from("inquiries")
        .insert({
          id,
          partner_id: null,
          partner_name: serviceName,
          service_name: serviceName,
          source,
          attachments,
          customer_id: authCtx.customerSession?.customerId || null,
          patient_name: patientName,
          email,
          phone,
          message,
          status: "pending_admin",
          admin_note: "",
          created_at: now,
        })
        .select("*")
        .single();
      if (inqErr) return jsonResponse(req, { error: inqErr.message }, 500);

      await logAuthEvent({
        actorType: "customer",
        actorId: authCtx.customerSession?.customerId || null,
        email,
        fullName: patientName,
        eventType: "patient_inquiry_submitted",
        ...reqMeta,
        metadata: { inquiryId: id, serviceName, source, filesCount: attachments.length },
      });

      return jsonResponse(
        req,
        {
          inquiry: mapInquiry(created),
          state: await getFullNetworkState(stateAuth),
        },
        201
      );
    }

    /* -------------------- INQUIRIES -------------------- */
    if (routePath === "/api/network/inquiries" && method === "POST") {
      if (!authCtx.customerSession) {
        return jsonResponse(
          req,
          { error: AUTH_REQUIRED_MESSAGE, code: "CUSTOMER_AUTH_REQUIRED" },
          401
        );
      }
      const body = await req.json().catch(() => ({}));
      if (
        !body.partnerId ||
        !body.patientName?.trim() ||
        !body.email?.trim() ||
        !body.message?.trim()
      ) {
        return jsonResponse(
          req,
          { error: "Please complete all required inquiry fields." },
          400
        );
      }

      const id = `INQ-${Math.floor(1000 + Math.random() * 9000)}`;
      const now = new Date().toISOString();
      const { data: created, error: inqErr } = await supabase
        .from("inquiries")
        .insert({
          id,
          partner_id: body.partnerId,
          partner_name: body.partnerName || "",
          customer_id: authCtx.customerSession.customerId,
          patient_name: body.patientName.trim(),
          email: body.email.trim(),
          phone: body.phone?.trim() || "",
          message: body.message.trim(),
          status: "pending_admin",
          admin_note: "",
          created_at: now,
        })
        .select("*")
        .single();
      if (inqErr) return jsonResponse(req, { error: inqErr.message }, 500);

      const pts = POINT_RULES.consult.points;
      await awardPoints(authCtx.customerSession.customerId, {
        action: "consult",
        points: pts,
        partnerId: body.partnerId,
        partnerName: body.partnerName || "",
        description: `Requested consultation with ${body.partnerName || "partner"}`,
      });

      return jsonResponse(
        req,
        {
          inquiry: mapInquiry(created),
          pointsAwarded: pts,
          state: await getFullNetworkState(stateAuth),
        },
        201
      );
    }

    const inqMatch = routePath.match(/^\/api\/network\/inquiries\/([^/]+)$/);
    if (inqMatch && method === "PATCH") {
      if (!authCtx.isSuperAdmin) {
        return jsonResponse(
          req,
          { error: "Super Admin authorization required." },
          403
        );
      }
      const inqId = decodeURIComponent(inqMatch[1]);
      const body = await req.json().catch(() => ({}));
      const { data: inqRow } = await supabase
        .from("inquiries")
        .select("*")
        .eq("id", inqId)
        .maybeSingle();
      if (!inqRow) {
        return jsonResponse(req, { error: "Consultation inquiry not found." }, 404);
      }

      const now = new Date().toISOString();
      if (body.action === "approve") {
        const { data: updated } = await supabase
          .from("inquiries")
          .update({
            status: "approved",
            admin_note: String(body.adminNote || "").trim(),
            reviewed_at: now,
          })
          .eq("id", inqId)
          .select("*")
          .single();
        await logAuthEvent({
          actorType: "super_admin",
          actorId: "super-admin",
          email: "admin@arkmed.az",
          fullName: "ArkMed Super Admin",
          eventType: "inquiry_approved",
          ...reqMeta,
          metadata: {
            inquiryId: inqId,
            partnerId: inqRow.partner_id,
            partnerName: inqRow.partner_name,
          },
        });
        return jsonResponse(req, {
          inquiry: mapInquiry(updated),
          state: await getFullNetworkState(stateAuth),
        });
      }

      if (body.action === "reject") {
        const { data: updated } = await supabase
          .from("inquiries")
          .update({
            status: "rejected",
            admin_note: String(body.adminNote || "").trim(),
            reviewed_at: now,
          })
          .eq("id", inqId)
          .select("*")
          .single();
        await logAuthEvent({
          actorType: "super_admin",
          actorId: "super-admin",
          email: "admin@arkmed.az",
          fullName: "ArkMed Super Admin",
          eventType: "inquiry_rejected",
          ...reqMeta,
          metadata: {
            inquiryId: inqId,
            partnerId: inqRow.partner_id,
            partnerName: inqRow.partner_name,
          },
        });
        return jsonResponse(req, {
          inquiry: mapInquiry(updated),
          state: await getFullNetworkState(stateAuth),
        });
      }

      return jsonResponse(req, { error: "Unknown action" }, 400);
    }

    /* -------------------- IMAGE UPLOAD -> SUPABASE STORAGE -------------------- */
    if (routePath === "/api/network/upload" && method === "POST") {
      const form = await req.formData();
      const file = form.get("file");
      const slug = slugifyHandle(form.get("slug") || "draft");
      const kind =
        String(form.get("kind") || "photo")
          .toLowerCase()
          .replace(/[^a-z0-9-]/g, "") || "photo";

      if (!(file instanceof File)) {
        return jsonResponse(req, { error: "No file provided." }, 400);
      }
      const isAllowedType =
        file.type.startsWith("image/") || file.type === "application/pdf";
      if (!isAllowedType) {
        return jsonResponse(
          req,
          { error: "Only PDF, JPG, PNG, or WebP files are allowed." },
          400
        );
      }
      if (file.size > 15 * 1024 * 1024) {
        return jsonResponse(req, { error: "File must be 15 MB or smaller." }, 400);
      }

      const extMap: Record<string, string> = {
        "image/jpeg": "jpg",
        "image/jpg": "jpg",
        "image/png": "png",
        "image/webp": "webp",
        "image/gif": "gif",
        "application/pdf": "pdf",
      };
      const ext = extMap[file.type] || (file.type === "application/pdf" ? "pdf" : "jpg");
      const filename = `${kind}-${Date.now()}-${randHex(3)}.${ext}`;
      const storagePath = `${slug}/${filename}`;
      const bytes = new Uint8Array(await file.arrayBuffer());

      const { error: upErr } = await supabase.storage
        .from("partner-media")
        .upload(storagePath, bytes, {
          contentType: file.type,
          upsert: false,
        });
      if (upErr) return jsonResponse(req, { error: upErr.message }, 500);

      const { data: pub } = supabase.storage
        .from("partner-media")
        .getPublicUrl(storagePath);

      return jsonResponse(
        req,
        {
          url: pub.publicUrl,
          relativePath: `partner-media/${storagePath}`,
          slug,
          filename,
          size: bytes.length,
        },
        201
      );
    }

    return jsonResponse(req, { error: `Not found: ${method} ${routePath}` }, 404);
  } catch (err) {
    return jsonResponse(
      req,
      { error: err instanceof Error ? err.message : "Internal server error" },
      500
    );
  }
});

