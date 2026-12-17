import { NextResponse } from "next/server";
import {
  getFullNetworkState,
  toggleCustomerInteractionInDb,
} from "../../../../lib/db";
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

    const body = await request.json().catch(() => ({}));
    const partnerId = body.partnerId;
    const kind = body.kind; // "follow" | "like" | "save"
    if (!partnerId || !["follow", "like", "save"].includes(kind)) {
      return NextResponse.json(
        { error: "Missing partnerId or invalid kind." },
        { status: 400 }
      );
    }

    const result = toggleCustomerInteractionInDb(
      customerSession.customerId,
      partnerId,
      kind
    );

    const isSuperAdmin = isSuperAdminRequest(request);
    const partnerSession = getPartnerSessionFromRequest(request);
    const state = getFullNetworkState({
      isSuperAdmin,
      partnerId: partnerSession?.partnerId || null,
      customerId: customerSession.customerId,
    });

    return NextResponse.json({
      active: result.active,
      delta: result.delta,
      partnerName: result.partnerName,
      customer: result.customer,
      interactions: result.interactions,
      pointEvents: result.pointEvents,
      leaderboard: result.leaderboard,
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
    });
  } catch (err) {
    return NextResponse.json(
      { error: err.message || "Failed to update interaction" },
      { status: 500 }
    );
  }
}

