import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";

export const PARTNER_COOKIE = "arkmed_partner_session";
export const SUPER_ADMIN_COOKIE = "arkmed_super_admin_session";
export const CUSTOMER_COOKIE = "arkmed_customer_session";
export const PARTNER_TOKEN_HEADER = "x-arkmed-partner-token";
export const SUPER_ADMIN_TOKEN_HEADER = "x-arkmed-admin-token";
export const CUSTOMER_TOKEN_HEADER = "x-arkmed-customer-token";
export const DEFAULT_SUPER_ADMIN_EMAIL = "info@arkmed.az";
export const DEFAULT_SUPER_ADMIN_SCRYPT_HASH =
  "2dc2d07366e4241cba567970c543e202:d68daa891e0919a3a386a56b898e0c632ac2076140fd529af884418aafee84948dec701d6ee25380ba1cfff07ceaebda9dc55bfcc6d9cba95accc35abef66f78";
export const DEMO_PARTNER_PASSWORD = "partner2026";
export const DEMO_CUSTOMER_PASSWORD = "customer2026";

const SESSION_TTL_MS = 7 * 24 * 60 * 60 * 1000; // 7 days
const DB_DIR = process.env.ARKMED_DATA_DIR
  ? path.resolve(process.env.ARKMED_DATA_DIR)
  : path.join(process.cwd(), "database");
const SECRET_FILE = path.join(DB_DIR, ".session-secret");

let cachedSecret = null;

function getSessionSecret() {
  if (process.env.ARKMED_SESSION_SECRET) {
    return process.env.ARKMED_SESSION_SECRET;
  }
  if (cachedSecret) return cachedSecret;
  try {
    if (!fs.existsSync(DB_DIR)) fs.mkdirSync(DB_DIR, { recursive: true });
    if (fs.existsSync(SECRET_FILE)) {
      cachedSecret = fs.readFileSync(SECRET_FILE, "utf8").trim();
      if (cachedSecret) return cachedSecret;
    }
    const generated = crypto.randomBytes(32).toString("hex");
    fs.writeFileSync(SECRET_FILE, generated, { mode: 0o600 });
    cachedSecret = generated;
    return cachedSecret;
  } catch {
    cachedSecret = "arkmed-fallback-session-secret-2026";
    return cachedSecret;
  }
}

export function hashPassword(password) {
  const clean = String(password || "");
  const salt = crypto.randomBytes(16).toString("hex");
  const derived = crypto.scryptSync(clean, salt, 64).toString("hex");
  return `${salt}:${derived}`;
}

export function verifyPassword(password, storedHash) {
  if (!password || !storedHash || !storedHash.includes(":")) return false;
  const [salt, expectedHex] = storedHash.split(":");
  if (!salt || !expectedHex) return false;
  try {
    const derived = crypto.scryptSync(String(password), salt, 64);
    const expected = Buffer.from(expectedHex, "hex");
    if (derived.length !== expected.length) return false;
    return crypto.timingSafeEqual(derived, expected);
  } catch {
    return false;
  }
}

export function signSessionToken(payload) {
  const body = {
    ...payload,
    iat: Date.now(),
    exp: Date.now() + SESSION_TTL_MS,
  };
  const encoded = Buffer.from(JSON.stringify(body), "utf8").toString(
    "base64url"
  );
  const sig = crypto
    .createHmac("sha256", getSessionSecret())
    .update(encoded)
    .digest("base64url");
  return `${encoded}.${sig}`;
}

export function verifySessionToken(token) {
  if (!token || typeof token !== "string" || !token.includes(".")) return null;
  const [encoded, sig] = token.split(".");
  if (!encoded || !sig) return null;
  const expectedSig = crypto
    .createHmac("sha256", getSessionSecret())
    .update(encoded)
    .digest("base64url");
  try {
    const sigBuf = Buffer.from(sig);
    const expBuf = Buffer.from(expectedSig);
    if (sigBuf.length !== expBuf.length) return null;
    if (!crypto.timingSafeEqual(sigBuf, expBuf)) return null;
    const parsed = JSON.parse(
      Buffer.from(encoded, "base64url").toString("utf8")
    );
    if (!parsed || typeof parsed !== "object") return null;
    if (parsed.exp && Date.now() > parsed.exp) return null;
    return parsed;
  } catch {
    return null;
  }
}

function parseCookies(cookieHeader) {
  const out = {};
  if (!cookieHeader) return out;
  for (const part of cookieHeader.split(";")) {
    const idx = part.indexOf("=");
    if (idx === -1) continue;
    const key = part.slice(0, idx).trim();
    const val = part.slice(idx + 1).trim();
    if (key) out[key] = decodeURIComponent(val);
  }
  return out;
}

export function getPartnerSessionFromRequest(request) {
  const cookieHeader = request?.headers?.get?.("cookie") || "";
  const cookies = parseCookies(cookieHeader);
  const headerToken = request?.headers?.get?.(PARTNER_TOKEN_HEADER) || "";
  const token = cookies[PARTNER_COOKIE] || headerToken;
  const session = verifySessionToken(token);
  if (!session || session.role !== "partner" || !session.partnerId) return null;
  return session;
}

export function isSuperAdminRequest(request) {
  const cookieHeader = request?.headers?.get?.("cookie") || "";
  const cookies = parseCookies(cookieHeader);
  const headerToken = request?.headers?.get?.(SUPER_ADMIN_TOKEN_HEADER) || "";
  const token = cookies[SUPER_ADMIN_COOKIE] || headerToken;
  const session = verifySessionToken(token);
  return Boolean(session && session.role === "super_admin");
}

export function getCustomerSessionFromRequest(request) {
  const cookieHeader = request?.headers?.get?.("cookie") || "";
  const cookies = parseCookies(cookieHeader);
  const headerToken = request?.headers?.get?.(CUSTOMER_TOKEN_HEADER) || "";
  const token = cookies[CUSTOMER_COOKIE] || headerToken;
  const session = verifySessionToken(token);
  if (!session || session.role !== "customer" || !session.customerId) {
    return null;
  }
  return session;
}

function isHttpsRequest(request) {
  try {
    const proto = request?.headers?.get?.("x-forwarded-proto") || "";
    if (proto.toLowerCase().includes("https")) return true;
    const url = request?.url || "";
    if (url.startsWith("https://")) return true;
  } catch {}
  return false;
}

function isCrossOriginRequest(request) {
  try {
    const origin = request?.headers?.get?.("origin") || "";
    const host =
      request?.headers?.get?.("x-forwarded-host") ||
      request?.headers?.get?.("host") ||
      "";
    if (!origin || !host) return false;
    const originHost = new URL(origin).host;
    return originHost !== host;
  } catch {
    return false;
  }
}

export function buildCookieOptions(
  maxAgeSeconds = 7 * 24 * 60 * 60,
  request = null
) {
  const isHttps = request
    ? isHttpsRequest(request)
    : process.env.ARKMED_FORCE_HTTPS === "true";
  const crossOrigin = request ? isCrossOriginRequest(request) : false;
  return {
    httpOnly: true,
    sameSite: crossOrigin && isHttps ? "none" : "lax",
    secure: isHttps,
    path: "/",
    maxAge: maxAgeSeconds,
  };
}

export function getRequestAuditMeta(request) {
  try {
    const forwarded = request?.headers?.get?.("x-forwarded-for") || "";
    const realIp =
      request?.headers?.get?.("x-real-ip") ||
      request?.headers?.get?.("cf-connecting-ip") ||
      "";
    const rawIp = forwarded.split(",")[0]?.trim() || realIp.trim() || "local";
    const userAgent = String(
      request?.headers?.get?.("user-agent") || ""
    ).slice(0, 220);
    return {
      ipAddress: rawIp.slice(0, 80),
      userAgent,
    };
  } catch {
    return { ipAddress: "local", userAgent: "" };
  }
}

