import { NextResponse } from "next/server";
import {
  approveProfileUpdateRequestInDb,
  getFullNetworkState,
  rejectProfileUpdateRequestInDb,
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
      const updated = approveProfileUpdateRequestInDb(id, body.adminNote || "");
      if (!updated) {
        return NextResponse.json(
          { error: "Update request not found" },
          { status: 404 }
        );
      }
      return NextResponse.json({
        request: updated,
        state: getFullNetworkState({ isSuperAdmin: true }),
      });
    }

    if (body.action === "reject") {
      const updated = rejectProfileUpdateRequestInDb(id, body.adminNote || "");
      if (!updated) {
        return NextResponse.json(
          { error: "Update request not found" },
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
      { error: err.message || "Failed to process update request" },
      { status: 500 }
    );
  }
}

