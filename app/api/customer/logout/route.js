import { NextResponse } from "next/server";
import {
  CUSTOMER_COOKIE,
  buildCookieOptions,
  getCustomerSessionFromRequest,
  getRequestAuditMeta,
} from "../../../../lib/auth";
import { logAuthEventInDb } from "../../../../lib/db";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request) {
  const session = getCustomerSessionFromRequest(request);
  if (session) {
    const reqMeta = getRequestAuditMeta(request);
    logAuthEventInDb({
      actorType: "customer",
      actorId: session.customerId,
      email: session.email || "",
      eventType: "logout",
      ipAddress: reqMeta.ipAddress,
      userAgent: reqMeta.userAgent,
    });
  }
  const res = NextResponse.json({ authenticated: false });
  res.cookies.set(CUSTOMER_COOKIE, "", buildCookieOptions(0, request));
  return res;
}

