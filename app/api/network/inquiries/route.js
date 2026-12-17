import { NextResponse } from "next/server";
import { createInquiryInDb, getFullNetworkState } from "../../../../lib/db";
import {
  getCustomerSessionFromRequest,
  getPartnerSessionFromRequest,
  isSuperAdminRequest,
} from "../../../../lib/auth";
import { AUTH_REQUIRED_MESSAGE } from "../../../../lib/gamification";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request) {
  try {
    const customerSession = getCustomerSessionFromRequest(request);
    if (!customerSession?.customerId) {
      return NextResponse.json(
        { error: AUTH_REQUIRED_MESSAGE, code: "CUSTOMER_AUTH_REQUIRED" },
        { status: 401 }
      );
    }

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
      body,
      customerSession.customerId
    );
    const isSuperAdmin = isSuperAdminRequest(request);
    const partnerSession = getPartnerSessionFromRequest(request);
    const state = getFullNetworkState({
      isSuperAdmin,
      partnerId: partnerSession?.partnerId || null,
      customerId: customerSession.customerId,
    });

    return NextResponse.json(
      {
        inquiry,
        pointsAwarded: inquiry.pointsAwarded || 0,
        state: {
          ...state,
          auth: {
            isSuperAdmin,
            partnerId: partnerSession?.partnerId || null,
            partnerEmail: partnerSession?.email || null,
            customerId: customerSession.customerId,
            customerEmail: customerSession.email || null,
          },
        },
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
