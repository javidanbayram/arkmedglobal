import { NextResponse } from "next/server";
import {
  deleteSiteSubmissionInDb,
  listSiteSubmissionsFromDb,
  updateSiteSubmissionInDb,
} from "../../../../../lib/db";
import { isSuperAdminRequest } from "../../../../../lib/auth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function PATCH(request, context) {
  if (!isSuperAdminRequest(request)) {
    return NextResponse.json(
      { error: "Super Admin authorization required." },
      { status: 403 }
    );
  }
  try {
    const { id } = await context.params;
    const body = await request.json().catch(() => ({}));
    const updated = updateSiteSubmissionInDb(decodeURIComponent(id), body);
    if (!updated) {
      return NextResponse.json(
        { error: "Submission not found." },
        { status: 404 }
      );
    }
    return NextResponse.json({
      submission: updated,
      siteSubmissions: listSiteSubmissionsFromDb(),
    });
  } catch (err) {
    return NextResponse.json(
      { error: err.message || "Failed to update submission" },
      { status: 500 }
    );
  }
}

export async function DELETE(request, context) {
  if (!isSuperAdminRequest(request)) {
    return NextResponse.json(
      { error: "Super Admin authorization required." },
      { status: 403 }
    );
  }
  const { id } = await context.params;
  deleteSiteSubmissionInDb(decodeURIComponent(id));
  return NextResponse.json({
    deleted: true,
    siteSubmissions: listSiteSubmissionsFromDb(),
  });
}

