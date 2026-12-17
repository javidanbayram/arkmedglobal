import { NextResponse } from "next/server";
import { saveUploadedImage } from "../../../../lib/db";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_BYTES = 8 * 1024 * 1024; // 8 MB per uploaded image

export async function POST(request) {
  try {
    const formData = await request.formData();
    const file = formData.get("file");
    const slug = String(formData.get("slug") || "draft");
    const kind = String(formData.get("kind") || "photo");

    if (!file || typeof file.arrayBuffer !== "function") {
      return NextResponse.json({ error: "No image file provided" }, { status: 400 });
    }
    if (!file.type || !file.type.startsWith("image/")) {
      return NextResponse.json(
        { error: "Only image files (JPG, PNG, WebP, GIF) are allowed" },
        { status: 400 }
      );
    }
    if (file.size > MAX_BYTES) {
      return NextResponse.json(
        { error: "Image exceeds maximum size of 8MB" },
        { status: 400 }
      );
    }

    const saved = await saveUploadedImage({ file, slug, kind });
    return NextResponse.json(saved, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { error: err.message || "Failed to save image" },
      { status: 500 }
    );
  }
}

