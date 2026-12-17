import { NextResponse } from "next/server";
import {
  deletePartnerInDb,
  getFullNetworkState,
  updatePartnerInDb,
} from "../../../../../lib/db";
import {
  getPartnerSessionFromRequest,
  getRequestAuditMeta,
  isSuperAdminRequest,
} from "../../../../../lib/auth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const SUPER_ADMIN_ONLY_ACTIONS = new Set([
  "toggle_featured",
  "toggle_active",
  "update_commercial",
]);

export async function PATCH(request, context) {
  try {
    const { id } = await context.params;
    const body = await request.json();
    const isSuperAdmin = isSuperAdminRequest(request);

    if (SUPER_ADMIN_ONLY_ACTIONS.has(body.action) && !isSuperAdmin) {
      return NextResponse.json(
        { error: "Super Admin authorization required." },
        { status: 403 }
      );
    }

    const updated = updatePartnerInDb(id, body.action, {
      commissionRate: body.commissionRate,
      clientDiscountRate: body.clientDiscountRate,
      outreachNotes: body.outreachNotes,
    });
    if (!updated) {
      return NextResponse.json({ error: "Partner not found" }, { status: 404 });
    }

    const partnerSession = getPartnerSessionFromRequest(request);
    return NextResponse.json({
      state: getFullNetworkState({
        isSuperAdmin,
        partnerId: partnerSession?.partnerId || null,
      }),
    });
  } catch (err) {
    return NextResponse.json(
      { error: err.message || "Failed to update partner" },
      { status: 500 }
    );
  }
}

export async function DELETE(request, context) {
  try {
    if (!isSuperAdminRequest(request)) {
      return NextResponse.json(
        { error: "Super Admin authorization required." },
        { status: 403 }
      );
    }
    const { id } = await context.params;
    const reqMeta = getRequestAuditMeta(request);
    deletePartnerInDb(id, reqMeta);
    return NextResponse.json({
      state: getFullNetworkState({ isSuperAdmin: true }),
    });
  } catch (err) {
    return NextResponse.json(
      { error: err.message || "Failed to delete partner" },
      { status: 500 }
    );
  }
}
