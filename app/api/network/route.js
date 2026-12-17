import { NextResponse } from "next/server";
import { getFullNetworkState, resetDatabaseToSeed } from "../../../lib/db";
import {
  getCustomerSessionFromRequest,
  getPartnerSessionFromRequest,
  getRequestAuditMeta,
  isSuperAdminRequest,
} from "../../../lib/auth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request) {
  try {
    const isSuperAdmin = isSuperAdminRequest(request);
    const partnerSession = getPartnerSessionFromRequest(request);
    const customerSession = getCustomerSessionFromRequest(request);
    const state = getFullNetworkState({
      isSuperAdmin,
      partnerId: partnerSession?.partnerId || null,
      customerId: customerSession?.customerId || null,
    });
    return NextResponse.json({
      ...state,
      auth: {
        isSuperAdmin,
        partnerId: partnerSession?.partnerId || null,
        partnerEmail: partnerSession?.email || null,
        customerId: customerSession?.customerId || null,
        customerEmail: customerSession?.email || null,
      },
    });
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
      if (!isSuperAdminRequest(request)) {
        return NextResponse.json(
          { error: "Super Admin authorization required" },
          { status: 403 }
        );
      }
      const reqMeta = getRequestAuditMeta(request);
      const state = resetDatabaseToSeed(reqMeta);
      return NextResponse.json({
        ...state,
        auth: {
          isSuperAdmin: true,
          partnerId: null,
          partnerEmail: null,
          customerId: null,
          customerEmail: null,
        },
      });
    }
    return NextResponse.json({ error: "Unknown action" }, { status: 400 });
  } catch (err) {
    return NextResponse.json(
      { error: err.message || "Database action failed" },
      { status: 500 }
    );
  }
}
