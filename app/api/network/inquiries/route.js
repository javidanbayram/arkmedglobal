import { NextResponse } from "next/server";
import { createInquiryInDb, getFullNetworkState } from "../../../../lib/db";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request) {
  try {
    const body = await request.json();
    if (!body?.partnerId || !body?.patientName?.trim() || !body?.email?.trim()) {
      return NextResponse.json(
        { error: "Missing required consultation fields" },
        { status: 400 }
      );
    }
    const inquiry = createInquiryInDb(
      body.partnerId,
      body.partnerName || "",
      body
    );
    return NextResponse.json(
      { inquiry, state: getFullNetworkState() },
      { status: 201 }
    );
  } catch (err) {
    return NextResponse.json(
      { error: err.message || "Failed to save inquiry" },
      { status: 500 }
    );
  }
}

