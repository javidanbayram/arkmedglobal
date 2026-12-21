import { NextResponse } from "next/server";
import { createPatientInquiryInDb, getFullNetworkState } from "../../../../lib/db";
import {
  getCustomerSessionFromRequest,
  getPartnerSessionFromRequest,
  isSuperAdminRequest,
} from "../../../../lib/auth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request) {
  try {
    const body = await request.json().catch(() => ({}));
    if (
      !body.patientName?.trim() ||
      !body.email?.trim() ||
      !body.message?.trim()
    ) {
      return NextResponse.json(
        { error: "Please complete your name, email, and medical inquiry details." },
        { status: 400 }
      );
    }

    const customerSession = getCustomerSessionFromRequest(request);
    const partnerSession = getPartnerSessionFromRequest(request);
    const isSuperAdmin = isSuperAdminRequest(request);

    const inquiry = createPatientInquiryInDb(
      body,
      customerSession?.customerId || null
    );
    const state = getFullNetworkState({
      isSuperAdmin,
      partnerId: partnerSession?.partnerId || null,
      customerId: customerSession?.customerId || null,
    });

    return NextResponse.json({ inquiry, state }, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { error: err.message || "Failed to submit patient inquiry" },
      { status: 500 }
    );
  }
}

