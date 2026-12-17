"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";
import { ArrowLeft, Stethoscope } from "lucide-react";
import PartnerProfileClient from "./network/[slug]/PartnerProfileClient";

function getNetworkSlugFromLocation() {
  if (typeof window === "undefined") return null;
  const path = window.location.pathname.replace(/\/+$/, "");
  const match = path.match(/\/network\/([^/]+)$/);
  if (!match) return null;
  const candidate = match[1];
  if (
    candidate === "admin" ||
    candidate === "partner" ||
    candidate === "agreement" ||
    candidate === "account"
  ) {
    return null;
  }
  return candidate;
}

const subscribeNoop = () => () => {};

export default function NotFound() {
  const dynamicSlug = useSyncExternalStore(
    subscribeNoop,
    getNetworkSlugFromLocation,
    () => null
  );

  if (dynamicSlug) {
    return <PartnerProfileClient slug={dynamicSlug} />;
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-slate-50 px-6 text-center font-sans">
      <span className="flex h-16 w-16 items-center justify-center rounded-3xl bg-ark-950 text-sea-300 shadow-lg">
        <Stethoscope className="h-8 w-8" />
      </span>
      <h1 className="mt-5 text-2xl font-extrabold text-ark-900">
        Page Not Found
      </h1>
      <p className="mt-2 max-w-md text-sm text-slate-500">
        The page you are looking for doesn&apos;t exist or has moved.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Link
          href="/network"
          className="inline-flex items-center gap-2 rounded-full bg-ark-950 px-6 py-3 text-xs font-bold text-white shadow-lg hover:bg-sea-600"
        >
          <ArrowLeft className="h-4 w-4" />
          ArkMed Network
        </Link>
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-6 py-3 text-xs font-bold text-ark-900 hover:bg-slate-100"
        >
          Main Website
        </Link>
      </div>
    </div>
  );
}

