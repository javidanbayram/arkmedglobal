import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { DatabaseSync } from "node:sqlite";
import { slugifyHandle } from "./networkSlugs.js";
import {
  COVER_THEMES,
  SEED_APPLICATIONS,
  SEED_PARTNERS,
  SPECIALTIES,
} from "./seedData.js";

export const DB_DIR = path.join(process.cwd(), "database");
export const DB_FILE = path.join(DB_DIR, "arkmed.sqlite");
export const UPLOADS_ROOT = path.join(process.cwd(), "public", "uploads", "network");

let dbInstance = null;

function ensureDirs() {
  if (!fs.existsSync(DB_DIR)) fs.mkdirSync(DB_DIR, { recursive: true });
  if (!fs.existsSync(UPLOADS_ROOT)) {
    fs.mkdirSync(UPLOADS_ROOT, { recursive: true });
  }
}

export function ensurePartnerUploadDir(slug) {
  ensureDirs();
  const safeSlug = slugifyHandle(slug);
  const dir = path.join(UPLOADS_ROOT, safeSlug);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  return { safeSlug, dir };
}

function initSchema(db) {
  db.exec(`
    PRAGMA foreign_keys = ON;

    CREATE TABLE IF NOT EXISTS partners (
      id TEXT PRIMARY KEY,
      slug TEXT UNIQUE NOT NULL,
      application_id TEXT,
      type TEXT NOT NULL,
      name TEXT NOT NULL,
      title TEXT DEFAULT '',
      specialty TEXT NOT NULL,
      expertise_json TEXT DEFAULT '[]',
      experience_years INTEGER DEFAULT 5,
      beds_count INTEGER,
      specialists_count INTEGER,
      country TEXT NOT NULL,
      city TEXT NOT NULL,
      address TEXT DEFAULT '',
      email TEXT NOT NULL,
      phone TEXT NOT NULL,
      website TEXT DEFAULT '',
      languages_json TEXT DEFAULT '[]',
      accreditation TEXT DEFAULT '',
      license_number TEXT DEFAULT '',
      consultation_fee TEXT DEFAULT '',
      response_time TEXT DEFAULT '~2 hrs',
      bio TEXT DEFAULT '',
      avatar TEXT DEFAULT '',
      cover_image TEXT DEFAULT '',
      gallery_json TEXT DEFAULT '[]',
      cover_theme TEXT DEFAULT '',
      verified_badge TEXT DEFAULT 'ArkMed Verified',
      featured INTEGER DEFAULT 0,
      active INTEGER DEFAULT 1,
      likes INTEGER DEFAULT 0,
      followers INTEGER DEFAULT 0,
      approved_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS applications (
      id TEXT PRIMARY KEY,
      slug TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'pending',
      submitted_at TEXT NOT NULL,
      reviewed_at TEXT,
      partner_id TEXT,
      type TEXT NOT NULL,
      name TEXT NOT NULL,
      title TEXT DEFAULT '',
      specialty TEXT NOT NULL,
      expertise_json TEXT DEFAULT '[]',
      experience_years INTEGER DEFAULT 5,
      beds_count INTEGER,
      specialists_count INTEGER,
      country TEXT NOT NULL,
      city TEXT NOT NULL,
      address TEXT DEFAULT '',
      email TEXT NOT NULL,
      phone TEXT NOT NULL,
      website TEXT DEFAULT '',
      languages_json TEXT DEFAULT '[]',
      accreditation TEXT DEFAULT '',
      license_number TEXT DEFAULT '',
      consultation_fee TEXT DEFAULT '',
      response_time TEXT DEFAULT '~2 hrs',
      bio TEXT DEFAULT '',
      avatar TEXT DEFAULT '',
      cover_image TEXT DEFAULT '',
      gallery_json TEXT DEFAULT '[]',
      cover_theme TEXT DEFAULT '',
      admin_note TEXT DEFAULT ''
    );

    CREATE TABLE IF NOT EXISTS reviews (
      id TEXT PRIMARY KEY,
      partner_id TEXT NOT NULL,
      author TEXT NOT NULL,
      rating INTEGER NOT NULL,
      procedure TEXT DEFAULT '',
      comment TEXT NOT NULL,
      date TEXT NOT NULL,
      helpful INTEGER DEFAULT 0,
      verified_patient INTEGER DEFAULT 1,
      FOREIGN KEY (partner_id) REFERENCES partners(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS inquiries (
      id TEXT PRIMARY KEY,
      partner_id TEXT NOT NULL,
      partner_name TEXT NOT NULL,
      patient_name TEXT NOT NULL,
      email TEXT NOT NULL,
      phone TEXT DEFAULT '',
      message TEXT NOT NULL,
      created_at TEXT NOT NULL
    );
  `);
}

function seedDatabase(db) {
  const countPartners = db.prepare("SELECT COUNT(*) as c FROM partners").get().c;
  const countApps = db.prepare("SELECT COUNT(*) as c FROM applications").get().c;
  if (countPartners > 0 || countApps > 0) return;

  const insertPartner = db.prepare(`
    INSERT INTO partners (
      id, slug, application_id, type, name, title, specialty, expertise_json,
      experience_years, beds_count, specialists_count, country, city, address,
      email, phone, website, languages_json, accreditation, license_number,
      consultation_fee, response_time, bio, avatar, cover_image, gallery_json,
      cover_theme, verified_badge, featured, active, likes, followers, approved_at
    ) VALUES (
      ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?
    )
  `);

  const insertReview = db.prepare(`
    INSERT INTO reviews (id, partner_id, author, rating, procedure, comment, date, helpful, verified_patient)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  for (const p of SEED_PARTNERS) {
    ensurePartnerUploadDir(p.slug);
    insertPartner.run(
      p.id,
      p.slug,
      null,
      p.type,
      p.name,
      p.title || "",
      p.specialty,
      JSON.stringify(p.expertise || []),
      p.experienceYears || 5,
      p.bedsCount ?? null,
      p.specialistsCount ?? null,
      p.country,
      p.city,
      p.address || "",
      p.email,
      p.phone,
      p.website || "",
      JSON.stringify(p.languages || []),
      p.accreditation || "",
      p.licenseNumber || "",
      p.consultationFee || "",
      p.responseTime || "~2 hrs",
      p.bio || "",
      p.avatar || "",
      p.coverImage || "",
      JSON.stringify(p.gallery || []),
      p.coverTheme || COVER_THEMES[0],
      p.verifiedBadge || "ArkMed Verified",
      p.featured ? 1 : 0,
      p.active === false ? 0 : 1,
      p.likes || 0,
      p.followers || 0,
      p.approvedAt || new Date().toISOString()
    );

    for (const r of p.reviews || []) {
      insertReview.run(
        r.id,
        p.id,
        r.author,
        r.rating,
        r.procedure || "",
        r.comment,
        r.date,
        r.helpful || 0,
        r.verifiedPatient ? 1 : 0
      );
    }
  }

  const insertApp = db.prepare(`
    INSERT INTO applications (
      id, slug, status, submitted_at, reviewed_at, partner_id, type, name, title,
      specialty, expertise_json, experience_years, beds_count, specialists_count,
      country, city, address, email, phone, website, languages_json, accreditation,
      license_number, consultation_fee, response_time, bio, avatar, cover_image,
      gallery_json, cover_theme, admin_note
    ) VALUES (
      ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?
    )
  `);

  for (const a of SEED_APPLICATIONS) {
    ensurePartnerUploadDir(a.slug);
    insertApp.run(
      a.id,
      a.slug,
      a.status || "pending",
      a.submittedAt || new Date().toISOString(),
      null,
      null,
      a.type,
      a.name,
      a.title || "",
      a.specialty,
      JSON.stringify(a.expertise || []),
      a.experienceYears || 5,
      a.bedsCount ?? null,
      a.specialistsCount ?? null,
      a.country,
      a.city,
      a.address || "",
      a.email,
      a.phone,
      a.website || "",
      JSON.stringify(a.languages || []),
      a.accreditation || "",
      a.licenseNumber || "",
      a.consultationFee || "",
      a.responseTime || "~2 hrs",
      a.bio || "",
      a.avatar || "",
      a.coverImage || "",
      JSON.stringify(a.gallery || []),
      a.coverTheme || COVER_THEMES[0],
      a.adminNote || ""
    );
  }
}

export function getDb() {
  if (dbInstance) return dbInstance;
  ensureDirs();
  const db = new DatabaseSync(DB_FILE);
  initSchema(db);
  seedDatabase(db);
  dbInstance = db;
  return dbInstance;
}

function safeJsonParse(str, fallback = []) {
  try {
    return JSON.parse(str || "[]");
  } catch {
    return fallback;
  }
}

function mapPartnerRow(row, reviews = []) {
  return {
    id: row.id,
    slug: row.slug,
    applicationId: row.application_id || undefined,
    type: row.type,
    name: row.name,
    title: row.title || "",
    specialty: row.specialty,
    expertise: safeJsonParse(row.expertise_json, []),
    experienceYears: Number(row.experience_years || 0),
    bedsCount: row.beds_count ?? undefined,
    specialistsCount: row.specialists_count ?? undefined,
    country: row.country,
    city: row.city,
    address: row.address || "",
    email: row.email,
    phone: row.phone,
    website: row.website || "",
    languages: safeJsonParse(row.languages_json, []),
    accreditation: row.accreditation || "",
    licenseNumber: row.license_number || "",
    consultationFee: row.consultation_fee || "",
    responseTime: row.response_time || "~2 hrs",
    bio: row.bio || "",
    avatar: row.avatar || "",
    coverImage: row.cover_image || "",
    gallery: safeJsonParse(row.gallery_json, []),
    coverTheme: row.cover_theme || COVER_THEMES[0],
    verifiedBadge: row.verified_badge || "ArkMed Verified",
    featured: Boolean(row.featured),
    active: row.active !== 0,
    likes: Number(row.likes || 0),
    followers: Number(row.followers || 0),
    approvedAt: row.approved_at,
    uploadFolder: `public/uploads/network/${row.slug}`,
    reviews,
  };
}

function mapApplicationRow(row) {
  return {
    id: row.id,
    slug: row.slug,
    status: row.status,
    submittedAt: row.submitted_at,
    reviewedAt: row.reviewed_at || undefined,
    partnerId: row.partner_id || undefined,
    type: row.type,
    name: row.name,
    title: row.title || "",
    specialty: row.specialty,
    expertise: safeJsonParse(row.expertise_json, []),
    experienceYears: Number(row.experience_years || 0),
    bedsCount: row.beds_count ?? undefined,
    specialistsCount: row.specialists_count ?? undefined,
    country: row.country,
    city: row.city,
    address: row.address || "",
    email: row.email,
    phone: row.phone,
    website: row.website || "",
    languages: safeJsonParse(row.languages_json, []),
    accreditation: row.accreditation || "",
    licenseNumber: row.license_number || "",
    consultationFee: row.consultation_fee || "",
    responseTime: row.response_time || "~2 hrs",
    bio: row.bio || "",
    avatar: row.avatar || "",
    coverImage: row.cover_image || "",
    gallery: safeJsonParse(row.gallery_json, []),
    coverTheme: row.cover_theme || COVER_THEMES[0],
    adminNote: row.admin_note || "",
    uploadFolder: `public/uploads/network/${row.slug}`,
  };
}

function mapReviewRow(row) {
  return {
    id: row.id,
    author: row.author,
    rating: Number(row.rating || 5),
    procedure: row.procedure || "",
    comment: row.comment,
    date: row.date,
    helpful: Number(row.helpful || 0),
    verifiedPatient: Boolean(row.verified_patient),
  };
}

function mapInquiryRow(row) {
  return {
    id: row.id,
    partnerId: row.partner_id,
    partnerName: row.partner_name,
    patientName: row.patient_name,
    email: row.email,
    phone: row.phone || "",
    message: row.message,
    createdAt: row.created_at,
  };
}

export function getFullNetworkState() {
  const db = getDb();
  const partnerRows = db
    .prepare("SELECT * FROM partners ORDER BY approved_at DESC")
    .all();
  const reviewRows = db
    .prepare("SELECT * FROM reviews ORDER BY date DESC, rowid DESC")
    .all();
  const appRows = db
    .prepare("SELECT * FROM applications ORDER BY submitted_at DESC")
    .all();
  const inqRows = db
    .prepare("SELECT * FROM inquiries ORDER BY created_at DESC")
    .all();

  const reviewsByPartner = {};
  for (const r of reviewRows) {
    if (!reviewsByPartner[r.partner_id]) reviewsByPartner[r.partner_id] = [];
    reviewsByPartner[r.partner_id].push(mapReviewRow(r));
  }

  return {
    partners: partnerRows.map((p) =>
      mapPartnerRow(p, reviewsByPartner[p.id] || [])
    ),
    applications: appRows.map(mapApplicationRow),
    inquiries: inqRows.map(mapInquiryRow),
    storageMeta: {
      databaseFile: "database/arkmed.sqlite",
      uploadsDir: "public/uploads/network/<partner-slug>/",
    },
  };
}

function computeUniqueSlugInDb(db, desired, ignoreAppId = null) {
  const base = slugifyHandle(desired);
  const partnerSlugs = db
    .prepare("SELECT slug FROM partners")
    .all()
    .map((r) => r.slug.toLowerCase());
  const appSlugs = db
    .prepare("SELECT id, slug FROM applications")
    .all()
    .filter((r) => r.id !== ignoreAppId)
    .map((r) => r.slug.toLowerCase());

  const taken = new Set([...partnerSlugs, ...appSlugs]);
  if (!taken.has(base)) return base;
  let n = 2;
  while (taken.has(`${base}${n}`)) n += 1;
  return `${base}${n}`;
}

/**
 * If an image was uploaded into a temporary or previous slug folder
 * (/api/uploads/network/<oldSlug>/<file>), move it cleanly into
 * public/uploads/network/<targetSlug>/<file> so every partner's assets stay
 * organized in their own dedicated folder!
 */
export function relocateAssetUrlToSlug(url, targetSlug) {
  if (!url || typeof url !== "string") return "";
  const match = url.match(/^\/api\/uploads\/network\/([^/]+)\/([^/]+)$/);
  if (!match) return url;
  const [, oldSlug, filename] = match;
  const safeTarget = slugifyHandle(targetSlug);
  if (oldSlug === safeTarget) return url;

  const srcFile = path.join(UPLOADS_ROOT, oldSlug, filename);
  const { dir: destDir } = ensurePartnerUploadDir(safeTarget);
  const destFile = path.join(destDir, filename);

  try {
    if (fs.existsSync(srcFile)) {
      fs.renameSync(srcFile, destFile);
      // Remove empty temporary folder if nothing remains inside
      const oldDir = path.join(UPLOADS_ROOT, oldSlug);
      if (fs.existsSync(oldDir) && fs.readdirSync(oldDir).length === 0) {
        fs.rmdirSync(oldDir);
      }
      return `/api/uploads/network/${safeTarget}/${filename}`;
    }
  } catch {
    return url;
  }
  return url;
}

export async function saveUploadedImage({ file, slug, kind = "image" }) {
  const { safeSlug, dir } = ensurePartnerUploadDir(slug || "draft");
  const mime = file.type || "image/jpeg";
  const extMap = {
    "image/jpeg": "jpg",
    "image/jpg": "jpg",
    "image/png": "png",
    "image/webp": "webp",
    "image/gif": "gif",
  };
  const ext = extMap[mime] || "jpg";
  const safeKind = String(kind)
    .toLowerCase()
    .replace(/[^a-z0-9-]/g, "") || "photo";
  const stamp = Date.now();
  const rand = crypto.randomBytes(3).toString("hex");
  const filename = `${safeKind}-${stamp}-${rand}.${ext}`;
  const fullPath = path.join(dir, filename);

  const bytes = Buffer.from(await file.arrayBuffer());
  fs.writeFileSync(fullPath, bytes);

  return {
    url: `/api/uploads/network/${safeSlug}/${filename}`,
    relativePath: `public/uploads/network/${safeSlug}/${filename}`,
    slug: safeSlug,
    filename,
    size: bytes.length,
  };
}

export function createApplicationInDb(payload) {
  const db = getDb();
  const id = `APP-${Math.floor(1000 + Math.random() * 9000)}`;
  const slug = computeUniqueSlugInDb(db, payload.slug || payload.name);
  ensurePartnerUploadDir(slug);

  const avatar = relocateAssetUrlToSlug(payload.avatar || "", slug);
  const coverImage = relocateAssetUrlToSlug(payload.coverImage || "", slug);
  const gallery = (Array.isArray(payload.gallery) ? payload.gallery : []).map(
    (u) => relocateAssetUrlToSlug(u, slug)
  );

  const countApps = db.prepare("SELECT COUNT(*) as c FROM applications").get().c;
  const coverTheme =
    payload.coverTheme || COVER_THEMES[countApps % COVER_THEMES.length];

  const submittedAt = new Date().toISOString();
  const type = payload.type || "doctor";
  const specialty = payload.specialty || SPECIALTIES[0];
  const title =
    payload.title?.trim() ||
    (type === "doctor"
      ? `${specialty} Specialist`
      : type === "hospital"
      ? "Partner Hospital"
      : "Medical Clinic");
  const expertise =
    Array.isArray(payload.expertise) && payload.expertise.length > 0
      ? payload.expertise
      : [specialty];
  const languages =
    Array.isArray(payload.languages) && payload.languages.length > 0
      ? payload.languages
      : ["English"];

  db.prepare(`
    INSERT INTO applications (
      id, slug, status, submitted_at, reviewed_at, partner_id, type, name, title,
      specialty, expertise_json, experience_years, beds_count, specialists_count,
      country, city, address, email, phone, website, languages_json, accreditation,
      license_number, consultation_fee, response_time, bio, avatar, cover_image,
      gallery_json, cover_theme, admin_note
    ) VALUES (
      ?, ?, 'pending', ?, NULL, NULL, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ''
    )
  `).run(
    id,
    slug,
    submittedAt,
    type,
    payload.name.trim(),
    title,
    specialty,
    JSON.stringify(expertise),
    Number(payload.experienceYears) || 5,
    payload.bedsCount ? Number(payload.bedsCount) : null,
    payload.specialistsCount ? Number(payload.specialistsCount) : null,
    payload.country || "Azerbaijan",
    payload.city?.trim() || "Baku",
    payload.address?.trim() || "",
    payload.email.trim(),
    payload.phone.trim(),
    payload.website?.trim() || "",
    JSON.stringify(languages),
    payload.accreditation?.trim() || "ArkMed Verified Applicant",
    payload.licenseNumber?.trim() || "",
    payload.consultationFee?.trim() || "Free 1st Review",
    payload.responseTime?.trim() || "~2 hrs",
    payload.bio?.trim() || "",
    avatar,
    coverImage,
    JSON.stringify(gallery),
    coverTheme
  );

  const row = db.prepare("SELECT * FROM applications WHERE id = ?").get(id);
  return mapApplicationRow(row);
}

export function approveApplicationInDb(appId, options = {}) {
  const db = getDb();
  const appRow = db.prepare("SELECT * FROM applications WHERE id = ?").get(appId);
  if (!appRow) return null;

  const finalSlug = computeUniqueSlugInDb(
    db,
    options.slug || appRow.slug || appRow.name,
    appRow.id
  );
  ensurePartnerUploadDir(finalSlug);

  // Move any uploaded images into the finalized partner slug directory
  const avatar = relocateAssetUrlToSlug(appRow.avatar || "", finalSlug);
  const coverImage = relocateAssetUrlToSlug(appRow.cover_image || "", finalSlug);
  const gallery = safeJsonParse(appRow.gallery_json, []).map((u) =>
    relocateAssetUrlToSlug(u, finalSlug)
  );

  const partnerId = `ptr-${Date.now()}`;
  const defaultBadge =
    appRow.type === "hospital"
      ? "JCI Accredited"
      : appRow.type === "clinic"
      ? "Verified Clinic"
      : "Board Certified";
  const now = new Date().toISOString();

  db.prepare(`
    INSERT INTO partners (
      id, slug, application_id, type, name, title, specialty, expertise_json,
      experience_years, beds_count, specialists_count, country, city, address,
      email, phone, website, languages_json, accreditation, license_number,
      consultation_fee, response_time, bio, avatar, cover_image, gallery_json,
      cover_theme, verified_badge, featured, active, likes, followers, approved_at
    ) VALUES (
      ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1, 1, 1, ?
    )
  `).run(
    partnerId,
    finalSlug,
    appRow.id,
    appRow.type,
    appRow.name,
    appRow.title,
    appRow.specialty,
    appRow.expertise_json,
    appRow.experience_years,
    appRow.beds_count,
    appRow.specialists_count,
    appRow.country,
    appRow.city,
    appRow.address,
    appRow.email,
    appRow.phone,
    appRow.website,
    appRow.languages_json,
    appRow.accreditation,
    appRow.license_number,
    appRow.consultation_fee,
    appRow.response_time,
    appRow.bio,
    avatar,
    coverImage,
    JSON.stringify(gallery),
    appRow.cover_theme || COVER_THEMES[0],
    options.verifiedBadge || defaultBadge,
    options.featured === false ? 0 : 1,
    now
  );

  db.prepare(`
    UPDATE applications
    SET status = 'approved',
        slug = ?,
        avatar = ?,
        cover_image = ?,
        gallery_json = ?,
        reviewed_at = ?,
        admin_note = ?,
        partner_id = ?
    WHERE id = ?
  `).run(
    finalSlug,
    avatar,
    coverImage,
    JSON.stringify(gallery),
    now,
    options.adminNote ?? appRow.admin_note ?? "",
    partnerId,
    appRow.id
  );

  const createdRow = db
    .prepare("SELECT * FROM partners WHERE id = ?")
    .get(partnerId);
  return mapPartnerRow(createdRow, []);
}

export function rejectApplicationInDb(appId, adminNote = "") {
  const db = getDb();
  db.prepare(
    "UPDATE applications SET status = 'rejected', reviewed_at = ?, admin_note = ? WHERE id = ?"
  ).run(new Date().toISOString(), adminNote, appId);
}

export function restoreApplicationInDb(appId) {
  const db = getDb();
  db.prepare("UPDATE applications SET status = 'pending' WHERE id = ?").run(
    appId
  );
}

export function updatePartnerInDb(partnerId, action) {
  const db = getDb();
  const row = db.prepare("SELECT * FROM partners WHERE id = ?").get(partnerId);
  if (!row) return null;

  if (action === "toggle_featured") {
    db.prepare("UPDATE partners SET featured = ? WHERE id = ?").run(
      row.featured ? 0 : 1,
      partnerId
    );
  } else if (action === "toggle_active") {
    db.prepare("UPDATE partners SET active = ? WHERE id = ?").run(
      row.active ? 0 : 1,
      partnerId
    );
  } else if (action === "like_inc") {
    db.prepare("UPDATE partners SET likes = likes + 1 WHERE id = ?").run(
      partnerId
    );
  } else if (action === "like_dec") {
    db.prepare(
      "UPDATE partners SET likes = MAX(0, likes - 1) WHERE id = ?"
    ).run(partnerId);
  } else if (action === "follow_inc") {
    db.prepare(
      "UPDATE partners SET followers = followers + 1 WHERE id = ?"
    ).run(partnerId);
  } else if (action === "follow_dec") {
    db.prepare(
      "UPDATE partners SET followers = MAX(0, followers - 1) WHERE id = ?"
    ).run(partnerId);
  }

  return db.prepare("SELECT * FROM partners WHERE id = ?").get(partnerId);
}

export function deletePartnerInDb(partnerId) {
  const db = getDb();
  db.prepare("DELETE FROM partners WHERE id = ?").run(partnerId);
}

export function addReviewInDb(partnerId, { author, rating, procedure, comment }) {
  const db = getDb();
  const id = `rev-${Date.now()}`;
  const date = new Date().toISOString().slice(0, 10);
  const clamped = Math.min(5, Math.max(1, Number(rating) || 5));

  db.prepare(`
    INSERT INTO reviews (id, partner_id, author, rating, procedure, comment, date, helpful, verified_patient)
    VALUES (?, ?, ?, ?, ?, ?, ?, 0, 1)
  `).run(
    id,
    partnerId,
    (author || "Verified Patient").trim(),
    clamped,
    (procedure || "Consultation").trim(),
    comment.trim(),
    date
  );

  return mapReviewRow(db.prepare("SELECT * FROM reviews WHERE id = ?").get(id));
}

export function updateReviewHelpfulInDb(reviewId, delta) {
  const db = getDb();
  db.prepare(
    "UPDATE reviews SET helpful = MAX(0, helpful + ?) WHERE id = ?"
  ).run(delta > 0 ? 1 : -1, reviewId);
}

export function deleteReviewInDb(reviewId) {
  const db = getDb();
  db.prepare("DELETE FROM reviews WHERE id = ?").run(reviewId);
}

export function createInquiryInDb(partnerId, partnerName, payload) {
  const db = getDb();
  const id = `INQ-${Math.floor(1000 + Math.random() * 9000)}`;
  const createdAt = new Date().toISOString();

  db.prepare(`
    INSERT INTO inquiries (id, partner_id, partner_name, patient_name, email, phone, message, created_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `).run(
    id,
    partnerId,
    partnerName,
    payload.patientName.trim(),
    payload.email.trim(),
    payload.phone?.trim() || "",
    payload.message.trim(),
    createdAt
  );

  return mapInquiryRow(
    db.prepare("SELECT * FROM inquiries WHERE id = ?").get(id)
  );
}

export function resetDatabaseToSeed() {
  const db = getDb();
  db.exec(`
    DELETE FROM reviews;
    DELETE FROM inquiries;
    DELETE FROM partners;
    DELETE FROM applications;
  `);
  seedDatabase(db);
  return getFullNetworkState();
}

