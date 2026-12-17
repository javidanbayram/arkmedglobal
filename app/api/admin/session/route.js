import { NextResponse } from "next/server";
import {
  SUPER_ADMIN_COOKIE,
  SUPER_ADMIN_PASSCODE,
  buildCookieOptions,
  isSuperAdminRequest,
  signSessionToken,
} from "../../../../lib/auth";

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
    const code = String(body.passcode || "")
      .trim()
      .toLowerCase();
    const isDemoQuick = body.demoQuick === true;

    if (!isDemoQuick && code !== SUPER_ADMIN_PASSCODE.toLowerCase()) {
      return NextResponse.json(
        { error: "Incorrect Super Admin passcode. Try arkmed2026." },
        { status: 401 }
      );
    }

    const token = signSessionToken({ role: "super_admin" });
    const res = NextResponse.json({ authenticated: true });
    res.cookies.set(SUPER_ADMIN_COOKIE, token, buildCookieOptions());
    return res;
  } catch (err) {
    return NextResponse.json(
      { error: err.message || "Super Admin sign-in failed" },
      { status: 500 }
    );
  }
}

export async function DELETE() {
  const res = NextResponse.json({ authenticated: false });
  res.cookies.set(SUPER_ADMIN_COOKIE, "", buildCookieOptions(0));
  return res;
}

