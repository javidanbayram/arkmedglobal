"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  Award,
  BadgeCheck,
  Building2,
  CheckCircle2,
  Edit3,
  ExternalLink,
  FileText,
  Globe2,
  HelpCircle,
  Hospital,
  KeyRound,
  Languages,
  Mail,
  MapPin,
  Package,
  PenTool,
  Percent,
  Phone,
  RotateCcw,
  Save,
  Stethoscope,
  Tag,
  XCircle,
} from "lucide-react";

import {
  getCountryFlag,
  getInitials,
  slugifyHandle,
} from "../lib/networkStore";
import { getSupplyCompanyT } from "../lib/supplyCompanyConfig";

const EASE = [0.22, 1, 0.36, 1];

export const VERIFIED_BADGES = [
  "ArkMed Verified",
  "Board Certified",
  "JCI Accredited",
  "Top Specialist",
  "Top Rated Clinic",
  "Verified Medical Supplier",
];

export const TYPE_STYLES = {
  doctor: {
    label: "Doctor",
    icon: Stethoscope,
    cls: "bg-sky-50 text-sky-700 border-sky-200",
  },
  clinic: {
    label: "Clinic",
    icon: Building2,
    cls: "bg-sea-50 text-sea-700 border-sea-200",
  },
  hospital: {
    label: "Hospital",
    icon: Hospital,
    cls: "bg-amber-50 text-amber-700 border-amber-200",
  },
  supply_company: {
    label: "Medical Supply Company",
    icon: Package,
    cls: "bg-indigo-50 text-indigo-700 border-indigo-200",
  },
};

export const STATUS_STYLES = {
  pending: "bg-amber-100 text-amber-800 border-amber-200",
  info_requested: "bg-sky-100 text-sky-800 border-sky-200",
  approved: "bg-emerald-100 text-emerald-800 border-emerald-200",
  rejected: "bg-rose-100 text-rose-800 border-rose-200",
};

const UPDATE_FIELD_LABELS = {
  name: "Partner Name",
  title: "Title / Tagline",
  specialty: "Primary Specialty",
  expertise: "Areas of Expertise",
  experienceYears: "Experience (Yrs)",
  bedsCount: "Hospital Beds",
  specialistsCount: "Specialists Count",
  country: "Country",
  city: "City",
  address: "Address",
  phone: "Phone / WhatsApp",
  website: "Website",
  languages: "Languages",
  accreditation: "Accreditation",
  licenseNumber: "License #",
  consultationFee: "First Consultation",
  responseTime: "Response Time",
  bio: "Clinical Bio",
  avatar: "Profile Photo / Logo",
  coverImage: "Cover Banner",
  gallery: "Facility Gallery",
};

export function formatDate(iso) {
  if (!iso) return "—";
  try {
    return new Date(iso).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  } catch {
    return String(iso).slice(0, 10);
  }
}

export function formatDateTime(iso) {
  if (!iso) return "—";
  try {
    return new Date(iso).toLocaleString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch {
    return String(iso).slice(0, 16).replace("T", " ");
  }
}

function renderDiffVal(field, val) {
  if (field === "avatar" || field === "coverImage") {
    if (!val) return <span className="italic text-slate-400">None</span>;
    return (
      /* eslint-disable-next-line @next/next/no-img-element */
      <img
        src={val}
        alt={field}
        className="h-12 w-20 rounded-lg border border-slate-200 object-cover"
      />
    );
  }
  if (field === "gallery") {
    const arr = Array.isArray(val) ? val : [];
    if (arr.length === 0)
      return <span className="italic text-slate-400">No photos</span>;
    return (
      <div className="flex flex-wrap gap-1.5">
        {arr.map((src, idx) => (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img
            key={idx}
            src={src}
            alt={`Gallery ${idx + 1}`}
            className="h-10 w-14 rounded-lg border border-slate-200 object-cover"
          />
        ))}
      </div>
    );
  }
  if (Array.isArray(val)) return val.length > 0 ? val.join(", ") : "—";
  if (val === null || val === undefined || val === "") {
    return <span className="italic text-slate-400">Empty</span>;
  }
  return String(val);
}

export function ApplicationReviewCard({
  app,
  lang = "en",
  pt,
  ntTypes,
  onApproved,
  onRequestInfo,
  onRejected,
  onRestored,
  onSaveCommercial,
}) {
  const ad = pt.admin;
  const sc = getSupplyCompanyT(lang);
  const isSupply = app.type === "supply_company";
  const sp = app.supplyProfile || {};
  const [slug, setSlug] = useState(app.slug || slugifyHandle(app.name));
  const [badge, setBadge] = useState(
    app.type === "hospital"
      ? "JCI Accredited"
      : app.type === "clinic"
      ? "Top Rated Clinic"
      : app.type === "supply_company"
      ? "Verified Medical Supplier"
      : "Board Certified"
  );
  const [featured, setFeatured] = useState(true);
  const [note, setNote] = useState(app.adminNote || "");
  const [commissionRate, setCommissionRate] = useState(
    app.commissionRate != null ? String(app.commissionRate) : ""
  );
  const [clientDiscountRate, setClientDiscountRate] = useState(
    app.clientDiscountRate != null ? String(app.clientDiscountRate) : ""
  );
  const [outreachNotes, setOutreachNotes] = useState(app.outreachNotes || "");
  const [savingDraft, setSavingDraft] = useState(false);
  const [expanded, setExpanded] = useState(
    app.status === "pending" || app.status === "info_requested"
  );

  const commNum = commissionRate !== "" ? Number(commissionRate) : null;
  const discNum = clientDiscountRate !== "" ? Number(clientDiscountRate) : null;
  const netShare =
    commNum != null && discNum != null
      ? Number((commNum - discNum).toFixed(2))
      : commNum;
  const discountExceedsCommission =
    commNum != null && discNum != null && discNum > commNum;

  const typeMeta = TYPE_STYLES[app.type] || TYPE_STYLES.doctor;
  const TypeIcon = typeMeta.icon;
  const flag = getCountryFlag(app.country);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.28, ease: EASE }}
      className={`overflow-hidden rounded-3xl border bg-white shadow-sm transition-all ${
        app.status === "pending"
          ? "border-amber-200/90 shadow-amber-900/[0.04]"
          : "border-slate-200/90"
      }`}
    >
      <div className="flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center sm:p-6">
        <div className="flex items-start gap-4">
          {app.avatar ? (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img
              src={app.avatar}
              alt={app.name}
              className="h-14 w-14 shrink-0 rounded-2xl border border-slate-200 object-cover"
            />
          ) : (
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-ark-900 to-sea-600 text-base font-extrabold text-white">
              {getInitials(app.name)}
            </div>
          )}

          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-[11px] font-bold text-slate-400">
                {app.id}
              </span>
              <span
                className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[10px] font-bold ${typeMeta.cls}`}
              >
                <TypeIcon className="h-3 w-3" />
                {ntTypes[app.type] || typeMeta.label}
              </span>
              <span
                className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider ${
                  STATUS_STYLES[app.status] || STATUS_STYLES.pending
                }`}
              >
                {app.status === "info_requested"
                  ? sc.admin.infoRequestedBadge
                  : pt.common[app.status] || app.status}
              </span>
            </div>

            <h3 className="mt-1 text-base font-extrabold text-ark-900 sm:text-lg">
              {app.name}
            </h3>
            <p className="text-xs font-semibold text-sea-600">
              {app.title} · {app.specialty}
            </p>
            <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500">
              <span>
                {flag} {app.city}, {app.country}
              </span>
              <span>· {app.experienceYears}+ yrs exp</span>
              <span>· Submitted {formatDate(app.submittedAt)}</span>
            </div>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            className="cursor-pointer rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-xs font-bold text-ark-900 hover:border-sea-300 hover:bg-sea-50"
          >
            {expanded ? ad.hideDetails : ad.inspectApp}
          </button>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: EASE }}
            className="overflow-hidden border-t border-slate-100"
          >
            <div className="grid gap-6 bg-slate-50/60 p-5 sm:p-6 lg:grid-cols-[1.35fr_1fr]">
              <div className="space-y-4">
                <div>
                  <p className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
                    {ad.bioOverview}
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-700 sm:text-sm">
                    {app.bio || "No bio provided."}
                  </p>
                </div>

                <div className="grid gap-3 rounded-2xl border border-slate-200/80 bg-white p-4 text-xs sm:grid-cols-2">
                  <div className="flex items-center gap-2 text-slate-700">
                    <Mail className="h-4 w-4 shrink-0 text-sea-600" />
                    <span className="truncate font-medium">{app.email}</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-700">
                    <Phone className="h-4 w-4 shrink-0 text-sea-600" />
                    <span className="font-medium">{app.phone}</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-700">
                    <MapPin className="h-4 w-4 shrink-0 text-sea-600" />
                    <span className="truncate">
                      {app.address || `${app.city}, ${app.country}`}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-700">
                    <Award className="h-4 w-4 shrink-0 text-sea-600" />
                    <span className="truncate">
                      {app.accreditation || "Not specified"}
                    </span>
                  </div>
                  {app.licenseNumber && (
                    <div className="flex items-center gap-2 text-slate-700">
                      <BadgeCheck className="h-4 w-4 shrink-0 text-sea-600" />
                      <span className="font-mono">{app.licenseNumber}</span>
                    </div>
                  )}
                  {app.website && (
                    <div className="flex items-center gap-2 text-slate-700">
                      <Globe2 className="h-4 w-4 shrink-0 text-sea-600" />
                      <a
                        href={app.website}
                        target="_blank"
                        rel="noreferrer"
                        className="truncate text-sea-600 hover:underline"
                      >
                        {app.website}
                      </a>
                    </div>
                  )}
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {(app.expertise || []).map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-sea-200 bg-sea-50 px-2.5 py-1 text-[11px] font-semibold text-ark-900"
                    >
                      {tag}
                    </span>
                  ))}
                  {(app.languages || []).map((lang) => (
                    <span
                      key={lang}
                      className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-medium text-slate-600"
                    >
                      <Languages className="h-3 w-3 text-sea-600" />
                      {lang}
                    </span>
                  ))}
                </div>

                {/* Supply Company Structured Details (Sections A–G + Uploaded Docs) */}
                {isSupply && (
                  <div className="space-y-3 rounded-2xl border border-indigo-200/80 bg-indigo-50/40 p-4 text-xs">
                    <p className="font-extrabold uppercase tracking-wider text-indigo-900">
                      {sc.admin.supplySummaryTitle}
                    </p>
                    <div className="grid gap-2 sm:grid-cols-2">
                      {sp.contactPerson && (
                        <p className="text-slate-700">
                          <strong className="text-ark-900">Contact Person:</strong>{" "}
                          {sp.contactPerson}
                        </p>
                      )}
                      {sp.establishmentYear && (
                        <p className="text-slate-700">
                          <strong className="text-ark-900">Established:</strong>{" "}
                          {sp.establishmentYear}
                        </p>
                      )}
                      {Array.isArray(sp.businessRoles) &&
                        sp.businessRoles.length > 0 && (
                          <p className="text-slate-700">
                            <strong className="text-ark-900">Role:</strong>{" "}
                            {sp.businessRoles.join(", ")}
                          </p>
                        )}
                      {sp.operatingCountries && (
                        <p className="text-slate-700">
                          <strong className="text-ark-900">Operates in:</strong>{" "}
                          {sp.operatingCountries}
                        </p>
                      )}
                      {sp.internationalBrands && (
                        <p className="sm:col-span-2 text-slate-700">
                          <strong className="text-ark-900">
                            International Brands:
                          </strong>{" "}
                          {sp.internationalBrands}
                        </p>
                      )}
                      {sp.targetCooperationCountries && (
                        <p className="sm:col-span-2 text-slate-700">
                          <strong className="text-ark-900">
                            Target Markets:
                          </strong>{" "}
                          {sp.targetCooperationCountries}
                        </p>
                      )}
                    </div>

                    {Array.isArray(sp.activityFields) &&
                      sp.activityFields.length > 0 && (
                        <div>
                          <p className="text-[10px] font-bold uppercase text-indigo-800">
                            Fields of Activity
                          </p>
                          <div className="mt-1 flex flex-wrap gap-1.5">
                            {sp.activityFields.map((f) => (
                              <span
                                key={f}
                                className="rounded-full bg-white px-2.5 py-0.5 text-[11px] font-semibold text-indigo-900"
                              >
                                {f}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}

                    <div className="flex flex-wrap gap-1.5 text-[10px] font-bold">
                      <span className="rounded-full bg-white px-2.5 py-1 text-slate-700">
                        Export: {sp.hasExportExperience ? "Yes" : "No"}
                      </span>
                      <span className="rounded-full bg-white px-2.5 py-1 text-slate-700">
                        Int&apos;l Distribution:{" "}
                        {sp.internationalDistribution ? "Yes" : "No"}
                      </span>
                      <span className="rounded-full bg-white px-2.5 py-1 text-slate-700">
                        Installation/Support:{" "}
                        {sp.installationSupport ? "Yes" : "No"}
                      </span>
                      <span className="rounded-full bg-white px-2.5 py-1 text-slate-700">
                        Maintenance/Training:{" "}
                        {sp.maintenanceTraining ? "Yes" : "No"}
                      </span>
                      <span className="rounded-full bg-white px-2.5 py-1 text-slate-700">
                        Catalog: {sp.hasProductCatalog ? "Yes" : "No"}
                      </span>
                    </div>

                    {sp.expectations && (
                      <p className="text-slate-700">
                        <strong className="text-ark-900">Expectations:</strong>{" "}
                        {sp.expectations}
                      </p>
                    )}

                    {/* Uploaded PDF / Image Documents */}
                    {(sp.companyPresentation ||
                      sp.productCatalogDoc ||
                      (sp.registrationDocs || []).length > 0 ||
                      (sp.certificateDocs || []).length > 0) && (
                      <div className="border-t border-indigo-200/70 pt-2.5">
                        <p className="text-[10px] font-bold uppercase text-indigo-800">
                          Submitted Documents
                        </p>
                        <div className="mt-1.5 flex flex-wrap gap-1.5">
                          {sp.companyPresentation && (
                            <a
                              href={sp.companyPresentation.url || "#"}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 rounded-full border border-indigo-200 bg-white px-2.5 py-1 text-[11px] font-bold text-indigo-800 hover:bg-indigo-100"
                            >
                              <FileText className="h-3 w-3" />
                              Presentation: {sp.companyPresentation.name}
                              <ExternalLink className="h-3 w-3" />
                            </a>
                          )}
                          {sp.productCatalogDoc && (
                            <a
                              href={sp.productCatalogDoc.url || "#"}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-white px-2.5 py-1 text-[11px] font-bold text-emerald-800 hover:bg-emerald-50"
                            >
                              <FileText className="h-3 w-3" />
                              Catalog: {sp.productCatalogDoc.name}
                              <ExternalLink className="h-3 w-3" />
                            </a>
                          )}
                          {[
                            ...(sp.registrationDocs || []),
                            ...(sp.certificateDocs || []),
                          ].map((doc, i) => (
                            <a
                              key={`${doc.name}-${i}`}
                              href={doc.url || "#"}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-ark-900 hover:border-sea-400"
                            >
                              <FileText className="h-3 w-3 text-sea-600" />
                              {doc.name}
                              {doc.url && <ExternalLink className="h-3 w-3" />}
                            </a>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}

                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="rounded-2xl border border-emerald-200/80 bg-emerald-50/60 p-3.5 text-xs">
                    <p className="flex items-center gap-1.5 font-extrabold text-emerald-900">
                      <PenTool className="h-3.5 w-3.5 text-emerald-600" />
                      {ad.privacySigned}
                    </p>
                    <p className="mt-1 font-serif text-sm italic font-semibold text-ark-900">
                      {app.agreementSignature || app.name}
                    </p>
                    <p className="mt-0.5 text-[11px] text-emerald-700">
                      {ad.acceptedOn}{" "}
                      {formatDate(app.privacyAcceptedAt || app.submittedAt)}
                    </p>
                  </div>
                  <div className="rounded-2xl border border-sky-200/80 bg-sky-50/60 p-3.5 text-xs">
                    <p className="flex items-center gap-1.5 font-extrabold text-sky-900">
                      <KeyRound className="h-3.5 w-3.5 text-sky-600" />
                      {ad.portalAccount}
                    </p>
                    <p className="mt-1 truncate font-mono text-[11px] font-bold text-ark-900">
                      {app.email}
                    </p>
                    <p className="mt-0.5 text-[11px] text-sky-700">
                      {app.hasAccountCredentials
                        ? ad.pwdSavedActiveOnApprove
                        : ad.defaultLoginNote}
                    </p>
                  </div>
                </div>

                {(app.coverImage || (app.gallery && app.gallery.length > 0)) && (
                  <div>
                    <p className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
                      {ad.submittedPhotos}
                    </p>
                    <div className="mt-2 flex flex-wrap gap-2.5">
                      {app.coverImage && (
                        /* eslint-disable-next-line @next/next/no-img-element */
                        <img
                          src={app.coverImage}
                          alt="Submitted cover"
                          className="h-20 w-32 rounded-xl border border-slate-200 object-cover"
                        />
                      )}
                      {(app.gallery || []).map((src, i) => (
                        /* eslint-disable-next-line @next/next/no-img-element */
                        <img
                          key={i}
                          src={src}
                          alt={`Submitted photo ${i + 1}`}
                          className="h-20 w-24 rounded-xl border border-slate-200 object-cover"
                        />
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5">
                {app.status === "pending" || app.status === "info_requested" ? (
                  <>
                    <div className="space-y-4">
                      <p className="text-xs font-extrabold uppercase tracking-wider text-ark-900">
                        {ad.verificationOpts}
                      </p>

                      <div>
                        <label className="text-[11px] font-bold text-slate-600">
                          {ad.slugLabel}
                        </label>
                        <div className="mt-1 flex items-center overflow-hidden rounded-xl border border-slate-200 bg-slate-50 focus-within:border-sea-500">
                          <span className="border-r border-slate-200 px-2.5 py-2 font-mono text-[10px] font-semibold text-slate-500">
                            /network/
                          </span>
                          <input
                            type="text"
                            value={slug}
                            onChange={(e) =>
                              setSlug(
                                e.target.value
                                  .toLowerCase()
                                  .replace(/[^a-z0-9-]/g, "")
                              )
                            }
                            className="min-w-0 flex-1 bg-white px-2.5 py-2 font-mono text-xs font-bold text-ark-900 outline-none"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="text-[11px] font-bold text-slate-600">
                          {ad.badgeLabel}
                        </label>
                        <select
                          value={badge}
                          onChange={(e) => setBadge(e.target.value)}
                          className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-ark-900 outline-none focus:border-sea-500"
                        >
                          {VERIFIED_BADGES.map((b) => (
                            <option key={b} value={b}>
                              {b}
                            </option>
                          ))}
                        </select>
                      </div>

                      <label className="flex cursor-pointer items-center justify-between rounded-xl border border-sea-200/80 bg-sea-50/50 px-3.5 py-2.5">
                        <div>
                          <p className="text-xs font-bold text-ark-900">
                            {ad.featureMainTitle}
                          </p>
                          <p className="text-[11px] text-slate-500">
                            {ad.featureMainSub}
                          </p>
                        </div>
                        <input
                          type="checkbox"
                          checked={featured}
                          onChange={(e) => setFeatured(e.target.checked)}
                          className="h-4 w-4 accent-sea-600"
                        />
                      </label>

                      <div className="space-y-3 rounded-2xl border border-indigo-200 bg-indigo-50/50 p-4">
                        <div className="flex items-center justify-between gap-2">
                          <p className="flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-indigo-900">
                            <Percent className="h-3.5 w-3.5 text-indigo-600" />
                            {ad.commercialTitle}
                          </p>
                          <span className="rounded-full bg-indigo-100 px-2 py-0.5 text-[9px] font-extrabold uppercase text-indigo-700">
                            {ad.privateTag}
                          </span>
                        </div>
                        <p className="text-[11px] leading-relaxed text-slate-600">
                          {ad.commercialDesc}
                        </p>

                        <div className="grid gap-2.5 sm:grid-cols-2">
                          <div>
                            <label className="text-[11px] font-bold text-indigo-950">
                              {ad.commissionInput}
                            </label>
                            <div className="relative mt-1">
                              <input
                                type="number"
                                min="0"
                                max="100"
                                step="0.5"
                                value={commissionRate}
                                onChange={(e) =>
                                  setCommissionRate(e.target.value)
                                }
                                placeholder="20"
                                className="w-full rounded-xl border border-indigo-200 bg-white py-2 pe-7 ps-3 text-xs font-bold text-ark-900 outline-none focus:border-indigo-500"
                              />
                              <span className="pointer-events-none absolute end-2.5 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400">
                                %
                              </span>
                            </div>
                          </div>

                          <div>
                            <label className="text-[11px] font-bold text-emerald-950">
                              {ad.discountInput}
                            </label>
                            <div className="relative mt-1">
                              <input
                                type="number"
                                min="0"
                                max="100"
                                step="0.5"
                                value={clientDiscountRate}
                                onChange={(e) =>
                                  setClientDiscountRate(e.target.value)
                                }
                                placeholder="10"
                                className="w-full rounded-xl border border-emerald-200 bg-white py-2 pe-7 ps-3 text-xs font-bold text-emerald-900 outline-none focus:border-emerald-500"
                              />
                              <span className="pointer-events-none absolute end-2.5 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400">
                                %
                              </span>
                            </div>
                          </div>
                        </div>

                        {(commNum != null || discNum != null) && (
                          <div
                            className={`rounded-xl border px-3 py-2 text-[11px] font-semibold ${
                              discountExceedsCommission
                                ? "border-rose-300 bg-rose-50 text-rose-800"
                                : "border-indigo-200/80 bg-white text-slate-700"
                            }`}
                          >
                            {discountExceedsCommission ? (
                              <span>{ad.discountWarn}</span>
                            ) : (
                              <div className="flex flex-wrap items-center justify-between gap-2">
                                <span>
                                  {ad.commissionShort}{" "}
                                  <strong className="text-indigo-900">
                                    {commNum ?? 0}%
                                  </strong>
                                </span>
                                <span>
                                  {ad.clientDiscountShort}{" "}
                                  <strong className="text-emerald-700">
                                    {discNum ?? 0}%
                                  </strong>
                                </span>
                                <span>
                                  {ad.arkmedNetShort}{" "}
                                  <strong className="text-ark-900">
                                    {netShare ?? 0}%
                                  </strong>
                                </span>
                              </div>
                            )}
                          </div>
                        )}

                        <div>
                          <label className="text-[11px] font-bold text-indigo-950">
                            {ad.outreachLabel}
                          </label>
                          <textarea
                            rows={2}
                            value={outreachNotes}
                            onChange={(e) => setOutreachNotes(e.target.value)}
                            placeholder={ad.outreachPh}
                            className="mt-1 w-full rounded-xl border border-indigo-200 bg-white px-3 py-2 text-xs outline-none focus:border-indigo-500"
                          />
                        </div>

                        <button
                          type="button"
                          disabled={savingDraft}
                          onClick={async () => {
                            setSavingDraft(true);
                            try {
                              await onSaveCommercial(app.id, {
                                commissionRate:
                                  commissionRate === ""
                                    ? null
                                    : Number(commissionRate),
                                clientDiscountRate:
                                  clientDiscountRate === ""
                                    ? null
                                    : Number(clientDiscountRate),
                                outreachNotes,
                              });
                            } finally {
                              setSavingDraft(false);
                            }
                          }}
                          className="inline-flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-indigo-300 bg-white px-3 py-2 text-[11px] font-bold text-indigo-800 transition-colors hover:bg-indigo-100 disabled:opacity-50"
                        >
                          <Save className="h-3.5 w-3.5" />
                          {savingDraft ? ad.savingDraftBtn : ad.saveDraftBtn}
                        </button>
                      </div>

                      <div>
                        <label className="text-[11px] font-bold text-slate-600">
                          {ad.internalNoteLabel}
                        </label>
                        <textarea
                          rows={2}
                          value={note}
                          onChange={(e) => setNote(e.target.value)}
                          placeholder={ad.internalNotePh}
                          className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs outline-none focus:border-sea-500"
                        />
                      </div>
                    </div>

                    <div className="mt-5 flex flex-col gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          onApproved(app.id, {
                            slug,
                            verifiedBadge: badge,
                            featured,
                            adminNote: note,
                            commissionRate:
                              commissionRate === ""
                                ? null
                                : Number(commissionRate),
                            clientDiscountRate:
                              clientDiscountRate === ""
                                ? null
                                : Number(clientDiscountRate),
                            outreachNotes,
                          })
                        }
                        className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-3 text-xs font-extrabold text-white shadow-lg shadow-emerald-600/20 transition-all hover:bg-emerald-500"
                      >
                        <CheckCircle2 className="h-4 w-4" />
                        {ad.approveActivateBtn}
                      </button>

                      {onRequestInfo && (
                        <button
                          type="button"
                          onClick={() => onRequestInfo(app.id, note)}
                          className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-sky-200 bg-sky-50 px-4 py-2.5 text-xs font-bold text-sky-800 transition-colors hover:bg-sky-100"
                        >
                          <HelpCircle className="h-4 w-4" />
                          {sc.admin.requestInfoBtn}
                        </button>
                      )}

                      <button
                        type="button"
                        onClick={() => onRejected(app.id, note)}
                        className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-4 py-2.5 text-xs font-bold text-rose-700 transition-colors hover:bg-rose-100"
                      >
                        <XCircle className="h-4 w-4" />
                        {ad.rejectAppBtn}
                      </button>
                    </div>
                  </>
                ) : (
                  <div className="flex h-full flex-col justify-between">
                    <div>
                      <p className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
                        Decision Record
                      </p>
                      <p className="mt-2 text-sm font-bold text-ark-900">
                        Status:{" "}
                        <span className="capitalize">{app.status}</span>
                      </p>
                      <p className="mt-1 text-xs text-slate-500">
                        Reviewed on {formatDate(app.reviewedAt)}
                      </p>
                      {(app.commissionRate != null ||
                        app.clientDiscountRate != null) && (
                        <div className="mt-3 space-y-1 rounded-xl border border-indigo-200 bg-indigo-50/70 p-3 text-xs">
                          <p className="font-extrabold text-indigo-900">
                            Agreed Commercial Terms
                          </p>
                          <p className="text-slate-700">
                            Partner Commission:{" "}
                            <strong>{app.commissionRate ?? "—"}%</strong> ·
                            ArkMed Client Discount:{" "}
                            <strong className="text-emerald-700">
                              {app.clientDiscountRate ?? "—"}%
                            </strong>
                          </p>
                          {app.outreachNotes && (
                            <p className="text-[11px] text-slate-600">
                              {app.outreachNotes}
                            </p>
                          )}
                        </div>
                      )}
                      {app.adminNote && (
                        <p className="mt-3 rounded-xl bg-slate-50 p-3 text-xs text-slate-600">
                          Note: {app.adminNote}
                        </p>
                      )}
                    </div>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {app.status === "approved" && (
                        <Link
                          href={`/concierge/${app.slug || slug}`}
                          className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-ark-950 px-4 py-2.5 text-xs font-bold text-white hover:bg-sea-600"
                        >
                          Open /concierge/{app.slug || slug}
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </Link>
                      )}
                      {app.status === "rejected" && (
                        <button
                          type="button"
                          onClick={() => onRestored(app.id)}
                          className="inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-xs font-bold text-ark-900 hover:bg-sea-50"
                        >
                          <RotateCcw className="h-3.5 w-3.5" />
                          Move Back to Pending
                        </button>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export function ProfileUpdateRequestCard({
  req,
  pt,
  ntTypes,
  onApprove,
  onReject,
}) {
  const ad = pt.admin;
  const [adminNote, setAdminNote] = useState(req.adminNote || "");
  const [busy, setBusy] = useState(false);
  const typeMeta = TYPE_STYLES[req.partnerType] || TYPE_STYLES.doctor;
  const TypeIcon = typeMeta.icon;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.25, ease: EASE }}
      className={`overflow-hidden rounded-3xl border bg-white p-5 shadow-xs sm:p-6 ${
        req.status === "pending"
          ? "border-amber-200/90"
          : "border-slate-200/90"
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-xs font-bold text-slate-400">
            {req.id}
          </span>
          <span
            className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[10px] font-bold ${typeMeta.cls}`}
          >
            <TypeIcon className="h-3 w-3" />
            {ntTypes[req.partnerType] || typeMeta.label}
          </span>
          <span
            className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider ${
              STATUS_STYLES[req.status] || STATUS_STYLES.pending
            }`}
          >
            {pt.common[req.status] || req.status}
          </span>
          <h3 className="text-sm font-extrabold text-ark-900 sm:text-base">
            {req.partnerName}
          </h3>
        </div>

        <div className="flex items-center gap-3 text-xs">
          <Link
            href={`/concierge/${req.partnerSlug}`}
            className="inline-flex items-center gap-1 font-mono text-[11px] font-bold text-sea-600 hover:underline"
          >
            /concierge/{req.partnerSlug}
            <ArrowUpRight className="h-3 w-3" />
          </Link>
          <span className="text-slate-400">
            Submitted {formatDate(req.submittedAt)}
          </span>
        </div>
      </div>

      {req.partnerNote && (
        <div className="mt-3 rounded-2xl border border-sea-200/80 bg-sea-50/50 px-4 py-2.5 text-xs text-slate-700">
          <strong className="text-ark-900">{ad.partnerNoteLabel}</strong>{" "}
          {req.partnerNote}
        </div>
      )}

      <div className="mt-4 overflow-x-auto rounded-2xl border border-slate-200">
        <table className="w-full text-start text-xs">
          <thead className="bg-slate-50 text-[10px] font-extrabold uppercase tracking-wider text-slate-500">
            <tr>
              <th className="px-4 py-2.5">{ad.colModField}</th>
              <th className="px-4 py-2.5">{ad.colCurrentLive}</th>
              <th className="px-4 py-2.5">{ad.colRequestedNew}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {(req.changedFields || []).map((field) => (
              <tr key={field}>
                <td className="px-4 py-3 font-bold text-ark-900">
                  {pt.fieldLabels[field] || UPDATE_FIELD_LABELS[field] || field}
                </td>
                <td className="px-4 py-3 text-slate-500">
                  {renderDiffVal(field, req.previous?.[field])}
                </td>
                <td className="px-4 py-3 font-semibold text-emerald-800">
                  {renderDiffVal(field, req.proposed?.[field])}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {req.status === "pending" ? (
        <div className="mt-4 flex flex-col gap-3 border-t border-slate-100 pt-4 sm:flex-row sm:items-end">
          <div className="flex-1">
            <label className="text-[11px] font-bold text-slate-600">
              {ad.reviewNoteLabel}
            </label>
            <input
              type="text"
              value={adminNote}
              onChange={(e) => setAdminNote(e.target.value)}
              placeholder={ad.reviewNotePh}
              className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs outline-none focus:border-sea-500 focus:bg-white"
            />
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              disabled={busy}
              onClick={async () => {
                setBusy(true);
                try {
                  await onApprove(req.id, adminNote);
                } finally {
                  setBusy(false);
                }
              }}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-extrabold text-white shadow-sm hover:bg-emerald-500 disabled:opacity-50"
            >
              <CheckCircle2 className="h-3.5 w-3.5" />
              {ad.approveApplyBtn}
            </button>
            <button
              type="button"
              disabled={busy}
              onClick={async () => {
                setBusy(true);
                try {
                  await onReject(req.id, adminNote);
                } finally {
                  setBusy(false);
                }
              }}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-2.5 text-xs font-bold text-rose-700 hover:bg-rose-100 disabled:opacity-50"
            >
              <XCircle className="h-3.5 w-3.5" />
              {ad.rejectBtn}
            </button>
          </div>
        </div>
      ) : (
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
          <span>Reviewed on {formatDate(req.reviewedAt)}</span>
          {req.adminNote && (
            <span className="font-semibold text-ark-900">
              Admin Note: {req.adminNote}
            </span>
          )}
        </div>
      )}
    </motion.div>
  );
}

export function PartnerCommercialEditor({ partner, pt, onSaved }) {
  const ad = pt.admin;
  const [open, setOpen] = useState(false);
  const [comm, setComm] = useState(
    partner.commissionRate != null ? String(partner.commissionRate) : ""
  );
  const [disc, setDisc] = useState(
    partner.clientDiscountRate != null ? String(partner.clientDiscountRate) : ""
  );
  const [notes, setNotes] = useState(partner.outreachNotes || "");
  const [saving, setSaving] = useState(false);

  const commVal = partner.commissionRate;
  const discVal = partner.clientDiscountRate;
  const netVal =
    commVal != null && discVal != null
      ? Number((commVal - discVal).toFixed(2))
      : commVal;

  return (
    <div className="mt-3 rounded-2xl border border-indigo-200/80 bg-indigo-50/45 p-3 text-xs">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1 rounded-full bg-indigo-100 px-2.5 py-0.5 text-[10px] font-extrabold text-indigo-800">
            <Percent className="h-3 w-3" />
            {ad.commissionShort} {commVal != null ? `${commVal}%` : ad.notSet}
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 text-[10px] font-extrabold text-emerald-800">
            <Tag className="h-3 w-3" />
            {ad.clientDiscountShort}{" "}
            {discVal != null ? `${discVal}%` : ad.notSet}
          </span>
          {netVal != null && (
            <span className="rounded-full bg-white px-2 py-0.5 text-[10px] font-bold text-slate-600">
              {ad.arkmedNetShort} {netVal}%
            </span>
          )}
        </div>
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="inline-flex cursor-pointer items-center gap-1 text-[11px] font-bold text-indigo-700 hover:text-ark-900"
        >
          <Edit3 className="h-3 w-3" />
          {open ? ad.close : ad.editRates}
        </button>
      </div>

      {open && (
        <div className="mt-3 space-y-2.5 border-t border-indigo-200/70 pt-3">
          <div className="grid grid-cols-2 gap-2.5">
            <div>
              <label className="text-[10px] font-bold text-indigo-950">
                Partner Commission (%)
              </label>
              <input
                type="number"
                min="0"
                max="100"
                step="0.5"
                value={comm}
                onChange={(e) => setComm(e.target.value)}
                placeholder="e.g. 20"
                className="mt-1 w-full rounded-xl border border-indigo-200 bg-white px-2.5 py-1.5 text-xs font-bold outline-none focus:border-indigo-500"
              />
            </div>
            <div>
              <label className="text-[10px] font-bold text-emerald-950">
                ArkMed Client Discount (%)
              </label>
              <input
                type="number"
                min="0"
                max="100"
                step="0.5"
                value={disc}
                onChange={(e) => setDisc(e.target.value)}
                placeholder="e.g. 10"
                className="mt-1 w-full rounded-xl border border-emerald-200 bg-white px-2.5 py-1.5 text-xs font-bold outline-none focus:border-emerald-500"
              />
            </div>
          </div>
          <input
            type="text"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Internal commercial notes..."
            className="w-full rounded-xl border border-indigo-200 bg-white px-2.5 py-1.5 text-xs outline-none focus:border-indigo-500"
          />
          <button
            type="button"
            disabled={saving}
            onClick={async () => {
              setSaving(true);
              try {
                await onSaved(partner.id, {
                  commissionRate: comm === "" ? null : Number(comm),
                  clientDiscountRate: disc === "" ? null : Number(disc),
                  outreachNotes: notes,
                });
                setOpen(false);
              } finally {
                setSaving(false);
              }
            }}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-indigo-600 px-3.5 py-1.5 text-[11px] font-extrabold text-white hover:bg-indigo-500 disabled:opacity-50"
          >
            <Save className="h-3 w-3" />
            {saving ? "Saving..." : "Save Commercial Terms"}
          </button>
        </div>
      )}
    </div>
  );
}

