import { NextResponse } from "next/server";
import { createInquiryInDb, getFullNetworkState } from "../../../../lib/db";
import {
  getPartnerSessionFromRequest,
  isSuperAdminRequest,
} from "../../../../lib/auth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request) {
  try {
    const body = await request.json();
    if (!body?.partnerId || !body?.patientName?.trim() || !body?.email?.trim()) {
      return NextResponse.json(
        { error: "Missing required consultation fields" },
        { status: 400 }
      );
    }
    const inquiry = createInquiryInDb(
      body.partnerId,
      body.partnerName || "",
      body
    );
    const isSuperAdmin = isSuperAdminRequest(request);
    const partnerSession = getPartnerSessionFromRequest(request);
    return NextResponse.json(
      {
        inquiry,
        state: getFullNetworkState({
          isSuperAdmin,
          partnerId: partnerSession?.partnerId || null,
        }),
      },
      { status: 201 }
    );
  } catch (err) {
    return NextResponse.json(
      { error: err.message || "Failed to save inquiry" },
      { status: 500 }
    );
  }
}
