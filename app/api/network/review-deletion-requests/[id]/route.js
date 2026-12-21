import { NextResponse } from "next/server";
import {
  approveReviewDeletionRequestInDb,
  getFullNetworkState,
  rejectReviewDeletionRequestInDb,
} from "../../../../../lib/db";
import { isSuperAdminRequest } from "../../../../../lib/auth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function PATCH(request, context) {
  try {
    if (!isSuperAdminRequest(request)) {
      return NextResponse.json(
        { error: "Super Admin authorization required." },
        { status: 403 }
      );
    }

    const { id } = await context.params;
    const body = await request.json().catch(() => ({}));

    if (body.action === "approve") {
      const updated = approveReviewDeletionRequestInDb(id, body.adminNote || "");
      if (!updated) {
        return NextResponse.json(
          { error: "Review deletion request not found." },
          { status: 404 }
        );
      }
      return NextResponse.json({
        request: updated,
        state: getFullNetworkState({ isSuperAdmin: true }),
      });
    }

    if (body.action === "reject") {
      const updated = rejectReviewDeletionRequestInDb(id, body.adminNote || "");
      if (!updated) {
        return NextResponse.json(
          { error: "Review deletion request not found." },
          { status: 404 }
        );
      }
      return NextResponse.json({
        request: updated,
        state: getFullNetworkState({ isSuperAdmin: true }),
      });
    }

    return NextResponse.json({ error: "Unknown action" }, { status: 400 });
  } catch (err) {
    return NextResponse.json(
      { error: err.message || "Failed to process review deletion request" },
      { status: 500 }
    );
  }
}

