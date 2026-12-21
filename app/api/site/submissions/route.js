import { NextResponse } from "next/server";
import {
  createSiteSubmissionInDb,
  listSiteSubmissionsFromDb,
} from "../../../../lib/db";
import { isSuperAdminRequest } from "../../../../lib/auth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request) {
  if (!isSuperAdminRequest(request)) {
    return NextResponse.json({ siteSubmissions: [] }, { status: 200 });
  }
  return NextResponse.json({ siteSubmissions: listSiteSubmissionsFromDb() });
}

export async function POST(request) {
  try {
    const body = await request.json().catch(() => ({}));
    const submission = createSiteSubmissionInDb(body);
    const isAdmin = isSuperAdminRequest(request);
    return NextResponse.json(
      {
        submission,
        siteSubmissions: isAdmin ? listSiteSubmissionsFromDb() : undefined,
      },
      { status: 201 }
    );
  } catch (err) {
    return NextResponse.json(
      { error: err.message || "Failed to submit form" },
      { status: 400 }
    );
  }
}

