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

const INITIAL_SERVER_SNAPSHOT = {
  partners: SEED_PARTNERS,
  applications: SEED_APPLICATIONS,
  inquiries: [],
  storageMeta: {
    databaseFile: "database/arkmed.sqlite",
    uploadsDir: "public/uploads/network/<partner-slug>/",
  },
  userInteractions: DEFAULT_PREFS,
  hydrated: false,
};

let clientState = INITIAL_SERVER_SNAPSHOT;
let hasFetchedInitial = false;
let inflightRefresh = null;

function notify() {
  for (const fn of listeners) fn();
}

function setServerData(serverData) {
  if (!serverData) return;
  clientState = {
    partners: serverData.partners || [],
    applications: serverData.applications || [],
    inquiries: serverData.inquiries || [],
    storageMeta: serverData.storageMeta || INITIAL_SERVER_SNAPSHOT.storageMeta,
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

export async function refreshNetworkStore() {
  if (typeof window === "undefined") return clientState;
  if (inflightRefresh) return inflightRefresh;
  inflightRefresh = (async () => {
    try {
      const res = await fetch("/api/network", { cache: "no-store" });
      if (res.ok) {
        const data = await res.json();
        setServerData(data);
      }
    } catch {
      // Static-only fallback: keep seed state + local prefs
      clientState = {
        ...clientState,
        userInteractions: readPrefs(),
        hydrated: true,
      };
      notify();
    } finally {
      inflightRefresh = null;
    }
    return clientState;
  })();
  return inflightRefresh;
}

function subscribe(callback) {
  listeners.add(callback);
  if (typeof window !== "undefined") {
    const onStorage = (e) => {
      if (e.key === PING_KEY) {
        refreshNetworkStore();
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

/* -------------------------------------------------------------------------- */
/*  File Upload to Backend Folder (public/uploads/network/<slug>/)             */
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
  const form = new FormData();
  form.append("file", file);
  form.append("slug", slugifyHandle(slug || "draft"));
  form.append("kind", kind);

  const res = await fetch("/api/network/upload", {
    method: "POST",
    body: form,
  });

  if (res.ok) {
    const data = await res.json();
    return data.url;
  }

  const errData = await res.json().catch(() => ({}));
  throw new Error(errData.error || "Image upload failed.");
}

/* -------------------------------------------------------------------------- */
/*  Backend-Persisted Mutations (SQLite database/arkmed.sqlite)                */
/* -------------------------------------------------------------------------- */

export async function submitPartnerApplication(payload) {
  const res = await fetch("/api/network/applications", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error || "Failed to submit application");
  }
  const data = await res.json();
  if (data.state) setServerData(data.state);
  broadcastPing();
  return data.application;
}

export async function approveApplication(appId, options = {}) {
  const res = await fetch(`/api/network/applications/${encodeURIComponent(appId)}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ action: "approve", ...options }),
  });
  if (!res.ok) return null;
  const data = await res.json();
  if (data.state) setServerData(data.state);
  broadcastPing();
  return data.partner;
}

export async function rejectApplication(appId, adminNote = "") {
  const res = await fetch(`/api/network/applications/${encodeURIComponent(appId)}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ action: "reject", adminNote }),
  });
  if (res.ok) {
    const data = await res.json();
    if (data.state) setServerData(data.state);
    broadcastPing();
  }
}

export async function restoreApplication(appId) {
  const res = await fetch(`/api/network/applications/${encodeURIComponent(appId)}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ action: "restore" }),
  });
  if (res.ok) {
    const data = await res.json();
    if (data.state) setServerData(data.state);
    broadcastPing();
  }
}

export async function togglePartnerFeatured(partnerId) {
  const res = await fetch(`/api/network/partners/${encodeURIComponent(partnerId)}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ action: "toggle_featured" }),
  });
  if (res.ok) {
    const data = await res.json();
    if (data.state) setServerData(data.state);
    broadcastPing();
  }
}

export async function togglePartnerActive(partnerId) {
  const res = await fetch(`/api/network/partners/${encodeURIComponent(partnerId)}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ action: "toggle_active" }),
  });
  if (res.ok) {
    const data = await res.json();
    if (data.state) setServerData(data.state);
    broadcastPing();
  }
}

export async function deletePartner(partnerId) {
  const res = await fetch(`/api/network/partners/${encodeURIComponent(partnerId)}`, {
    method: "DELETE",
  });
  if (res.ok) {
    const data = await res.json();
    if (data.state) setServerData(data.state);
    broadcastPing();
  }
}

export async function addPartnerReview(partnerId, { author, rating, procedure, comment }) {
  const res = await fetch(
    `/api/network/partners/${encodeURIComponent(partnerId)}/reviews`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ author, rating, procedure, comment }),
    }
  );
  if (!res.ok) return null;
  const data = await res.json();
  if (data.state) setServerData(data.state);
  broadcastPing();
  return data.review;
}

export async function deletePartnerReview(partnerId, reviewId) {
  const res = await fetch(
    `/api/network/partners/${encodeURIComponent(partnerId)}/reviews?reviewId=${encodeURIComponent(reviewId)}`,
    { method: "DELETE" }
  );
  if (res.ok) {
    const data = await res.json();
    if (data.state) setServerData(data.state);
    broadcastPing();
  }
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

  const res = await fetch(
    `/api/network/partners/${encodeURIComponent(partnerId)}/reviews`,
    {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ reviewId, delta: already ? -1 : 1 }),
    }
  );
  if (res.ok) {
    const data = await res.json();
    if (data.state) setServerData(data.state);
    broadcastPing();
  }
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

  const res = await fetch(`/api/network/partners/${encodeURIComponent(partnerId)}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ action: already ? "like_dec" : "like_inc" }),
  });
  if (res.ok) {
    const data = await res.json();
    if (data.state) setServerData(data.state);
    broadcastPing();
  }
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

  const res = await fetch(`/api/network/partners/${encodeURIComponent(partnerId)}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ action: already ? "follow_dec" : "follow_inc" }),
  });
  if (res.ok) {
    const data = await res.json();
    if (data.state) setServerData(data.state);
    broadcastPing();
  }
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
  const res = await fetch("/api/network/inquiries", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      partnerId: partner.id,
      partnerName: partner.name,
      ...payload,
    }),
  });
  if (!res.ok) return null;
  const data = await res.json();
  if (data.state) setServerData(data.state);
  broadcastPing();
  return data.inquiry;
}

export async function resetNetworkStore() {
  const res = await fetch("/api/network", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ action: "reset" }),
  });
  if (res.ok) {
    const data = await res.json();
    setServerData(data);
    broadcastPing();
  }
}
