import { NextResponse } from "next/server";
import { authenticateCustomerAccount } from "../../../../lib/db";
import {
  CUSTOMER_COOKIE,
  buildCookieOptions,
  signSessionToken,
} from "../../../../lib/auth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request) {
  try {
    const body = await request.json().catch(() => ({}));
    const result = authenticateCustomerAccount(body.email, body.password);
    if (result.status !== "ok") {
      return NextResponse.json(
        { error: result.error || "Invalid email or password." },
        { status: 401 }
      );
    }

    const token = signSessionToken({
      role: "customer",
      customerId: result.customer.id,
      email: result.customer.email,
    });

    const res = NextResponse.json({
      authenticated: true,
      customer: result.customer,
      interactions: result.interactions,
      pointEvents: result.pointEvents,
      inquiries: result.inquiries,
      reviews: result.reviews,
      leaderboard: result.leaderboard,
    });
    res.cookies.set(CUSTOMER_COOKIE, token, buildCookieOptions());
    return res;
  } catch (err) {
    return NextResponse.json(
      { error: err.message || "Customer sign-in failed" },
      { status: 500 }
    );
  }
}

