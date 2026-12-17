"use client";

import { useEffect, useSyncExternalStore } from "react";
import { slugifyHandle } from "./networkSlugs";
import {
  COUNTRIES,
  COVER_THEMES,
  SEED_APPLICATIONS,
  SEED_PARTNERS,
  SPECIALTIES,
} from "./seedData";
import {
  AUTH_REQUIRED_MESSAGE,
  POINT_RULES,
  SEED_CUSTOMERS,
} from "./gamification";

export {
  AUTH_REQUIRED_MESSAGE,
  COUNTRIES,
  COVER_THEMES,
  POINT_RULES,
  SPECIALTIES,
  slugifyHandle,
};

const STATIC_DB_KEY = "arkmed_network_static_db_v3";
const STATIC_AUTH_KEY = "arkmed_network_static_auth_v2";
const PREFS_KEY = "arkmed_network_prefs_v1";
const PING_KEY = "arkmed_network_sync_ping";
const STATIC_ADMIN_PASSCODE = "arkmed2026";
const STATIC_DEMO_PARTNER_PWD = "partner2026";
const STATIC_DEMO_CUSTOMER_PWD = "customer2026";

const listeners = new Set();

const DEFAULT_PREFS = {
  likedIds: [],
  followedIds: [],
  bookmarkedIds: [],
  helpfulReviewIds: [],
};

const DEFAULT_AUTH = {
  isSuperAdmin: false,
  partnerId: null,
  partnerEmail: null,
  customerId: null,
  customerEmail: null,
};

function normalizeEmail(email) {
  return String(email || "")
    .trim()
    .toLowerCase();
}

function parseOptionalRate(val) {
  if (val === null || val === undefined || val === "") return null;
  const num = Number(val);
  if (!Number.isFinite(num)) return null;
  return Math.max(0, Math.min(100, Number(num.toFixed(2))));
}

function readPrefs() {
  if (typeof window === "undefined") return DEFAULT_PREFS;
  try {
    const raw = window.localStorage.getItem(PREFS_KEY);
    if (!raw) return DEFAULT_PREFS;
    return { ...DEFAULT_PREFS, ...JSON.parse(raw) };
  } catch {
    return DEFAULT_PREFS;
  }
}

function writePrefs(prefs) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(PREFS_KEY, JSON.stringify(prefs));
  } catch {}
}

function readStaticAuth() {
  if (typeof window === "undefined") return DEFAULT_AUTH;
  try {
    const raw = window.localStorage.getItem(STATIC_AUTH_KEY);
    if (!raw) return DEFAULT_AUTH;
    return { ...DEFAULT_AUTH, ...JSON.parse(raw) };
  } catch {
    return DEFAULT_AUTH;
  }
}

function writeStaticAuth(auth) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(
      STATIC_AUTH_KEY,
      JSON.stringify({ ...DEFAULT_AUTH, ...auth })
    );
  } catch {}
}

function buildInitialStaticAccounts() {
  const accounts = {};
  for (const p of SEED_PARTNERS) {
    accounts[normalizeEmail(p.email)] = {
      id: `acc-${p.id}`,
      partnerId: p.id,
      email: normalizeEmail(p.email),
      password: STATIC_DEMO_PARTNER_PWD,
      createdAt: p.approvedAt || new Date().toISOString(),
      lastLoginAt: null,
    };
  }
  return accounts;
}

function buildInitialStaticCustomers() {
  const out = {};
  for (const c of SEED_CUSTOMERS) {
    out[c.id] = {
      id: c.id,
      name: c.name,
      email: normalizeEmail(c.email),
      password: STATIC_DEMO_CUSTOMER_PWD,
      phone: c.phone || "",
      country: c.country || "Azerbaijan",
      city: c.city || "Baku",
      bio: c.bio || "",
      points: c.points || 10,
      createdAt: c.createdAt || new Date().toISOString(),
      lastLoginAt: null,
      followedIds: [...(c.followedIds || [])],
      likedIds: [...(c.likedIds || [])],
      savedIds: [...(c.savedIds || [])],
      seedConsults: c.consultsCount || 0,
      seedReviews: c.reviewsCount || 0,
      pointEvents: [
        {
          id: `pts-${c.id}-welcome`,
          action: "signup",
          points: POINT_RULES.signup.points,
          description: "Joined ArkMed Customer Network",
          createdAt: c.createdAt || new Date().toISOString(),
        },
      ],
    };
  }
  return out;
}

function computeStaticLeaderboard(db) {
  const customers = Object.values(db.customers || {});
  const inqCountByCust = {};
  for (const inq of db.inquiries || []) {
    if (inq.customerId) {
      inqCountByCust[inq.customerId] =
        (inqCountByCust[inq.customerId] || 0) + 1;
    }
  }
  const revCountByCust = {};
  for (const p of db.partners || []) {
    for (const r of p.reviews || []) {
      if (r.customerId) {
        revCountByCust[r.customerId] =
          (revCountByCust[r.customerId] || 0) + 1;
      }
    }
  }
  return customers
    .slice()
    .sort((a, b) => (b.points || 0) - (a.points || 0))
    .map((c, idx) => ({
      rank: idx + 1,
      id: c.id,
      name: c.name,
      country: c.country || "Azerbaijan",
      city: c.city || "Baku",
      points: Number(c.points || 0),
      followsCount: (c.followedIds || []).length,
      likesCount: (c.likedIds || []).length,
      savesCount: (c.savedIds || []).length,
      consultsCount: (inqCountByCust[c.id] || 0) + (c.seedConsults || 0),
      reviewsCount: (revCountByCust[c.id] || 0) + (c.seedReviews || 0),
    }));
}

function readStaticDb() {
  const defaultDb = {
    partners: SEED_PARTNERS,
    applications: SEED_APPLICATIONS.map((a) => ({
      ...a,
      _staticPassword: STATIC_DEMO_PARTNER_PWD,
    })),
    inquiries: [],
    updateRequests: [],
    partnerAccounts: buildInitialStaticAccounts(),
    customers: buildInitialStaticCustomers(),
  };
  if (typeof window === "undefined") return defaultDb;
  try {
    const raw = window.localStorage.getItem(STATIC_DB_KEY);
    if (!raw) return defaultDb;
    const parsed = JSON.parse(raw);
    return {
      partners: parsed.partners || defaultDb.partners,
      applications: parsed.applications || defaultDb.applications,
      inquiries: parsed.inquiries || [],
      updateRequests: parsed.updateRequests || [],
      partnerAccounts: parsed.partnerAccounts || defaultDb.partnerAccounts,
      customers: parsed.customers || defaultDb.customers,
    };
  } catch {
    return defaultDb;
  }
}

function writeStaticDb(data) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(
      STATIC_DB_KEY,
      JSON.stringify({
        partners: data.partners || [],
        applications: data.applications || [],
        inquiries: data.inquiries || [],
        updateRequests: data.updateRequests || [],
        partnerAccounts: data.partnerAccounts || {},
        customers: data.customers || {},
      })
    );
  } catch {}
}

function buildPublicStaticState(db, auth) {
  const isSuperAdmin = Boolean(auth?.isSuperAdmin);
  const partnerId = auth?.partnerId || null;
  const customerId = auth?.customerId || null;
  const partners = (db.partners || []).map((p) => {
    const canSeeCommercial = isSuperAdmin || (partnerId && p.id === partnerId);
    if (canSeeCommercial) return p;
    const copy = { ...p };
    delete copy.commissionRate;
    delete copy.clientDiscountRate;
    delete copy.outreachNotes;
    return copy;
  });
  const leaderboard = computeStaticLeaderboard(db);
  const rawCustomer = customerId ? db.customers?.[customerId] : null;
  const rankEntry = rawCustomer
    ? leaderboard.find((l) => l.id === rawCustomer.id)
    : null;
  const customer = rawCustomer
    ? {
        id: rawCustomer.id,
        name: rawCustomer.name,
        email: rawCustomer.email,
        phone: rawCustomer.phone || "",
        country: rawCustomer.country || "Azerbaijan",
        city: rawCustomer.city || "Baku",
        bio: rawCustomer.bio || "",
        points: Number(rawCustomer.points || 0),
        rank: rankEntry?.rank || leaderboard.length,
        createdAt: rawCustomer.createdAt,
        lastLoginAt: rawCustomer.lastLoginAt || null,
      }
    : null;
  const customerInteractions = rawCustomer
    ? {
        followedIds: rawCustomer.followedIds || [],
        likedIds: rawCustomer.likedIds || [],
        savedIds: rawCustomer.savedIds || [],
      }
    : { followedIds: [], likedIds: [], savedIds: [] };

  return {
    partners,
    applications: isSuperAdmin
      ? (db.applications || []).map((a) => {
          const clean = { ...a };
          delete clean._staticPassword;
          return clean;
        })
      : [],
    inquiries: isSuperAdmin ? db.inquiries || [] : [],
    updateRequests: isSuperAdmin
      ? db.updateRequests || []
      : partnerId
      ? (db.updateRequests || []).filter((r) => r.partnerId === partnerId)
      : [],
    leaderboard,
    customer,
    customerInteractions,
    auth: {
      isSuperAdmin,
      partnerId,
      partnerEmail: auth?.partnerEmail || null,
      customerId: customer?.id || null,
      customerEmail: customer?.email || null,
    },
  };
}

const INITIAL_SERVER_SNAPSHOT = {
  partners: SEED_PARTNERS.map((p) => {
    const copy = { ...p };
    delete copy.commissionRate;
    delete copy.clientDiscountRate;
    delete copy.outreachNotes;
    return copy;
  }),
  applications: [],
  inquiries: [],
  updateRequests: [],
  leaderboard: SEED_CUSTOMERS.map((c, idx) => ({
    rank: idx + 1,
    id: c.id,
    name: c.name,
    country: c.country,
    city: c.city,
    points: c.points,
    followsCount: c.followsCount,
    likesCount: c.likesCount,
    savesCount: c.savesCount,
    consultsCount: c.consultsCount,
    reviewsCount: c.reviewsCount,
  })),
  customer: null,
  customerInteractions: { followedIds: [], likedIds: [], savedIds: [] },
  auth: DEFAULT_AUTH,
  storageMeta: {
    mode: "server",
    databaseFile: "database/arkmed.sqlite",
    uploadsDir: "public/uploads/network/<partner-slug>/",
  },
  userInteractions: DEFAULT_PREFS,
  hydrated: false,
};

let clientState = INITIAL_SERVER_SNAPSHOT;
let backendAvailable = null; // null = unknown, true = Node/SQLite API active, false = static host (GitHub Pages)
let hasFetchedInitial = false;
let inflightRefresh = null;

function notify() {
  for (const fn of listeners) fn();
}

function setServerData(serverData, mode = "server") {
  if (!serverData) return;
  const prefs = readPrefs();
  const hasCustomer = Boolean(serverData.customer?.id);
  const ci = serverData.customerInteractions || {
    followedIds: [],
    likedIds: [],
    savedIds: [],
  };
  clientState = {
    partners: serverData.partners || [],
    applications: serverData.applications || [],
    inquiries: serverData.inquiries || [],
    updateRequests: serverData.updateRequests || [],
    leaderboard: serverData.leaderboard || clientState.leaderboard || [],
    customer: serverData.customer || null,
    customerInteractions: ci,
    auth: serverData.auth || clientState.auth || DEFAULT_AUTH,
    storageMeta: serverData.storageMeta || {
      mode,
      databaseFile:
        mode === "server"
          ? "database/arkmed.sqlite"
          : "Browser Storage (Static Preview)",
      uploadsDir:
        mode === "server"
          ? "public/uploads/network/<partner-slug>/"
          : "Optimized Local Preview (connect Node server for disk folders)",
    },
    userInteractions: {
      likedIds: hasCustomer ? ci.likedIds || [] : [],
      followedIds: hasCustomer ? ci.followedIds || [] : [],
      bookmarkedIds: hasCustomer ? ci.savedIds || [] : [],
      helpfulReviewIds: prefs.helpfulReviewIds || [],
    },
    hydrated: true,
  };
  notify();
}

function broadcastPing() {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(PING_KEY, String(Date.now()));
  } catch {}
}

/**
 * Fetches JSON from Next.js API routes.
 * - Returns `{ __staticFallback: true }` when running on a static host (404/405/HTML/network error).
 * - Returns `{ __apiError: true, status, error, code }` when the live backend explicitly rejected the request (400/401/403/500 JSON).
 * - Otherwise returns parsed JSON data.
 */
async function callBackendApi(url, options) {
  if (backendAvailable === false) return { __staticFallback: true };
  try {
    const res = await fetch(url, { credentials: "same-origin", ...options });
    const ct = res.headers.get("content-type") || "";
    const isJson = ct.includes("application/json");

    if (!isJson || res.status === 404 || res.status === 405) {
      if (!isJson || res.status === 405 || url === "/api/network") {
        backendAvailable = false;
        return { __staticFallback: true };
      }
    }

    const body = isJson ? await res.json().catch(() => ({})) : {};
    if (!res.ok) {
      if (res.status === 404 && !isJson) {
        backendAvailable = false;
        return { __staticFallback: true };
      }
      backendAvailable = true;
      return {
        __apiError: true,
        status: res.status,
        error: body.error || `Request failed (${res.status})`,
        code: body.code || null,
      };
    }

    backendAvailable = true;
    return body;
  } catch {
    backendAvailable = false;
    return { __staticFallback: true };
  }
}

export async function refreshNetworkStore() {
  if (typeof window === "undefined") return clientState;
  if (inflightRefresh) return inflightRefresh;
  inflightRefresh = (async () => {
    const data = await callBackendApi("/api/network", { cache: "no-store" });
    if (data && !data.__staticFallback && !data.__apiError && Array.isArray(data.partners)) {
      setServerData(data, "server");
    } else if (data?.__staticFallback) {
      const local = readStaticDb();
      const auth = readStaticAuth();
      setServerData(buildPublicStaticState(local, auth), "static");
    }
    inflightRefresh = null;
    return clientState;
  })();
  return inflightRefresh;
}

function subscribe(callback) {
  listeners.add(callback);
  if (typeof window !== "undefined") {
    const onStorage = (e) => {
      if (
        e.key === PING_KEY ||
        e.key === STATIC_DB_KEY ||
        e.key === STATIC_AUTH_KEY
      ) {
        if (backendAvailable === false) {
          setServerData(
            buildPublicStaticState(readStaticDb(), readStaticAuth()),
            "static"
          );
        } else {
          refreshNetworkStore();
        }
      } else if (e.key === PREFS_KEY) {
        clientState = { ...clientState, userInteractions: readPrefs() };
        notify();
      }
    };
    window.addEventListener("storage", onStorage);
    return () => {
      listeners.delete(callback);
      window.removeEventListener("storage", onStorage);
    };
  }
  return () => {
    listeners.delete(callback);
  };
}

function getSnapshot() {
  return clientState;
}

function getServerSnapshot() {
  return INITIAL_SERVER_SNAPSHOT;
}

export function useNetworkStore() {
  const snapshot = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );

  useEffect(() => {
    if (!hasFetchedInitial) {
      hasFetchedInitial = true;
      refreshNetworkStore();
    }
  }, []);

  return snapshot;
}

/* -------------------------------------------------------------------------- */
/*  Helpers                                                                    */
/* -------------------------------------------------------------------------- */

export function getCountryFlag(countryName) {
  const match = COUNTRIES.find(
    (c) => c.name.toLowerCase() === (countryName || "").trim().toLowerCase()
  );
  return match ? match.flag : "🌍";
}

export function getPartnerRating(partner) {
  const list = partner?.reviews || [];
  if (list.length === 0) return { avg: 5.0, count: 0 };
  const sum = list.reduce((acc, r) => acc + Number(r.rating || 0), 0);
  return {
    avg: Number((sum / list.length).toFixed(1)),
    count: list.length,
  };
}

export function getInitials(name = "") {
  const cleaned = name
    .replace(/^(prof\.|dr\.|md)\s*/gi, "")
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (cleaned.length === 0) return "AM";
  if (cleaned.length === 1) return cleaned[0].slice(0, 2).toUpperCase();
  return (cleaned[0][0] + cleaned[1][0]).toUpperCase();
}

export function findPartnerBySlug(partners = [], slugOrId = "") {
  const target = decodeURIComponent(String(slugOrId || ""))
    .trim()
    .toLowerCase();
  if (!target) return null;
  return (
    partners.find(
      (p) =>
        (p.slug && p.slug.toLowerCase() === target) ||
        (p.id && p.id.toLowerCase() === target)
    ) || null
  );
}

function ensureUniqueLocalSlug(
  desired,
  partners = [],
  applications = [],
  ignoreId = null
) {
  const base = slugifyHandle(desired);
  const taken = new Set(
    [...partners, ...applications]
      .filter((x) => x.id !== ignoreId && x.slug)
      .map((x) => x.slug.toLowerCase())
  );
  if (!taken.has(base)) return base;
  let counter = 2;
  while (taken.has(`${base}${counter}`)) counter += 1;
  return `${base}${counter}`;
}

/* -------------------------------------------------------------------------- */
/*  Image Upload: Backend Folder (Node server) -> Compressed Fallback (Static) */
/* -------------------------------------------------------------------------- */

export function compressImageFile(file, maxSize = 640, quality = 0.78) {
  return new Promise((resolve, reject) => {
    if (!file || !file.type.startsWith("image/")) {
      reject(new Error("Please upload a valid image file."));
      return;
    }
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Could not read file."));
    reader.onload = () => {
      const img = new window.Image();
      img.onerror = () => reject(new Error("Invalid image data."));
      img.onload = () => {
        const scale = Math.min(1, maxSize / Math.max(img.width, img.height));
        const w = Math.max(1, Math.round(img.width * scale));
        const h = Math.max(1, Math.round(img.height * scale));
        const canvas = document.createElement("canvas");
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, w, h);
        resolve(canvas.toDataURL("image/jpeg", quality));
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

export async function uploadPartnerImage(file, slug, kind = "photo") {
  if (!file || !file.type.startsWith("image/")) {
    throw new Error("Please select a valid image file (JPG, PNG, WebP).");
  }

  if (backendAvailable !== false) {
    try {
      const form = new FormData();
      form.append("file", file);
      form.append("slug", slugifyHandle(slug || "draft"));
      form.append("kind", kind);

      const res = await fetch("/api/network/upload", {
        method: "POST",
        body: form,
      });
      const ct = res.headers.get("content-type") || "";
      if (res.ok && ct.includes("application/json")) {
        backendAvailable = true;
        const data = await res.json();
        return data.url;
      }
      if (
        res.status === 404 ||
        res.status === 405 ||
        !ct.includes("application/json")
      ) {
        backendAvailable = false;
      }
    } catch {
      backendAvailable = false;
    }
  }

  const maxDim = kind === "avatar" ? 420 : kind === "cover" ? 840 : 720;
  return await compressImageFile(file, maxDim, 0.76);
}

/* -------------------------------------------------------------------------- */
/*  Static Helper                                                             */
/* -------------------------------------------------------------------------- */

function updateLocalStatic(updater) {
  const current = readStaticDb();
  const next = updater(current);
  writeStaticDb(next);
  const auth = readStaticAuth();
  setServerData(buildPublicStaticState(next, auth), "static");
  broadcastPing();
  return next;
}

/* -------------------------------------------------------------------------- */
/*  Super Admin Session Auth                                                  */
/* -------------------------------------------------------------------------- */

export async function loginSuperAdmin(passcode, { demoQuick = false } = {}) {
  const data = await callBackendApi("/api/admin/session", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ passcode, demoQuick }),
  });

  if (data?.__apiError) {
    throw new Error(data.error);
  }
  if (!data?.__staticFallback) {
    await refreshNetworkStore();
    broadcastPing();
    return { authenticated: true };
  }

  // Static fallback
  if (
    !demoQuick &&
    String(passcode || "")
      .trim()
      .toLowerCase() !== STATIC_ADMIN_PASSCODE
  ) {
    throw new Error("Incorrect Super Admin passcode. Try arkmed2026.");
  }
  const auth = { ...readStaticAuth(), isSuperAdmin: true };
  writeStaticAuth(auth);
  setServerData(buildPublicStaticState(readStaticDb(), auth), "static");
  broadcastPing();
  return { authenticated: true };
}

export async function logoutSuperAdmin() {
  const data = await callBackendApi("/api/admin/session", { method: "DELETE" });
  if (!data?.__staticFallback) {
    await refreshNetworkStore();
    broadcastPing();
    return;
  }
  const auth = { ...readStaticAuth(), isSuperAdmin: false };
  writeStaticAuth(auth);
  setServerData(buildPublicStaticState(readStaticDb(), auth), "static");
  broadcastPing();
}

/* -------------------------------------------------------------------------- */
/*  Partner Portal Authentication & 1-to-1 Session                            */
/* -------------------------------------------------------------------------- */

export async function loginPartner(email, password) {
  const data = await callBackendApi("/api/partner/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });

  if (data?.__apiError) {
    const err = new Error(data.error);
    err.code = data.code;
    throw err;
  }

  if (!data?.__staticFallback && data?.partner) {
    await refreshNetworkStore();
    broadcastPing();
    return data;
  }

  // Static fallback authentication
  const normEmail = normalizeEmail(email);
  const db = readStaticDb();
  const acc = db.partnerAccounts?.[normEmail];
  if (acc) {
    if (acc.password !== String(password || "")) {
      throw new Error("Invalid email or password.");
    }
    const partner = (db.partners || []).find((p) => p.id === acc.partnerId);
    if (!partner) {
      throw new Error("Linked partner profile no longer exists.");
    }
    acc.lastLoginAt = new Date().toISOString();
    writeStaticDb(db);
    const auth = {
      ...readStaticAuth(),
      partnerId: partner.id,
      partnerEmail: normEmail,
    };
    writeStaticAuth(auth);
    setServerData(buildPublicStaticState(db, auth), "static");
    broadcastPing();
    return {
      authenticated: true,
      partner,
      account: { id: acc.id, email: acc.email, lastLoginAt: acc.lastLoginAt },
      updateRequests: (db.updateRequests || []).filter(
        (r) => r.partnerId === partner.id
      ),
      inquiries: (db.inquiries || []).filter((i) => i.partnerId === partner.id),
    };
  }

  const appMatch = (db.applications || []).find(
    (a) => normalizeEmail(a.email) === normEmail
  );
  if (appMatch) {
    if (
      appMatch._staticPassword &&
      appMatch._staticPassword !== String(password || "")
    ) {
      throw new Error("Invalid email or password.");
    }
    if (appMatch.status === "pending") {
      const err = new Error(
        "Your ArkMed Network registration is currently pending Super Admin approval. Once approved, you can sign in here with these exact credentials."
      );
      err.code = "PENDING";
      throw err;
    }
    if (appMatch.status === "rejected") {
      const err = new Error(
        "Your partner application was not approved. Please contact ArkMed support for details."
      );
      err.code = "REJECTED";
      throw err;
    }
  }

  throw new Error("Invalid email or password.");
}

export async function logoutPartner() {
  const data = await callBackendApi("/api/partner/logout", { method: "POST" });
  if (!data?.__staticFallback) {
    await refreshNetworkStore();
    broadcastPing();
    return;
  }
  const auth = { ...readStaticAuth(), partnerId: null, partnerEmail: null };
  writeStaticAuth(auth);
  setServerData(buildPublicStaticState(readStaticDb(), auth), "static");
  broadcastPing();
}

export async function fetchPartnerPortalMe() {
  const data = await callBackendApi("/api/partner/me", { cache: "no-store" });
  if (data?.__apiError) {
    return { authenticated: false };
  }
  if (!data?.__staticFallback && data?.authenticated) {
    return data;
  }
  if (!data?.__staticFallback) {
    return { authenticated: false };
  }

  // Static fallback
  const auth = readStaticAuth();
  if (!auth.partnerId) return { authenticated: false };
  const db = readStaticDb();
  const partner = (db.partners || []).find((p) => p.id === auth.partnerId);
  if (!partner) return { authenticated: false };
  const acc = db.partnerAccounts?.[normalizeEmail(auth.partnerEmail || partner.email)];
  return {
    authenticated: true,
    partner,
    account: acc
      ? { id: acc.id, email: acc.email, lastLoginAt: acc.lastLoginAt }
      : { id: `acc-${partner.id}`, email: partner.email, lastLoginAt: null },
    updateRequests: (db.updateRequests || []).filter(
      (r) => r.partnerId === partner.id
    ),
    inquiries: (db.inquiries || []).filter((i) => i.partnerId === partner.id),
  };
}

/* -------------------------------------------------------------------------- */
/*  Partner Applications & Commercial Terms                                   */
/* -------------------------------------------------------------------------- */

export async function submitPartnerApplication(payload) {
  const data = await callBackendApi("/api/network/applications", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (data?.__apiError) {
    throw new Error(data.error);
  }
  if (data?.application) {
    if (data.state) setServerData(data.state, "server");
    broadcastPing();
    return data.application;
  }

  // Static fallback
  const normEmail = normalizeEmail(payload.email);
  if (!payload.password || String(payload.password).length < 6) {
    throw new Error(
      "Please choose a Partner Portal password of at least 6 characters."
    );
  }
  if (!payload.privacyAccepted || !String(payload.agreementSignature || "").trim()) {
    throw new Error(
      "Please accept the Privacy Policy & Partner Agreement and enter your signature."
    );
  }

  const currentDb = readStaticDb();
  if (currentDb.partnerAccounts?.[normEmail]) {
    throw new Error(
      "An approved partner account with this email already exists. Please log in at the Partner Portal."
    );
  }
  if (
    (currentDb.applications || []).some(
      (a) => normalizeEmail(a.email) === normEmail && a.status === "pending"
    )
  ) {
    throw new Error(
      "A pending application with this email is already awaiting Super Admin review."
    );
  }

  let created = null;
  updateLocalStatic((db) => {
    const id = `APP-${Math.floor(1000 + Math.random() * 9000)}`;
    const slug = ensureUniqueLocalSlug(
      payload.slug || payload.name,
      db.partners,
      db.applications
    );
    const theme = COVER_THEMES[db.applications.length % COVER_THEMES.length];
    const now = new Date().toISOString();
    created = {
      id,
      slug,
      status: "pending",
      submittedAt: now,
      type: payload.type || "doctor",
      name: payload.name.trim(),
      title:
        payload.title?.trim() ||
        (payload.type === "doctor"
          ? `${payload.specialty} Specialist`
          : payload.type === "hospital"
          ? "Partner Hospital"
          : "Medical Clinic"),
      specialty: payload.specialty || SPECIALTIES[0],
      expertise:
        Array.isArray(payload.expertise) && payload.expertise.length > 0
          ? payload.expertise
          : [payload.specialty || SPECIALTIES[0]],
      experienceYears: Number(payload.experienceYears) || 5,
      bedsCount: payload.bedsCount ? Number(payload.bedsCount) : undefined,
      specialistsCount: payload.specialistsCount
        ? Number(payload.specialistsCount)
        : undefined,
      country: payload.country || "Azerbaijan",
      city: payload.city?.trim() || "Baku",
      address: payload.address?.trim() || "",
      email: normEmail,
      phone: payload.phone.trim(),
      website: payload.website?.trim() || "",
      languages:
        Array.isArray(payload.languages) && payload.languages.length > 0
          ? payload.languages
          : ["English"],
      accreditation: payload.accreditation?.trim() || "ArkMed Verified Applicant",
      licenseNumber: payload.licenseNumber?.trim() || "",
      consultationFee: payload.consultationFee?.trim() || "Free 1st Review",
      responseTime: payload.responseTime?.trim() || "~2 hrs",
      bio: payload.bio?.trim() || "",
      avatar: payload.avatar || "",
      coverImage: payload.coverImage || "",
      gallery: Array.isArray(payload.gallery) ? payload.gallery : [],
      coverTheme: payload.coverTheme || theme,
      adminNote: "",
      hasAccountCredentials: true,
      _staticPassword: String(payload.password),
      commissionRate: null,
      clientDiscountRate: null,
      outreachNotes: "",
      privacyAccepted: true,
      privacyAcceptedAt: now,
      agreementSignature: String(payload.agreementSignature || "").trim(),
      uploadFolder: `public/uploads/network/${slug}`,
    };
    return { ...db, applications: [created, ...db.applications] };
  });
  return created;
}

export async function saveApplicationCommercialTerms(
  appId,
  { commissionRate, clientDiscountRate, outreachNotes }
) {
  const data = await callBackendApi(
    `/api/network/applications/${encodeURIComponent(appId)}`,
    {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: "update_commercial",
        commissionRate,
        clientDiscountRate,
        outreachNotes,
      }),
    }
  );
  if (data?.__apiError) throw new Error(data.error);
  if (data?.state) {
    setServerData(data.state, "server");
    broadcastPing();
    return data.application;
  }

  updateLocalStatic((db) => ({
    ...db,
    applications: db.applications.map((a) =>
      a.id === appId
        ? {
            ...a,
            commissionRate: parseOptionalRate(commissionRate),
            clientDiscountRate: parseOptionalRate(clientDiscountRate),
            outreachNotes: String(outreachNotes || ""),
          }
        : a
    ),
  }));
}

export async function approveApplication(appId, options = {}) {
  const data = await callBackendApi(
    `/api/network/applications/${encodeURIComponent(appId)}`,
    {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "approve", ...options }),
    }
  );
  if (data?.__apiError) throw new Error(data.error);
  if (data?.partner) {
    if (data.state) setServerData(data.state, "server");
    broadcastPing();
    return data.partner;
  }

  let created = null;
  updateLocalStatic((db) => {
    const target = db.applications.find((a) => a.id === appId);
    if (!target) return db;
    const finalSlug = ensureUniqueLocalSlug(
      options.slug || target.slug || target.name,
      db.partners,
      [],
      target.id
    );
    const partnerId = `ptr-${Date.now()}`;
    const defaultBadge =
      target.type === "hospital"
        ? "JCI Accredited"
        : target.type === "clinic"
        ? "Verified Clinic"
        : "Board Certified";
    const comm =
      options.commissionRate !== undefined
        ? parseOptionalRate(options.commissionRate)
        : target.commissionRate ?? null;
    const disc =
      options.clientDiscountRate !== undefined
        ? parseOptionalRate(options.clientDiscountRate)
        : target.clientDiscountRate ?? null;
    const notes =
      options.outreachNotes !== undefined
        ? String(options.outreachNotes || "")
        : target.outreachNotes || "";
    const now = new Date().toISOString();

    created = {
      ...target,
      id: partnerId,
      slug: finalSlug,
      applicationId: target.id,
      verifiedBadge: options.verifiedBadge || defaultBadge,
      featured: options.featured ?? true,
      active: true,
      likes: 1,
      followers: 1,
      commissionRate: comm,
      clientDiscountRate: disc,
      outreachNotes: notes,
      approvedAt: now,
      uploadFolder: `public/uploads/network/${finalSlug}`,
      reviews: [],
    };
    delete created._staticPassword;

    const normEmail = normalizeEmail(target.email);
    const partnerAccounts = {
      ...(db.partnerAccounts || {}),
      [normEmail]: {
        id: `acc-${partnerId}`,
        partnerId,
        email: normEmail,
        password: target._staticPassword || STATIC_DEMO_PARTNER_PWD,
        createdAt: now,
        lastLoginAt: null,
      },
    };

    return {
      ...db,
      partnerAccounts,
      partners: [created, ...db.partners],
      applications: db.applications.map((a) =>
        a.id === appId
          ? {
              ...a,
              slug: finalSlug,
              status: "approved",
              reviewedAt: now,
              adminNote: options.adminNote ?? a.adminNote,
              commissionRate: comm,
              clientDiscountRate: disc,
              outreachNotes: notes,
              partnerId,
            }
          : a
      ),
    };
  });
  return created;
}

export async function rejectApplication(appId, adminNote = "") {
  const data = await callBackendApi(
    `/api/network/applications/${encodeURIComponent(appId)}`,
    {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "reject", adminNote }),
    }
  );
  if (data?.__apiError) throw new Error(data.error);
  if (data?.state) {
    setServerData(data.state, "server");
    broadcastPing();
    return;
  }
  updateLocalStatic((db) => ({
    ...db,
    applications: db.applications.map((a) =>
      a.id === appId
        ? {
            ...a,
            status: "rejected",
            reviewedAt: new Date().toISOString(),
            adminNote,
          }
        : a
    ),
  }));
}

export async function restoreApplication(appId) {
  const data = await callBackendApi(
    `/api/network/applications/${encodeURIComponent(appId)}`,
    {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "restore" }),
    }
  );
  if (data?.__apiError) throw new Error(data.error);
  if (data?.state) {
    setServerData(data.state, "server");
    broadcastPing();
    return;
  }
  updateLocalStatic((db) => ({
    ...db,
    applications: db.applications.map((a) =>
      a.id === appId ? { ...a, status: "pending" } : a
    ),
  }));
}

export async function updatePartnerCommercialTerms(
  partnerId,
  { commissionRate, clientDiscountRate, outreachNotes }
) {
  const data = await callBackendApi(
    `/api/network/partners/${encodeURIComponent(partnerId)}`,
    {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: "update_commercial",
        commissionRate,
        clientDiscountRate,
        outreachNotes,
      }),
    }
  );
  if (data?.__apiError) throw new Error(data.error);
  if (data?.state) {
    setServerData(data.state, "server");
    broadcastPing();
    return;
  }
  updateLocalStatic((db) => ({
    ...db,
    partners: db.partners.map((p) =>
      p.id === partnerId
        ? {
            ...p,
            commissionRate: parseOptionalRate(commissionRate),
            clientDiscountRate: parseOptionalRate(clientDiscountRate),
            outreachNotes: String(outreachNotes || ""),
          }
        : p
    ),
  }));
}

/* -------------------------------------------------------------------------- */
/*  Partner Profile Update Requests (Partner Submit -> Super Admin Approval)  */
/* -------------------------------------------------------------------------- */

const EDITABLE_KEYS = [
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

export async function submitPartnerProfileUpdate(changes, partnerNote = "") {
  const data = await callBackendApi("/api/partner/update-requests", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ changes, partnerNote }),
  });
  if (data?.__apiError) throw new Error(data.error);
  if (data?.request) {
    await refreshNetworkStore();
    broadcastPing();
    return data;
  }

  // Static fallback
  const auth = readStaticAuth();
  if (!auth.partnerId) {
    throw new Error("Please log in to your Partner Portal account first.");
  }

  let created = null;
  updateLocalStatic((db) => {
    const partner = (db.partners || []).find((p) => p.id === auth.partnerId);
    if (!partner) throw new Error("Partner profile not found.");

    const previous = {};
    const proposed = {};
    const changedFields = [];

    for (const key of EDITABLE_KEYS) {
      if (!(key in changes)) continue;
      const cur = partner[key] ?? "";
      const next = changes[key] ?? "";
      if (JSON.stringify(cur) !== JSON.stringify(next)) {
        previous[key] = cur;
        proposed[key] = next;
        changedFields.push(key);
      }
    }

    if (changedFields.length === 0) {
      throw new Error("No profile changes detected to submit.");
    }

    created = {
      id: `UPD-${Math.floor(1000 + Math.random() * 9000)}`,
      partnerId: partner.id,
      partnerSlug: partner.slug,
      partnerName: partner.name,
      partnerType: partner.type,
      previous,
      proposed,
      changedFields,
      partnerNote: String(partnerNote || "").trim(),
      status: "pending",
      adminNote: "",
      submittedAt: new Date().toISOString(),
    };

    return {
      ...db,
      updateRequests: [created, ...(db.updateRequests || [])],
    };
  });

  const portal = await fetchPartnerPortalMe();
  return { request: created, ...portal };
}

export async function approveProfileUpdateRequest(requestId, adminNote = "") {
  const data = await callBackendApi(
    `/api/network/update-requests/${encodeURIComponent(requestId)}`,
    {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "approve", adminNote }),
    }
  );
  if (data?.__apiError) throw new Error(data.error);
  if (data?.state) {
    setServerData(data.state, "server");
    broadcastPing();
    return data.request;
  }

  updateLocalStatic((db) => {
    const req = (db.updateRequests || []).find((r) => r.id === requestId);
    if (!req) return db;
    const now = new Date().toISOString();
    return {
      ...db,
      partners: db.partners.map((p) =>
        p.id === req.partnerId ? { ...p, ...(req.proposed || {}) } : p
      ),
      updateRequests: db.updateRequests.map((r) =>
        r.id === requestId
          ? {
              ...r,
              status: "approved",
              adminNote: String(adminNote || "").trim(),
              reviewedAt: now,
            }
          : r
      ),
    };
  });
}

export async function rejectProfileUpdateRequest(requestId, adminNote = "") {
  const data = await callBackendApi(
    `/api/network/update-requests/${encodeURIComponent(requestId)}`,
    {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "reject", adminNote }),
    }
  );
  if (data?.__apiError) throw new Error(data.error);
  if (data?.state) {
    setServerData(data.state, "server");
    broadcastPing();
    return data.request;
  }

  updateLocalStatic((db) => ({
    ...db,
    updateRequests: (db.updateRequests || []).map((r) =>
      r.id === requestId
        ? {
            ...r,
            status: "rejected",
            adminNote: String(adminNote || "").trim(),
            reviewedAt: new Date().toISOString(),
          }
        : r
    ),
  }));
}

/* -------------------------------------------------------------------------- */
/*  Standard Partner, Review & Inquiry Mutations                              */
/* -------------------------------------------------------------------------- */

export async function togglePartnerFeatured(partnerId) {
  const data = await callBackendApi(
    `/api/network/partners/${encodeURIComponent(partnerId)}`,
    {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "toggle_featured" }),
    }
  );
  if (data?.__apiError) throw new Error(data.error);
  if (data?.state) {
    setServerData(data.state, "server");
    broadcastPing();
    return;
  }
  updateLocalStatic((db) => ({
    ...db,
    partners: db.partners.map((p) =>
      p.id === partnerId ? { ...p, featured: !p.featured } : p
    ),
  }));
}

export async function togglePartnerActive(partnerId) {
  const data = await callBackendApi(
    `/api/network/partners/${encodeURIComponent(partnerId)}`,
    {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "toggle_active" }),
    }
  );
  if (data?.__apiError) throw new Error(data.error);
  if (data?.state) {
    setServerData(data.state, "server");
    broadcastPing();
    return;
  }
  updateLocalStatic((db) => ({
    ...db,
    partners: db.partners.map((p) =>
      p.id === partnerId
        ? { ...p, active: p.active === false ? true : false }
        : p
    ),
  }));
}

export async function deletePartner(partnerId) {
  const data = await callBackendApi(
    `/api/network/partners/${encodeURIComponent(partnerId)}`,
    { method: "DELETE" }
  );
  if (data?.__apiError) throw new Error(data.error);
  if (data?.state) {
    setServerData(data.state, "server");
    broadcastPing();
    return;
  }
  updateLocalStatic((db) => ({
    ...db,
    partners: db.partners.filter((p) => p.id !== partnerId),
  }));
}

export async function addPartnerReview(
  partnerId,
  { author, rating, procedure, comment }
) {
  const data = await callBackendApi(
    `/api/network/partners/${encodeURIComponent(partnerId)}/reviews`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ author, rating, procedure, comment }),
    }
  );
  if (data?.__apiError) {
    const err = new Error(data.error);
    err.code = data.code;
    throw err;
  }
  if (data?.review) {
    if (data.state) setServerData(data.state, "server");
    broadcastPing();
    return { ...data.review, pointsAwarded: data.pointsAwarded || 0 };
  }

  // Static fallback: require customer login
  const auth = readStaticAuth();
  if (!auth.customerId) {
    const err = new Error(AUTH_REQUIRED_MESSAGE);
    err.code = "CUSTOMER_AUTH_REQUIRED";
    throw err;
  }

  let created = null;
  updateLocalStatic((db) => {
    const cust = db.customers?.[auth.customerId];
    const partner = (db.partners || []).find((p) => p.id === partnerId);
    created = {
      id: `rev-${Date.now()}`,
      customerId: auth.customerId,
      author: (author || cust?.name || "Verified Patient").trim(),
      rating: Math.min(5, Math.max(1, Number(rating) || 5)),
      procedure: (procedure || "Consultation").trim(),
      comment: comment.trim(),
      date: new Date().toISOString().slice(0, 10),
      helpful: 0,
      verifiedPatient: true,
      pointsAwarded: POINT_RULES.review.points,
    };
    const nextCustomers = { ...(db.customers || {}) };
    if (cust) {
      nextCustomers[auth.customerId] = {
        ...cust,
        points: (cust.points || 0) + POINT_RULES.review.points,
        pointEvents: [
          {
            id: `pts-${Date.now()}`,
            action: "review",
            points: POINT_RULES.review.points,
            partnerId,
            partnerName: partner?.name || "",
            description: `Reviewed ${partner?.name || "ArkMed partner"}`,
            createdAt: new Date().toISOString(),
          },
          ...(cust.pointEvents || []),
        ],
      };
    }
    return {
      ...db,
      customers: nextCustomers,
      partners: db.partners.map((p) =>
        p.id === partnerId
          ? { ...p, reviews: [created, ...(p.reviews || [])] }
          : p
      ),
    };
  });
  return created;
}

export async function deletePartnerReview(partnerId, reviewId) {
  const data = await callBackendApi(
    `/api/network/partners/${encodeURIComponent(
      partnerId
    )}/reviews?reviewId=${encodeURIComponent(reviewId)}`,
    { method: "DELETE" }
  );
  if (data?.__apiError) throw new Error(data.error);
  if (data?.state) {
    setServerData(data.state, "server");
    broadcastPing();
    return;
  }
  updateLocalStatic((db) => ({
    ...db,
    partners: db.partners.map((p) =>
      p.id === partnerId
        ? { ...p, reviews: (p.reviews || []).filter((r) => r.id !== reviewId) }
        : p
    ),
  }));
}

export async function toggleReviewHelpful(partnerId, reviewId) {
  const prefs = readPrefs();
  const already = prefs.helpfulReviewIds.includes(reviewId);
  const nextPrefs = {
    ...prefs,
    helpfulReviewIds: already
      ? prefs.helpfulReviewIds.filter((id) => id !== reviewId)
      : [...prefs.helpfulReviewIds, reviewId],
  };
  writePrefs(nextPrefs);
  clientState = { ...clientState, userInteractions: nextPrefs };
  notify();

  const data = await callBackendApi(
    `/api/network/partners/${encodeURIComponent(partnerId)}/reviews`,
    {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ reviewId, delta: already ? -1 : 1 }),
    }
  );
  if (data?.state) {
    setServerData(data.state, "server");
    broadcastPing();
    return;
  }
  if (!data?.__staticFallback) return;
  updateLocalStatic((db) => ({
    ...db,
    partners: db.partners.map((p) =>
      p.id === partnerId
        ? {
            ...p,
            reviews: (p.reviews || []).map((r) =>
              r.id === reviewId
                ? {
                    ...r,
                    helpful: Math.max(
                      0,
                      (r.helpful || 0) + (already ? -1 : 1)
                    ),
                  }
                : r
            ),
          }
        : p
    ),
  }));
}

/* -------------------------------------------------------------------------- */
/*  Customer Account Auth, Gamified Interactions & Profile Management         */
/* -------------------------------------------------------------------------- */

function buildStaticCustomerPortal(db, customerId) {
  const raw = db.customers?.[customerId];
  if (!raw) return null;
  const leaderboard = computeStaticLeaderboard(db);
  const rankEntry = leaderboard.find((l) => l.id === raw.id);
  const reviews = [];
  for (const p of db.partners || []) {
    for (const r of p.reviews || []) {
      if (r.customerId === customerId) {
        reviews.push({ ...r, partnerId: p.id, partnerName: p.name, partnerSlug: p.slug });
      }
    }
  }
  return {
    authenticated: true,
    customer: {
      id: raw.id,
      name: raw.name,
      email: raw.email,
      phone: raw.phone || "",
      country: raw.country || "Azerbaijan",
      city: raw.city || "Baku",
      bio: raw.bio || "",
      points: Number(raw.points || 0),
      rank: rankEntry?.rank || leaderboard.length,
      createdAt: raw.createdAt,
      lastLoginAt: raw.lastLoginAt || null,
    },
    interactions: {
      followedIds: raw.followedIds || [],
      likedIds: raw.likedIds || [],
      savedIds: raw.savedIds || [],
    },
    pointEvents: raw.pointEvents || [],
    inquiries: (db.inquiries || []).filter((i) => i.customerId === customerId),
    reviews,
    leaderboard,
  };
}

export async function registerCustomer({
  name,
  email,
  password,
  phone = "",
  country = "Azerbaijan",
  city = "Baku",
}) {
  const data = await callBackendApi("/api/customer/register", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, email, password, phone, country, city }),
  });
  if (data?.__apiError) throw new Error(data.error);
  if (!data?.__staticFallback && data?.customer) {
    await refreshNetworkStore();
    broadcastPing();
    return data;
  }

  // Static fallback
  const cleanName = String(name || "").trim();
  const normEmail = normalizeEmail(email);
  if (!cleanName) throw new Error("Full name is required.");
  if (!normEmail || !normEmail.includes("@")) {
    throw new Error("A valid email address is required.");
  }
  if (!password || String(password).length < 6) {
    throw new Error("Password must be at least 6 characters.");
  }

  const db = readStaticDb();
  const duplicate = Object.values(db.customers || {}).find(
    (c) => normalizeEmail(c.email) === normEmail
  );
  if (duplicate) {
    throw new Error(
      "An ArkMed customer account with this email already exists. Please sign in instead."
    );
  }

  const id = `cust-${Date.now()}`;
  const now = new Date().toISOString();
  const newCustomer = {
    id,
    name: cleanName,
    email: normEmail,
    password: String(password),
    phone: String(phone || "").trim(),
    country: String(country || "Azerbaijan").trim(),
    city: String(city || "Baku").trim(),
    bio: "",
    points: POINT_RULES.signup.points,
    createdAt: now,
    lastLoginAt: now,
    followedIds: [],
    likedIds: [],
    savedIds: [],
    seedConsults: 0,
    seedReviews: 0,
    pointEvents: [
      {
        id: `pts-${id}-welcome`,
        action: "signup",
        points: POINT_RULES.signup.points,
        description: "Welcome to ArkMed — Account Created",
        createdAt: now,
      },
    ],
  };

  const nextDb = {
    ...db,
    customers: { ...(db.customers || {}), [id]: newCustomer },
  };
  writeStaticDb(nextDb);
  const nextAuth = {
    ...readStaticAuth(),
    customerId: id,
    customerEmail: normEmail,
  };
  writeStaticAuth(nextAuth);
  setServerData(buildPublicStaticState(nextDb, nextAuth), "static");
  broadcastPing();
  return buildStaticCustomerPortal(nextDb, id);
}

export async function loginCustomer(email, password) {
  const data = await callBackendApi("/api/customer/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });
  if (data?.__apiError) throw new Error(data.error);
  if (!data?.__staticFallback && data?.customer) {
    await refreshNetworkStore();
    broadcastPing();
    return data;
  }

  // Static fallback
  const normEmail = normalizeEmail(email);
  const db = readStaticDb();
  const match = Object.values(db.customers || {}).find(
    (c) => normalizeEmail(c.email) === normEmail
  );
  if (!match || match.password !== String(password || "")) {
    throw new Error("Invalid email or password.");
  }
  match.lastLoginAt = new Date().toISOString();
  writeStaticDb(db);
  const nextAuth = {
    ...readStaticAuth(),
    customerId: match.id,
    customerEmail: normEmail,
  };
  writeStaticAuth(nextAuth);
  setServerData(buildPublicStaticState(db, nextAuth), "static");
  broadcastPing();
  return buildStaticCustomerPortal(db, match.id);
}

export async function logoutCustomer() {
  const data = await callBackendApi("/api/customer/logout", { method: "POST" });
  if (!data?.__staticFallback) {
    await refreshNetworkStore();
    broadcastPing();
    return;
  }
  const nextAuth = {
    ...readStaticAuth(),
    customerId: null,
    customerEmail: null,
  };
  writeStaticAuth(nextAuth);
  setServerData(buildPublicStaticState(readStaticDb(), nextAuth), "static");
  broadcastPing();
}

export async function fetchCustomerMe() {
  const data = await callBackendApi("/api/customer/me", { cache: "no-store" });
  if (data?.__apiError) return { authenticated: false };
  if (!data?.__staticFallback && data?.authenticated) return data;
  if (!data?.__staticFallback) return { authenticated: false };

  const auth = readStaticAuth();
  if (!auth.customerId) return { authenticated: false };
  const db = readStaticDb();
  return buildStaticCustomerPortal(db, auth.customerId) || { authenticated: false };
}

export async function updateCustomerProfile({ name, phone, country, city, bio }) {
  const data = await callBackendApi("/api/customer/me", {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, phone, country, city, bio }),
  });
  if (data?.__apiError) throw new Error(data.error);
  if (!data?.__staticFallback && data?.customer) {
    await refreshNetworkStore();
    broadcastPing();
    return data;
  }

  const auth = readStaticAuth();
  if (!auth.customerId) throw new Error("Please sign in first.");
  let nextDb = null;
  updateLocalStatic((db) => {
    const cur = db.customers?.[auth.customerId];
    if (!cur) return db;
    nextDb = {
      ...db,
      customers: {
        ...db.customers,
        [auth.customerId]: {
          ...cur,
          name: String(name ?? cur.name).trim() || cur.name,
          phone: String(phone ?? cur.phone ?? "").trim(),
          country: String(country ?? cur.country ?? "Azerbaijan").trim(),
          city: String(city ?? cur.city ?? "Baku").trim(),
          bio: String(bio ?? cur.bio ?? "").trim(),
        },
      },
    };
    return nextDb;
  });
  return buildStaticCustomerPortal(nextDb || readStaticDb(), auth.customerId);
}

async function toggleCustomerInteraction(partnerId, kind) {
  const data = await callBackendApi("/api/customer/interactions", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ partnerId, kind }),
  });
  if (data?.__apiError) {
    const err = new Error(data.error);
    err.code = data.code;
    throw err;
  }
  if (!data?.__staticFallback && data?.state) {
    setServerData(data.state, "server");
    broadcastPing();
    return {
      active: data.active,
      delta: data.delta,
      partnerName: data.partnerName,
      points: data.customer?.points,
    };
  }

  // Static fallback: enforce customer auth
  const auth = readStaticAuth();
  if (!auth.customerId) {
    const err = new Error(AUTH_REQUIRED_MESSAGE);
    err.code = "CUSTOMER_AUTH_REQUIRED";
    throw err;
  }

  let outcome = null;
  updateLocalStatic((db) => {
    const cust = db.customers?.[auth.customerId];
    const partner = (db.partners || []).find((p) => p.id === partnerId);
    if (!cust || !partner) return db;

    const listKey =
      kind === "follow"
        ? "followedIds"
        : kind === "like"
        ? "likedIds"
        : "savedIds";
    const curList = cust[listKey] || [];
    const already = curList.includes(partnerId);
    const pts = POINT_RULES[kind]?.points || 5;
    const delta = already ? -pts : pts;
    const nextList = already
      ? curList.filter((id) => id !== partnerId)
      : [partnerId, ...curList];

    const updatedCustomer = {
      ...cust,
      [listKey]: nextList,
      points: Math.max(0, (cust.points || 0) + delta),
      pointEvents: [
        {
          id: `pts-${Date.now()}`,
          action: already ? `un${kind}` : kind,
          points: delta,
          partnerId,
          partnerName: partner.name,
          description: already
            ? kind === "follow"
              ? `Unfollowed ${partner.name}`
              : kind === "like"
              ? `Removed like from ${partner.name}`
              : `Removed ${partner.name} from saved`
            : kind === "follow"
            ? `Followed ${partner.name}`
            : kind === "like"
            ? `Liked ${partner.name}`
            : `Saved ${partner.name}`,
          createdAt: new Date().toISOString(),
        },
        ...(cust.pointEvents || []),
      ],
    };

    outcome = {
      active: !already,
      delta,
      partnerName: partner.name,
      points: updatedCustomer.points,
    };

    return {
      ...db,
      customers: { ...db.customers, [auth.customerId]: updatedCustomer },
      partners: db.partners.map((p) => {
        if (p.id !== partnerId) return p;
        if (kind === "follow") {
          return {
            ...p,
            followers: Math.max(0, (p.followers || 0) + (already ? -1 : 1)),
          };
        }
        if (kind === "like") {
          return {
            ...p,
            likes: Math.max(0, (p.likes || 0) + (already ? -1 : 1)),
          };
        }
        return p;
      }),
    };
  });
  return outcome;
}

export async function toggleLikePartner(partnerId) {
  return await toggleCustomerInteraction(partnerId, "like");
}

export async function toggleFollowPartner(partnerId) {
  return await toggleCustomerInteraction(partnerId, "follow");
}

export async function toggleBookmarkPartner(partnerId) {
  return await toggleCustomerInteraction(partnerId, "save");
}

export async function submitConsultationInquiry(partner, payload) {
  const data = await callBackendApi("/api/network/inquiries", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      partnerId: partner.id,
      partnerName: partner.name,
      ...payload,
    }),
  });
  if (data?.__apiError) {
    const err = new Error(data.error);
    err.code = data.code;
    throw err;
  }
  if (data?.inquiry) {
    if (data.state) setServerData(data.state, "server");
    broadcastPing();
    return { ...data.inquiry, pointsAwarded: data.pointsAwarded || 0 };
  }

  // Static fallback: require customer login
  const auth = readStaticAuth();
  if (!auth.customerId) {
    const err = new Error(AUTH_REQUIRED_MESSAGE);
    err.code = "CUSTOMER_AUTH_REQUIRED";
    throw err;
  }

  let created = null;
  updateLocalStatic((db) => {
    const cust = db.customers?.[auth.customerId];
    created = {
      id: `INQ-${Math.floor(1000 + Math.random() * 9000)}`,
      partnerId: partner.id,
      partnerName: partner.name,
      customerId: auth.customerId,
      patientName: payload.patientName.trim(),
      email: payload.email.trim(),
      phone: payload.phone?.trim() || "",
      message: payload.message.trim(),
      createdAt: new Date().toISOString(),
      pointsAwarded: POINT_RULES.consult.points,
    };
    const nextCustomers = { ...(db.customers || {}) };
    if (cust) {
      nextCustomers[auth.customerId] = {
        ...cust,
        points: (cust.points || 0) + POINT_RULES.consult.points,
        pointEvents: [
          {
            id: `pts-${Date.now()}`,
            action: "consult",
            points: POINT_RULES.consult.points,
            partnerId: partner.id,
            partnerName: partner.name,
            description: `Requested consultation with ${partner.name}`,
            createdAt: new Date().toISOString(),
          },
          ...(cust.pointEvents || []),
        ],
      };
    }
    return {
      ...db,
      customers: nextCustomers,
      inquiries: [created, ...(db.inquiries || [])],
    };
  });
  return created;
}

export async function resetNetworkStore() {
  const data = await callBackendApi("/api/network", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ action: "reset" }),
  });
  if (data?.__apiError) throw new Error(data.error);
  if (data?.partners) {
    setServerData(data, "server");
    broadcastPing();
    return;
  }
  const fresh = {
    partners: SEED_PARTNERS,
    applications: SEED_APPLICATIONS.map((a) => ({
      ...a,
      _staticPassword: STATIC_DEMO_PARTNER_PWD,
    })),
    inquiries: [],
    updateRequests: [],
    partnerAccounts: buildInitialStaticAccounts(),
    customers: buildInitialStaticCustomers(),
  };
  writeStaticDb(fresh);
  setServerData(buildPublicStaticState(fresh, readStaticAuth()), "static");
  broadcastPing();
}
