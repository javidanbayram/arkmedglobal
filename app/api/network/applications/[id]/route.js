import { NextResponse } from "next/server";
import {
  approveApplicationInDb,
  getFullNetworkState,
  rejectApplicationInDb,
  requestInfoApplicationInDb,
  restoreApplicationInDb,
  updateApplicationCommercialTermsInDb,
} from "../../../../../lib/db";
import {
  getRequestAuditMeta,
  isSuperAdminRequest,
} from "../../../../../lib/auth";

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
    const body = await request.json();

    if (body.action === "update_commercial") {
      const updated = updateApplicationCommercialTermsInDb(id, {
        commissionRate: body.commissionRate,
        clientDiscountRate: body.clientDiscountRate,
        outreachNotes: body.outreachNotes,
      });
      if (!updated) {
        return NextResponse.json(
          { error: "Application not found" },
          { status: 404 }
        );
      }
      return NextResponse.json({
        application: updated,
        state: getFullNetworkState({ isSuperAdmin: true }),
      });
    }

    if (body.action === "approve") {
      const reqMeta = getRequestAuditMeta(request);
      const partner = approveApplicationInDb(
        id,
        {
          slug: body.slug,
          verifiedBadge: body.verifiedBadge,
          featured: body.featured,
          adminNote: body.adminNote,
          commissionRate: body.commissionRate,
          clientDiscountRate: body.clientDiscountRate,
          outreachNotes: body.outreachNotes,
        },
        reqMeta
      );
      if (!partner) {
        return NextResponse.json(
          { error: "Application not found" },
          { status: 404 }
        );
      }
      return NextResponse.json({
        partner,
        state: getFullNetworkState({ isSuperAdmin: true }),
      });
    }

    if (body.action === "request_info") {
      requestInfoApplicationInDb(id, body.adminNote || "");
      return NextResponse.json({
        state: getFullNetworkState({ isSuperAdmin: true }),
      });
    }

    if (body.action === "reject") {
      rejectApplicationInDb(id, body.adminNote || "");
      return NextResponse.json({
        state: getFullNetworkState({ isSuperAdmin: true }),
      });
    }

    if (body.action === "restore") {
      restoreApplicationInDb(id);
      return NextResponse.json({
        state: getFullNetworkState({ isSuperAdmin: true }),
      });
    }

    return NextResponse.json({ error: "Unknown action" }, { status: 400 });
  } catch (err) {
    return NextResponse.json(
      { error: err.message || "Failed to update application" },
      { status: 500 }
    );
  }
}
