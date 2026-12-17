import fs from "node:fs";
import path from "node:path";
import { NextResponse } from "next/server";
import { UPLOADS_ROOT } from "../../../../lib/db";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const PUBLIC_UPLOADS = path.join(process.cwd(), "public", "uploads");

const MIME_BY_EXT = {
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".gif": "image/gif",
  ".svg": "image/svg+xml",
};

function resolveFileSafely(rootDir, segments) {
  const rootResolved = path.resolve(rootDir);
  const candidate = path.resolve(rootResolved, ...segments);
  if (!candidate.startsWith(rootResolved + path.sep)) return null;
  if (fs.existsSync(candidate) && fs.statSync(candidate).isFile()) {
    return candidate;
  }
  return null;
}

export async function GET(_request, context) {
  try {
    const { path: segments = [] } = await context.params;
    const safeSegments = segments.filter(
      (s) => s && s !== "." && s !== ".." && !s.includes("\\")
    );
    if (safeSegments.length === 0) {
      return NextResponse.json({ error: "Forbidden path" }, { status: 403 });
    }

    let targetPath = null;
    if (safeSegments[0] === "network" && safeSegments.length > 1) {
      targetPath = resolveFileSafely(UPLOADS_ROOT, safeSegments.slice(1));
    }
    if (!targetPath) {
      targetPath = resolveFileSafely(PUBLIC_UPLOADS, safeSegments);
    }

    if (!targetPath) {
      return NextResponse.json({ error: "File not found" }, { status: 404 });
    }

    const ext = path.extname(targetPath).toLowerCase();
    const contentType = MIME_BY_EXT[ext] || "application/octet-stream";
    const data = fs.readFileSync(/*turbopackIgnore: true*/ targetPath);

    return new NextResponse(data, {
      status: 200,
      headers: {
        "Content-Type": contentType,
        "Cache-Control": "public, max-age=31536000, immutable",
      },
    });
  } catch {
    return NextResponse.json({ error: "Could not read file" }, { status: 500 });
  }
}

