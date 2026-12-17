import { NextResponse } from "next/server";
import { CUSTOMER_COOKIE, buildCookieOptions } from "../../../../lib/auth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST() {
  const res = NextResponse.json({ authenticated: false });
  res.cookies.set(CUSTOMER_COOKIE, "", buildCookieOptions(0));
  return res;
}

