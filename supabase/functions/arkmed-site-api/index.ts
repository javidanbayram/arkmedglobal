import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "@supabase/supabase-js";

const SUPABASE_URL = Deno.env.get("SUPABASE_URL") || "";
const SUPABASE_SERVICE_ROLE_KEY =
  Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") || "";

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
const ALLOWED_CATEGORIES = [
  "procurement_rfq",
  "procurement_supplier",
  "consulting_marketing",
  "faq_question",
];
const ALLOWED_STATUSES = ["new", "in_progress", "resolved", "archived"];

const enc = new TextEncoder();
const dec = new TextDecoder();

function bytesToHex(bytes: Uint8Array): string {
  return Array.from(bytes)
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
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
  const customerTok =
    req.headers.get("x-arkmed-customer-token") ||
    cookies["arkmed_customer_session"] ||
    null;

  const [adminSess, customerSess] = await Promise.all([
    verifySessionToken(adminTok),
    verifySessionToken(customerTok),
  ]);

  return {
    isSuperAdmin: Boolean(adminSess && adminSess.role === "super_admin"),
    customerId:
      customerSess && customerSess.role === "customer" && customerSess.customerId
        ? String(customerSess.customerId)
        : null,
  };
}

function normalizeEmail(email: unknown): string {
  return String(email || "")
    .trim()
    .toLowerCase();
}

function randHex(bytes = 3): string {
  return bytesToHex(crypto.getRandomValues(new Uint8Array(bytes)));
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

function jsonResponse(req: Request, body: unknown, status = 200): Response {
  const headers = corsHeaders(req);
  headers.set("Content-Type", "application/json; charset=utf-8");
  headers.set("Cache-Control", "no-store");
  return new Response(JSON.stringify(body), { status, headers });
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

async function listAllSubmissions() {
  const { data } = await supabase
    .from("site_submissions")
    .select("*")
    .order("created_at", { ascending: false });
  return (data || []).map(mapSiteSubmission);
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { status: 204, headers: corsHeaders(req) });
  }

  try {
    const url = new URL(req.url);
    let routePath = url.pathname
      .replace(/^\/functions\/v1\/arkmed-site-api/, "")
      .replace(/^\/arkmed-site-api/, "");
    if (!routePath.startsWith("/")) routePath = `/${routePath}`;
    routePath = routePath.replace(/\/+$/, "") || "/";

    const method = req.method.toUpperCase();
    const auth = await getAuthContext(req);
    const reqMeta = getReqMeta(req);

    if (
      (routePath === "/" || routePath === "/api/site/submissions") &&
      method === "GET"
    ) {
      if (!auth.isSuperAdmin) {
        return jsonResponse(req, { siteSubmissions: [] }, 200);
      }
      const siteSubmissions = await listAllSubmissions();
      return jsonResponse(req, { siteSubmissions }, 200);
    }

    if (
      (routePath === "/" || routePath === "/api/site/submissions") &&
      method === "POST"
    ) {
      const body = await req.json().catch(() => ({}));
      const category = String(body.category || "").trim();
      if (!ALLOWED_CATEGORIES.includes(category)) {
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
        return jsonResponse(
          req,
          { error: "Message or project details are required." },
          400
        );
      }
      if (category !== "faq_question" && !email) {
        return jsonResponse(
          req,
          { error: "Email address is required." },
          400
        );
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

      const { data: created, error: insErr } = await supabase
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

      if (insErr) return jsonResponse(req, { error: insErr.message }, 500);

      try {
        await supabase.from("auth_audit_logs").insert({
          id: `auth-${Date.now()}-${randHex(3)}`,
          actor_type: "customer",
          actor_id: auth.customerId,
          email,
          full_name: contactName || organization || "Website Visitor",
          event_type: `site_${category}_submitted`,
          ip_address: reqMeta.ipAddress,
          user_agent: reqMeta.userAgent,
          metadata: { submissionId: id, category, organization, roleOrTopic },
          created_at: now,
        });
      } catch {
        // Non-fatal
      }

      return jsonResponse(
        req,
        {
          submission: mapSiteSubmission(created),
          siteSubmissions: auth.isSuperAdmin ? await listAllSubmissions() : undefined,
        },
        201
      );
    }

    const match = routePath.match(/^\/api\/site\/submissions\/([^/]+)$/);
    if (match) {
      if (!auth.isSuperAdmin) {
        return jsonResponse(
          req,
          { error: "Super Admin authorization required." },
          403
        );
      }
      const subId = decodeURIComponent(match[1]);

      if (method === "PATCH") {
        const body = await req.json().catch(() => ({}));
        const patch: Record<string, unknown> = {
          reviewed_at: new Date().toISOString(),
        };
        if (ALLOWED_STATUSES.includes(body.status)) {
          patch.status = body.status;
        }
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
          siteSubmissions: await listAllSubmissions(),
        });
      }

      if (method === "DELETE") {
        await supabase.from("site_submissions").delete().eq("id", subId);
        return jsonResponse(req, {
          deleted: true,
          siteSubmissions: await listAllSubmissions(),
        });
      }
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

