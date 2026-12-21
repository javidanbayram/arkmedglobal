import { NextResponse } from "next/server";
import {
  createReviewDeletionRequestInDb,
  getPartnerPortalData,
} from "../../../../lib/db";
import { getPartnerSessionFromRequest } from "../../../../lib/auth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request) {
  try {
    const session = getPartnerSessionFromRequest(request);
    if (!session?.partnerId) {
      return NextResponse.json(
        { error: "Please log in to your Partner Portal account first." },
        { status: 401 }
      );
    }

    const body = await request.json().catch(() => ({}));
    const reviewId = String(body.reviewId || "").trim();
    const reason = String(body.reason || "").trim();
    if (!reviewId) {
      return NextResponse.json(
        { error: "Review ID is required." },
        { status: 400 }
      );
    }

    const created = createReviewDeletionRequestInDb(
      session.partnerId,
      reviewId,
      reason
    );
    const portalData = getPartnerPortalData(session.partnerId);

    return NextResponse.json(
      {
        request: created,
        ...portalData,
      },
      { status: 201 }
    );
  } catch (err) {
    const isClientErr =
      err.message?.includes("not found") ||
      err.message?.includes("already pending");
    return NextResponse.json(
      { error: err.message || "Failed to submit review deletion request" },
      { status: isClientErr ? 400 : 500 }
    );
  }
}

