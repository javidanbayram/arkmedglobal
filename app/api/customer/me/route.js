import { NextResponse } from "next/server";
import {
  getCustomerProfileData,
  updateCustomerProfileInDb,
} from "../../../../lib/db";
import { getCustomerSessionFromRequest } from "../../../../lib/auth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request) {
  const session = getCustomerSessionFromRequest(request);
  if (!session?.customerId) {
    return NextResponse.json({ authenticated: false }, { status: 401 });
  }
  const data = getCustomerProfileData(session.customerId);
  if (!data) {
    return NextResponse.json({ authenticated: false }, { status: 401 });
  }
  return NextResponse.json({ authenticated: true, ...data });
}

export async function PATCH(request) {
  try {
    const session = getCustomerSessionFromRequest(request);
    if (!session?.customerId) {
      return NextResponse.json(
        { error: "Please sign in to update your profile." },
        { status: 401 }
      );
    }
    const body = await request.json().catch(() => ({}));
    const updated = updateCustomerProfileInDb(session.customerId, {
      name: body.name,
      phone: body.phone,
      country: body.country,
      city: body.city,
      bio: body.bio,
    });
    if (!updated) {
      return NextResponse.json({ error: "Account not found" }, { status: 404 });
    }
    return NextResponse.json({ authenticated: true, ...updated });
  } catch (err) {
    return NextResponse.json(
      { error: err.message || "Failed to update profile" },
      { status: 500 }
    );
  }
}

