import { NextResponse } from "next/server";
import { authenticatePartnerAccount } from "../../../../lib/db";
import {
  PARTNER_COOKIE,
  buildCookieOptions,
  signSessionToken,
} from "../../../../lib/auth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request) {
  try {
    const body = await request.json().catch(() => ({}));
    const email = String(body.email || "").trim();
    const password = String(body.password || "");

    const result = authenticatePartnerAccount(email, password);
    if (result.status === "pending" || result.status === "rejected") {
      return NextResponse.json(
        { error: result.error, code: result.status.toUpperCase() },
        { status: 403 }
      );
    }
    if (result.status !== "ok") {
      return NextResponse.json(
        { error: result.error || "Invalid email or password." },
        { status: 401 }
      );
    }

    const token = signSessionToken({
      role: "partner",
      partnerId: result.partner.id,
      accountId: result.account.id,
      email: result.account.email,
    });

    const res = NextResponse.json({
      authenticated: true,
      partner: result.partner,
      account: {
        id: result.account.id,
        email: result.account.email,
        lastLoginAt: result.account.last_login_at,
      },
      updateRequests: result.updateRequests,
      inquiries: result.inquiries,
    });
    res.cookies.set(PARTNER_COOKIE, token, buildCookieOptions());
    return res;
  } catch (err) {
    return NextResponse.json(
      { error: err.message || "Partner login failed" },
      { status: 500 }
    );
  }
}

