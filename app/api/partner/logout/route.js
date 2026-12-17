import { NextResponse } from "next/server";
import {
  PARTNER_COOKIE,
  buildCookieOptions,
  getPartnerSessionFromRequest,
  getRequestAuditMeta,
} from "../../../../lib/auth";
import { logAuthEventInDb } from "../../../../lib/db";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request) {
  const session = getPartnerSessionFromRequest(request);
  if (session) {
    const reqMeta = getRequestAuditMeta(request);
    logAuthEventInDb({
      actorType: "partner",
      actorId: session.partnerId,
      email: session.email || "",
      eventType: "logout",
      ipAddress: reqMeta.ipAddress,
      userAgent: reqMeta.userAgent,
    });
  }
  const res = NextResponse.json({ authenticated: false });
  res.cookies.set(PARTNER_COOKIE, "", buildCookieOptions(0, request));
  return res;
}

