import { NextResponse } from "next/server";
import { createApplicationInDb, getFullNetworkState } from "../../../../lib/db";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request) {
  try {
    const body = await request.json();
    if (!body?.name?.trim() || !body?.email?.trim() || !body?.phone?.trim()) {
      return NextResponse.json(
        { error: "Name, email, and phone are required." },
        { status: 400 }
      );
    }
    const application = createApplicationInDb(body);
    const state = getFullNetworkState();
    return NextResponse.json({ application, state }, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { error: err.message || "Failed to save application" },
      { status: 500 }
    );
  }
}

