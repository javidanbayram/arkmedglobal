import { NextResponse } from "next/server";
import {
  SUPER_ADMIN_COOKIE,
  buildCookieOptions,
  getRequestAuditMeta,
  isSuperAdminRequest,
  signSessionToken,
} from "../../../../lib/auth";
import {
  authenticateSuperAdminInDb,
  logAuthEventInDb,
} from "../../../../lib/db";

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
    const result = authenticateSuperAdminInDb(
      body.email,
      body.password,
      reqMeta
    );

    if (result.status !== "ok") {
      return NextResponse.json(
        { error: result.error || "Invalid Super Admin email or password." },
        { status: 401 }
      );
    }

    const token = signSessionToken({
      role: "super_admin",
      adminId: result.admin.id,
      email: result.admin.email,
    });
    const res = NextResponse.json({
      authenticated: true,
      sessionToken: token,
      admin: result.admin,
    });
    res.cookies.set(
      SUPER_ADMIN_COOKIE,
      token,
      buildCookieOptions(undefined, request)
    );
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
      actorId: "super-admin-1",
      email: "info@arkmed.az",
      fullName: "ArkMED Super Admin",
      eventType: "logout",
      ipAddress: reqMeta.ipAddress,
      userAgent: reqMeta.userAgent,
    });
  }
  const res = NextResponse.json({ authenticated: false });
  res.cookies.set(SUPER_ADMIN_COOKIE, "", buildCookieOptions(0, request));
  return res;
}
