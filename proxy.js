import { NextResponse } from "next/server";

const ALLOWED_HEADERS = [
  "Content-Type",
  "Authorization",
  "X-ArkMed-Customer-Token",
  "X-ArkMed-Partner-Token",
  "X-ArkMed-Admin-Token",
].join(", ");

const ALLOWED_METHODS = "GET, POST, PATCH, PUT, DELETE, OPTIONS";

function resolveAllowedOrigin(request) {
  const origin = request.headers.get("origin");
  if (!origin) return null;

  const configured = String(process.env.ARKMED_CORS_ORIGINS || "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

  if (configured.length === 0 || configured.includes("*")) {
    return origin;
  }
  if (configured.includes(origin)) {
    return origin;
  }
  return null;
}

export function proxy(request) {
  const allowedOrigin = resolveAllowedOrigin(request);

  if (request.method === "OPTIONS") {
    const preflight = new NextResponse(null, { status: 204 });
    if (allowedOrigin) {
      preflight.headers.set("Access-Control-Allow-Origin", allowedOrigin);
      preflight.headers.set("Access-Control-Allow-Credentials", "true");
      preflight.headers.set("Access-Control-Allow-Methods", ALLOWED_METHODS);
      preflight.headers.set("Access-Control-Allow-Headers", ALLOWED_HEADERS);
      preflight.headers.set("Vary", "Origin");
    }
    return preflight;
  }

  const response = NextResponse.next();
  if (allowedOrigin) {
    response.headers.set("Access-Control-Allow-Origin", allowedOrigin);
    response.headers.set("Access-Control-Allow-Credentials", "true");
    response.headers.set("Access-Control-Allow-Methods", ALLOWED_METHODS);
    response.headers.set("Access-Control-Allow-Headers", ALLOWED_HEADERS);
    response.headers.set("Vary", "Origin");
  }
  return response;
}

export const config = {
  matcher: ["/api/:path*"],
};

