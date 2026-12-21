"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  ArrowUpRight,
  Award,
  BadgeCheck,
  Building2,
  Check,
  CheckCircle2,
  Clock,
  Database,
  Download,
  Edit3,
  Eye,
  EyeOff,
  FileCheck2,
  FileSpreadsheet,
  FileText,
  Filter,
  Globe2,
  HardDriveDownload,
  History,
  Hospital,
  Inbox,
  KeyRound,
  Languages,
  Link2,
  Lock,
  LogOut,
  Mail,
  MapPin,
  MessageSquare,
  PenTool,
  Percent,
  Phone,
  RotateCcw,
  Save,
  Search,
  ShieldCheck,
  Sparkles,
  Star,
  Stethoscope,
  Tag,
  Trash2,
  Users,
  XCircle,
} from "lucide-react";

import logoMarkLight from "../../../public/network-logo-mark-light.png";
import { LanguageSwitcher, useAppLang } from "../../../lib/langStore";
import { getPortalT } from "../../../lib/portalTranslations";
import { NETWORK_TRANSLATIONS } from "../networkTranslations";
import { exportToCsv, exportToExcelXlsx } from "../../../lib/excelExport";
import {
  approveApplication,
  approveConsultationInquiry,
  approveProfileUpdateRequest,
  approveReviewDeletionRequest,
  deletePartner,
  deletePartnerReview,
  downloadDatabaseBackup,
  getCountryFlag,
  getInitials,
  getPartnerRating,
  loginSuperAdmin,
  logoutSuperAdmin,
  rejectApplication,
  rejectConsultationInquiry,
  rejectProfileUpdateRequest,
  rejectReviewDeletionRequest,
  resetNetworkStore,
  restoreApplication,
  saveApplicationCommercialTerms,
  slugifyHandle,
  togglePartnerActive,
  togglePartnerFeatured,
  updatePartnerCommercialTerms,
  useNetworkStore,
} from "../../../lib/networkStore";

const EASE = [0.22, 1, 0.36, 1];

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

const VERIFIED_BADGES = [
  "ArkMed Verified",
  "Board Certified",
  "JCI Accredited",
  "Top Specialist",
  "Top Rated Clinic",
];

const TYPE_STYLES = {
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
};

const STATUS_STYLES = {
  pending: "bg-amber-100 text-amber-800 border-amber-200",
  approved: "bg-emerald-100 text-emerald-800 border-emerald-200",
  rejected: "bg-rose-100 text-rose-800 border-rose-200",
};

function formatDate(iso) {
  if (!iso) return "—";
  try {
    return new Date(iso).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  } catch {
    return iso.slice(0, 10);
  }
}

function formatDateTime(iso) {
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
    return iso.slice(0, 16).replace("T", " ");
  }
}

const AUTH_EVENT_STYLES = {
  customer_signup: "bg-emerald-50 text-emerald-700 border-emerald-200",
  partner_signup: "bg-sky-50 text-sky-700 border-sky-200",
  partner_approved: "bg-indigo-50 text-indigo-700 border-indigo-200",
  login_success: "bg-sea-50 text-sea-700 border-sea-200",
  login_failed: "bg-rose-50 text-rose-700 border-rose-200",
  login_pending: "bg-amber-50 text-amber-700 border-amber-200",
  login_rejected: "bg-rose-50 text-rose-700 border-rose-200",
  logout: "bg-slate-100 text-slate-600 border-slate-200",
  partner_archived: "bg-amber-50 text-amber-800 border-amber-200",
  database_backup_downloaded: "bg-emerald-50 text-emerald-800 border-emerald-200",
  admin_reset_demo: "bg-purple-50 text-purple-700 border-purple-200",
};

/* -------------------------------------------------------------------------- */
/*  Application Review Card                                                    */
/* -------------------------------------------------------------------------- */

function ApplicationReviewCard({
  app,
  pt,
  ntTypes,
  onApproved,
  onRejected,
  onRestored,
  onSaveCommercial,
}) {
  const ad = pt.admin;
  const [slug, setSlug] = useState(app.slug || slugifyHandle(app.name));
  const [badge, setBadge] = useState(
    app.type === "hospital"
      ? "JCI Accredited"
      : app.type === "clinic"
      ? "Top Rated Clinic"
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
  const [expanded, setExpanded] = useState(app.status === "pending");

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
      {/* Top Summary Header */}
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
                {pt.common[app.status] || app.status}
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

      {/* Expandable Full Details & Approval Controls */}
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
              {/* Left: Applicant Details */}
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

                {/* Expertise & Languages */}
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

                {/* Legal Consent & Partner Portal Credentials Status */}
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
                      {ad.acceptedOn} {formatDate(app.privacyAcceptedAt || app.submittedAt)}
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

                {/* Uploaded photos preview */}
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

              {/* Right: Admin Decision Panel */}
              <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5">
                {app.status === "pending" ? (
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

                      {/* SUPER ADMIN ONLY: Commercial Commission & Client Discount */}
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
                          href={`/network/${app.slug || slug}`}
                          className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-ark-950 px-4 py-2.5 text-xs font-bold text-white hover:bg-sea-600"
                        >
                          Open /network/{app.slug || slug}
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

/* -------------------------------------------------------------------------- */
/*  Profile Update Request Review Card (Partner Portal -> Super Admin Queue)  */
/* -------------------------------------------------------------------------- */

function ProfileUpdateRequestCard({ req, pt, ntTypes, onApprove, onReject }) {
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
            href={`/network/${req.partnerSlug}`}
            className="inline-flex items-center gap-1 font-mono text-[11px] font-bold text-sea-600 hover:underline"
          >
            /network/{req.partnerSlug}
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

      {/* Side-by-side Diff Table */}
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

/* -------------------------------------------------------------------------- */
/*  Inline Commercial Terms Editor for Published Partners (Super Admin Only)  */
/* -------------------------------------------------------------------------- */

function PartnerCommercialEditor({ partner, pt, onSaved }) {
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
            {ad.commissionShort}{" "}
            {commVal != null ? `${commVal}%` : ad.notSet}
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

/* -------------------------------------------------------------------------- */
/*  Dedicated ArkMed Network Super Admin Panel (/admin & /network/admin)      */
/* -------------------------------------------------------------------------- */

export default function NetworkAdminPage() {
  const store = useNetworkStore();
  const [lang, setLang] = useAppLang();
  const pt = getPortalT(lang);
  const ad = pt.admin;
  const ntTypes = (NETWORK_TRANSLATIONS[lang] || NETWORK_TRANSLATIONS.en).typeLabels;
  const [localUnlocked, setLocalUnlocked] = useState(false);
  const [passcode, setPasscode] = useState("");
  const [authError, setAuthError] = useState("");
  const [authBusy, setAuthBusy] = useState(false);

  const unlocked = Boolean(store.auth?.isSuperAdmin || localUnlocked);

  const [section, setSection] = useState("applications");
  const [appStatusFilter, setAppStatusFilter] = useState("pending");
  const [updateStatusFilter, setUpdateStatusFilter] = useState("pending");
  const [inquiryStatusFilter, setInquiryStatusFilter] = useState("all");
  const [inquiryNotes, setInquiryNotes] = useState({});
  const [inquiryBusyId, setInquiryBusyId] = useState(null);
  const [deletionStatusFilter, setDeletionStatusFilter] = useState("pending");
  const [deletionNotes, setDeletionNotes] = useState({});
  const [deletionBusyId, setDeletionBusyId] = useState(null);
  const [partnerSearch, setPartnerSearch] = useState("");
  const [exportTypeFilter, setExportTypeFilter] = useState("all");
  const [exportSpecialtyFilter, setExportSpecialtyFilter] = useState("all");
  const [exportCountryFilter, setExportCountryFilter] = useState("all");
  const [exportTierFilter, setExportTierFilter] = useState("all");
  const [authLogFilter, setAuthLogFilter] = useState("all");
  const [backupBusy, setBackupBusy] = useState(false);
  const [toast, setToast] = useState("");

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 3200);
  };

  const pendingApps = useMemo(
    () => (store.applications || []).filter((a) => a.status === "pending"),
    [store.applications]
  );
  const approvedApps = useMemo(
    () => (store.applications || []).filter((a) => a.status === "approved"),
    [store.applications]
  );
  const rejectedApps = useMemo(
    () => (store.applications || []).filter((a) => a.status === "rejected"),
    [store.applications]
  );

  const visibleApps = useMemo(() => {
    if (appStatusFilter === "all") return store.applications || [];
    return (store.applications || []).filter(
      (a) => a.status === appStatusFilter
    );
  }, [store.applications, appStatusFilter]);

  const pendingUpdates = useMemo(
    () => (store.updateRequests || []).filter((r) => r.status === "pending"),
    [store.updateRequests]
  );
  const approvedUpdates = useMemo(
    () => (store.updateRequests || []).filter((r) => r.status === "approved"),
    [store.updateRequests]
  );
  const rejectedUpdates = useMemo(
    () => (store.updateRequests || []).filter((r) => r.status === "rejected"),
    [store.updateRequests]
  );
  const visibleUpdates = useMemo(() => {
    if (updateStatusFilter === "all") return store.updateRequests || [];
    return (store.updateRequests || []).filter(
      (r) => r.status === updateStatusFilter
    );
  }, [store.updateRequests, updateStatusFilter]);

  const filteredPartners = useMemo(() => {
    const q = partnerSearch.trim().toLowerCase();
    if (!q) return store.partners || [];
    return (store.partners || []).filter((p) =>
      [p.name, p.specialty, p.city, p.country, p.type]
        .join(" ")
        .toLowerCase()
        .includes(q)
    );
  }, [store.partners, partnerSearch]);

  const allReviews = useMemo(() => {
    const out = [];
    for (const p of store.partners || []) {
      for (const r of p.reviews || []) {
        out.push({ ...r, partnerId: p.id, partnerName: p.name });
      }
    }
    return out;
  }, [store.partners]);

  const pendingInquiries = useMemo(
    () =>
      (store.inquiries || []).filter(
        (i) => (i.status || "pending_admin") === "pending_admin"
      ),
    [store.inquiries]
  );
  const approvedInquiries = useMemo(
    () => (store.inquiries || []).filter((i) => i.status === "approved"),
    [store.inquiries]
  );
  const rejectedInquiries = useMemo(
    () => (store.inquiries || []).filter((i) => i.status === "rejected"),
    [store.inquiries]
  );
  const visibleInquiries = useMemo(() => {
    const list = store.inquiries || [];
    if (inquiryStatusFilter === "all") return list;
    return list.filter(
      (i) => (i.status || "pending_admin") === inquiryStatusFilter
    );
  }, [store.inquiries, inquiryStatusFilter]);

  const pendingReviewDeletions = useMemo(
    () =>
      (store.reviewDeletionRequests || []).filter((r) => r.status === "pending"),
    [store.reviewDeletionRequests]
  );
  const approvedReviewDeletions = useMemo(
    () =>
      (store.reviewDeletionRequests || []).filter(
        (r) => r.status === "approved"
      ),
    [store.reviewDeletionRequests]
  );
  const rejectedReviewDeletions = useMemo(
    () =>
      (store.reviewDeletionRequests || []).filter(
        (r) => r.status === "rejected"
      ),
    [store.reviewDeletionRequests]
  );
  const visibleReviewDeletions = useMemo(() => {
    const list = store.reviewDeletionRequests || [];
    if (deletionStatusFilter === "all") return list;
    return list.filter((r) => r.status === deletionStatusFilter);
  }, [store.reviewDeletionRequests, deletionStatusFilter]);

  const pendingDeletionReviewIds = useMemo(
    () => new Set(pendingReviewDeletions.map((r) => r.reviewId)),
    [pendingReviewDeletions]
  );

  const exportSpecialties = useMemo(
    () =>
      Array.from(
        new Set((store.partners || []).map((p) => p.specialty).filter(Boolean))
      ).sort(),
    [store.partners]
  );

  const exportCountries = useMemo(
    () =>
      Array.from(
        new Set((store.partners || []).map((p) => p.country).filter(Boolean))
      ).sort(),
    [store.partners]
  );

  const categorizedExportPartners = useMemo(() => {
    return (store.partners || []).filter((p) => {
      if (exportTypeFilter !== "all" && p.type !== exportTypeFilter)
        return false;
      if (
        exportSpecialtyFilter !== "all" &&
        p.specialty !== exportSpecialtyFilter
      )
        return false;
      if (exportCountryFilter !== "all" && p.country !== exportCountryFilter)
        return false;
      if (exportTierFilter === "featured" && !p.featured) return false;
      if (exportTierFilter === "active" && p.active === false) return false;
      return true;
    });
  }, [
    store.partners,
    exportTypeFilter,
    exportSpecialtyFilter,
    exportCountryFilter,
    exportTierFilter,
  ]);

  const PARTNER_EXPORT_HEADERS = [
    "Partner ID",
    "Category",
    "Full Name",
    "Title / Role",
    "Profile URL",
    "Specialty",
    "Areas of Expertise",
    "Experience (Yrs)",
    "Beds",
    "Specialists",
    "Country",
    "City",
    "Address",
    "Email",
    "Phone / WhatsApp",
    "Website",
    "Languages",
    "Accreditation",
    "License #",
    "Verification Badge",
    "Featured",
    "Status",
    "Rating",
    "Reviews",
    "Endorsements",
    "Followers",
    "Partner Commission (%)",
    "ArkMed Client Discount (%)",
    "ArkMed Net Share (%)",
    "Privacy Accepted",
    "Agreement Signature",
    "Approved Date",
    "Assets Folder",
  ];

  const toPartnerRow = (p) => {
    const { avg, count } = getPartnerRating(p);
    const netShare =
      p.commissionRate != null && p.clientDiscountRate != null
        ? Number((p.commissionRate - p.clientDiscountRate).toFixed(2))
        : p.commissionRate ?? "";
    return [
      p.id,
      TYPE_STYLES[p.type]?.label || p.type,
      p.name,
      p.title || "",
      `arkmed.az/network/${p.slug}`,
      p.specialty || "",
      (p.expertise || []).join("; "),
      Number(p.experienceYears || 0),
      p.bedsCount ? Number(p.bedsCount) : "",
      p.specialistsCount ? Number(p.specialistsCount) : "",
      p.country || "",
      p.city || "",
      p.address || "",
      p.email || "",
      p.phone || "",
      p.website || "",
      (p.languages || []).join(", "),
      p.accreditation || "",
      p.licenseNumber || "",
      p.verifiedBadge || "ArkMed Verified",
      p.featured ? "Yes" : "No",
      p.active === false ? "Paused" : "Active",
      avg,
      count,
      Number(p.likes || 0),
      Number(p.followers || 0),
      p.commissionRate != null ? p.commissionRate : "",
      p.clientDiscountRate != null ? p.clientDiscountRate : "",
      netShare,
      p.privacyAccepted === false ? "No" : "Yes",
      p.agreementSignature || "",
      formatDate(p.approvedAt),
      p.uploadFolder || `public/uploads/network/${p.slug}`,
    ];
  };

  const buildSummarySheet = (list) => {
    const byType = [
      ["Category", "Doctor", list.filter((p) => p.type === "doctor").length],
      ["Category", "Clinic", list.filter((p) => p.type === "clinic").length],
      ["Category", "Hospital", list.filter((p) => p.type === "hospital").length],
    ];
    const specMap = {};
    const countryMap = {};
    for (const p of list) {
      specMap[p.specialty] = (specMap[p.specialty] || 0) + 1;
      countryMap[p.country] = (countryMap[p.country] || 0) + 1;
    }
    const bySpec = Object.entries(specMap)
      .sort((a, b) => b[1] - a[1])
      .map(([k, v]) => ["Specialty", k, v]);
    const byCountry = Object.entries(countryMap)
      .sort((a, b) => b[1] - a[1])
      .map(([k, v]) => ["Country", k, v]);

    return {
      name: "Summary Breakdown",
      headers: ["Group", "Category / Label", "Approved Count"],
      rows: [...byType, ...bySpec, ...byCountry],
    };
  };

  const todayTag = new Date().toISOString().slice(0, 10);

  const handleExportWorkbookXlsx = () => {
    const all = store.partners || [];
    const doctors = all.filter((p) => p.type === "doctor");
    const clinics = all.filter((p) => p.type === "clinic");
    const hospitals = all.filter((p) => p.type === "hospital");

    exportToExcelXlsx(`arkmed-network-categorized-${todayTag}.xlsx`, [
      {
        name: "Filtered Selection",
        headers: PARTNER_EXPORT_HEADERS,
        rows: categorizedExportPartners.map(toPartnerRow),
      },
      {
        name: "Doctors",
        headers: PARTNER_EXPORT_HEADERS,
        rows: doctors.map(toPartnerRow),
      },
      {
        name: "Clinics",
        headers: PARTNER_EXPORT_HEADERS,
        rows: clinics.map(toPartnerRow),
      },
      {
        name: "Hospitals",
        headers: PARTNER_EXPORT_HEADERS,
        rows: hospitals.map(toPartnerRow),
      },
      buildSummarySheet(all),
    ]);
    showToast(
      `Exported multi-sheet Excel workbook (${all.length} approved partners).`
    );
  };

  const handleExportDoctorsXlsx = () => {
    const doctors = (store.partners || []).filter((p) => p.type === "doctor");
    exportToExcelXlsx(`arkmed-doctors-${todayTag}.xlsx`, [
      {
        name: "All Approved Doctors",
        headers: PARTNER_EXPORT_HEADERS,
        rows: doctors.map(toPartnerRow),
      },
    ]);
    showToast(`Exported ${doctors.length} approved doctors to Excel (.xlsx).`);
  };

  const handleExportFacilitiesXlsx = () => {
    const facilities = (store.partners || []).filter(
      (p) => p.type === "clinic" || p.type === "hospital"
    );
    exportToExcelXlsx(`arkmed-clinics-hospitals-${todayTag}.xlsx`, [
      {
        name: "Clinics & Hospitals",
        headers: PARTNER_EXPORT_HEADERS,
        rows: facilities.map(toPartnerRow),
      },
    ]);
    showToast(
      `Exported ${facilities.length} approved clinics & hospitals to Excel (.xlsx).`
    );
  };

  const handleExportFilteredCsv = () => {
    exportToCsv(
      `arkmed-partners-${exportTypeFilter}-${todayTag}.csv`,
      PARTNER_EXPORT_HEADERS,
      categorizedExportPartners.map(toPartnerRow)
    );
    showToast(
      `Exported ${categorizedExportPartners.length} categorized records to CSV.`
    );
  };

  const handleExportApplicationsXlsx = () => {
    const apps = store.applications || [];
    exportToExcelXlsx(`arkmed-applications-${todayTag}.xlsx`, [
      {
        name: "Partner Applications",
        headers: [
          "Application ID",
          "Status",
          "Category",
          "Name",
          "Requested Handle",
          "Specialty",
          "Experience (Yrs)",
          "Country",
          "City",
          "Email",
          "Phone",
          "License #",
          "Accreditation",
          "Submitted Date",
          "Admin Note",
        ],
        rows: apps.map((a) => [
          a.id,
          a.status,
          TYPE_STYLES[a.type]?.label || a.type,
          a.name,
          `arkmed.az/network/${a.slug || slugifyHandle(a.name)}`,
          a.specialty || "",
          Number(a.experienceYears || 0),
          a.country || "",
          a.city || "",
          a.email || "",
          a.phone || "",
          a.licenseNumber || "",
          a.accreditation || "",
          formatDate(a.submittedAt),
          a.adminNote || "",
        ]),
      },
    ]);
    showToast(`Exported ${apps.length} applications to Excel (.xlsx).`);
  };

  const filteredAuthLogs = useMemo(() => {
    const logs = store.authLogs || [];
    if (authLogFilter === "all") return logs;
    return logs.filter((l) => l.actorType === authLogFilter);
  }, [store.authLogs, authLogFilter]);

  const handleDownloadBackup = async () => {
    if (backupBusy) return;
    setBackupBusy(true);
    try {
      await downloadDatabaseBackup();
      showToast(ad.backupReadyToast);
    } catch (err) {
      showToast(err.message || "Backup failed.");
    } finally {
      setBackupBusy(false);
    }
  };

  const handleExportCustomersXlsx = () => {
    const list = store.customers || [];
    exportToExcelXlsx(`arkmed-customers-${todayTag}.xlsx`, [
      {
        name: "Registered Customers",
        headers: [
          "Customer ID",
          "Full Name",
          "Email",
          "Phone",
          "Country",
          "City",
          "Reward Points",
          "Login Count",
          "Registered At",
          "Last Login At",
          "Last Login IP",
        ],
        rows: list.map((c) => [
          c.id,
          c.name,
          c.email,
          c.phone || "",
          c.country || "",
          c.city || "",
          Number(c.points || 0),
          Number(c.loginCount || 0),
          formatDateTime(c.createdAt),
          formatDateTime(c.lastLoginAt),
          c.lastLoginIp || "",
        ]),
      },
      {
        name: "Partner Login Accounts",
        headers: [
          "Account ID",
          "Partner ID",
          "Partner Name",
          "Type",
          "Slug",
          "Login Email",
          "Status",
          "Login Count",
          "Created At",
          "Last Login At",
          "Last Login IP",
        ],
        rows: (store.partnerAccounts || []).map((a) => [
          a.id,
          a.partnerId,
          a.partnerName,
          a.partnerType,
          a.partnerSlug ? `/network/${a.partnerSlug}` : "",
          a.email,
          a.archivedAt ? "Archived (Preserved)" : a.partnerActive ? "Active" : "Paused",
          Number(a.loginCount || 0),
          formatDateTime(a.createdAt),
          formatDateTime(a.lastLoginAt),
          a.lastLoginIp || "",
        ]),
      },
    ]);
    showToast(`Exported ${list.length} customer & partner accounts to Excel (.xlsx).`);
  };

  const handleExportAuthLogsXlsx = () => {
    const logs = filteredAuthLogs;
    exportToExcelXlsx(`arkmed-auth-audit-logs-${todayTag}.xlsx`, [
      {
        name: "Auth Audit Trail",
        headers: [
          "Log ID",
          "Timestamp",
          "Role",
          "Event",
          "Name",
          "Email",
          "Actor ID",
          "IP / Source",
          "User Agent",
          "Details",
        ],
        rows: logs.map((l) => [
          l.id,
          formatDateTime(l.createdAt),
          l.actorType,
          l.eventType,
          l.fullName || "",
          l.email || "",
          l.actorId || "",
          l.ipAddress || "",
          l.userAgent || "",
          JSON.stringify(l.metadata || {}),
        ]),
      },
    ]);
    showToast(`Exported ${logs.length} registration & login audit logs to Excel (.xlsx).`);
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    if (authBusy) return;
    setAuthBusy(true);
    setAuthError("");
    try {
      await loginSuperAdmin(passcode);
      setLocalUnlocked(true);
      setPasscode("");
    } catch (err) {
      setAuthError(err.message || "Incorrect Super Admin passcode.");
    } finally {
      setAuthBusy(false);
    }
  };

  const handleQuickDemoAccess = async () => {
    if (authBusy) return;
    setAuthBusy(true);
    setAuthError("");
    try {
      await loginSuperAdmin("", { demoQuick: true });
      setLocalUnlocked(true);
    } catch (err) {
      setAuthError(err.message || "Could not unlock Super Admin.");
    } finally {
      setAuthBusy(false);
    }
  };

  const handleLock = async () => {
    await logoutSuperAdmin();
    setLocalUnlocked(false);
    setPasscode("");
  };

  const handleSaveAppCommercial = async (id, terms) => {
    await saveApplicationCommercialTerms(id, terms);
    showToast("Commercial commission & client discount saved for this application.");
  };

  const handleUpdatePartnerCommercial = async (partnerId, terms) => {
    await updatePartnerCommercialTerms(partnerId, terms);
    showToast("Partner commercial terms & ArkMed client discount updated.");
  };

  const handleApproveProfileUpdate = async (reqId, note) => {
    await approveProfileUpdateRequest(reqId, note);
    showToast("Profile update approved & published live to ArkMed Network!");
  };

  const handleRejectProfileUpdate = async (reqId, note) => {
    await rejectProfileUpdateRequest(reqId, note);
    showToast("Profile update request rejected.");
  };

  const handleApprove = async (id, options) => {
    const created = await approveApplication(id, options);
    if (created) {
      showToast(
        `${created.name} approved! Live at /network/${created.slug} & Partner Portal login activated.`
      );
    }
  };

  const handleReject = async (id, note) => {
    await rejectApplication(id, note);
    showToast("Application marked as rejected in database.");
  };

  const handleRestore = async (id) => {
    await restoreApplication(id);
    showToast("Application moved back to Pending queue.");
  };

  const handleApproveInquiry = async (inquiryId) => {
    if (inquiryBusyId) return;
    setInquiryBusyId(inquiryId);
    try {
      await approveConsultationInquiry(inquiryId, inquiryNotes[inquiryId] || "");
      showToast(ad.inquiryApprovedToast);
    } catch (err) {
      showToast(err.message || "Failed to approve consultation.");
    } finally {
      setInquiryBusyId(null);
    }
  };

  const handleRejectInquiry = async (inquiryId) => {
    if (inquiryBusyId) return;
    setInquiryBusyId(inquiryId);
    try {
      await rejectConsultationInquiry(inquiryId, inquiryNotes[inquiryId] || "");
      showToast(ad.inquiryRejectedToast);
    } catch (err) {
      showToast(err.message || "Failed to reject consultation.");
    } finally {
      setInquiryBusyId(null);
    }
  };

  const handleApproveReviewDeletion = async (requestId) => {
    if (deletionBusyId) return;
    setDeletionBusyId(requestId);
    try {
      await approveReviewDeletionRequest(
        requestId,
        deletionNotes[requestId] || ""
      );
      showToast(ad.reviewDeletionApprovedToast);
    } catch (err) {
      showToast(err.message || "Failed to approve review deletion.");
    } finally {
      setDeletionBusyId(null);
    }
  };

  const handleRejectReviewDeletion = async (requestId) => {
    if (deletionBusyId) return;
    setDeletionBusyId(requestId);
    try {
      await rejectReviewDeletionRequest(
        requestId,
        deletionNotes[requestId] || ""
      );
      showToast(ad.reviewDeletionRejectedToast);
    } catch (err) {
      showToast(err.message || "Failed to reject review deletion.");
    } finally {
      setDeletionBusyId(null);
    }
  };

  /* Passcode Gate */
  if (!unlocked) {
    return (
      <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-ark-950 p-6 font-sans text-white antialiased">
        <div
          aria-hidden
          className="pointer-events-none absolute -left-24 -top-24 h-96 w-96 rounded-full bg-sea-500/20 blur-[120px]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-24 -right-24 h-96 w-96 rounded-full bg-sea-400/15 blur-[120px]"
        />

        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.45, ease: EASE }}
          className="relative w-full max-w-md overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.06] p-8 shadow-2xl backdrop-blur-2xl"
        >
          <div className="flex items-center justify-between">
            <Link href="/network" className="inline-flex items-center gap-2">
              <Image
                src={logoMarkLight}
                alt="ArkMED"
                width={700}
                height={477}
                className="h-8 w-auto"
              />
              <span className="text-lg font-extrabold tracking-tight">
                Ark<span className="text-sea-300">MED</span>{" "}
                <span className="text-xs font-semibold uppercase tracking-widest text-slate-400">
                  {ad.adminBadge}
                </span>
              </span>
            </Link>
            <LanguageSwitcher lang={lang} setLang={setLang} dark />
          </div>

          <h1 className="mt-6 text-2xl font-extrabold">{ad.panelTitle}</h1>
          <p className="mt-2 text-xs leading-relaxed text-slate-300">
            {ad.panelSub}
          </p>

          {pendingApps.length > 0 && (
            <div className="mt-4 flex items-center gap-2 rounded-2xl border border-amber-400/30 bg-amber-400/10 px-3.5 py-2.5 text-xs font-semibold text-amber-200">
              <Clock className="h-4 w-4 shrink-0" />
              {pendingApps.length} {ad.pendingAwait}
            </div>
          )}

          <form onSubmit={handleLogin} className="mt-6 space-y-3">
            <div>
              <label className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                {ad.passcodeLabel}
              </label>
              <div className="relative mt-1.5">
                <KeyRound className="pointer-events-none absolute start-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="password"
                  value={passcode}
                  onChange={(e) => setPasscode(e.target.value)}
                  placeholder={ad.passcodePh}
                  className="w-full rounded-xl border border-white/15 bg-white/10 py-3 pe-4 ps-10 text-sm text-white placeholder:text-slate-400 outline-none focus:border-sea-400"
                />
              </div>
            </div>

            {authError && (
              <p className="text-xs font-semibold text-rose-300">{authError}</p>
            )}

            <button
              type="submit"
              className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-sea-500 py-3 text-sm font-extrabold text-ark-950 shadow-lg shadow-sea-500/25 transition-colors hover:bg-sea-400"
            >
              <ShieldCheck className="h-4 w-4" />
              {ad.unlockBtn}
            </button>
          </form>

          <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-4 text-xs">
            <button
              type="button"
              disabled={authBusy}
              onClick={handleQuickDemoAccess}
              className="cursor-pointer font-bold text-sea-300 hover:text-white disabled:opacity-50"
            >
              {ad.quickDemo}
            </button>
            <Link
              href="/network"
              className="inline-flex items-center gap-1 text-slate-400 hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              {ad.backToNetwork}
            </Link>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 font-sans antialiased">
      {/* Top Dark Executive Bar */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-ark-950 text-white shadow-lg">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-6">
          <div className="flex items-center gap-3">
            <Link href="/" className="flex items-center gap-2">
              <Image
                src={logoMarkLight}
                alt="ArkMED"
                width={700}
                height={477}
                className="h-8 w-auto"
              />
              <div>
                <span className="text-base font-extrabold tracking-tight">
                  Ark<span className="text-sea-300">MED</span> Network
                </span>
                <span className="ms-2 rounded-full bg-sea-500/20 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-sea-300">
                  {ad.adminBadge}
                </span>
              </div>
            </Link>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <LanguageSwitcher lang={lang} setLang={setLang} dark />

            <Link
              href="/network"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-bold text-white transition-colors hover:border-sea-400/50 hover:bg-white/10"
            >
              <Globe2 className="h-3.5 w-3.5 text-sea-300" />
              {ad.liveNetwork}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>

            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-semibold text-slate-300 hover:text-white"
            >
              {pt.common.mainWebsite}
            </Link>

            <button
              type="button"
              onClick={() => {
                if (typeof window !== "undefined" && !window.confirm(ad.resetConfirmMsg)) {
                  return;
                }
                resetNetworkStore();
                showToast("Pre-reset backup saved & demo data restored.");
              }}
              title={ad.resetDemo}
              className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-white/10 px-3 py-1.5 text-xs font-semibold text-slate-400 hover:border-white/25 hover:text-white"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">{ad.resetDemo}</span>
            </button>

            <button
              type="button"
              onClick={handleLock}
              className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-white/10 px-3 py-1.5 text-xs font-semibold text-slate-300 hover:bg-white/10"
            >
              <LogOut className="h-3.5 w-3.5" />
              {ad.lock}
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        {/* Live SQLite Database & Per-Partner Uploads Storage Strip */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-sea-200/80 bg-white px-4 py-3 text-xs shadow-xs">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <span className="inline-flex items-center gap-1.5 font-bold text-ark-900">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              {ad.dbLabel}
              <code className="rounded bg-slate-100 px-2 py-0.5 font-mono text-[11px] font-semibold text-sea-800">
                {store.storageMeta?.databaseFile || "database/arkmed.sqlite"}
              </code>
            </span>
            <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-[10px] font-extrabold text-emerald-700">
              <Database className="h-3 w-3" />
              {ad.persistenceBadge}
              {store.storageMeta?.backupsCount > 0 && (
                <span className="ms-1 rounded-full bg-emerald-600 px-1.5 text-[9px] text-white">
                  {store.storageMeta.backupsCount} {ad.backupsSavedLabel}
                </span>
              )}
            </span>
            <span className="inline-flex items-center gap-1.5 font-bold text-ark-900">
              {ad.assetsLabel}
              <code className="rounded bg-slate-100 px-2 py-0.5 font-mono text-[11px] font-semibold text-sea-800">
                {store.storageMeta?.uploadsDir || "public/uploads/network/<partner-slug>/"}
              </code>
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={backupBusy}
              onClick={handleDownloadBackup}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-ark-950 px-3.5 py-1.5 text-[11px] font-extrabold text-white transition-colors hover:bg-sea-600 disabled:opacity-50"
            >
              <HardDriveDownload className="h-3.5 w-3.5" />
              {backupBusy ? ad.downloadingBackup : ad.downloadBackup}
            </button>
          </div>
        </div>

        {/* KPI Overview Grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-3xl border border-amber-200 bg-gradient-to-br from-amber-50 to-white p-5 shadow-xs">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-amber-700">
                {ad.kpiPending}
              </span>
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
                <Clock className="h-4 w-4" />
              </span>
            </div>
            <p className="mt-3 text-3xl font-black text-ark-900">
              {pendingApps.length}
            </p>
            <p className="mt-1 text-xs text-slate-500">
              {ad.kpiPendingSub}
            </p>
          </div>

          <div className="rounded-3xl border border-sea-200 bg-gradient-to-br from-sea-50/70 to-white p-5 shadow-xs">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-sea-700">
                {ad.kpiLive}
              </span>
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-sea-100 text-sea-700">
                <BadgeCheck className="h-4 w-4" />
              </span>
            </div>
            <p className="mt-3 text-3xl font-black text-ark-900">
              {(store.partners || []).length}
            </p>
            <p className="mt-1 text-xs text-slate-500">
              {(store.partners || []).filter((p) => p.type === "doctor").length}{" "}
              {ntTypes.doctor} ·{" "}
              {(store.partners || []).filter((p) => p.type !== "doctor").length}{" "}
              {ntTypes.clinic} / {ntTypes.hospital}
            </p>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-xs">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                {ad.kpiReviews}
              </span>
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-100 text-ark-900">
                <MessageSquare className="h-4 w-4" />
              </span>
            </div>
            <p className="mt-3 text-3xl font-black text-ark-900">
              {allReviews.length}
            </p>
            <p className="mt-1 text-xs text-slate-500">
              {ad.kpiReviewsSub}
            </p>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-xs">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                {ad.kpiInquiries}
              </span>
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-100 text-ark-900">
                <Inbox className="h-4 w-4" />
              </span>
            </div>
            <p className="mt-3 text-3xl font-black text-ark-900">
              {(store.inquiries || []).length}
            </p>
            <p className="mt-1 text-xs text-slate-500">
              {ad.kpiInquiriesSub}
            </p>
          </div>
        </div>

        {/* Section Tabs */}
        <div className="mt-8 flex flex-wrap items-center gap-2 border-b border-slate-200 pb-4">
          {[
            {
              id: "applications",
              label: ad.tabApps,
              count: pendingApps.length,
              highlight: pendingApps.length > 0,
            },
            {
              id: "updates",
              label: ad.tabUpdates,
              count: pendingUpdates.length,
              highlight: pendingUpdates.length > 0,
            },
            {
              id: "partners",
              label: ad.tabPartners,
              count: (store.partners || []).length,
            },
            {
              id: "export",
              label: ad.tabExport,
              count: (store.partners || []).length,
            },
            {
              id: "reviews",
              label: ad.tabReviews,
              count:
                pendingReviewDeletions.length > 0
                  ? pendingReviewDeletions.length
                  : allReviews.length,
              highlight: pendingReviewDeletions.length > 0,
            },
            {
              id: "inquiries",
              label: ad.tabInquiries,
              count:
                pendingInquiries.length > 0
                  ? pendingInquiries.length
                  : (store.inquiries || []).length,
              highlight: pendingInquiries.length > 0,
            },
            {
              id: "users",
              label: ad.tabUsers,
              count:
                (store.customers || []).length +
                (store.partnerAccounts || []).length,
            },
          ].map((t) => {
            const active = section === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setSection(t.id)}
                className={`inline-flex cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-xs font-bold transition-all ${
                  active
                    ? "bg-ark-950 text-white shadow-sm"
                    : "border border-slate-200 bg-white text-slate-600 hover:border-sea-300 hover:text-ark-900"
                }`}
              >
                <span>{t.label}</span>
                <span
                  className={`rounded-full px-2 py-0.5 text-[10px] font-extrabold ${
                    t.highlight
                      ? "bg-amber-500 text-white"
                      : active
                      ? "bg-white/15 text-sea-200"
                      : "bg-slate-100 text-slate-600"
                  }`}
                >
                  {t.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* SECTION 1: Partner Applications Queue */}
        {section === "applications" && (
          <div className="mt-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-1.5">
                {[
                  { id: "pending", label: `${pt.common.pending} (${pendingApps.length})` },
                  { id: "approved", label: `${pt.common.approved} (${approvedApps.length})` },
                  { id: "rejected", label: `${pt.common.rejected} (${rejectedApps.length})` },
                  {
                    id: "all",
                    label: `${pt.common.all} (${(store.applications || []).length})`,
                  },
                ].map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setAppStatusFilter(f.id)}
                    className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-bold transition-all ${
                      appStatusFilter === f.id
                        ? "bg-sea-600 text-white"
                        : "border border-slate-200 bg-white text-slate-600 hover:border-sea-300"
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>

              <p className="text-xs text-slate-500">
                Approving an application publishes it instantly to{" "}
                <Link
                  href="/network"
                  className="font-bold text-sea-600 hover:underline"
                >
                  /network
                </Link>{" "}
                and the main website.
              </p>
            </div>

            <div className="mt-5 space-y-4">
              {visibleApps.length === 0 ? (
                <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-12 text-center">
                  <CheckCircle2 className="mx-auto h-10 w-10 text-sea-400" />
                  <h3 className="mt-3 text-base font-extrabold text-ark-900">
                    No applications in this queue
                  </h3>
                  <p className="mt-1 text-xs text-slate-500">
                    New applications submitted from the{" "}
                    <Link
                      href="/network"
                      className="font-bold text-sea-600 hover:underline"
                    >
                      ArkMed Network
                    </Link>{" "}
                    form will appear here automatically.
                  </p>
                </div>
              ) : (
                <AnimatePresence mode="popLayout">
                  {visibleApps.map((app) => (
                    <ApplicationReviewCard
                      key={app.id}
                      app={app}
                      pt={pt}
                      ntTypes={ntTypes}
                      onApproved={handleApprove}
                      onRejected={handleReject}
                      onRestored={handleRestore}
                      onSaveCommercial={handleSaveAppCommercial}
                    />
                  ))}
                </AnimatePresence>
              )}
            </div>
          </div>
        )}

        {/* SECTION 1.5: Partner Profile Update Requests Queue */}
        {section === "updates" && (
          <div className="mt-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-1.5">
                {[
                  { id: "pending", label: `${pt.common.pending} (${pendingUpdates.length})` },
                  { id: "approved", label: `${pt.common.approved} (${approvedUpdates.length})` },
                  { id: "rejected", label: `${pt.common.rejected} (${rejectedUpdates.length})` },
                  {
                    id: "all",
                    label: `${pt.common.all} (${(store.updateRequests || []).length})`,
                  },
                ].map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setUpdateStatusFilter(f.id)}
                    className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-bold transition-all ${
                      updateStatusFilter === f.id
                        ? "bg-sea-600 text-white"
                        : "border border-slate-200 bg-white text-slate-600 hover:border-sea-300"
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>

              <p className="text-xs text-slate-500">
                Every change submitted by a Doctor, Clinic, or Hospital in{" "}
                <Link
                  href="/partner"
                  className="font-bold text-sea-600 hover:underline"
                >
                  /partner
                </Link>{" "}
                requires your approval here before going live.
              </p>
            </div>

            <div className="mt-5 space-y-4">
              {visibleUpdates.length === 0 ? (
                <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-12 text-center">
                  <FileCheck2 className="mx-auto h-10 w-10 text-sea-400" />
                  <h3 className="mt-3 text-base font-extrabold text-ark-900">
                    No profile update requests in this view
                  </h3>
                  <p className="mt-1 text-xs text-slate-500">
                    When an approved partner edits their profile in the Partner
                    Portal, their requested changes will appear here for
                    side-by-side review.
                  </p>
                </div>
              ) : (
                <AnimatePresence mode="popLayout">
                  {visibleUpdates.map((req) => (
                    <ProfileUpdateRequestCard
                      key={req.id}
                      req={req}
                      pt={pt}
                      ntTypes={ntTypes}
                      onApprove={handleApproveProfileUpdate}
                      onReject={handleRejectProfileUpdate}
                    />
                  ))}
                </AnimatePresence>
              )}
            </div>
          </div>
        )}

        {/* SECTION 2: Published Partners Manager */}
        {section === "partners" && (
          <div className="mt-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="relative w-full max-w-md flex-1">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={partnerSearch}
                  onChange={(e) => setPartnerSearch(e.target.value)}
                  placeholder={ad.searchPartnersPh}
                  className="w-full rounded-full border border-slate-200 bg-white py-2.5 pe-4 ps-10 text-xs outline-none focus:border-sea-400"
                />
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleExportDoctorsXlsx}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-sea-300 bg-sea-50 px-4 py-2 text-xs font-bold text-sea-800 hover:bg-sea-100"
                >
                  <FileSpreadsheet className="h-3.5 w-3.5" />
                  {ad.exportDoctors}
                </button>
                <button
                  type="button"
                  onClick={handleExportWorkbookXlsx}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-emerald-600 px-4 py-2 text-xs font-extrabold text-white shadow-sm hover:bg-emerald-500"
                >
                  <Download className="h-3.5 w-3.5" />
                  {ad.exportAll}
                </button>
              </div>
            </div>

            {/* Super Admin Partner Portal Quick Test Helper */}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-indigo-200/80 bg-indigo-50/50 px-4 py-3 text-xs">
              <div className="flex flex-wrap items-center gap-2 text-indigo-950">
                <KeyRound className="h-4 w-4 text-indigo-600" />
                <span>
                  <strong>Partner Portal Access:</strong> Approved partners sign
                  in at{" "}
                  <Link
                    href="/partner"
                    className="font-bold text-indigo-700 underline"
                  >
                    /partner
                  </Link>{" "}
                  with their registered email + password (seeded demo partners
                  use password{" "}
                  <code className="rounded bg-white px-1.5 py-0.5 font-mono font-bold text-indigo-900">
                    partner2026
                  </code>
                  ).
                </span>
              </div>
              <Link
                href="/network/agreement"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-bold text-indigo-700 hover:underline"
              >
                <FileText className="h-3.5 w-3.5" />
                Sample Agreement
              </Link>
            </div>

            <div className="mt-5 grid gap-4 md:grid-cols-2">
              {filteredPartners.map((p) => {
                const { avg, count } = getPartnerRating(p);
                const meta = TYPE_STYLES[p.type] || TYPE_STYLES.doctor;
                return (
                  <div
                    key={p.id}
                    className={`flex flex-col justify-between rounded-3xl border bg-white p-5 shadow-xs ${
                      p.active === false
                        ? "border-slate-200 opacity-65"
                        : "border-slate-200/90"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3.5">
                        {p.avatar ? (
                          /* eslint-disable-next-line @next/next/no-img-element */
                          <img
                            src={p.avatar}
                            alt={p.name}
                            className="h-12 w-12 rounded-2xl border border-slate-200 object-cover"
                          />
                        ) : (
                          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-ark-900 text-sm font-extrabold text-white">
                            {getInitials(p.name)}
                          </div>
                        )}
                        <div>
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span
                              className={`rounded-full border px-2 py-0.5 text-[10px] font-bold ${meta.cls}`}
                            >
                              {meta.label}
                            </span>
                            <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-600">
                              {p.verifiedBadge}
                            </span>
                          </div>
                          <h3 className="mt-1 text-sm font-extrabold text-ark-900">
                            {p.name}
                          </h3>
                          <p className="text-xs text-slate-500">
                            {getCountryFlag(p.country)} {p.city}, {p.country} ·{" "}
                            {p.specialty}
                          </p>
                          <Link
                            href={`/network/${p.slug}`}
                            className="mt-1 inline-flex items-center gap-1 font-mono text-[10px] font-bold text-sea-600 hover:underline"
                          >
                            <Link2 className="h-3 w-3" />
                            /network/{p.slug}
                          </Link>
                        </div>
                      </div>

                      <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-1 text-xs font-bold text-amber-700">
                        <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                        {avg.toFixed(1)} ({count})
                      </span>
                    </div>

                    <PartnerCommercialEditor
                      partner={p}
                      pt={pt}
                      onSaved={handleUpdatePartnerCommercial}
                    />

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3.5">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => {
                            togglePartnerFeatured(p.id);
                            showToast(
                              p.featured
                                ? `Removed ${p.name} from Featured.`
                                : `${p.name} is now Featured on Main Website & Network!`
                            );
                          }}
                          className={`inline-flex cursor-pointer items-center gap-1 rounded-full border px-3 py-1.5 text-[11px] font-bold transition-colors ${
                            p.featured
                              ? "border-sea-300 bg-sea-50 text-sea-700"
                              : "border-slate-200 bg-white text-slate-500 hover:border-sea-300"
                          }`}
                        >
                          <Sparkles className="h-3 w-3" />
                          {p.featured ? ad.featuredOnMain : ad.featureBtn}
                        </button>

                        <button
                          type="button"
                          onClick={() => {
                            togglePartnerActive(p.id);
                            showToast(
                              p.active === false
                                ? `${p.name} is now visible.`
                                : `${p.name} paused from public view.`
                            );
                          }}
                          className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-[11px] font-bold text-slate-600 hover:border-ark-300"
                        >
                          {p.active === false ? (
                            <>
                              <Eye className="h-3 w-3" />
                              {ad.unhideBtn}
                            </>
                          ) : (
                            <>
                              <EyeOff className="h-3 w-3" />
                              {ad.pauseBtn}
                            </>
                          )}
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => {
                          deletePartner(p.id);
                          showToast(`Removed ${p.name} from ArkMed Network.`);
                        }}
                        className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-rose-200 bg-rose-50 px-3 py-1.5 text-[11px] font-bold text-rose-600 hover:bg-rose-100"
                      >
                        <Trash2 className="h-3 w-3" />
                        {ad.removeBtn}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* SECTION 2.5: Admin-Only Categorization & Excel Export */}
        {section === "export" && (
          <div className="mt-6 space-y-6">
            {/* Export Action Cards */}
            <div className="grid gap-4 md:grid-cols-3">
              <div className="flex flex-col justify-between rounded-3xl border border-emerald-200 bg-gradient-to-br from-emerald-50 via-white to-white p-6 shadow-xs">
                <div>
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-emerald-600 text-white shadow-sm">
                    <FileSpreadsheet className="h-5 w-5" />
                  </span>
                  <h3 className="mt-3 text-base font-extrabold text-ark-900">
                    Categorized Full Workbook (.xlsx)
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">
                    Exports a multi-sheet Excel workbook separated into{" "}
                    <strong>Filtered Selection</strong>, <strong>Doctors</strong>,{" "}
                    <strong>Clinics</strong>, <strong>Hospitals</strong>, and{" "}
                    <strong>Summary Breakdown</strong> tabs.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleExportWorkbookXlsx}
                  className="mt-5 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-extrabold text-white shadow-md shadow-emerald-600/20 transition-colors hover:bg-emerald-500"
                >
                  <Download className="h-4 w-4" />
                  Download Multi-Sheet .xlsx
                </button>
              </div>

              <div className="flex flex-col justify-between rounded-3xl border border-sky-200 bg-gradient-to-br from-sky-50 via-white to-white p-6 shadow-xs">
                <div>
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-ark-950 text-sea-300 shadow-sm">
                    <Stethoscope className="h-5 w-5" />
                  </span>
                  <h3 className="mt-3 text-base font-extrabold text-ark-900">
                    All Doctors Export (.xlsx)
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">
                    Instant Excel sheet containing all{" "}
                    <strong>
                      {(store.partners || []).filter((p) => p.type === "doctor").length}
                    </strong>{" "}
                    approved individual doctors with full credentials, license #,
                    URLs, and contact info.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleExportDoctorsXlsx}
                  className="mt-5 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-ark-950 px-4 py-2.5 text-xs font-extrabold text-white transition-colors hover:bg-sea-600"
                >
                  <Download className="h-4 w-4" />
                  Export Doctors to Excel
                </button>
              </div>

              <div className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-6 shadow-xs">
                <div>
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-sea-100 text-sea-700">
                    <Hospital className="h-5 w-5" />
                  </span>
                  <h3 className="mt-3 text-base font-extrabold text-ark-900">
                    Facilities, CSV & Applications
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">
                    Download Clinics &amp; Hospitals separately, export your
                    exact filtered view as UTF-8 CSV, or archive all incoming
                    applications.
                  </p>
                </div>
                <div className="mt-5 flex flex-col gap-2">
                  <button
                    type="button"
                    onClick={handleExportFacilitiesXlsx}
                    className="inline-flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-bold text-ark-900 hover:border-sea-300 hover:bg-sea-50"
                  >
                    <Download className="h-3.5 w-3.5 text-sea-600" />
                    Clinics &amp; Hospitals (.xlsx)
                  </button>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={handleExportFilteredCsv}
                      className="inline-flex cursor-pointer items-center justify-center gap-1 rounded-xl border border-slate-200 bg-white px-2.5 py-2 text-[11px] font-bold text-slate-700 hover:border-sea-300"
                    >
                      Filtered (.csv)
                    </button>
                    <button
                      type="button"
                      onClick={handleExportApplicationsXlsx}
                      className="inline-flex cursor-pointer items-center justify-center gap-1 rounded-xl border border-slate-200 bg-white px-2.5 py-2 text-[11px] font-bold text-slate-700 hover:border-sea-300"
                    >
                      Applications (.xlsx)
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Categorization Filter Bar */}
            <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-xs">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
                <div className="flex items-center gap-2">
                  <Filter className="h-4 w-4 text-sea-600" />
                  <h3 className="text-sm font-extrabold text-ark-900">
                    Categorize &amp; Filter Approved Partners
                  </h3>
                  <span className="rounded-full bg-sea-50 px-2.5 py-0.5 text-xs font-extrabold text-sea-700">
                    {categorizedExportPartners.length} matching
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <select
                    value={exportTypeFilter}
                    onChange={(e) => setExportTypeFilter(e.target.value)}
                    className="cursor-pointer rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-bold text-ark-900 outline-none"
                  >
                    <option value="all">Category: All Types</option>
                    <option value="doctor">Doctors Only</option>
                    <option value="clinic">Clinics Only</option>
                    <option value="hospital">Hospitals Only</option>
                  </select>

                  <select
                    value={exportSpecialtyFilter}
                    onChange={(e) => setExportSpecialtyFilter(e.target.value)}
                    className="cursor-pointer rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-bold text-ark-900 outline-none"
                  >
                    <option value="all">All Specialties</option>
                    {exportSpecialties.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>

                  <select
                    value={exportCountryFilter}
                    onChange={(e) => setExportCountryFilter(e.target.value)}
                    className="cursor-pointer rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-bold text-ark-900 outline-none"
                  >
                    <option value="all">All Countries</option>
                    {exportCountries.map((c) => (
                      <option key={c} value={c}>
                        {getCountryFlag(c)} {c}
                      </option>
                    ))}
                  </select>

                  <select
                    value={exportTierFilter}
                    onChange={(e) => setExportTierFilter(e.target.value)}
                    className="cursor-pointer rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-bold text-ark-900 outline-none"
                  >
                    <option value="all">All Statuses</option>
                    <option value="active">Active Only</option>
                    <option value="featured">Featured Only</option>
                  </select>
                </div>
              </div>

              {/* Live Categorized Table Preview */}
              <div className="mt-4 overflow-x-auto">
                <table className="w-full min-w-[780px] text-left text-xs">
                  <thead>
                    <tr className="border-b border-slate-200 text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
                      <th className="py-2.5 pr-3">Category</th>
                      <th className="py-2.5 pr-3">Name &amp; Handle</th>
                      <th className="py-2.5 pr-3">Specialty</th>
                      <th className="py-2.5 pr-3">Location</th>
                      <th className="py-2.5 pr-3">Contact</th>
                      <th className="py-2.5 pr-3">License / Badge</th>
                      <th className="py-2.5 text-right">Rating</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {categorizedExportPartners.length === 0 ? (
                      <tr>
                        <td
                          colSpan={7}
                          className="py-8 text-center text-slate-400"
                        >
                          No approved partners match these category filters.
                        </td>
                      </tr>
                    ) : (
                      categorizedExportPartners.map((p) => {
                        const meta = TYPE_STYLES[p.type] || TYPE_STYLES.doctor;
                        const { avg, count } = getPartnerRating(p);
                        return (
                          <tr key={p.id} className="hover:bg-slate-50/80">
                            <td className="py-3 pr-3">
                              <span
                                className={`inline-block rounded-full border px-2.5 py-0.5 text-[10px] font-bold ${meta.cls}`}
                              >
                                {meta.label}
                              </span>
                            </td>
                            <td className="py-3 pr-3">
                              <p className="font-bold text-ark-900">{p.name}</p>
                              <Link
                                href={`/network/${p.slug}`}
                                className="font-mono text-[10px] font-semibold text-sea-600 hover:underline"
                              >
                                /network/{p.slug}
                              </Link>
                            </td>
                            <td className="py-3 pr-3 font-medium text-slate-700">
                              {p.specialty}
                            </td>
                            <td className="py-3 pr-3 text-slate-600">
                              {getCountryFlag(p.country)} {p.city}, {p.country}
                            </td>
                            <td className="py-3 pr-3 text-slate-600">
                              <p>{p.email}</p>
                              <p className="text-[11px] text-slate-400">
                                {p.phone}
                              </p>
                            </td>
                            <td className="py-3 pr-3">
                              <p className="font-semibold text-ark-800">
                                {p.verifiedBadge}
                              </p>
                              <p className="font-mono text-[10px] text-slate-400">
                                {p.licenseNumber || "—"}
                              </p>
                            </td>
                            <td className="py-3 text-right font-bold text-ark-900">
                              ★ {avg.toFixed(1)} ({count})
                            </td>
                          </tr>
                        );
                      })
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* SECTION 3: Reviews Moderation & Partner Deletion Requests */}
        {section === "reviews" && (
          <div className="mt-6 space-y-8">
            {/* Partner Review Deletion Approval Queue */}
            <div className="rounded-3xl border border-amber-200/90 bg-gradient-to-br from-amber-50/60 via-white to-white p-5 shadow-xs sm:p-6">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h3 className="flex items-center gap-2 text-sm font-extrabold text-ark-900">
                    <Trash2 className="h-4 w-4 text-amber-600" />
                    {ad.reviewDeletionQueueTitle}
                    {pendingReviewDeletions.length > 0 && (
                      <span className="rounded-full bg-amber-500 px-2 py-0.5 text-[10px] font-extrabold text-white">
                        {pendingReviewDeletions.length} {pt.common.pending}
                      </span>
                    )}
                  </h3>
                  <p className="mt-1 text-xs text-slate-500">
                    {ad.reviewDeletionQueueSub}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {[
                    {
                      id: "pending",
                      label: `${pt.common.pending} (${pendingReviewDeletions.length})`,
                    },
                    {
                      id: "approved",
                      label: `${pt.common.approved} (${approvedReviewDeletions.length})`,
                    },
                    {
                      id: "rejected",
                      label: `${pt.common.rejected} (${rejectedReviewDeletions.length})`,
                    },
                    {
                      id: "all",
                      label: `${pt.common.all} (${(store.reviewDeletionRequests || []).length})`,
                    },
                  ].map((f) => (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => setDeletionStatusFilter(f.id)}
                      className={`cursor-pointer rounded-full px-3 py-1 text-[11px] font-bold transition-all ${
                        deletionStatusFilter === f.id
                          ? "bg-ark-950 text-white"
                          : "border border-slate-200 bg-white text-slate-600 hover:border-sea-300"
                      }`}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-4 space-y-3">
                {visibleReviewDeletions.length === 0 ? (
                  <p className="rounded-2xl border border-dashed border-slate-200 bg-white py-8 text-center text-xs text-slate-400">
                    {ad.noDeletionRequests}
                  </p>
                ) : (
                  visibleReviewDeletions.map((req) => (
                    <div
                      key={req.id}
                      className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-2 text-xs">
                          <span className="font-mono font-bold text-slate-400">
                            {req.id}
                          </span>
                          <span
                            className={`rounded-full border px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider ${
                              req.status === "approved"
                                ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                                : req.status === "rejected"
                                ? "border-rose-200 bg-rose-50 text-rose-700"
                                : "border-amber-200 bg-amber-50 text-amber-800"
                            }`}
                          >
                            {req.status === "pending"
                              ? pt.common.pending
                              : req.status === "approved"
                              ? pt.common.approved
                              : pt.common.rejected}
                          </span>
                          <span className="font-extrabold text-ark-900">
                            {req.partnerName}
                          </span>
                        </div>
                        <span className="text-[11px] text-slate-400">
                          {formatDate(req.submittedAt)}
                        </span>
                      </div>

                      <div className="mt-3 rounded-xl border border-slate-100 bg-slate-50/80 p-3.5 text-xs">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-bold text-ark-900">
                            {req.reviewAuthor}
                          </span>
                          <span className="rounded-full bg-amber-50 px-2 py-0.5 font-bold text-amber-700">
                            ★ {req.reviewRating}.0
                          </span>
                          {req.reviewProcedure && (
                            <span className="text-sea-700 font-semibold">
                              {req.reviewProcedure}
                            </span>
                          )}
                          {req.reviewDate && (
                            <span className="text-slate-400">
                              · {req.reviewDate}
                            </span>
                          )}
                        </div>
                        <p className="mt-1.5 text-slate-600">
                          “{req.reviewComment}”
                        </p>
                      </div>

                      {req.reason && (
                        <p className="mt-2.5 rounded-xl bg-amber-50/70 px-3 py-2 text-xs text-amber-950">
                          <strong>{ad.partnerReasonLabel}</strong> {req.reason}
                        </p>
                      )}

                      {req.status === "pending" ? (
                        <div className="mt-3.5 flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
                          <input
                            type="text"
                            value={deletionNotes[req.id] || ""}
                            onChange={(e) =>
                              setDeletionNotes((prev) => ({
                                ...prev,
                                [req.id]: e.target.value,
                              }))
                            }
                            placeholder={ad.adminNoteOptPh}
                            className="w-full flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs outline-none focus:border-sea-400 focus:bg-white"
                          />
                          <div className="flex flex-wrap items-center gap-2">
                            <button
                              type="button"
                              disabled={deletionBusyId === req.id}
                              onClick={() => handleApproveReviewDeletion(req.id)}
                              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-rose-600 px-4 py-2 text-xs font-extrabold text-white shadow-sm hover:bg-rose-500 disabled:opacity-50"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                              {ad.approveDeleteReviewBtn}
                            </button>
                            <button
                              type="button"
                              disabled={deletionBusyId === req.id}
                              onClick={() => handleRejectReviewDeletion(req.id)}
                              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-bold text-slate-700 hover:bg-slate-100 disabled:opacity-50"
                            >
                              <XCircle className="h-3.5 w-3.5" />
                              {ad.rejectKeepReviewBtn}
                            </button>
                          </div>
                        </div>
                      ) : (
                        req.adminNote && (
                          <p className="mt-2.5 rounded-xl bg-slate-50 px-3 py-2 text-xs text-slate-600">
                            <strong>Admin note:</strong> {req.adminNote}
                          </p>
                        )
                      )}
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* All Published Patient Reviews */}
            <div className="space-y-3">
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                {ad.allPublishedReviewsTitle} ({allReviews.length})
              </h3>
              {allReviews.length === 0 ? (
                <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-12 text-center text-xs text-slate-500">
                  No patient reviews submitted yet.
                </div>
              ) : (
                allReviews.map((r) => (
                  <div
                    key={r.id}
                    className="flex flex-col justify-between gap-4 rounded-3xl border border-slate-200 bg-white p-5 sm:flex-row sm:items-center"
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs">
                        <span className="font-extrabold text-ark-900">
                          {r.author}
                        </span>
                        <span className="text-slate-400">on</span>
                        <span className="font-bold text-sea-700">
                          {r.partnerName}
                        </span>
                        <span className="rounded-full bg-amber-50 px-2 py-0.5 font-bold text-amber-700">
                          ★ {r.rating}.0
                        </span>
                        <span className="text-slate-400">· {r.date}</span>
                        {pendingDeletionReviewIds.has(r.id) && (
                          <span className="rounded-full border border-amber-200 bg-amber-50 px-2 py-0.5 text-[10px] font-extrabold text-amber-800">
                            {ad.deletionRequestedTag}
                          </span>
                        )}
                      </div>
                      <p className="mt-1.5 text-xs text-slate-600 sm:text-sm">
                        “{r.comment}”
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        deletePartnerReview(r.partnerId, r.id);
                        showToast("Review removed.");
                      }}
                      className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-full border border-rose-200 bg-rose-50 px-3.5 py-1.5 text-xs font-bold text-rose-600 hover:bg-rose-100"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      Delete
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* SECTION 4: Patient Inquiries (Super Admin Approval Gate) */}
        {section === "inquiries" && (
          <div className="mt-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-1.5">
                {[
                  {
                    id: "all",
                    label: `${pt.common.all} (${(store.inquiries || []).length})`,
                  },
                  {
                    id: "pending_admin",
                    label: `${pt.common.pending} (${pendingInquiries.length})`,
                  },
                  {
                    id: "approved",
                    label: `${pt.common.approved} (${approvedInquiries.length})`,
                  },
                  {
                    id: "rejected",
                    label: `${pt.common.rejected} (${rejectedInquiries.length})`,
                  },
                ].map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setInquiryStatusFilter(f.id)}
                    className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-bold transition-all ${
                      inquiryStatusFilter === f.id
                        ? "bg-sea-600 text-white"
                        : "border border-slate-200 bg-white text-slate-600 hover:border-sea-300"
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
              <p className="text-xs text-slate-500">
                {ad.inquiriesWorkflowHint}
              </p>
            </div>

            {visibleInquiries.length === 0 ? (
              <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-12 text-center">
                <Inbox className="mx-auto h-9 w-9 text-slate-300" />
                <p className="mt-3 text-sm font-bold text-ark-900">
                  {ad.noInquiriesInFilter}
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  {ad.inquiriesWorkflowHint}
                </p>
              </div>
            ) : (
              visibleInquiries.map((inq) => {
                const st = inq.status || "pending_admin";
                return (
                  <div
                    key={inq.id}
                    className={`rounded-3xl border bg-white p-5 shadow-xs ${
                      st === "pending_admin"
                        ? "border-amber-200"
                        : "border-slate-200"
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-xs font-bold text-sea-600">
                          {inq.id}
                        </span>
                        <span
                          className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider ${
                            st === "approved"
                              ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                              : st === "rejected"
                              ? "border-rose-200 bg-rose-50 text-rose-700"
                              : "border-amber-200 bg-amber-50 text-amber-800"
                          }`}
                        >
                          {st === "approved" && (
                            <CheckCircle2 className="h-3 w-3" />
                          )}
                          {st === "rejected" && <XCircle className="h-3 w-3" />}
                          {st === "pending_admin" && (
                            <Clock className="h-3 w-3" />
                          )}
                          {st === "approved"
                            ? ad.inquiryApproved
                            : st === "rejected"
                            ? ad.inquiryRejected
                            : ad.inquiryPendingAdmin}
                        </span>
                        <span className="text-sm font-extrabold text-ark-900">
                          {inq.patientName}
                        </span>
                        <span className="text-xs text-slate-400">→</span>
                        <span className="text-xs font-bold text-ark-800">
                          {inq.partnerName}
                        </span>
                        {inq.source && inq.source !== "network" && (
                          <span className="rounded-full bg-indigo-50 px-2 py-0.5 text-[10px] font-bold text-indigo-700">
                            {inq.source === "main_site"
                              ? "arkmed.az Patient Form"
                              : `arkmed.az (${inq.source})`}
                          </span>
                        )}
                      </div>
                      <span className="text-xs text-slate-400">
                        {formatDate(inq.createdAt)}
                      </span>
                    </div>

                    <p className="mt-2.5 rounded-2xl bg-slate-50 px-4 py-3 text-xs text-slate-700 sm:text-sm">
                      {inq.message}
                    </p>

                    {Array.isArray(inq.attachments) &&
                      inq.attachments.length > 0 && (
                        <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
                          <span className="text-[11px] font-bold text-slate-500">
                            Medical files:
                          </span>
                          {inq.attachments.map((att, idx) => (
                            <span
                              key={idx}
                              className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-[11px] font-semibold text-ark-900"
                            >
                              <FileText className="h-3 w-3 text-sea-600" />
                              {typeof att === "string" ? att : att.name}
                            </span>
                          ))}
                        </div>
                      )}

                    <div className="mt-3 flex flex-wrap gap-4 text-xs text-slate-500">
                      <span className="inline-flex items-center gap-1">
                        <Mail className="h-3.5 w-3.5 text-sea-600" />
                        {inq.email}
                      </span>
                      {inq.phone && (
                        <span className="inline-flex items-center gap-1">
                          <Phone className="h-3.5 w-3.5 text-sea-600" />
                          {inq.phone}
                        </span>
                      )}
                    </div>

                    {st === "pending_admin" ? (
                      <div className="mt-4 flex flex-col gap-2.5 border-t border-slate-100 pt-3.5 sm:flex-row sm:items-center sm:justify-between">
                        <input
                          type="text"
                          value={inquiryNotes[inq.id] || ""}
                          onChange={(e) =>
                            setInquiryNotes((prev) => ({
                              ...prev,
                              [inq.id]: e.target.value,
                            }))
                          }
                          placeholder={ad.adminNoteOptPh}
                          className="w-full flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs outline-none focus:border-sea-400 focus:bg-white"
                        />
                        <div className="flex flex-wrap items-center gap-2">
                          <button
                            type="button"
                            disabled={inquiryBusyId === inq.id}
                            onClick={() => handleApproveInquiry(inq.id)}
                            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-emerald-600 px-4 py-2 text-xs font-extrabold text-white shadow-sm hover:bg-emerald-500 disabled:opacity-50"
                          >
                            <CheckCircle2 className="h-3.5 w-3.5" />
                            {ad.approveForwardBtn}
                          </button>
                          <button
                            type="button"
                            disabled={inquiryBusyId === inq.id}
                            onClick={() => handleRejectInquiry(inq.id)}
                            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-rose-200 bg-rose-50 px-4 py-2 text-xs font-bold text-rose-600 hover:bg-rose-100 disabled:opacity-50"
                          >
                            <XCircle className="h-3.5 w-3.5" />
                            {ad.rejectInquiryBtn}
                          </button>
                        </div>
                      </div>
                    ) : (
                      inq.adminNote && (
                        <p className="mt-3 rounded-xl bg-slate-50 px-3.5 py-2 text-xs text-slate-600">
                          <strong>Admin note:</strong> {inq.adminNote}
                        </p>
                      )
                    )}
                  </div>
                );
              })
            )}
          </div>
        )}

        {/* SECTION 5: Permanent Users, Partner Logins & Auth Audit Trail */}
        {section === "users" && (
          <div className="mt-6 space-y-6">
            {/* Banner */}
            <div className="flex flex-col justify-between gap-4 rounded-3xl border border-emerald-200 bg-gradient-to-br from-emerald-50/70 via-white to-sea-50/40 p-6 sm:flex-row sm:items-center">
              <div className="max-w-2xl">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-emerald-800">
                  <Database className="h-3.5 w-3.5" />
                  {ad.persistenceBadge}
                </span>
                <h2 className="mt-2.5 text-lg font-extrabold text-ark-900">
                  {ad.usersSectionTitle}
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">
                  {ad.usersSectionSub}
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={handleExportCustomersXlsx}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-emerald-600 px-4 py-2 text-xs font-extrabold text-white shadow-sm hover:bg-emerald-500"
                >
                  <FileSpreadsheet className="h-3.5 w-3.5" />
                  {ad.exportCustomersBtn}
                </button>
                <button
                  type="button"
                  onClick={handleExportAuthLogsXlsx}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-bold text-ark-900 hover:border-sea-300"
                >
                  <Download className="h-3.5 w-3.5 text-sea-600" />
                  {ad.exportAuthLogsBtn}
                </button>
              </div>
            </div>

            {/* Registered Customer Accounts */}
            <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xs">
              <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
                <h3 className="flex items-center gap-2 text-sm font-extrabold text-ark-900">
                  <Users className="h-4 w-4 text-sea-600" />
                  {ad.registeredCustomersTitle}
                  <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-bold text-slate-600">
                    {(store.customers || []).length}
                  </span>
                </h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[720px] text-left text-xs">
                  <thead className="border-b border-slate-100 bg-slate-50/70 text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
                    <tr>
                      <th className="px-5 py-3">{ad.colUser}</th>
                      <th className="px-4 py-3">{ad.colEmail}</th>
                      <th className="px-4 py-3">{ad.colPhoneLocation}</th>
                      <th className="px-4 py-3">{ad.colPoints}</th>
                      <th className="px-4 py-3">{ad.colLogins}</th>
                      <th className="px-4 py-3">{ad.colRegistered}</th>
                      <th className="px-5 py-3">{ad.colLastLogin}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {(store.customers || []).length === 0 ? (
                      <tr>
                        <td
                          colSpan={7}
                          className="px-6 py-8 text-center text-slate-400"
                        >
                          {ad.noCustomersYet}
                        </td>
                      </tr>
                    ) : (
                      (store.customers || []).map((c) => (
                        <tr key={c.id} className="hover:bg-slate-50/70">
                          <td className="px-5 py-3">
                            <p className="font-bold text-ark-900">{c.name}</p>
                            <p className="font-mono text-[10px] text-slate-400">
                              {c.id}
                            </p>
                          </td>
                          <td className="px-4 py-3 font-mono text-[11px] font-semibold text-sea-800">
                            {c.email}
                          </td>
                          <td className="px-4 py-3 text-slate-600">
                            <p>{c.phone || "—"}</p>
                            <p className="text-[11px] text-slate-400">
                              {getCountryFlag(c.country)} {c.city}, {c.country}
                            </p>
                          </td>
                          <td className="px-4 py-3 font-extrabold text-amber-700">
                            {c.points} pts
                          </td>
                          <td className="px-4 py-3 font-bold text-ark-900">
                            {c.loginCount || 0}
                          </td>
                          <td className="px-4 py-3 text-slate-500">
                            {formatDate(c.createdAt)}
                          </td>
                          <td className="px-5 py-3 text-slate-600">
                            <p>{formatDateTime(c.lastLoginAt)}</p>
                            {c.lastLoginIp && (
                              <p className="font-mono text-[10px] text-slate-400">
                                {c.lastLoginIp}
                              </p>
                            )}
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Partner Portal Login Accounts */}
            <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xs">
              <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
                <h3 className="flex items-center gap-2 text-sm font-extrabold text-ark-900">
                  <KeyRound className="h-4 w-4 text-indigo-600" />
                  {ad.partnerLoginsTitle}
                  <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-bold text-slate-600">
                    {(store.partnerAccounts || []).length}
                  </span>
                </h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[720px] text-left text-xs">
                  <thead className="border-b border-slate-100 bg-slate-50/70 text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
                    <tr>
                      <th className="px-5 py-3">{ad.colUser}</th>
                      <th className="px-4 py-3">{ad.colEmail}</th>
                      <th className="px-4 py-3">{ad.colStatus}</th>
                      <th className="px-4 py-3">{ad.colLogins}</th>
                      <th className="px-4 py-3">{ad.colRegistered}</th>
                      <th className="px-5 py-3">{ad.colLastLogin}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {(store.partnerAccounts || []).length === 0 ? (
                      <tr>
                        <td
                          colSpan={6}
                          className="px-6 py-8 text-center text-slate-400"
                        >
                          {ad.noPartnerAccountsYet}
                        </td>
                      </tr>
                    ) : (
                      (store.partnerAccounts || []).map((acc) => (
                        <tr key={acc.id} className="hover:bg-slate-50/70">
                          <td className="px-5 py-3">
                            <p className="font-bold text-ark-900">
                              {acc.partnerName}
                            </p>
                            {acc.partnerSlug && (
                              <Link
                                href={`/network/${acc.partnerSlug}`}
                                className="font-mono text-[10px] font-semibold text-sea-600 hover:underline"
                              >
                                /network/{acc.partnerSlug}
                              </Link>
                            )}
                          </td>
                          <td className="px-4 py-3 font-mono text-[11px] font-semibold text-indigo-800">
                            {acc.email}
                          </td>
                          <td className="px-4 py-3">
                            <span
                              className={`inline-flex rounded-full border px-2.5 py-0.5 text-[10px] font-bold ${
                                acc.archivedAt
                                  ? "border-amber-200 bg-amber-50 text-amber-800"
                                  : acc.partnerActive
                                  ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                                  : "border-slate-200 bg-slate-100 text-slate-600"
                              }`}
                            >
                              {acc.archivedAt
                                ? ad.statusArchived
                                : ad.statusActive}
                            </span>
                          </td>
                          <td className="px-4 py-3 font-bold text-ark-900">
                            {acc.loginCount || 0}
                          </td>
                          <td className="px-4 py-3 text-slate-500">
                            {formatDate(acc.createdAt)}
                          </td>
                          <td className="px-5 py-3 text-slate-600">
                            <p>{formatDateTime(acc.lastLoginAt)}</p>
                            {acc.lastLoginIp && (
                              <p className="font-mono text-[10px] text-slate-400">
                                {acc.lastLoginIp}
                              </p>
                            )}
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Append-Only Registration & Login Audit Trail */}
            <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xs">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-6 py-4">
                <h3 className="flex items-center gap-2 text-sm font-extrabold text-ark-900">
                  <History className="h-4 w-4 text-sea-600" />
                  {ad.authAuditTitle}
                  <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-bold text-slate-600">
                    {filteredAuthLogs.length}
                  </span>
                </h3>
                <div className="flex flex-wrap gap-1.5">
                  {[
                    { id: "all", label: ad.filterAllActors },
                    { id: "customer", label: ad.filterCustomers },
                    { id: "partner", label: ad.filterPartners },
                    { id: "super_admin", label: ad.filterAdmin },
                  ].map((f) => (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => setAuthLogFilter(f.id)}
                      className={`cursor-pointer rounded-full px-3 py-1 text-[11px] font-bold transition-colors ${
                        authLogFilter === f.id
                          ? "bg-ark-950 text-white"
                          : "border border-slate-200 bg-slate-50 text-slate-600 hover:border-sea-300"
                      }`}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[760px] text-left text-xs">
                  <thead className="border-b border-slate-100 bg-slate-50/70 text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
                    <tr>
                      <th className="px-5 py-3">{ad.colTimestamp}</th>
                      <th className="px-4 py-3">{ad.colActor}</th>
                      <th className="px-4 py-3">{ad.colEvent}</th>
                      <th className="px-4 py-3">{ad.colUser}</th>
                      <th className="px-4 py-3">{ad.colEmail}</th>
                      <th className="px-5 py-3">{ad.colIpDevice}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filteredAuthLogs.length === 0 ? (
                      <tr>
                        <td
                          colSpan={6}
                          className="px-6 py-8 text-center text-slate-400"
                        >
                          {ad.noAuthLogsYet}
                        </td>
                      </tr>
                    ) : (
                      filteredAuthLogs.map((log) => (
                        <tr key={log.id} className="hover:bg-slate-50/70">
                          <td className="whitespace-nowrap px-5 py-3 font-mono text-[11px] text-slate-500">
                            {formatDateTime(log.createdAt)}
                          </td>
                          <td className="px-4 py-3">
                            <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-bold uppercase text-ark-900">
                              {log.actorType}
                            </span>
                          </td>
                          <td className="px-4 py-3">
                            <span
                              className={`inline-flex rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-bold ${
                                AUTH_EVENT_STYLES[log.eventType] ||
                                "border-slate-200 bg-slate-50 text-slate-600"
                              }`}
                            >
                              {log.eventType}
                            </span>
                          </td>
                          <td className="px-4 py-3 font-semibold text-ark-900">
                            {log.fullName || "—"}
                          </td>
                          <td className="px-4 py-3 font-mono text-[11px] text-slate-700">
                            {log.email || "—"}
                          </td>
                          <td className="px-5 py-3 text-[11px] text-slate-500">
                            <p className="font-mono">{log.ipAddress || "—"}</p>
                            {log.userAgent && (
                              <p className="max-w-[220px] truncate text-[10px] text-slate-400">
                                {log.userAgent}
                              </p>
                            )}
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            className="fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-2xl border border-sea-400/40 bg-ark-950 px-5 py-3 text-xs font-bold text-white shadow-2xl"
          >
            <Check className="h-4 w-4 text-sea-300" />
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

