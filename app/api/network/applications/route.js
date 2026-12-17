import { NextResponse } from "next/server";
import { createApplicationInDb, getFullNetworkState } from "../../../../lib/db";
import {
  getPartnerSessionFromRequest,
  getRequestAuditMeta,
  isSuperAdminRequest,
} from "../../../../lib/auth";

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
    const reqMeta = getRequestAuditMeta(request);
    const application = createApplicationInDb(body, reqMeta);
    const isSuperAdmin = isSuperAdminRequest(request);
    const partnerSession = getPartnerSessionFromRequest(request);
    const state = getFullNetworkState({
      isSuperAdmin,
      partnerId: partnerSession?.partnerId || null,
    });
    return NextResponse.json({ application, state }, { status: 201 });
  } catch (err) {
    const msg = err.message || "Failed to save application";
    const isValidation =
      msg.includes("already exists") ||
      msg.includes("awaiting Super Admin") ||
      msg.includes("password") ||
      msg.includes("Privacy Policy") ||
      msg.includes("sign the agreement") ||
      msg.includes("valid email");
    return NextResponse.json(
      { error: msg },
      { status: isValidation ? 400 : 500 }
    );
  }
}
