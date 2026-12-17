import { NextResponse } from "next/server";
import { getPartnerPortalData } from "../../../../lib/db";
import { getPartnerSessionFromRequest } from "../../../../lib/auth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request) {
  try {
    const session = getPartnerSessionFromRequest(request);
    if (!session?.partnerId) {
      return NextResponse.json({ authenticated: false }, { status: 401 });
    }
    const data = getPartnerPortalData(session.partnerId);
    if (!data) {
      return NextResponse.json({ authenticated: false }, { status: 401 });
    }
    return NextResponse.json({
      authenticated: true,
      ...data,
    });
  } catch (err) {
    return NextResponse.json(
      { error: err.message || "Could not load partner session" },
      { status: 500 }
    );
  }
}

