import { NextResponse } from "next/server";
import {
  createProfileUpdateRequestInDb,
  getPartnerPortalData,
} from "../../../../lib/db";
import { getPartnerSessionFromRequest } from "../../../../lib/auth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request) {
  const session = getPartnerSessionFromRequest(request);
  if (!session?.partnerId) {
    return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
  }
  const data = getPartnerPortalData(session.partnerId);
  return NextResponse.json({ updateRequests: data?.updateRequests || [] });
}

export async function POST(request) {
  try {
    const session = getPartnerSessionFromRequest(request);
    if (!session?.partnerId) {
      return NextResponse.json(
        { error: "Please log in to your Partner Portal account first." },
        { status: 401 }
      );
    }

    const body = await request.json().catch(() => ({}));
    const proposed = body.changes || body;
    const partnerNote = body.partnerNote || "";

    const created = createProfileUpdateRequestInDb(
      session.partnerId,
      proposed,
      partnerNote
    );
    const portalData = getPartnerPortalData(session.partnerId);

    return NextResponse.json(
      {
        request: created,
        ...portalData,
      },
      { status: 201 }
    );
  } catch (err) {
    const isClientErr =
      err.message?.includes("No profile changes") ||
      err.message?.includes("not found");
    return NextResponse.json(
      { error: err.message || "Failed to submit profile update request" },
      { status: isClientErr ? 400 : 500 }
    );
  }
}

