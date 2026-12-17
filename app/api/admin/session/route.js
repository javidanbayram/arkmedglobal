import { NextResponse } from "next/server";
import {
  SUPER_ADMIN_COOKIE,
  SUPER_ADMIN_PASSCODE,
  buildCookieOptions,
  getRequestAuditMeta,
  isSuperAdminRequest,
  signSessionToken,
} from "../../../../lib/auth";
import { logAuthEventInDb } from "../../../../lib/db";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request) {
  return NextResponse.json({
    authenticated: isSuperAdminRequest(request),
  });
}

export async function POST(request) {
  try {
    const body = await request.json().catch(() => ({}));
    const reqMeta = getRequestAuditMeta(request);
    const code = String(body.passcode || "")
      .trim()
      .toLowerCase();
    const isDemoQuick = body.demoQuick === true;

    if (!isDemoQuick && code !== SUPER_ADMIN_PASSCODE.toLowerCase()) {
      logAuthEventInDb({
        actorType: "super_admin",
        actorId: "super-admin",
        email: "admin@arkmed.az",
        fullName: "ArkMed Super Admin",
        eventType: "login_failed",
        ipAddress: reqMeta.ipAddress,
        userAgent: reqMeta.userAgent,
      });
      return NextResponse.json(
        { error: "Incorrect Super Admin passcode. Try arkmed2026." },
        { status: 401 }
      );
    }

    logAuthEventInDb({
      actorType: "super_admin",
      actorId: "super-admin",
      email: "admin@arkmed.az",
      fullName: "ArkMed Super Admin",
      eventType: "login_success",
      ipAddress: reqMeta.ipAddress,
      userAgent: reqMeta.userAgent,
      metadata: { demoQuick: isDemoQuick },
    });

    const token = signSessionToken({ role: "super_admin" });
    const res = NextResponse.json({ authenticated: true, sessionToken: token });
    res.cookies.set(SUPER_ADMIN_COOKIE, token, buildCookieOptions(undefined, request));
    return res;
  } catch (err) {
    return NextResponse.json(
      { error: err.message || "Super Admin sign-in failed" },
      { status: 500 }
    );
  }
}

export async function DELETE(request) {
  if (isSuperAdminRequest(request)) {
    const reqMeta = getRequestAuditMeta(request);
    logAuthEventInDb({
      actorType: "super_admin",
      actorId: "super-admin",
      email: "admin@arkmed.az",
      fullName: "ArkMed Super Admin",
      eventType: "logout",
      ipAddress: reqMeta.ipAddress,
      userAgent: reqMeta.userAgent,
    });
  }
  const res = NextResponse.json({ authenticated: false });
  res.cookies.set(SUPER_ADMIN_COOKIE, "", buildCookieOptions(0, request));
  return res;
}

