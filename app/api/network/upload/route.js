import { NextResponse } from "next/server";
import { saveUploadedImage } from "../../../../lib/db";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_BYTES = 15 * 1024 * 1024; // 15 MB per uploaded image or PDF document

export async function POST(request) {
  try {
    const formData = await request.formData();
    const file = formData.get("file");
    const slug = String(formData.get("slug") || "draft");
    const kind = String(formData.get("kind") || "photo");

    if (!file || typeof file.arrayBuffer !== "function") {
      return NextResponse.json({ error: "No file provided" }, { status: 400 });
    }
    const isAllowed =
      Boolean(file.type) &&
      (file.type.startsWith("image/") || file.type === "application/pdf");
    if (!isAllowed) {
      return NextResponse.json(
        { error: "Only PDF, JPG, PNG, WebP, or GIF files are allowed" },
        { status: 400 }
      );
    }
    if (file.size > MAX_BYTES) {
      return NextResponse.json(
        { error: "File exceeds maximum size of 15MB" },
        { status: 400 }
      );
    }

    const saved = await saveUploadedImage({ file, slug, kind });
    return NextResponse.json(saved, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { error: err.message || "Failed to save uploaded file" },
      { status: 500 }
    );
  }
}
