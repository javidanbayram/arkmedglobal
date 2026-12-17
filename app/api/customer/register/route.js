import { NextResponse } from "next/server";
import { registerCustomerInDb } from "../../../../lib/db";
import {
  CUSTOMER_COOKIE,
  buildCookieOptions,
  getRequestAuditMeta,
  signSessionToken,
} from "../../../../lib/auth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request) {
  try {
    const body = await request.json().catch(() => ({}));
    const reqMeta = getRequestAuditMeta(request);
    const profile = registerCustomerInDb(
      {
        name: body.name,
        email: body.email,
        password: body.password,
        phone: body.phone,
        country: body.country,
        city: body.city,
      },
      reqMeta
    );

    const token = signSessionToken({
      role: "customer",
      customerId: profile.customer.id,
      email: profile.customer.email,
    });

    const res = NextResponse.json(
      { authenticated: true, sessionToken: token, ...profile },
      { status: 201 }
    );
    res.cookies.set(CUSTOMER_COOKIE, token, buildCookieOptions(undefined, request));
    return res;
  } catch (err) {
    const msg = err.message || "Registration failed";
    const isClientErr =
      msg.includes("required") ||
      msg.includes("already exists") ||
      msg.includes("Password");
    return NextResponse.json(
      { error: msg },
      { status: isClientErr ? 400 : 500 }
    );
  }
}

