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

export { COUNTRIES, COVER_THEMES, SPECIALTIES, slugifyHandle };

const STATIC_DB_KEY = "arkmed_network_static_db_v1";
const PREFS_KEY = "arkmed_network_prefs_v1";
const PING_KEY = "arkmed_network_sync_ping";
const listeners = new Set();

const DEFAULT_PREFS = {
  likedIds: [],
  followedIds: [],
  bookmarkedIds: [],
  helpfulReviewIds: [],
};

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

function readStaticDb() {
  if (typeof window === "undefined") {
    return {
      partners: SEED_PARTNERS,
      applications: SEED_APPLICATIONS,
      inquiries: [],
    };
  }
  try {
    const raw = window.localStorage.getItem(STATIC_DB_KEY);
    if (!raw) {
      return {
        partners: SEED_PARTNERS,
        applications: SEED_APPLICATIONS,
        inquiries: [],
      };
    }
    const parsed = JSON.parse(raw);
    return {
      partners: parsed.partners || SEED_PARTNERS,
      applications: parsed.applications || SEED_APPLICATIONS,
      inquiries: parsed.inquiries || [],
    };
  } catch {
    return {
      partners: SEED_PARTNERS,
      applications: SEED_APPLICATIONS,
      inquiries: [],
    };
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
      })
    );
  } catch {}
}

const INITIAL_SERVER_SNAPSHOT = {
  partners: SEED_PARTNERS,
  applications: SEED_APPLICATIONS,
  inquiries: [],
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
  clientState = {
    partners: serverData.partners || [],
    applications: serverData.applications || [],
    inquiries: serverData.inquiries || [],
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
    userInteractions: readPrefs(),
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

async function safeApiFetch(url, options) {
  if (backendAvailable === false) return null;
  try {
    const res = await fetch(url, options);
    const ct = res.headers.get("content-type") || "";
    if (!res.ok || !ct.includes("application/json")) {
      if (res.status === 404 || res.status === 405 || !ct.includes("application/json")) {
        backendAvailable = false;
      }
      return null;
    }
    backendAvailable = true;
    return await res.json();
  } catch {
    backendAvailable = false;
    return null;
  }
}

export async function refreshNetworkStore() {
  if (typeof window === "undefined") return clientState;
  if (inflightRefresh) return inflightRefresh;
  inflightRefresh = (async () => {
    const data = await safeApiFetch("/api/network", { cache: "no-store" });
    if (data && Array.isArray(data.partners)) {
      setServerData(data, "server");
    } else {
      const local = readStaticDb();
      setServerData(local, "static");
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
      if (e.key === PING_KEY || e.key === STATIC_DB_KEY) {
        if (backendAvailable === false) {
          setServerData(readStaticDb(), "static");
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

function ensureUniqueLocalSlug(desired, partners = [], applications = [], ignoreId = null) {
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

  // Try real backend folder upload first (Node.js server -> public/uploads/network/<slug>/)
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
      if (res.status === 404 || res.status === 405 || !ct.includes("application/json")) {
        backendAvailable = false;
      }
    } catch {
      backendAvailable = false;
    }
  }

  // Static host fallback (e.g., GitHub Pages): optimize client-side so upload still works seamlessly
  const maxDim = kind === "avatar" ? 420 : kind === "cover" ? 840 : 720;
  return await compressImageFile(file, maxDim, 0.76);
}

/* -------------------------------------------------------------------------- */
/*  Dual-Mode Mutations (SQLite Backend API + Automatic Static Fallback)       */
/* -------------------------------------------------------------------------- */

function updateLocalStatic(updater) {
  const current = readStaticDb();
  const next = updater(current);
  writeStaticDb(next);
  setServerData(next, "static");
  broadcastPing();
  return next;
}

export async function submitPartnerApplication(payload) {
  const data = await safeApiFetch("/api/network/applications", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (data?.application) {
    if (data.state) setServerData(data.state, "server");
    broadcastPing();
    return data.application;
  }

  // Static fallback
  let created = null;
  updateLocalStatic((db) => {
    const id = `APP-${Math.floor(1000 + Math.random() * 9000)}`;
    const slug = ensureUniqueLocalSlug(
      payload.slug || payload.name,
      db.partners,
      db.applications
    );
    const theme = COVER_THEMES[db.applications.length % COVER_THEMES.length];
    created = {
      id,
      slug,
      status: "pending",
      submittedAt: new Date().toISOString(),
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
      email: payload.email.trim(),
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
      uploadFolder: `public/uploads/network/${slug}`,
    };
    return { ...db, applications: [created, ...db.applications] };
  });
  return created;
}

export async function approveApplication(appId, options = {}) {
  const data = await safeApiFetch(
    `/api/network/applications/${encodeURIComponent(appId)}`,
    {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "approve", ...options }),
    }
  );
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
      approvedAt: new Date().toISOString(),
      uploadFolder: `public/uploads/network/${finalSlug}`,
      reviews: [],
    };
    return {
      ...db,
      partners: [created, ...db.partners],
      applications: db.applications.map((a) =>
        a.id === appId
          ? {
              ...a,
              slug: finalSlug,
              status: "approved",
              reviewedAt: new Date().toISOString(),
              adminNote: options.adminNote ?? a.adminNote,
              partnerId,
            }
          : a
      ),
    };
  });
  return created;
}

export async function rejectApplication(appId, adminNote = "") {
  const data = await safeApiFetch(
    `/api/network/applications/${encodeURIComponent(appId)}`,
    {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "reject", adminNote }),
    }
  );
  if (data?.state) {
    setServerData(data.state, "server");
    broadcastPing();
    return;
  }
  updateLocalStatic((db) => ({
    ...db,
    applications: db.applications.map((a) =>
      a.id === appId
        ? { ...a, status: "rejected", reviewedAt: new Date().toISOString(), adminNote }
        : a
    ),
  }));
}

export async function restoreApplication(appId) {
  const data = await safeApiFetch(
    `/api/network/applications/${encodeURIComponent(appId)}`,
    {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "restore" }),
    }
  );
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

export async function togglePartnerFeatured(partnerId) {
  const data = await safeApiFetch(
    `/api/network/partners/${encodeURIComponent(partnerId)}`,
    {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "toggle_featured" }),
    }
  );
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
  const data = await safeApiFetch(
    `/api/network/partners/${encodeURIComponent(partnerId)}`,
    {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "toggle_active" }),
    }
  );
  if (data?.state) {
    setServerData(data.state, "server");
    broadcastPing();
    return;
  }
  updateLocalStatic((db) => ({
    ...db,
    partners: db.partners.map((p) =>
      p.id === partnerId ? { ...p, active: p.active === false ? true : false } : p
    ),
  }));
}

export async function deletePartner(partnerId) {
  const data = await safeApiFetch(
    `/api/network/partners/${encodeURIComponent(partnerId)}`,
    { method: "DELETE" }
  );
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
  const data = await safeApiFetch(
    `/api/network/partners/${encodeURIComponent(partnerId)}/reviews`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ author, rating, procedure, comment }),
    }
  );
  if (data?.review) {
    if (data.state) setServerData(data.state, "server");
    broadcastPing();
    return data.review;
  }

  let created = null;
  updateLocalStatic((db) => {
    created = {
      id: `rev-${Date.now()}`,
      author: (author || "Verified Patient").trim(),
      rating: Math.min(5, Math.max(1, Number(rating) || 5)),
      procedure: (procedure || "Consultation").trim(),
      comment: comment.trim(),
      date: new Date().toISOString().slice(0, 10),
      helpful: 0,
      verifiedPatient: true,
    };
    return {
      ...db,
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
  const data = await safeApiFetch(
    `/api/network/partners/${encodeURIComponent(partnerId)}/reviews?reviewId=${encodeURIComponent(reviewId)}`,
    { method: "DELETE" }
  );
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

  const data = await safeApiFetch(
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
                    helpful: Math.max(0, (r.helpful || 0) + (already ? -1 : 1)),
                  }
                : r
            ),
          }
        : p
    ),
  }));
}

export async function toggleLikePartner(partnerId) {
  const prefs = readPrefs();
  const already = prefs.likedIds.includes(partnerId);
  const nextPrefs = {
    ...prefs,
    likedIds: already
      ? prefs.likedIds.filter((id) => id !== partnerId)
      : [...prefs.likedIds, partnerId],
  };
  writePrefs(nextPrefs);
  clientState = { ...clientState, userInteractions: nextPrefs };
  notify();

  const data = await safeApiFetch(
    `/api/network/partners/${encodeURIComponent(partnerId)}`,
    {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: already ? "like_dec" : "like_inc" }),
    }
  );
  if (data?.state) {
    setServerData(data.state, "server");
    broadcastPing();
    return;
  }
  updateLocalStatic((db) => ({
    ...db,
    partners: db.partners.map((p) =>
      p.id === partnerId
        ? { ...p, likes: Math.max(0, (p.likes || 0) + (already ? -1 : 1)) }
        : p
    ),
  }));
}

export async function toggleFollowPartner(partnerId) {
  const prefs = readPrefs();
  const already = prefs.followedIds.includes(partnerId);
  const nextPrefs = {
    ...prefs,
    followedIds: already
      ? prefs.followedIds.filter((id) => id !== partnerId)
      : [...prefs.followedIds, partnerId],
  };
  writePrefs(nextPrefs);
  clientState = { ...clientState, userInteractions: nextPrefs };
  notify();

  const data = await safeApiFetch(
    `/api/network/partners/${encodeURIComponent(partnerId)}`,
    {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: already ? "follow_dec" : "follow_inc" }),
    }
  );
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
            followers: Math.max(0, (p.followers || 0) + (already ? -1 : 1)),
          }
        : p
    ),
  }));
}

export function toggleBookmarkPartner(partnerId) {
  const prefs = readPrefs();
  const saved = prefs.bookmarkedIds.includes(partnerId);
  const nextPrefs = {
    ...prefs,
    bookmarkedIds: saved
      ? prefs.bookmarkedIds.filter((id) => id !== partnerId)
      : [...prefs.bookmarkedIds, partnerId],
  };
  writePrefs(nextPrefs);
  clientState = { ...clientState, userInteractions: nextPrefs };
  notify();
}

export async function submitConsultationInquiry(partner, payload) {
  const data = await safeApiFetch("/api/network/inquiries", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      partnerId: partner.id,
      partnerName: partner.name,
      ...payload,
    }),
  });
  if (data?.inquiry) {
    if (data.state) setServerData(data.state, "server");
    broadcastPing();
    return data.inquiry;
  }

  let created = null;
  updateLocalStatic((db) => {
    created = {
      id: `INQ-${Math.floor(1000 + Math.random() * 9000)}`,
      partnerId: partner.id,
      partnerName: partner.name,
      patientName: payload.patientName.trim(),
      email: payload.email.trim(),
      phone: payload.phone?.trim() || "",
      message: payload.message.trim(),
      createdAt: new Date().toISOString(),
    };
    return { ...db, inquiries: [created, ...(db.inquiries || [])] };
  });
  return created;
}

export async function resetNetworkStore() {
  const data = await safeApiFetch("/api/network", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ action: "reset" }),
  });
  if (data?.partners) {
    setServerData(data, "server");
    broadcastPing();
    return;
  }
  const fresh = {
    partners: SEED_PARTNERS,
    applications: SEED_APPLICATIONS,
    inquiries: [],
  };
  writeStaticDb(fresh);
  setServerData(fresh, "static");
  broadcastPing();
}
