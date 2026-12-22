import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { DatabaseSync } from "node:sqlite";
import { slugifyHandle } from "./networkSlugs.js";
import {
  DEFAULT_SUPER_ADMIN_EMAIL,
  DEFAULT_SUPER_ADMIN_SCRYPT_HASH,
  DEMO_CUSTOMER_PASSWORD,
  DEMO_PARTNER_PASSWORD,
  hashPassword,
  verifyPassword,
} from "./auth.js";
import { POINT_RULES, SEED_CUSTOMERS } from "./gamification.js";
import {
  COVER_THEMES,
  SEED_APPLICATIONS,
  SEED_PARTNERS,
  SPECIALTIES,
} from "./seedData.js";

export const DB_DIR = process.env.ARKMED_DATA_DIR
  ? path.resolve(process.env.ARKMED_DATA_DIR)
  : path.join(process.cwd(), "database");
export const DB_FILE = process.env.ARKMED_DB_PATH
  ? path.resolve(process.env.ARKMED_DB_PATH)
  : path.join(DB_DIR, "arkmed.sqlite");
export const BACKUPS_DIR = path.join(DB_DIR, "backups");
export const UPLOADS_ROOT = process.env.ARKMED_UPLOADS_DIR
  ? path.resolve(process.env.ARKMED_UPLOADS_DIR)
  : path.join(process.cwd(), "public", "uploads", "network");

let dbInstance = null;

function ensureDirs() {
  if (!fs.existsSync(DB_DIR)) fs.mkdirSync(DB_DIR, { recursive: true });
  if (!fs.existsSync(BACKUPS_DIR)) fs.mkdirSync(BACKUPS_DIR, { recursive: true });
  if (!fs.existsSync(UPLOADS_ROOT)) {
    fs.mkdirSync(UPLOADS_ROOT, { recursive: true });
  }
}

export function createDatabaseBackup(reason = "manual", activeDb = null) {
  ensureDirs();
  const dbRef = activeDb || dbInstance;
  try {
    if (dbRef) {
      dbRef.exec("PRAGMA wal_checkpoint(TRUNCATE);");
    }
  } catch {
    // Non-fatal if WAL checkpoint cannot truncate while readers exist
  }

  if (!fs.existsSync(DB_FILE)) return null;
  const stats = fs.statSync(DB_FILE);
  if (stats.size === 0) return null;

  const safeReason =
    String(reason || "manual")
      .toLowerCase()
      .replace(/[^a-z0-9-_]/g, "-")
      .slice(0, 32) || "manual";
  const stamp = new Date().toISOString().replace(/[:.]/g, "-");
  const filename = `arkmed-${safeReason}-${stamp}.sqlite`;
  const filePath = path.join(BACKUPS_DIR, filename);

  fs.copyFileSync(DB_FILE, filePath);

  // Retain latest 25 automatic/manual snapshots on disk
  try {
    const files = fs
      .readdirSync(BACKUPS_DIR)
      .filter((f) => f.endsWith(".sqlite"))
      .map((f) => {
        const full = path.join(BACKUPS_DIR, f);
        return { name: f, full, mtime: fs.statSync(full).mtimeMs };
      })
      .sort((a, b) => b.mtime - a.mtime);
    for (const old of files.slice(25)) {
      fs.unlinkSync(old.full);
    }
  } catch {
    // Non-fatal cleanup error
  }

  return {
    filename,
    filePath,
    size: fs.statSync(filePath).size,
    createdAt: new Date().toISOString(),
    reason: safeReason,
  };
}

function listBackupCount() {
  try {
    if (!fs.existsSync(BACKUPS_DIR)) return 0;
    return fs.readdirSync(BACKUPS_DIR).filter((f) => f.endsWith(".sqlite"))
      .length;
  } catch {
    return 0;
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

function ensureColumn(db, table, column, definition) {
  const cols = db
    .prepare(`PRAGMA table_info(${table})`)
    .all()
    .map((c) => c.name);
  if (!cols.includes(column)) {
    db.exec(`ALTER TABLE ${table} ADD COLUMN ${column} ${definition}`);
  }
}

function initSchema(db) {
  // Crash-safe, durable SQLite settings (WAL + FULL sync prevents corruption across restarts/updates)
  db.exec(`
    PRAGMA journal_mode = WAL;
    PRAGMA synchronous = FULL;
    PRAGMA busy_timeout = 5000;
    PRAGMA foreign_keys = ON;

    CREATE TABLE IF NOT EXISTS schema_migrations (
      version INTEGER PRIMARY KEY,
      name TEXT NOT NULL,
      applied_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS auth_audit_logs (
      id TEXT PRIMARY KEY,
      actor_type TEXT NOT NULL,
      actor_id TEXT,
      email TEXT NOT NULL,
      full_name TEXT DEFAULT '',
      event_type TEXT NOT NULL,
      ip_address TEXT DEFAULT '',
      user_agent TEXT DEFAULT '',
      metadata_json TEXT DEFAULT '{}',
      created_at TEXT NOT NULL
    );

    CREATE INDEX IF NOT EXISTS idx_auth_audit_created_at ON auth_audit_logs(created_at DESC);
    CREATE INDEX IF NOT EXISTS idx_auth_audit_email ON auth_audit_logs(email);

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
      commission_rate REAL,
      client_discount_rate REAL,
      outreach_notes TEXT DEFAULT '',
      privacy_accepted INTEGER DEFAULT 1,
      privacy_accepted_at TEXT,
      agreement_signature TEXT DEFAULT '',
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
      admin_note TEXT DEFAULT '',
      password_hash TEXT DEFAULT '',
      commission_rate REAL,
      client_discount_rate REAL,
      outreach_notes TEXT DEFAULT '',
      privacy_accepted INTEGER DEFAULT 0,
      privacy_accepted_at TEXT,
      agreement_signature TEXT DEFAULT ''
    );

    CREATE TABLE IF NOT EXISTS partner_accounts (
      id TEXT PRIMARY KEY,
      partner_id TEXT UNIQUE NOT NULL,
      email TEXT UNIQUE NOT NULL,
      password_hash TEXT NOT NULL,
      created_at TEXT NOT NULL,
      last_login_at TEXT,
      FOREIGN KEY (partner_id) REFERENCES partners(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS profile_update_requests (
      id TEXT PRIMARY KEY,
      partner_id TEXT NOT NULL,
      partner_slug TEXT NOT NULL,
      partner_name TEXT NOT NULL,
      partner_type TEXT NOT NULL,
      previous_json TEXT NOT NULL,
      proposed_json TEXT NOT NULL,
      changed_fields_json TEXT NOT NULL,
      partner_note TEXT DEFAULT '',
      status TEXT NOT NULL DEFAULT 'pending',
      admin_note TEXT DEFAULT '',
      submitted_at TEXT NOT NULL,
      reviewed_at TEXT,
      FOREIGN KEY (partner_id) REFERENCES partners(id) ON DELETE CASCADE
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
      customer_id TEXT,
      patient_name TEXT NOT NULL,
      email TEXT NOT NULL,
      phone TEXT DEFAULT '',
      message TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'pending_admin',
      admin_note TEXT DEFAULT '',
      reviewed_at TEXT,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS review_deletion_requests (
      id TEXT PRIMARY KEY,
      review_id TEXT NOT NULL,
      partner_id TEXT NOT NULL,
      partner_name TEXT NOT NULL,
      partner_slug TEXT DEFAULT '',
      review_author TEXT DEFAULT '',
      review_rating INTEGER DEFAULT 5,
      review_procedure TEXT DEFAULT '',
      review_comment TEXT DEFAULT '',
      review_date TEXT DEFAULT '',
      reason TEXT DEFAULT '',
      status TEXT NOT NULL DEFAULT 'pending',
      admin_note TEXT DEFAULT '',
      submitted_at TEXT NOT NULL,
      reviewed_at TEXT,
      FOREIGN KEY (partner_id) REFERENCES partners(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS super_admin_accounts (
      id TEXT PRIMARY KEY,
      email TEXT UNIQUE NOT NULL,
      full_name TEXT DEFAULT 'ArkMED Super Admin',
      password_hash TEXT NOT NULL,
      role TEXT DEFAULT 'super_admin',
      active INTEGER DEFAULT 1,
      login_count INTEGER DEFAULT 0,
      last_login_at TEXT,
      last_login_ip TEXT DEFAULT '',
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS site_submissions (
      id TEXT PRIMARY KEY,
      category TEXT NOT NULL,
      source TEXT NOT NULL DEFAULT 'main_site',
      organization TEXT DEFAULT '',
      contact_name TEXT DEFAULT '',
      email TEXT DEFAULT '',
      phone TEXT DEFAULT '',
      role_or_topic TEXT DEFAULT '',
      message TEXT NOT NULL,
      metadata_json TEXT DEFAULT '{}',
      status TEXT NOT NULL DEFAULT 'new',
      admin_note TEXT DEFAULT '',
      reviewed_at TEXT,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS customer_accounts (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      email TEXT UNIQUE NOT NULL,
      password_hash TEXT NOT NULL,
      phone TEXT DEFAULT '',
      country TEXT DEFAULT 'Azerbaijan',
      city TEXT DEFAULT 'Baku',
      bio TEXT DEFAULT '',
      points INTEGER DEFAULT 0,
      created_at TEXT NOT NULL,
      last_login_at TEXT
    );

    CREATE TABLE IF NOT EXISTS customer_interactions (
      customer_id TEXT NOT NULL,
      partner_id TEXT NOT NULL,
      kind TEXT NOT NULL,
      created_at TEXT NOT NULL,
      PRIMARY KEY (customer_id, partner_id, kind),
      FOREIGN KEY (customer_id) REFERENCES customer_accounts(id) ON DELETE CASCADE,
      FOREIGN KEY (partner_id) REFERENCES partners(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS customer_point_events (
      id TEXT PRIMARY KEY,
      customer_id TEXT NOT NULL,
      action TEXT NOT NULL,
      points INTEGER NOT NULL,
      partner_id TEXT,
      partner_name TEXT DEFAULT '',
      description TEXT DEFAULT '',
      created_at TEXT NOT NULL,
      FOREIGN KEY (customer_id) REFERENCES customer_accounts(id) ON DELETE CASCADE
    );
  `);

  // Safe, strictly additive migrations for existing database/arkmed.sqlite files.
  // Before applying any new migration version to an existing DB, snapshot an automatic backup.
  const appliedVersions = new Set(
    db
      .prepare("SELECT version FROM schema_migrations")
      .all()
      .map((r) => Number(r.version))
  );
  const hasExistingData =
    db.prepare("SELECT COUNT(*) as c FROM partners").get().c > 0 ||
    db.prepare("SELECT COUNT(*) as c FROM customer_accounts").get().c > 0 ||
    db.prepare("SELECT COUNT(*) as c FROM applications").get().c > 0;

  const runAdditiveMigration = (version, name, fn) => {
    if (appliedVersions.has(version)) return;
    if (hasExistingData && version >= 2) {
      try {
        createDatabaseBackup(`pre-migration-v${version}`, db);
      } catch {
        // Non-fatal if backup dir is read-only
      }
    }
    fn();
    db.prepare(
      "INSERT OR IGNORE INTO schema_migrations (version, name, applied_at) VALUES (?, ?, ?)"
    ).run(version, name, new Date().toISOString());
    appliedVersions.add(version);
  };

  runAdditiveMigration(1, "initial_network_and_accounts", () => {
    ensureColumn(db, "inquiries", "customer_id", "TEXT");
    ensureColumn(db, "reviews", "customer_id", "TEXT");
    ensureColumn(db, "partners", "commission_rate", "REAL");
    ensureColumn(db, "partners", "client_discount_rate", "REAL");
    ensureColumn(db, "partners", "outreach_notes", "TEXT DEFAULT ''");
    ensureColumn(db, "partners", "privacy_accepted", "INTEGER DEFAULT 1");
    ensureColumn(db, "partners", "privacy_accepted_at", "TEXT");
    ensureColumn(db, "partners", "agreement_signature", "TEXT DEFAULT ''");

    ensureColumn(db, "applications", "password_hash", "TEXT DEFAULT ''");
    ensureColumn(db, "applications", "commission_rate", "REAL");
    ensureColumn(db, "applications", "client_discount_rate", "REAL");
    ensureColumn(db, "applications", "outreach_notes", "TEXT DEFAULT ''");
    ensureColumn(db, "applications", "privacy_accepted", "INTEGER DEFAULT 0");
    ensureColumn(db, "applications", "privacy_accepted_at", "TEXT");
    ensureColumn(db, "applications", "agreement_signature", "TEXT DEFAULT ''");
  });

  runAdditiveMigration(2, "permanent_auth_audit_and_soft_archive", () => {
    ensureColumn(db, "partners", "archived_at", "TEXT");
    ensureColumn(db, "partner_accounts", "login_count", "INTEGER DEFAULT 0");
    ensureColumn(db, "partner_accounts", "last_login_ip", "TEXT DEFAULT ''");
    ensureColumn(db, "customer_accounts", "login_count", "INTEGER DEFAULT 0");
    ensureColumn(db, "customer_accounts", "last_login_ip", "TEXT DEFAULT ''");
    ensureColumn(db, "customer_accounts", "archived_at", "TEXT");
  });

  runAdditiveMigration(3, "inquiry_approval_and_review_deletion_requests", () => {
    ensureColumn(db, "inquiries", "status", "TEXT NOT NULL DEFAULT 'pending_admin'");
    ensureColumn(db, "inquiries", "admin_note", "TEXT DEFAULT ''");
    ensureColumn(db, "inquiries", "reviewed_at", "TEXT");
  });

  runAdditiveMigration(4, "general_patient_inquiries_metadata", () => {
    ensureColumn(db, "inquiries", "service_name", "TEXT DEFAULT ''");
    ensureColumn(db, "inquiries", "attachments_json", "TEXT DEFAULT '[]'");
    ensureColumn(db, "inquiries", "source", "TEXT DEFAULT 'network'");
  });
}

function ensurePartnerAccountsForExistingPartners(db) {
  const existingPartners = db.prepare("SELECT * FROM partners").all();
  const findAcc = db.prepare(
    "SELECT id FROM partner_accounts WHERE partner_id = ?"
  );
  const insertAcc = db.prepare(`
    INSERT OR IGNORE INTO partner_accounts (id, partner_id, email, password_hash, created_at)
    VALUES (?, ?, ?, ?, ?)
  `);
  const updateSeedCommercial = db.prepare(`
    UPDATE partners
    SET commission_rate = COALESCE(commission_rate, ?),
        client_discount_rate = COALESCE(client_discount_rate, ?),
        outreach_notes = CASE WHEN outreach_notes = '' OR outreach_notes IS NULL THEN ? ELSE outreach_notes END,
        agreement_signature = CASE WHEN agreement_signature = '' OR agreement_signature IS NULL THEN ? ELSE agreement_signature END,
        privacy_accepted = 1,
        privacy_accepted_at = COALESCE(privacy_accepted_at, ?)
    WHERE id = ?
  `);

  for (const row of existingPartners) {
    const seedMatch = SEED_PARTNERS.find((sp) => sp.id === row.id);
    if (seedMatch) {
      updateSeedCommercial.run(
        seedMatch.commissionRate ?? null,
        seedMatch.clientDiscountRate ?? null,
        seedMatch.outreachNotes || "",
        seedMatch.agreementSignature || seedMatch.name,
        seedMatch.privacyAcceptedAt || row.approved_at,
        row.id
      );
    }

    const existing = findAcc.get(row.id);
    if (!existing) {
      let pwdHash = "";
      if (row.application_id) {
        const appRow = db
          .prepare("SELECT password_hash FROM applications WHERE id = ?")
          .get(row.application_id);
        pwdHash = appRow?.password_hash || "";
      }
      if (!pwdHash) {
        pwdHash = hashPassword(DEMO_PARTNER_PASSWORD);
      }
      insertAcc.run(
        `acc-${row.id}`,
        row.id,
        normalizeEmail(row.email),
        pwdHash,
        row.approved_at || new Date().toISOString()
      );
    }
  }

  // Ensure seeded applications also have password_hash & privacy metadata
  const existingApps = db.prepare("SELECT * FROM applications").all();
  const updateSeedApp = db.prepare(`
    UPDATE applications
    SET password_hash = CASE WHEN password_hash = '' OR password_hash IS NULL THEN ? ELSE password_hash END,
        privacy_accepted = CASE WHEN privacy_accepted = 0 OR privacy_accepted IS NULL THEN 1 ELSE privacy_accepted END,
        privacy_accepted_at = COALESCE(privacy_accepted_at, ?),
        agreement_signature = CASE WHEN agreement_signature = '' OR agreement_signature IS NULL THEN ? ELSE agreement_signature END
    WHERE id = ?
  `);
  for (const appRow of existingApps) {
    const seedApp = SEED_APPLICATIONS.find((sa) => sa.id === appRow.id);
    if (seedApp && !appRow.password_hash) {
      updateSeedApp.run(
        hashPassword(DEMO_PARTNER_PASSWORD),
        seedApp.privacyAcceptedAt || appRow.submitted_at,
        seedApp.agreementSignature || appRow.name,
        appRow.id
      );
    }
  }
}

function seedDatabase(db) {
  const countPartners = db.prepare("SELECT COUNT(*) as c FROM partners").get().c;
  const countApps = db.prepare("SELECT COUNT(*) as c FROM applications").get().c;
  if (countPartners > 0 || countApps > 0) {
    ensurePartnerAccountsForExistingPartners(db);
    ensureSeedCustomers(db);
    return;
  }

  const insertPartner = db.prepare(`
    INSERT INTO partners (
      id, slug, application_id, type, name, title, specialty, expertise_json,
      experience_years, beds_count, specialists_count, country, city, address,
      email, phone, website, languages_json, accreditation, license_number,
      consultation_fee, response_time, bio, avatar, cover_image, gallery_json,
      cover_theme, verified_badge, featured, active, likes, followers,
      commission_rate, client_discount_rate, outreach_notes,
      privacy_accepted, privacy_accepted_at, agreement_signature, approved_at
    ) VALUES (
      ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?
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
      p.commissionRate ?? null,
      p.clientDiscountRate ?? null,
      p.outreachNotes || "",
      p.privacyAccepted === false ? 0 : 1,
      p.privacyAcceptedAt || p.approvedAt || new Date().toISOString(),
      p.agreementSignature || p.name,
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
      gallery_json, cover_theme, admin_note, password_hash,
      commission_rate, client_discount_rate, outreach_notes,
      privacy_accepted, privacy_accepted_at, agreement_signature
    ) VALUES (
      ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?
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
      a.adminNote || "",
      hashPassword(DEMO_PARTNER_PASSWORD),
      a.commissionRate ?? null,
      a.clientDiscountRate ?? null,
      a.outreachNotes || "",
      a.privacyAccepted === false ? 0 : 1,
      a.privacyAcceptedAt || a.submittedAt || new Date().toISOString(),
      a.agreementSignature || a.name
    );
  }

  ensurePartnerAccountsForExistingPartners(db);
  ensureSeedCustomers(db);
}

function ensureSeedCustomers(db) {
  const count = db.prepare("SELECT COUNT(*) as c FROM customer_accounts").get().c;
  if (count > 0) return;

  const insertCustomer = db.prepare(`
    INSERT OR IGNORE INTO customer_accounts (
      id, name, email, password_hash, phone, country, city, bio, points, created_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);
  const insertInteraction = db.prepare(`
    INSERT OR IGNORE INTO customer_interactions (customer_id, partner_id, kind, created_at)
    VALUES (?, ?, ?, ?)
  `);
  const insertEvent = db.prepare(`
    INSERT OR IGNORE INTO customer_point_events (
      id, customer_id, action, points, partner_id, partner_name, description, created_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `);

  const validPartnerIds = new Set(
    db.prepare("SELECT id FROM partners").all().map((r) => r.id)
  );
  const demoPwdHash = hashPassword(DEMO_CUSTOMER_PASSWORD);

  for (const c of SEED_CUSTOMERS) {
    insertCustomer.run(
      c.id,
      c.name,
      normalizeEmail(c.email),
      demoPwdHash,
      c.phone || "",
      c.country || "Azerbaijan",
      c.city || "Baku",
      c.bio || "",
      c.points || 10,
      c.createdAt || new Date().toISOString()
    );

    for (const pid of c.followedIds || []) {
      if (validPartnerIds.has(pid)) {
        insertInteraction.run(c.id, pid, "follow", c.createdAt);
      }
    }
    for (const pid of c.likedIds || []) {
      if (validPartnerIds.has(pid)) {
        insertInteraction.run(c.id, pid, "like", c.createdAt);
      }
    }
    for (const pid of c.savedIds || []) {
      if (validPartnerIds.has(pid)) {
        insertInteraction.run(c.id, pid, "save", c.createdAt);
      }
    }

    insertEvent.run(
      `pts-${c.id}-welcome`,
      c.id,
      "signup",
      POINT_RULES.signup.points,
      null,
      "",
      "Joined ArkMed Customer Network",
      c.createdAt
    );

    if ((c.consultsCount || 0) > 0) {
      insertEvent.run(
        `pts-${c.id}-consults`,
        c.id,
        "consult",
        c.consultsCount * POINT_RULES.consult.points,
        null,
        "",
        `Completed ${c.consultsCount} doctor consultation requests`,
        c.createdAt
      );
    }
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

export function closeDb() {
  if (!dbInstance) return;
  try {
    dbInstance.exec("PRAGMA wal_checkpoint(TRUNCATE);");
  } catch {
    // ignore
  }
  try {
    dbInstance.close();
  } catch {
    // ignore
  }
  dbInstance = null;
}

export function logAuthEventInDb({
  actorType,
  actorId = null,
  email = "",
  fullName = "",
  eventType,
  ipAddress = "",
  userAgent = "",
  metadata = {},
}) {
  try {
    const db = getDb();
    const id = `auth-${Date.now()}-${crypto.randomBytes(3).toString("hex")}`;
    db.prepare(`
      INSERT INTO auth_audit_logs (
        id, actor_type, actor_id, email, full_name, event_type,
        ip_address, user_agent, metadata_json, created_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(
      id,
      String(actorType || "system"),
      actorId ? String(actorId) : null,
      normalizeEmail(email),
      String(fullName || "").trim(),
      String(eventType || "event"),
      String(ipAddress || "").slice(0, 80),
      String(userAgent || "").slice(0, 220),
      JSON.stringify(metadata || {}),
      new Date().toISOString()
    );
    return id;
  } catch {
    return null;
  }
}

function mapAuthLogRow(row) {
  return {
    id: row.id,
    actorType: row.actor_type,
    actorId: row.actor_id || null,
    email: row.email || "",
    fullName: row.full_name || "",
    eventType: row.event_type,
    ipAddress: row.ip_address || "",
    userAgent: row.user_agent || "",
    metadata: safeJsonParse(row.metadata_json, {}),
    createdAt: row.created_at,
  };
}

function safeJsonParse(str, fallback = []) {
  try {
    return JSON.parse(str || "[]");
  } catch {
    return fallback;
  }
}

function mapPartnerRow(
  row,
  reviews = [],
  { includeCommercial = false, account = null } = {}
) {
  const base = {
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
    supplyProfile: safeJsonParse(row.supply_profile_json, {}),
    clientDiscountRate:
      row.client_discount_rate !== null &&
      row.client_discount_rate !== undefined
        ? Number(row.client_discount_rate)
        : null,
    reviews,
  };

  if (includeCommercial) {
    base.commissionRate =
      row.commission_rate !== null && row.commission_rate !== undefined
        ? Number(row.commission_rate)
        : null;
    base.outreachNotes = row.outreach_notes || "";
    base.privacyAccepted = Boolean(row.privacy_accepted);
    base.privacyAcceptedAt = row.privacy_accepted_at || row.approved_at;
    base.agreementSignature = row.agreement_signature || "";
    if (account) {
      base.portalEmail = account.email;
      base.lastLoginAt = account.last_login_at || null;
    }
  }

  return base;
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
    hasAccountCredentials: Boolean(row.password_hash),
    commissionRate:
      row.commission_rate !== null && row.commission_rate !== undefined
        ? Number(row.commission_rate)
        : null,
    clientDiscountRate:
      row.client_discount_rate !== null &&
      row.client_discount_rate !== undefined
        ? Number(row.client_discount_rate)
        : null,
    outreachNotes: row.outreach_notes || "",
    privacyAccepted: Boolean(row.privacy_accepted),
    privacyAcceptedAt: row.privacy_accepted_at || row.submitted_at,
    agreementSignature: row.agreement_signature || "",
    supplyProfile: safeJsonParse(row.supply_profile_json, {}),
    uploadFolder: `public/uploads/network/${row.slug}`,
  };
}

function mapUpdateRequestRow(row) {
  return {
    id: row.id,
    partnerId: row.partner_id,
    partnerSlug: row.partner_slug,
    partnerName: row.partner_name,
    partnerType: row.partner_type,
    previous: safeJsonParse(row.previous_json, {}),
    proposed: safeJsonParse(row.proposed_json, {}),
    changedFields: safeJsonParse(row.changed_fields_json, []),
    partnerNote: row.partner_note || "",
    status: row.status,
    adminNote: row.admin_note || "",
    submittedAt: row.submitted_at,
    reviewedAt: row.reviewed_at || undefined,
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
    partnerId: row.partner_id || null,
    partnerName: row.partner_name || row.service_name || "ArkMED Medical Tourism",
    serviceName: row.service_name || "",
    source: row.source || "network",
    attachments: safeJsonParse(row.attachments_json, []),
    patientName: row.patient_name,
    email: row.email,
    phone: row.phone || "",
    message: row.message,
    status: row.status || "pending_admin",
    adminNote: row.admin_note || "",
    reviewedAt: row.reviewed_at || undefined,
    createdAt: row.created_at,
  };
}

function mapReviewDeletionRequestRow(row) {
  return {
    id: row.id,
    reviewId: row.review_id,
    partnerId: row.partner_id,
    partnerName: row.partner_name,
    partnerSlug: row.partner_slug || "",
    reviewAuthor: row.review_author || "",
    reviewRating: Number(row.review_rating || 5),
    reviewProcedure: row.review_procedure || "",
    reviewComment: row.review_comment || "",
    reviewDate: row.review_date || "",
    reason: row.reason || "",
    status: row.status || "pending",
    adminNote: row.admin_note || "",
    submittedAt: row.submitted_at,
    reviewedAt: row.reviewed_at || undefined,
  };
}

export function getFullNetworkState({
  isSuperAdmin = false,
  partnerId = null,
  customerId = null,
} = {}) {
  const db = getDb();
  const partnerRows = db
    .prepare(
      "SELECT * FROM partners WHERE archived_at IS NULL ORDER BY approved_at DESC"
    )
    .all();
  const reviewRows = db
    .prepare("SELECT * FROM reviews ORDER BY date DESC, rowid DESC")
    .all();
  const appRows = isSuperAdmin
    ? db.prepare("SELECT * FROM applications ORDER BY submitted_at DESC").all()
    : [];
  const inqRows = isSuperAdmin
    ? db.prepare("SELECT * FROM inquiries ORDER BY created_at DESC").all()
    : [];
  const updateReqRows = isSuperAdmin
    ? db
        .prepare(
          "SELECT * FROM profile_update_requests ORDER BY submitted_at DESC"
        )
        .all()
    : partnerId
    ? db
        .prepare(
          "SELECT * FROM profile_update_requests WHERE partner_id = ? ORDER BY submitted_at DESC"
        )
        .all(partnerId)
    : [];
  const reviewDelReqRows = isSuperAdmin
    ? db
        .prepare(
          "SELECT * FROM review_deletion_requests ORDER BY submitted_at DESC"
        )
        .all()
    : partnerId
    ? db
        .prepare(
          "SELECT * FROM review_deletion_requests WHERE partner_id = ? ORDER BY submitted_at DESC"
        )
        .all(partnerId)
    : [];
  const accountRows = isSuperAdmin
    ? db
        .prepare(
          `SELECT pa.id, pa.partner_id, pa.email, pa.created_at, pa.last_login_at,
                  COALESCE(pa.login_count, 0) as login_count,
                  COALESCE(pa.last_login_ip, '') as last_login_ip,
                  p.name as partner_name, p.type as partner_type, p.slug as partner_slug,
                  p.active as partner_active, p.archived_at as partner_archived_at
           FROM partner_accounts pa
           LEFT JOIN partners p ON p.id = pa.partner_id
           ORDER BY COALESCE(pa.last_login_at, pa.created_at) DESC`
        )
        .all()
    : [];
  const customerRows = isSuperAdmin
    ? db
        .prepare(
          `SELECT id, name, email, phone, country, city, bio, points, created_at,
                  last_login_at, COALESCE(login_count, 0) as login_count,
                  COALESCE(last_login_ip, '') as last_login_ip, archived_at
           FROM customer_accounts
           ORDER BY COALESCE(last_login_at, created_at) DESC`
        )
        .all()
    : [];
  const authLogRows = isSuperAdmin
    ? db
        .prepare(
          "SELECT * FROM auth_audit_logs ORDER BY created_at DESC LIMIT 250"
        )
        .all()
    : [];
  const siteSubRows = isSuperAdmin
    ? db
        .prepare("SELECT * FROM site_submissions ORDER BY created_at DESC")
        .all()
    : [];

  const accountByPartner = {};
  for (const acc of accountRows) {
    accountByPartner[acc.partner_id] = acc;
  }

  const reviewsByPartner = {};
  for (const r of reviewRows) {
    if (!reviewsByPartner[r.partner_id]) reviewsByPartner[r.partner_id] = [];
    reviewsByPartner[r.partner_id].push(mapReviewRow(r));
  }

  const leaderboard = getLeaderboardInDb(30);
  const customerProfile = customerId ? getCustomerProfileData(customerId) : null;
  const schemaVersionRow = db
    .prepare("SELECT MAX(version) as v FROM schema_migrations")
    .get();
  const journalRow = db.prepare("PRAGMA journal_mode").get();
  const relativeDbPath = path.relative(process.cwd(), DB_FILE) || DB_FILE;

  return {
    partners: partnerRows.map((p) => {
      const includeCommercial =
        isSuperAdmin || (partnerId && p.id === partnerId);
      return mapPartnerRow(p, reviewsByPartner[p.id] || [], {
        includeCommercial,
        account: isSuperAdmin ? accountByPartner[p.id] || null : null,
      });
    }),
    applications: appRows.map(mapApplicationRow),
    inquiries: inqRows.map(mapInquiryRow),
    siteSubmissions: siteSubRows.map(mapSiteSubmissionRow),
    updateRequests: updateReqRows.map(mapUpdateRequestRow),
    reviewDeletionRequests: reviewDelReqRows.map(mapReviewDeletionRequestRow),
    customers: customerRows.map(mapCustomerRow),
    partnerAccounts: accountRows.map((acc) => ({
      id: acc.id,
      partnerId: acc.partner_id,
      partnerName: acc.partner_name || "Archived Partner",
      partnerType: acc.partner_type || "doctor",
      partnerSlug: acc.partner_slug || "",
      partnerActive: acc.partner_active !== 0 && !acc.partner_archived_at,
      archivedAt: acc.partner_archived_at || null,
      email: acc.email,
      createdAt: acc.created_at,
      lastLoginAt: acc.last_login_at || null,
      loginCount: Number(acc.login_count || 0),
      lastLoginIp: acc.last_login_ip || "",
    })),
    authLogs: authLogRows.map(mapAuthLogRow),
    leaderboard,
    customer: customerProfile?.customer || null,
    customerInteractions: customerProfile?.interactions || {
      followedIds: [],
      likedIds: [],
      savedIds: [],
    },
    storageMeta: {
      mode: "server",
      databaseFile: relativeDbPath.startsWith("..") ? DB_FILE : relativeDbPath,
      uploadsDir: "public/uploads/network/<partner-slug>/",
      journalMode: String(journalRow?.journal_mode || "wal").toUpperCase(),
      schemaVersion: Number(schemaVersionRow?.v || 2),
      backupsCount: listBackupCount(),
      persistentEnvHint: "ARKMED_DATA_DIR",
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
    "application/pdf": "pdf",
  };
  const ext = extMap[mime] || (mime === "application/pdf" ? "pdf" : "jpg");
  const safeKind =
    String(kind)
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

export function createApplicationInDb(payload, reqMeta = {}) {
  const db = getDb();
  const normalizedEmail = normalizeEmail(payload.email);
  if (!normalizedEmail) {
    throw new Error("A valid email address is required.");
  }
  if (!payload.password || String(payload.password).length < 6) {
    throw new Error(
      "Please choose a Partner Portal password of at least 6 characters."
    );
  }
  if (!payload.privacyAccepted) {
    throw new Error(
      "You must accept the ArkMed Partner Agreement & Privacy Policy."
    );
  }
  if (!String(payload.agreementSignature || "").trim()) {
    throw new Error("Please enter your full legal name to sign the agreement.");
  }

  // Prevent duplicate partner account email collisions
  const existingAccount = db
    .prepare("SELECT id FROM partner_accounts WHERE LOWER(email) = ?")
    .get(normalizedEmail);
  if (existingAccount) {
    throw new Error(
      "An approved partner account with this email already exists. Please log in at the Partner Portal."
    );
  }
  const existingPending = db
    .prepare(
      "SELECT id FROM applications WHERE LOWER(email) = ? AND status = 'pending'"
    )
    .get(normalizedEmail);
  if (existingPending) {
    throw new Error(
      "A pending application with this email is already awaiting Super Admin review."
    );
  }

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
  const supplyProfile =
    payload.supplyProfile && typeof payload.supplyProfile === "object"
      ? payload.supplyProfile
      : {};
  const specialty =
    payload.specialty ||
    (type === "supply_company"
      ? (Array.isArray(supplyProfile.productCategories) &&
          supplyProfile.productCategories[0]) ||
        "Medical Equipment & Supplies"
      : SPECIALTIES[0]);
  const title =
    payload.title?.trim() ||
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
    Array.isArray(payload.expertise) && payload.expertise.length > 0
      ? payload.expertise
      : type === "supply_company" &&
        Array.isArray(supplyProfile.productCategories) &&
        supplyProfile.productCategories.length > 0
      ? supplyProfile.productCategories
      : [specialty];
  const languages =
    Array.isArray(payload.languages) && payload.languages.length > 0
      ? payload.languages
      : ["English"];

  const passwordHash = hashPassword(payload.password);
  ensureColumn(db, "applications", "supply_profile_json", "TEXT DEFAULT '{}'");
  ensureColumn(db, "partners", "supply_profile_json", "TEXT DEFAULT '{}'");

  db.prepare(`
    INSERT INTO applications (
      id, slug, status, submitted_at, reviewed_at, partner_id, type, name, title,
      specialty, expertise_json, experience_years, beds_count, specialists_count,
      country, city, address, email, phone, website, languages_json, accreditation,
      license_number, consultation_fee, response_time, bio, avatar, cover_image,
      gallery_json, cover_theme, admin_note, password_hash,
      commission_rate, client_discount_rate, outreach_notes,
      privacy_accepted, privacy_accepted_at, agreement_signature, supply_profile_json
    ) VALUES (
      ?, ?, 'pending', ?, NULL, NULL, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, '', ?, NULL, NULL, '', 1, ?, ?, ?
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
    normalizedEmail,
    payload.phone.trim(),
    payload.website?.trim() || "",
    JSON.stringify(languages),
    payload.accreditation?.trim() ||
      (type === "supply_company" &&
      Array.isArray(supplyProfile.certifications) &&
      supplyProfile.certifications.length > 0
        ? supplyProfile.certifications.join(", ")
        : "ArkMed Verified Applicant"),
    payload.licenseNumber?.trim() || "",
    payload.consultationFee?.trim() ||
      (type === "supply_company" ? "B2B Partnership" : "Free 1st Review"),
    payload.responseTime?.trim() || "~2 hrs",
    payload.bio?.trim() || "",
    avatar,
    coverImage,
    JSON.stringify(gallery),
    coverTheme,
    passwordHash,
    submittedAt,
    String(payload.agreementSignature || "").trim(),
    JSON.stringify(supplyProfile)
  );

  logAuthEventInDb({
    actorType: "partner",
    actorId: id,
    email: normalizedEmail,
    fullName: payload.name.trim(),
    eventType: "partner_signup",
    ipAddress: reqMeta.ipAddress || "",
    userAgent: reqMeta.userAgent || "",
    metadata: {
      applicationId: id,
      slug,
      partnerType: type,
      specialty,
      country: payload.country || "Azerbaijan",
      city: payload.city?.trim() || "Baku",
      phone: payload.phone.trim(),
      agreementSignature: String(payload.agreementSignature || "").trim(),
    },
  });

  const row = db.prepare("SELECT * FROM applications WHERE id = ?").get(id);
  return mapApplicationRow(row);
}

export function updateApplicationCommercialTermsInDb(
  appId,
  { commissionRate, clientDiscountRate, outreachNotes }
) {
  const db = getDb();
  const appRow = db.prepare("SELECT * FROM applications WHERE id = ?").get(appId);
  if (!appRow) return null;

  const comm =
    commissionRate !== undefined
      ? parseOptionalRate(commissionRate)
      : appRow.commission_rate;
  const disc =
    clientDiscountRate !== undefined
      ? parseOptionalRate(clientDiscountRate)
      : appRow.client_discount_rate;
  const notes =
    outreachNotes !== undefined
      ? String(outreachNotes || "")
      : appRow.outreach_notes || "";

  db.prepare(`
    UPDATE applications
    SET commission_rate = ?, client_discount_rate = ?, outreach_notes = ?
    WHERE id = ?
  `).run(comm, disc, notes, appId);

  return mapApplicationRow(
    db.prepare("SELECT * FROM applications WHERE id = ?").get(appId)
  );
}

export function approveApplicationInDb(appId, options = {}, reqMeta = {}) {
  const db = getDb();
  const appRow = db.prepare("SELECT * FROM applications WHERE id = ?").get(appId);
  if (!appRow) return null;

  const finalSlug = computeUniqueSlugInDb(
    db,
    options.slug || appRow.slug || appRow.name,
    appRow.id
  );
  ensurePartnerUploadDir(finalSlug);

  const avatar = relocateAssetUrlToSlug(appRow.avatar || "", finalSlug);
  const coverImage = relocateAssetUrlToSlug(appRow.cover_image || "", finalSlug);
  const gallery = safeJsonParse(appRow.gallery_json, []).map((u) =>
    relocateAssetUrlToSlug(u, finalSlug)
  );

  const commissionRate =
    options.commissionRate !== undefined
      ? parseOptionalRate(options.commissionRate)
      : appRow.commission_rate ?? null;
  const clientDiscountRate =
    options.clientDiscountRate !== undefined
      ? parseOptionalRate(options.clientDiscountRate)
      : appRow.client_discount_rate ?? null;
  const outreachNotes =
    options.outreachNotes !== undefined
      ? String(options.outreachNotes || "")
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
  ensureColumn(db, "partners", "supply_profile_json", "TEXT DEFAULT '{}'");

  db.prepare(`
    INSERT INTO partners (
      id, slug, application_id, type, name, title, specialty, expertise_json,
      experience_years, beds_count, specialists_count, country, city, address,
      email, phone, website, languages_json, accreditation, license_number,
      consultation_fee, response_time, bio, avatar, cover_image, gallery_json,
      cover_theme, verified_badge, featured, active, likes, followers,
      commission_rate, client_discount_rate, outreach_notes,
      privacy_accepted, privacy_accepted_at, agreement_signature, supply_profile_json, approved_at
    ) VALUES (
      ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1, 1, 1, ?, ?, ?, ?, ?, ?, ?, ?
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
    normalizeEmail(appRow.email),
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
    commissionRate,
    clientDiscountRate,
    outreachNotes,
    appRow.privacy_accepted ? 1 : 0,
    appRow.privacy_accepted_at || appRow.submitted_at,
    appRow.agreement_signature || appRow.name,
    appRow.supply_profile_json || "{}",
    now
  );

  // Create permanent 1-to-1 Partner Portal account linked to this exact partnerId
  // Uses UPSERT so existing login_count / last_login_at stats are NEVER wiped
  const pwdHash =
    appRow.password_hash || hashPassword(DEMO_PARTNER_PASSWORD);
  const accountEmail = normalizeEmail(appRow.email);
  db.prepare(`
    INSERT INTO partner_accounts (id, partner_id, email, password_hash, created_at, login_count, last_login_ip)
    VALUES (?, ?, ?, ?, ?, 0, '')
    ON CONFLICT(partner_id) DO UPDATE SET
      email = excluded.email,
      password_hash = excluded.password_hash
  `).run(`acc-${partnerId}`, partnerId, accountEmail, pwdHash, now);

  logAuthEventInDb({
    actorType: "partner",
    actorId: partnerId,
    email: accountEmail,
    fullName: appRow.name,
    eventType: "partner_approved",
    ipAddress: reqMeta.ipAddress || "",
    userAgent: reqMeta.userAgent || "",
    metadata: {
      applicationId: appRow.id,
      slug: finalSlug,
      partnerType: appRow.type,
      commissionRate,
      clientDiscountRate,
    },
  });

  db.prepare(`
    UPDATE applications
    SET status = 'approved',
        slug = ?,
        avatar = ?,
        cover_image = ?,
        gallery_json = ?,
        reviewed_at = ?,
        admin_note = ?,
        commission_rate = ?,
        client_discount_rate = ?,
        outreach_notes = ?,
        partner_id = ?
    WHERE id = ?
  `).run(
    finalSlug,
    avatar,
    coverImage,
    JSON.stringify(gallery),
    now,
    options.adminNote ?? appRow.admin_note ?? "",
    commissionRate,
    clientDiscountRate,
    outreachNotes,
    partnerId,
    appRow.id
  );

  const createdRow = db
    .prepare("SELECT * FROM partners WHERE id = ?")
    .get(partnerId);
  return mapPartnerRow(createdRow, [], { includeCommercial: true });
}

export function requestInfoApplicationInDb(appId, adminNote = "") {
  const db = getDb();
  db.prepare(
    "UPDATE applications SET status = 'info_requested', reviewed_at = ?, admin_note = ? WHERE id = ?"
  ).run(
    new Date().toISOString(),
    String(adminNote || "Additional company documents or information requested."),
    appId
  );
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

export function updatePartnerCommercialTermsInDb(
  partnerId,
  { commissionRate, clientDiscountRate, outreachNotes }
) {
  const db = getDb();
  const row = db.prepare("SELECT * FROM partners WHERE id = ?").get(partnerId);
  if (!row) return null;

  const comm =
    commissionRate !== undefined
      ? parseOptionalRate(commissionRate)
      : row.commission_rate;
  const disc =
    clientDiscountRate !== undefined
      ? parseOptionalRate(clientDiscountRate)
      : row.client_discount_rate;
  const notes =
    outreachNotes !== undefined
      ? String(outreachNotes || "")
      : row.outreach_notes || "";

  db.prepare(`
    UPDATE partners
    SET commission_rate = ?, client_discount_rate = ?, outreach_notes = ?
    WHERE id = ?
  `).run(comm, disc, notes, partnerId);

  return db.prepare("SELECT * FROM partners WHERE id = ?").get(partnerId);
}

export function updatePartnerInDb(partnerId, action, payload = {}) {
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
  } else if (action === "update_commercial") {
    return updatePartnerCommercialTermsInDb(partnerId, payload);
  }

  return db.prepare("SELECT * FROM partners WHERE id = ?").get(partnerId);
}

export function deletePartnerInDb(partnerId, reqMeta = {}) {
  const db = getDb();
  const row = db.prepare("SELECT * FROM partners WHERE id = ?").get(partnerId);
  if (!row) return;
  const now = new Date().toISOString();
  // Soft-archive instead of hard DELETE so partner_accounts, reviews, inquiries, and audit history are NEVER destroyed
  db.prepare(
    "UPDATE partners SET active = 0, featured = 0, archived_at = ? WHERE id = ?"
  ).run(now, partnerId);
  logAuthEventInDb({
    actorType: "super_admin",
    actorId: partnerId,
    email: row.email || "",
    fullName: row.name || "",
    eventType: "partner_archived",
    ipAddress: reqMeta.ipAddress || "",
    userAgent: reqMeta.userAgent || "",
    metadata: { partnerId, slug: row.slug, archivedAt: now },
  });
}

/* -------------------------------------------------------------------------- */
/*  Partner Portal Authentication & 1-to-1 Profile Binding                    */
/* -------------------------------------------------------------------------- */

export function authenticatePartnerAccount(email, password, reqMeta = {}) {
  const db = getDb();
  const normEmail = normalizeEmail(email);
  if (!normEmail || !password) {
    return { status: "invalid", error: "Please enter both email and password." };
  }

  const account = db
    .prepare("SELECT * FROM partner_accounts WHERE LOWER(email) = ?")
    .get(normEmail);

  if (account) {
    const partnerRow = db
      .prepare("SELECT * FROM partners WHERE id = ?")
      .get(account.partner_id);
    if (!verifyPassword(password, account.password_hash)) {
      logAuthEventInDb({
        actorType: "partner",
        actorId: account.partner_id,
        email: normEmail,
        fullName: partnerRow?.name || "",
        eventType: "login_failed",
        ipAddress: reqMeta.ipAddress || "",
        userAgent: reqMeta.userAgent || "",
        metadata: { reason: "invalid_password" },
      });
      return { status: "invalid", error: "Invalid email or password." };
    }
    if (!partnerRow) {
      return {
        status: "invalid",
        error: "Linked partner profile no longer exists.",
      };
    }

    const now = new Date().toISOString();
    const nextLoginCount = Number(account.login_count || 0) + 1;
    db.prepare(
      "UPDATE partner_accounts SET last_login_at = ?, login_count = ?, last_login_ip = ? WHERE id = ?"
    ).run(now, nextLoginCount, String(reqMeta.ipAddress || "").slice(0, 80), account.id);

    logAuthEventInDb({
      actorType: "partner",
      actorId: partnerRow.id,
      email: normEmail,
      fullName: partnerRow.name,
      eventType: "login_success",
      ipAddress: reqMeta.ipAddress || "",
      userAgent: reqMeta.userAgent || "",
      metadata: {
        partnerSlug: partnerRow.slug,
        partnerType: partnerRow.type,
        loginCount: nextLoginCount,
      },
    });

    const portalData = getPartnerPortalData(partnerRow.id);
    return {
      status: "ok",
      ...portalData,
    };
  }

  // Check if they registered and are pending or rejected
  const appRow = db
    .prepare(
      "SELECT * FROM applications WHERE LOWER(email) = ? ORDER BY submitted_at DESC LIMIT 1"
    )
    .get(normEmail);
  if (appRow) {
    if (appRow.password_hash && !verifyPassword(password, appRow.password_hash)) {
      logAuthEventInDb({
        actorType: "partner",
        actorId: appRow.id,
        email: normEmail,
        fullName: appRow.name || "",
        eventType: "login_failed",
        ipAddress: reqMeta.ipAddress || "",
        userAgent: reqMeta.userAgent || "",
        metadata: { reason: "invalid_password_application", applicationStatus: appRow.status },
      });
      return { status: "invalid", error: "Invalid email or password." };
    }
    if (appRow.status === "pending") {
      logAuthEventInDb({
        actorType: "partner",
        actorId: appRow.id,
        email: normEmail,
        fullName: appRow.name || "",
        eventType: "login_pending",
        ipAddress: reqMeta.ipAddress || "",
        userAgent: reqMeta.userAgent || "",
        metadata: { applicationId: appRow.id },
      });
      return {
        status: "pending",
        error:
          "Your ArkMed Network registration is currently pending Super Admin approval. Once approved, you can sign in here with these exact credentials.",
      };
    }
    if (appRow.status === "rejected") {
      logAuthEventInDb({
        actorType: "partner",
        actorId: appRow.id,
        email: normEmail,
        fullName: appRow.name || "",
        eventType: "login_rejected",
        ipAddress: reqMeta.ipAddress || "",
        userAgent: reqMeta.userAgent || "",
        metadata: { applicationId: appRow.id },
      });
      return {
        status: "rejected",
        error:
          "Your partner application was not approved. Please contact ArkMed support for details.",
      };
    }
  }

  logAuthEventInDb({
    actorType: "partner",
    actorId: null,
    email: normEmail,
    fullName: "",
    eventType: "login_failed",
    ipAddress: reqMeta.ipAddress || "",
    userAgent: reqMeta.userAgent || "",
    metadata: { reason: "account_not_found" },
  });

  return { status: "invalid", error: "Invalid email or password." };
}

export function getPartnerPortalData(partnerId) {
  const db = getDb();
  const partnerRow = db
    .prepare("SELECT * FROM partners WHERE id = ?")
    .get(partnerId);
  if (!partnerRow) return null;

  const accountRow = db
    .prepare(
      "SELECT id, partner_id, email, created_at, last_login_at, COALESCE(login_count, 0) as login_count, COALESCE(last_login_ip, '') as last_login_ip FROM partner_accounts WHERE partner_id = ?"
    )
    .get(partnerId);
  const reviewRows = db
    .prepare(
      "SELECT * FROM reviews WHERE partner_id = ? ORDER BY date DESC, rowid DESC"
    )
    .all(partnerId);
  const updateReqRows = db
    .prepare(
      "SELECT * FROM profile_update_requests WHERE partner_id = ? ORDER BY submitted_at DESC"
    )
    .all(partnerId);
  const inquiryRows = db
    .prepare(
      "SELECT * FROM inquiries WHERE partner_id = ? AND status = 'approved' ORDER BY created_at DESC"
    )
    .all(partnerId);
  const reviewDelReqRows = db
    .prepare(
      "SELECT * FROM review_deletion_requests WHERE partner_id = ? ORDER BY submitted_at DESC"
    )
    .all(partnerId);

  return {
    partner: mapPartnerRow(
      partnerRow,
      reviewRows.map(mapReviewRow),
      { includeCommercial: true, account: accountRow || null }
    ),
    account: accountRow
      ? {
          id: accountRow.id,
          partnerId: accountRow.partner_id,
          email: accountRow.email,
          createdAt: accountRow.created_at,
          lastLoginAt: accountRow.last_login_at,
          loginCount: Number(accountRow.login_count || 0),
          lastLoginIp: accountRow.last_login_ip || "",
        }
      : null,
    updateRequests: updateReqRows.map(mapUpdateRequestRow),
    inquiries: inquiryRows.map(mapInquiryRow),
    reviewDeletionRequests: reviewDelReqRows.map(mapReviewDeletionRequestRow),
  };
}

/* -------------------------------------------------------------------------- */
/*  Partner Profile Update Requests (Always Requires Super Admin Approval)    */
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

function normalizeFieldValue(field, val) {
  if (field === "expertise" || field === "languages" || field === "gallery") {
    return Array.isArray(val) ? val.filter(Boolean) : [];
  }
  if (field === "experienceYears") {
    return Number(val) || 0;
  }
  if (field === "bedsCount" || field === "specialistsCount") {
    if (val === null || val === undefined || val === "") return null;
    const n = Number(val);
    return Number.isFinite(n) ? n : null;
  }
  return String(val ?? "").trim();
}

export function createProfileUpdateRequestInDb(
  partnerId,
  proposedPayload,
  partnerNote = ""
) {
  const db = getDb();
  const partnerRow = db
    .prepare("SELECT * FROM partners WHERE id = ?")
    .get(partnerId);
  if (!partnerRow) {
    throw new Error("Partner profile not found.");
  }

  const currentPartner = mapPartnerRow(partnerRow, [], {
    includeCommercial: false,
  });
  const slug = currentPartner.slug;

  const previous = {};
  const proposed = {};
  const changedFields = [];

  for (const field of EDITABLE_PARTNER_FIELDS) {
    if (!(field in proposedPayload)) continue;
    const curVal = normalizeFieldValue(field, currentPartner[field]);
    let nextVal = normalizeFieldValue(field, proposedPayload[field]);

    if (field === "avatar" || field === "coverImage") {
      nextVal = relocateAssetUrlToSlug(nextVal, slug);
    } else if (field === "gallery") {
      nextVal = nextVal.map((u) => relocateAssetUrlToSlug(u, slug));
    }

    if (JSON.stringify(curVal) !== JSON.stringify(nextVal)) {
      previous[field] = curVal;
      proposed[field] = nextVal;
      changedFields.push(field);
    }
  }

  if (changedFields.length === 0) {
    throw new Error("No profile changes detected to submit.");
  }

  const id = `UPD-${Math.floor(1000 + Math.random() * 9000)}`;
  const now = new Date().toISOString();

  db.prepare(`
    INSERT INTO profile_update_requests (
      id, partner_id, partner_slug, partner_name, partner_type,
      previous_json, proposed_json, changed_fields_json,
      partner_note, status, admin_note, submitted_at, reviewed_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'pending', '', ?, NULL)
  `).run(
    id,
    partnerId,
    slug,
    currentPartner.name,
    currentPartner.type,
    JSON.stringify(previous),
    JSON.stringify(proposed),
    JSON.stringify(changedFields),
    String(partnerNote || "").trim(),
    now
  );

  const row = db
    .prepare("SELECT * FROM profile_update_requests WHERE id = ?")
    .get(id);
  return mapUpdateRequestRow(row);
}

const FIELD_TO_DB_COL = {
  name: "name",
  title: "title",
  specialty: "specialty",
  expertise: "expertise_json",
  experienceYears: "experience_years",
  bedsCount: "beds_count",
  specialistsCount: "specialists_count",
  country: "country",
  city: "city",
  address: "address",
  phone: "phone",
  website: "website",
  languages: "languages_json",
  accreditation: "accreditation",
  licenseNumber: "license_number",
  consultationFee: "consultation_fee",
  responseTime: "response_time",
  bio: "bio",
  avatar: "avatar",
  coverImage: "cover_image",
  gallery: "gallery_json",
};

export function approveProfileUpdateRequestInDb(requestId, adminNote = "") {
  const db = getDb();
  const reqRow = db
    .prepare("SELECT * FROM profile_update_requests WHERE id = ?")
    .get(requestId);
  if (!reqRow) return null;

  const proposed = safeJsonParse(reqRow.proposed_json, {});
  const setClauses = [];
  const values = [];

  for (const [field, val] of Object.entries(proposed)) {
    const col = FIELD_TO_DB_COL[field];
    if (!col) continue;
    setClauses.push(`${col} = ?`);
    if (col.endsWith("_json")) {
      values.push(JSON.stringify(Array.isArray(val) ? val : []));
    } else {
      values.push(val);
    }
  }

  if (setClauses.length > 0) {
    values.push(reqRow.partner_id);
    db.prepare(
      `UPDATE partners SET ${setClauses.join(", ")} WHERE id = ?`
    ).run(...values);
  }

  const now = new Date().toISOString();
  db.prepare(`
    UPDATE profile_update_requests
    SET status = 'approved', admin_note = ?, reviewed_at = ?
    WHERE id = ?
  `).run(String(adminNote || "").trim(), now, requestId);

  return mapUpdateRequestRow(
    db
      .prepare("SELECT * FROM profile_update_requests WHERE id = ?")
      .get(requestId)
  );
}

export function rejectProfileUpdateRequestInDb(requestId, adminNote = "") {
  const db = getDb();
  const reqRow = db
    .prepare("SELECT * FROM profile_update_requests WHERE id = ?")
    .get(requestId);
  if (!reqRow) return null;

  const now = new Date().toISOString();
  db.prepare(`
    UPDATE profile_update_requests
    SET status = 'rejected', admin_note = ?, reviewed_at = ?
    WHERE id = ?
  `).run(String(adminNote || "").trim(), now, requestId);

  return mapUpdateRequestRow(
    db
      .prepare("SELECT * FROM profile_update_requests WHERE id = ?")
      .get(requestId)
  );
}

/* -------------------------------------------------------------------------- */
/*  Reviews & Inquiries                                                       */
/* -------------------------------------------------------------------------- */

export function addReviewInDb(
  partnerId,
  { author, rating, procedure, comment, customerId = null }
) {
  const db = getDb();
  const id = `rev-${Date.now()}`;
  const date = new Date().toISOString().slice(0, 10);
  const clamped = Math.min(5, Math.max(1, Number(rating) || 5));

  db.prepare(`
    INSERT INTO reviews (id, partner_id, customer_id, author, rating, procedure, comment, date, helpful, verified_patient)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, 0, 1)
  `).run(
    id,
    partnerId,
    customerId || null,
    (author || "Verified Patient").trim(),
    clamped,
    (procedure || "Consultation").trim(),
    comment.trim(),
    date
  );

  let pointsAwarded = 0;
  if (customerId) {
    const partnerRow = db
      .prepare("SELECT name FROM partners WHERE id = ?")
      .get(partnerId);
    pointsAwarded = POINT_RULES.review.points;
    awardCustomerPointsInDb(customerId, {
      action: "review",
      points: pointsAwarded,
      partnerId,
      partnerName: partnerRow?.name || "",
      description: `Reviewed ${partnerRow?.name || "ArkMed partner"}`,
    });
  }

  return {
    ...mapReviewRow(db.prepare("SELECT * FROM reviews WHERE id = ?").get(id)),
    pointsAwarded,
  };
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

export function createReviewDeletionRequestInDb(
  partnerId,
  reviewId,
  reason = ""
) {
  const db = getDb();
  const partnerRow = db
    .prepare("SELECT id, name, slug FROM partners WHERE id = ?")
    .get(partnerId);
  if (!partnerRow) throw new Error("Partner profile not found.");

  const reviewRow = db
    .prepare("SELECT * FROM reviews WHERE id = ? AND partner_id = ?")
    .get(reviewId, partnerId);
  if (!reviewRow) throw new Error("Review not found for your partner profile.");

  const existingPending = db
    .prepare(
      "SELECT id FROM review_deletion_requests WHERE review_id = ? AND partner_id = ? AND status = 'pending'"
    )
    .get(reviewId, partnerId);
  if (existingPending) {
    throw new Error(
      "A deletion request for this review is already pending Super Admin approval."
    );
  }

  const id = `RDR-${Math.floor(1000 + Math.random() * 9000)}`;
  const now = new Date().toISOString();
  db.prepare(`
    INSERT INTO review_deletion_requests (
      id, review_id, partner_id, partner_name, partner_slug,
      review_author, review_rating, review_procedure, review_comment, review_date,
      reason, status, admin_note, submitted_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'pending', '', ?)
  `).run(
    id,
    reviewRow.id,
    partnerRow.id,
    partnerRow.name,
    partnerRow.slug || "",
    reviewRow.author || "",
    Number(reviewRow.rating || 5),
    reviewRow.procedure || "",
    reviewRow.comment || "",
    reviewRow.date || "",
    String(reason || "").trim(),
    now
  );

  return mapReviewDeletionRequestRow(
    db.prepare("SELECT * FROM review_deletion_requests WHERE id = ?").get(id)
  );
}

export function approveReviewDeletionRequestInDb(requestId, adminNote = "") {
  const db = getDb();
  const row = db
    .prepare("SELECT * FROM review_deletion_requests WHERE id = ?")
    .get(requestId);
  if (!row) return null;
  const now = new Date().toISOString();
  db.prepare("DELETE FROM reviews WHERE id = ?").run(row.review_id);
  db.prepare(
    "UPDATE review_deletion_requests SET status = 'approved', admin_note = ?, reviewed_at = ? WHERE id = ?"
  ).run(String(adminNote || "").trim(), now, requestId);
  return mapReviewDeletionRequestRow(
    db
      .prepare("SELECT * FROM review_deletion_requests WHERE id = ?")
      .get(requestId)
  );
}

export function rejectReviewDeletionRequestInDb(requestId, adminNote = "") {
  const db = getDb();
  const row = db
    .prepare("SELECT * FROM review_deletion_requests WHERE id = ?")
    .get(requestId);
  if (!row) return null;
  const now = new Date().toISOString();
  db.prepare(
    "UPDATE review_deletion_requests SET status = 'rejected', admin_note = ?, reviewed_at = ? WHERE id = ?"
  ).run(String(adminNote || "").trim(), now, requestId);
  return mapReviewDeletionRequestRow(
    db
      .prepare("SELECT * FROM review_deletion_requests WHERE id = ?")
      .get(requestId)
  );
}

function mapSiteSubmissionRow(row) {
  return {
    id: row.id,
    category: row.category,
    source: row.source || "main_site",
    organization: row.organization || "",
    contactName: row.contact_name || "",
    email: row.email || "",
    phone: row.phone || "",
    roleOrTopic: row.role_or_topic || "",
    message: row.message || "",
    metadata: safeJsonParse(row.metadata_json, {}),
    status: row.status || "new",
    adminNote: row.admin_note || "",
    reviewedAt: row.reviewed_at || undefined,
    createdAt: row.created_at,
  };
}

export function listSiteSubmissionsFromDb() {
  const db = getDb();
  return db
    .prepare("SELECT * FROM site_submissions ORDER BY created_at DESC")
    .all()
    .map(mapSiteSubmissionRow);
}

export function authenticateSuperAdminInDb(email, password, reqMeta = {}) {
  const db = getDb();
  const normEmail = normalizeEmail(email);
  const pwd = String(password || "");
  if (!normEmail || !pwd) {
    return {
      status: "invalid",
      error: "Please enter both Super Admin email and password.",
    };
  }

  // Ensure default super admin exists (non-destructive)
  const existingDefault = db
    .prepare("SELECT id FROM super_admin_accounts WHERE LOWER(email) = ?")
    .get(DEFAULT_SUPER_ADMIN_EMAIL);
  if (!existingDefault) {
    db.prepare(`
      INSERT INTO super_admin_accounts (id, email, full_name, password_hash, role, active, login_count, created_at)
      VALUES ('super-admin-1', ?, 'ArkMED Super Admin', ?, 'super_admin', 1, 0, ?)
    `).run(
      DEFAULT_SUPER_ADMIN_EMAIL,
      DEFAULT_SUPER_ADMIN_SCRYPT_HASH,
      new Date().toISOString()
    );
  }

  const row = db
    .prepare(
      "SELECT * FROM super_admin_accounts WHERE LOWER(email) = ? AND active = 1"
    )
    .get(normEmail);

  if (!row || !verifyPassword(pwd, row.password_hash)) {
    logAuthEventInDb({
      actorType: "super_admin",
      actorId: row?.id || null,
      email: normEmail,
      fullName: row?.full_name || "Super Admin Login Attempt",
      eventType: "login_failed",
      ipAddress: reqMeta.ipAddress || "",
      userAgent: reqMeta.userAgent || "",
      metadata: { reason: row ? "invalid_password" : "account_not_found" },
    });
    return {
      status: "invalid",
      error: "Invalid Super Admin email or password.",
    };
  }

  const now = new Date().toISOString();
  const nextCount = Number(row.login_count || 0) + 1;
  const ip = String(reqMeta.ipAddress || "").slice(0, 80);
  db.prepare(
    "UPDATE super_admin_accounts SET last_login_at = ?, login_count = ?, last_login_ip = ? WHERE id = ?"
  ).run(now, nextCount, ip, row.id);

  logAuthEventInDb({
    actorType: "super_admin",
    actorId: row.id,
    email: row.email,
    fullName: row.full_name || "ArkMED Super Admin",
    eventType: "login_success",
    ipAddress: ip,
    userAgent: reqMeta.userAgent || "",
    metadata: { loginCount: nextCount },
  });

  return {
    status: "ok",
    admin: {
      id: row.id,
      email: row.email,
      fullName: row.full_name || "ArkMED Super Admin",
    },
  };
}

export function createSiteSubmissionInDb(payload) {
  const db = getDb();
  const ALLOWED_CATS = [
    "procurement_rfq",
    "procurement_supplier",
    "consulting_marketing",
    "faq_question",
  ];
  const category = String(payload.category || "").trim();
  if (!ALLOWED_CATS.includes(category)) {
    throw new Error("Invalid submission category.");
  }
  const message = String(payload.message || "").trim();
  if (!message) throw new Error("Message or project details are required.");
  const email = normalizeEmail(payload.email || "");
  if (category !== "faq_question" && !email) {
    throw new Error("Email address is required.");
  }

  const prefixMap = {
    procurement_rfq: "RFQ",
    procurement_supplier: "SUP",
    consulting_marketing: "CON",
    faq_question: "FAQ",
  };
  const id = `${prefixMap[category] || "SUB"}-${Math.floor(
    10000 + Math.random() * 90000
  )}`;
  const now = new Date().toISOString();
  const organization = String(payload.organization || "").trim();
  const contactName =
    String(payload.contactName || "").trim() ||
    organization ||
    "Website Visitor";

  db.prepare(`
    INSERT INTO site_submissions (
      id, category, source, organization, contact_name, email, phone,
      role_or_topic, message, metadata_json, status, admin_note, created_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'new', '', ?)
  `).run(
    id,
    category,
    String(payload.source || category).trim(),
    organization,
    contactName,
    email,
    String(payload.phone || "").trim(),
    String(payload.roleOrTopic || "").trim(),
    message,
    JSON.stringify(
      payload.metadata && typeof payload.metadata === "object"
        ? payload.metadata
        : {}
    ),
    now
  );

  return mapSiteSubmissionRow(
    db.prepare("SELECT * FROM site_submissions WHERE id = ?").get(id)
  );
}

export function updateSiteSubmissionInDb(id, { status, adminNote }) {
  const db = getDb();
  const row = db.prepare("SELECT * FROM site_submissions WHERE id = ?").get(id);
  if (!row) return null;
  const ALLOWED_STATUSES = ["new", "in_progress", "resolved", "archived"];
  const nextStatus = ALLOWED_STATUSES.includes(status) ? status : row.status;
  const nextNote =
    adminNote !== undefined ? String(adminNote || "").trim() : row.admin_note;
  const now = new Date().toISOString();
  db.prepare(
    "UPDATE site_submissions SET status = ?, admin_note = ?, reviewed_at = ? WHERE id = ?"
  ).run(nextStatus, nextNote, now, id);
  return mapSiteSubmissionRow(
    db.prepare("SELECT * FROM site_submissions WHERE id = ?").get(id)
  );
}

export function deleteSiteSubmissionInDb(id) {
  const db = getDb();
  db.prepare("DELETE FROM site_submissions WHERE id = ?").run(id);
}

export function createPatientInquiryInDb(payload, customerId = null) {
  const db = getDb();
  const id = `PAT-${Math.floor(10000 + Math.random() * 90000)}`;
  const createdAt = new Date().toISOString();
  const serviceName = String(payload.serviceName || "Medical Tourism").trim();
  const attachments = Array.isArray(payload.attachments)
    ? payload.attachments.slice(0, 4)
    : [];

  db.prepare(`
    INSERT INTO inquiries (
      id, partner_id, partner_name, service_name, attachments_json, source,
      customer_id, patient_name, email, phone, message, status, admin_note, created_at
    )
    VALUES (?, '', ?, ?, ?, ?, ?, ?, ?, ?, ?, 'pending_admin', '', ?)
  `).run(
    id,
    serviceName,
    serviceName,
    JSON.stringify(attachments),
    String(payload.source || "main_site"),
    customerId || null,
    String(payload.patientName || "").trim(),
    normalizeEmail(payload.email),
    String(payload.phone || "").trim(),
    String(payload.message || "").trim(),
    createdAt
  );

  return mapInquiryRow(db.prepare("SELECT * FROM inquiries WHERE id = ?").get(id));
}

export function createInquiryInDb(
  partnerId,
  partnerName,
  payload,
  customerId = null
) {
  const db = getDb();
  const id = `INQ-${Math.floor(1000 + Math.random() * 9000)}`;
  const createdAt = new Date().toISOString();

  db.prepare(`
    INSERT INTO inquiries (id, partner_id, partner_name, customer_id, patient_name, email, phone, message, status, admin_note, created_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'pending_admin', '', ?)
  `).run(
    id,
    partnerId,
    partnerName,
    customerId || null,
    payload.patientName.trim(),
    payload.email.trim(),
    payload.phone?.trim() || "",
    payload.message.trim(),
    createdAt
  );

  let pointsAwarded = 0;
  if (customerId) {
    pointsAwarded = POINT_RULES.consult.points;
    awardCustomerPointsInDb(customerId, {
      action: "consult",
      points: pointsAwarded,
      partnerId,
      partnerName: partnerName || "",
      description: `Requested consultation with ${partnerName || "partner"}`,
    });
  }

  return {
    ...mapInquiryRow(db.prepare("SELECT * FROM inquiries WHERE id = ?").get(id)),
    pointsAwarded,
  };
}

export function approveInquiryInDb(inquiryId, adminNote = "") {
  const db = getDb();
  const row = db.prepare("SELECT * FROM inquiries WHERE id = ?").get(inquiryId);
  if (!row) return null;
  const now = new Date().toISOString();
  db.prepare(
    "UPDATE inquiries SET status = 'approved', admin_note = ?, reviewed_at = ? WHERE id = ?"
  ).run(String(adminNote || "").trim(), now, inquiryId);
  return mapInquiryRow(
    db.prepare("SELECT * FROM inquiries WHERE id = ?").get(inquiryId)
  );
}

export function rejectInquiryInDb(inquiryId, adminNote = "") {
  const db = getDb();
  const row = db.prepare("SELECT * FROM inquiries WHERE id = ?").get(inquiryId);
  if (!row) return null;
  const now = new Date().toISOString();
  db.prepare(
    "UPDATE inquiries SET status = 'rejected', admin_note = ?, reviewed_at = ? WHERE id = ?"
  ).run(String(adminNote || "").trim(), now, inquiryId);
  return mapInquiryRow(
    db.prepare("SELECT * FROM inquiries WHERE id = ?").get(inquiryId)
  );
}

/* -------------------------------------------------------------------------- */
/*  Customer Accounts, Gamification Points & Community Leaderboard            */
/* -------------------------------------------------------------------------- */

function mapCustomerRow(row) {
  if (!row) return null;
  return {
    id: row.id,
    name: row.name,
    email: row.email,
    phone: row.phone || "",
    country: row.country || "Azerbaijan",
    city: row.city || "Baku",
    bio: row.bio || "",
    points: Number(row.points || 0),
    createdAt: row.created_at,
    lastLoginAt: row.last_login_at || null,
    loginCount: Number(row.login_count || 0),
    lastLoginIp: row.last_login_ip || "",
  };
}

export function awardCustomerPointsInDb(
  customerId,
  { action, points, partnerId = null, partnerName = "", description = "" }
) {
  const db = getDb();
  const pts = Number(points) || 0;
  db.prepare(
    "UPDATE customer_accounts SET points = MAX(0, points + ?) WHERE id = ?"
  ).run(pts, customerId);
  const id = `pts-${Date.now()}-${crypto.randomBytes(2).toString("hex")}`;
  db.prepare(`
    INSERT INTO customer_point_events (id, customer_id, action, points, partner_id, partner_name, description, created_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `).run(
    id,
    customerId,
    action,
    pts,
    partnerId,
    partnerName,
    description,
    new Date().toISOString()
  );
  return db
    .prepare("SELECT points FROM customer_accounts WHERE id = ?")
    .get(customerId)?.points ?? 0;
}

export function registerCustomerInDb(
  { name, email, password, phone = "", country = "Azerbaijan", city = "Baku" },
  reqMeta = {}
) {
  const db = getDb();
  const cleanName = String(name || "").trim();
  const normEmail = normalizeEmail(email);
  if (!cleanName) throw new Error("Full name is required.");
  if (!normEmail || !normEmail.includes("@")) {
    throw new Error("A valid email address is required.");
  }
  if (!password || String(password).length < 6) {
    throw new Error("Password must be at least 6 characters.");
  }

  const existing = db
    .prepare("SELECT id FROM customer_accounts WHERE LOWER(email) = ?")
    .get(normEmail);
  if (existing) {
    throw new Error(
      "An ArkMed customer account with this email already exists. Please sign in instead."
    );
  }

  const id = `cust-${Date.now()}`;
  const now = new Date().toISOString();
  const pwdHash = hashPassword(password);
  const welcomePts = POINT_RULES.signup.points;
  const cleanPhone = String(phone || "").trim();
  const cleanCountry = String(country || "Azerbaijan").trim();
  const cleanCity = String(city || "Baku").trim();
  const ip = String(reqMeta.ipAddress || "").slice(0, 80);

  db.prepare(`
    INSERT INTO customer_accounts (
      id, name, email, password_hash, phone, country, city, bio, points,
      created_at, last_login_at, login_count, last_login_ip
    ) VALUES (?, ?, ?, ?, ?, ?, ?, '', ?, ?, ?, 1, ?)
  `).run(
    id,
    cleanName,
    normEmail,
    pwdHash,
    cleanPhone,
    cleanCountry,
    cleanCity,
    welcomePts,
    now,
    now,
    ip
  );

  db.prepare(`
    INSERT INTO customer_point_events (id, customer_id, action, points, partner_id, partner_name, description, created_at)
    VALUES (?, ?, 'signup', ?, NULL, '', 'Welcome to ArkMed — Account Created', ?)
  `).run(`pts-${id}-welcome`, id, welcomePts, now);

  logAuthEventInDb({
    actorType: "customer",
    actorId: id,
    email: normEmail,
    fullName: cleanName,
    eventType: "customer_signup",
    ipAddress: ip,
    userAgent: reqMeta.userAgent || "",
    metadata: {
      phone: cleanPhone,
      country: cleanCountry,
      city: cleanCity,
      welcomePoints: welcomePts,
    },
  });

  return getCustomerProfileData(id);
}

export function authenticateCustomerAccount(email, password, reqMeta = {}) {
  const db = getDb();
  const normEmail = normalizeEmail(email);
  if (!normEmail || !password) {
    return { status: "invalid", error: "Please enter both email and password." };
  }
  const row = db
    .prepare("SELECT * FROM customer_accounts WHERE LOWER(email) = ?")
    .get(normEmail);
  if (!row || !verifyPassword(password, row.password_hash)) {
    logAuthEventInDb({
      actorType: "customer",
      actorId: row?.id || null,
      email: normEmail,
      fullName: row?.name || "",
      eventType: "login_failed",
      ipAddress: reqMeta.ipAddress || "",
      userAgent: reqMeta.userAgent || "",
      metadata: { reason: row ? "invalid_password" : "account_not_found" },
    });
    return { status: "invalid", error: "Invalid email or password." };
  }
  const now = new Date().toISOString();
  const nextLoginCount = Number(row.login_count || 0) + 1;
  const ip = String(reqMeta.ipAddress || "").slice(0, 80);
  db.prepare(
    "UPDATE customer_accounts SET last_login_at = ?, login_count = ?, last_login_ip = ? WHERE id = ?"
  ).run(now, nextLoginCount, ip, row.id);

  logAuthEventInDb({
    actorType: "customer",
    actorId: row.id,
    email: normEmail,
    fullName: row.name,
    eventType: "login_success",
    ipAddress: ip,
    userAgent: reqMeta.userAgent || "",
    metadata: {
      loginCount: nextLoginCount,
      country: row.country || "",
      city: row.city || "",
    },
  });

  return { status: "ok", ...getCustomerProfileData(row.id) };
}

export function updateCustomerProfileInDb(
  customerId,
  { name, phone, country, city, bio }
) {
  const db = getDb();
  const row = db
    .prepare("SELECT * FROM customer_accounts WHERE id = ?")
    .get(customerId);
  if (!row) return null;

  db.prepare(`
    UPDATE customer_accounts
    SET name = ?, phone = ?, country = ?, city = ?, bio = ?
    WHERE id = ?
  `).run(
    String(name ?? row.name).trim() || row.name,
    String(phone ?? row.phone ?? "").trim(),
    String(country ?? row.country ?? "Azerbaijan").trim(),
    String(city ?? row.city ?? "Baku").trim(),
    String(bio ?? row.bio ?? "").trim(),
    customerId
  );

  return getCustomerProfileData(customerId);
}

export function toggleCustomerInteractionInDb(customerId, partnerId, kind) {
  const db = getDb();
  if (!["follow", "like", "save"].includes(kind)) {
    throw new Error("Invalid interaction type.");
  }
  const partnerRow = db
    .prepare("SELECT id, name FROM partners WHERE id = ?")
    .get(partnerId);
  if (!partnerRow) throw new Error("Partner not found.");

  const existing = db
    .prepare(
      "SELECT 1 FROM customer_interactions WHERE customer_id = ? AND partner_id = ? AND kind = ?"
    )
    .get(customerId, partnerId, kind);

  const ptsValue = POINT_RULES[kind]?.points || 5;
  let active = false;
  let delta = 0;

  if (existing) {
    db.prepare(
      "DELETE FROM customer_interactions WHERE customer_id = ? AND partner_id = ? AND kind = ?"
    ).run(customerId, partnerId, kind);
    if (kind === "follow") {
      db.prepare(
        "UPDATE partners SET followers = MAX(0, followers - 1) WHERE id = ?"
      ).run(partnerId);
    } else if (kind === "like") {
      db.prepare(
        "UPDATE partners SET likes = MAX(0, likes - 1) WHERE id = ?"
      ).run(partnerId);
    }
    delta = -ptsValue;
    active = false;
    awardCustomerPointsInDb(customerId, {
      action: `un${kind}`,
      points: delta,
      partnerId,
      partnerName: partnerRow.name,
      description:
        kind === "follow"
          ? `Unfollowed ${partnerRow.name}`
          : kind === "like"
          ? `Removed like from ${partnerRow.name}`
          : `Removed ${partnerRow.name} from saved`,
    });
  } else {
    db.prepare(
      "INSERT INTO customer_interactions (customer_id, partner_id, kind, created_at) VALUES (?, ?, ?, ?)"
    ).run(customerId, partnerId, kind, new Date().toISOString());
    if (kind === "follow") {
      db.prepare("UPDATE partners SET followers = followers + 1 WHERE id = ?").run(
        partnerId
      );
    } else if (kind === "like") {
      db.prepare("UPDATE partners SET likes = likes + 1 WHERE id = ?").run(
        partnerId
      );
    }
    delta = ptsValue;
    active = true;
    awardCustomerPointsInDb(customerId, {
      action: kind,
      points: delta,
      partnerId,
      partnerName: partnerRow.name,
      description:
        kind === "follow"
          ? `Followed ${partnerRow.name}`
          : kind === "like"
          ? `Liked ${partnerRow.name}`
          : `Saved ${partnerRow.name}`,
    });
  }

  return {
    active,
    delta,
    partnerName: partnerRow.name,
    ...getCustomerProfileData(customerId),
  };
}

export function getLeaderboardInDb(limit = 30) {
  const db = getDb();
  const rows = db
    .prepare(
      `SELECT id, name, country, city, points, created_at
       FROM customer_accounts
       ORDER BY points DESC, created_at ASC
       LIMIT ?`
    )
    .all(limit);

  const interactionCounts = db
    .prepare(
      `SELECT customer_id, kind, COUNT(*) as c
       FROM customer_interactions
       GROUP BY customer_id, kind`
    )
    .all();

  const consultCounts = db
    .prepare(
      `SELECT customer_id, COUNT(*) as c
       FROM inquiries
       WHERE customer_id IS NOT NULL
       GROUP BY customer_id`
    )
    .all();

  const reviewCounts = db
    .prepare(
      `SELECT customer_id, COUNT(*) as c
       FROM reviews
       WHERE customer_id IS NOT NULL
       GROUP BY customer_id`
    )
    .all();

  const interMap = {};
  for (const r of interactionCounts) {
    if (!interMap[r.customer_id]) {
      interMap[r.customer_id] = { follow: 0, like: 0, save: 0 };
    }
    interMap[r.customer_id][r.kind] = Number(r.c || 0);
  }
  const consultMap = {};
  for (const r of consultCounts) consultMap[r.customer_id] = Number(r.c || 0);
  const reviewMap = {};
  for (const r of reviewCounts) reviewMap[r.customer_id] = Number(r.c || 0);

  return rows.map((row, idx) => {
    const seedMatch = SEED_CUSTOMERS.find((s) => s.id === row.id);
    const ic = interMap[row.id] || { follow: 0, like: 0, save: 0 };
    const consults =
      (consultMap[row.id] || 0) + (seedMatch?.consultsCount || 0);
    const reviews = (reviewMap[row.id] || 0) + (seedMatch?.reviewsCount || 0);
    return {
      rank: idx + 1,
      id: row.id,
      name: row.name,
      country: row.country || "Azerbaijan",
      city: row.city || "Baku",
      points: Number(row.points || 0),
      followsCount: ic.follow,
      likesCount: ic.like,
      savesCount: ic.save,
      consultsCount: consults,
      reviewsCount: reviews,
    };
  });
}

export function getCustomerProfileData(customerId) {
  const db = getDb();
  const row = db
    .prepare("SELECT * FROM customer_accounts WHERE id = ?")
    .get(customerId);
  if (!row) return null;

  const interRows = db
    .prepare(
      "SELECT partner_id, kind FROM customer_interactions WHERE customer_id = ? ORDER BY created_at DESC"
    )
    .all(customerId);

  const followedIds = [];
  const likedIds = [];
  const savedIds = [];
  for (const r of interRows) {
    if (r.kind === "follow") followedIds.push(r.partner_id);
    else if (r.kind === "like") likedIds.push(r.partner_id);
    else if (r.kind === "save") savedIds.push(r.partner_id);
  }

  const eventRows = db
    .prepare(
      "SELECT * FROM customer_point_events WHERE customer_id = ? ORDER BY created_at DESC LIMIT 40"
    )
    .all(customerId);

  const inqRows = db
    .prepare(
      "SELECT * FROM inquiries WHERE customer_id = ? ORDER BY created_at DESC"
    )
    .all(customerId);

  const revRows = db
    .prepare(
      `SELECT r.*, p.name as partner_name, p.slug as partner_slug
       FROM reviews r
       JOIN partners p ON p.id = r.partner_id
       WHERE r.customer_id = ?
       ORDER BY r.date DESC, r.rowid DESC`
    )
    .all(customerId);

  const leaderboard = getLeaderboardInDb(50);
  const rankEntry = leaderboard.find((e) => e.id === customerId);

  return {
    customer: {
      ...mapCustomerRow(row),
      rank: rankEntry?.rank || leaderboard.length + 1,
    },
    interactions: {
      followedIds,
      likedIds,
      savedIds,
    },
    pointEvents: eventRows.map((e) => ({
      id: e.id,
      action: e.action,
      points: Number(e.points || 0),
      partnerId: e.partner_id || undefined,
      partnerName: e.partner_name || "",
      description: e.description || "",
      createdAt: e.created_at,
    })),
    inquiries: inqRows.map(mapInquiryRow),
    reviews: revRows.map((r) => ({
      ...mapReviewRow(r),
      partnerId: r.partner_id,
      partnerName: r.partner_name,
      partnerSlug: r.partner_slug,
    })),
    leaderboard,
  };
}

export function resetDatabaseToSeed(reqMeta = {}) {
  const db = getDb();
  // Always snapshot a full backup to database/backups/ BEFORE any demo reset!
  const backup = createDatabaseBackup("pre-reset", db);
  db.exec(`
    DELETE FROM customer_point_events;
    DELETE FROM customer_interactions;
    DELETE FROM customer_accounts;
    DELETE FROM review_deletion_requests;
    DELETE FROM profile_update_requests;
    DELETE FROM partner_accounts;
    DELETE FROM reviews;
    DELETE FROM inquiries;
    DELETE FROM partners;
    DELETE FROM applications;
  `);
  seedDatabase(db);
  // Note: auth_audit_logs is NEVER cleared on reset so login/signup audit history stays permanent.
  logAuthEventInDb({
    actorType: "super_admin",
    actorId: "super-admin",
    email: "admin@arkmed.az",
    fullName: "ArkMed Super Admin",
    eventType: "admin_reset_demo",
    ipAddress: reqMeta.ipAddress || "",
    userAgent: reqMeta.userAgent || "",
    metadata: { backupFilename: backup?.filename || null },
  });
  return getFullNetworkState({ isSuperAdmin: true });
}
