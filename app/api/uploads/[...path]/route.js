import fs from "node:fs";
import path from "node:path";
import { NextResponse } from "next/server";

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

export async function GET(_request, context) {
  try {
    const { path: segments = [] } = await context.params;
    const safeSegments = segments.filter(
      (s) => s && s !== "." && s !== ".." && !s.includes("\\")
    );
    const targetPath = path.resolve(PUBLIC_UPLOADS, ...safeSegments);
    const rootResolved = path.resolve(PUBLIC_UPLOADS);

    if (!targetPath.startsWith(rootResolved + path.sep)) {
      return NextResponse.json({ error: "Forbidden path" }, { status: 403 });
    }
    if (!fs.existsSync(targetPath) || !fs.statSync(targetPath).isFile()) {
      return NextResponse.json({ error: "File not found" }, { status: 404 });
    }

    const ext = path.extname(targetPath).toLowerCase();
    const contentType = MIME_BY_EXT[ext] || "application/octet-stream";
    const data = fs.readFileSync(targetPath);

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

