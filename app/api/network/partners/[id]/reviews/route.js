import { NextResponse } from "next/server";
import {
  addReviewInDb,
  deleteReviewInDb,
  getFullNetworkState,
  updateReviewHelpfulInDb,
} from "../../../../../../lib/db";
import {
  getCustomerSessionFromRequest,
  getPartnerSessionFromRequest,
  isSuperAdminRequest,
} from "../../../../../../lib/auth";
import { AUTH_REQUIRED_MESSAGE } from "../../../../../../lib/gamification";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function stateForRequest(request) {
  const isSuperAdmin = isSuperAdminRequest(request);
  const partnerSession = getPartnerSessionFromRequest(request);
  const customerSession = getCustomerSessionFromRequest(request);
  const state = getFullNetworkState({
    isSuperAdmin,
    partnerId: partnerSession?.partnerId || null,
    customerId: customerSession?.customerId || null,
  });
  return {
    ...state,
    auth: {
      isSuperAdmin,
      partnerId: partnerSession?.partnerId || null,
      partnerEmail: partnerSession?.email || null,
      customerId: customerSession?.customerId || null,
      customerEmail: customerSession?.email || null,
    },
  };
}

export async function POST(request, context) {
  try {
    const customerSession = getCustomerSessionFromRequest(request);
    if (!customerSession?.customerId) {
      return NextResponse.json(
        { error: AUTH_REQUIRED_MESSAGE, code: "CUSTOMER_AUTH_REQUIRED" },
        { status: 401 }
      );
    }

    const { id } = await context.params;
    const body = await request.json();
    if (!body?.comment?.trim()) {
      return NextResponse.json(
        { error: "Review comment is required" },
        { status: 400 }
      );
    }
    const review = addReviewInDb(id, {
      ...body,
      customerId: customerSession.customerId,
    });
    return NextResponse.json(
      {
        review,
        pointsAwarded: review.pointsAwarded || 0,
        state: stateForRequest(request),
      },
      { status: 201 }
    );
  } catch (err) {
    return NextResponse.json(
      { error: err.message || "Failed to add review" },
      { status: 500 }
    );
  }
}

export async function PATCH(request) {
  try {
    const body = await request.json();
    if (!body?.reviewId) {
      return NextResponse.json({ error: "Missing reviewId" }, { status: 400 });
    }
    updateReviewHelpfulInDb(body.reviewId, body.delta || 1);
    return NextResponse.json({ state: stateForRequest(request) });
  } catch (err) {
    return NextResponse.json(
      { error: err.message || "Failed to update review" },
      { status: 500 }
    );
  }
}

export async function DELETE(request) {
  try {
    if (!isSuperAdminRequest(request)) {
      return NextResponse.json(
        { error: "Super Admin authorization required." },
        { status: 403 }
      );
    }
    const { searchParams } = new URL(request.url);
    const reviewId = searchParams.get("reviewId");
    if (!reviewId) {
      return NextResponse.json({ error: "Missing reviewId" }, { status: 400 });
    }
    deleteReviewInDb(reviewId);
    return NextResponse.json({ state: stateForRequest(request) });
  } catch (err) {
    return NextResponse.json(
      { error: err.message || "Failed to delete review" },
      { status: 500 }
    );
  }
}
