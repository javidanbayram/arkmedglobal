import { NextResponse } from "next/server";
import {
  deletePartnerInDb,
  getFullNetworkState,
  updatePartnerInDb,
} from "../../../../../lib/db";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function PATCH(request, context) {
  try {
    const { id } = await context.params;
    const body = await request.json();
    const updated = updatePartnerInDb(id, body.action);
    if (!updated) {
      return NextResponse.json({ error: "Partner not found" }, { status: 404 });
    }
    return NextResponse.json({ state: getFullNetworkState() });
  } catch (err) {
    return NextResponse.json(
      { error: err.message || "Failed to update partner" },
      { status: 500 }
    );
  }
}

export async function DELETE(_request, context) {
  try {
    const { id } = await context.params;
    deletePartnerInDb(id);
    return NextResponse.json({ state: getFullNetworkState() });
  } catch (err) {
    return NextResponse.json(
      { error: err.message || "Failed to delete partner" },
      { status: 500 }
    );
  }
}

