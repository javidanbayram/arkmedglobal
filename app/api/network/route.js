import { NextResponse } from "next/server";
import { getFullNetworkState, resetDatabaseToSeed } from "../../../lib/db";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const state = getFullNetworkState();
    return NextResponse.json(state);
  } catch (err) {
    return NextResponse.json(
      { error: err.message || "Database read failed" },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  try {
    const body = await request.json().catch(() => ({}));
    if (body.action === "reset") {
      const state = resetDatabaseToSeed();
      return NextResponse.json(state);
    }
    return NextResponse.json({ error: "Unknown action" }, { status: 400 });
  } catch (err) {
    return NextResponse.json(
      { error: err.message || "Database action failed" },
      { status: 500 }
    );
  }
}

