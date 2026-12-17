import { NextResponse } from "next/server";
import {
  approveApplicationInDb,
  getFullNetworkState,
  rejectApplicationInDb,
  restoreApplicationInDb,
} from "../../../../../lib/db";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function PATCH(request, context) {
  try {
    const { id } = await context.params;
    const body = await request.json();

    if (body.action === "approve") {
      const partner = approveApplicationInDb(id, {
        slug: body.slug,
        verifiedBadge: body.verifiedBadge,
        featured: body.featured,
        adminNote: body.adminNote,
      });
      if (!partner) {
        return NextResponse.json(
          { error: "Application not found" },
          { status: 404 }
        );
      }
      return NextResponse.json({ partner, state: getFullNetworkState() });
    }

    if (body.action === "reject") {
      rejectApplicationInDb(id, body.adminNote || "");
      return NextResponse.json({ state: getFullNetworkState() });
    }

    if (body.action === "restore") {
      restoreApplicationInDb(id);
      return NextResponse.json({ state: getFullNetworkState() });
    }

    return NextResponse.json({ error: "Unknown action" }, { status: 400 });
  } catch (err) {
    return NextResponse.json(
      { error: err.message || "Failed to update application" },
      { status: 500 }
    );
  }
}

