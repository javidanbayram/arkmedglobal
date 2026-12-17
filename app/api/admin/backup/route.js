import fs from "node:fs";
import { NextResponse } from "next/server";
import { createDatabaseBackup, getDb } from "../../../../lib/db";
import { getRequestAuditMeta, isSuperAdminRequest } from "../../../../lib/auth";
import { logAuthEventInDb } from "../../../../lib/db";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request) {
  try {
    if (!isSuperAdminRequest(request)) {
      return NextResponse.json(
        { error: "Super Admin authorization required." },
        { status: 403 }
      );
    }

    // Ensure DB is initialized and flush WAL into a clean single-file snapshot
    const db = getDb();
    const backup = createDatabaseBackup("manual-download", db);
    if (!backup || !fs.existsSync(backup.filePath)) {
      return NextResponse.json(
        { error: "Database file not found for backup." },
        { status: 404 }
      );
    }

    const reqMeta = getRequestAuditMeta(request);
    logAuthEventInDb({
      actorType: "super_admin",
      actorId: "super-admin",
      email: "admin@arkmed.az",
      fullName: "ArkMed Super Admin",
      eventType: "database_backup_downloaded",
      ipAddress: reqMeta.ipAddress,
      userAgent: reqMeta.userAgent,
      metadata: { filename: backup.filename, sizeBytes: backup.size },
    });

    const buffer = fs.readFileSync(backup.filePath);
    return new NextResponse(buffer, {
      status: 200,
      headers: {
        "Content-Type": "application/x-sqlite3",
        "Content-Disposition": `attachment; filename="${backup.filename}"`,
        "Content-Length": String(buffer.length),
        "Cache-Control": "no-store",
      },
    });
  } catch (err) {
    return NextResponse.json(
      { error: err.message || "Failed to generate SQLite backup." },
      { status: 500 }
    );
  }
}

