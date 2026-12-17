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
  Download,
  Eye,
  EyeOff,
  FileSpreadsheet,
  Filter,
  Globe2,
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
  Phone,
  RotateCcw,
  Search,
  ShieldCheck,
  Sparkles,
  Star,
  Stethoscope,
  Trash2,
  XCircle,
} from "lucide-react";

import logoMarkLight from "../../../public/logo-mark-light.png";
import { LanguageSwitcher, useAppLang } from "../../../lib/langStore";
import { exportToCsv, exportToExcelXlsx } from "../../../lib/excelExport";
import {
  approveApplication,
  deletePartner,
  deletePartnerReview,
  getCountryFlag,
  getInitials,
  getPartnerRating,
  rejectApplication,
  resetNetworkStore,
  restoreApplication,
  slugifyHandle,
  togglePartnerActive,
  togglePartnerFeatured,
  useNetworkStore,
} from "../../../lib/networkStore";

const ADMIN_PASSCODE = "arkmed2026";
const EASE = [0.22, 1, 0.36, 1];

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

/* -------------------------------------------------------------------------- */
/*  Application Review Card                                                    */
/* -------------------------------------------------------------------------- */

function ApplicationReviewCard({ app, onApproved, onRejected, onRestored }) {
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
  const [expanded, setExpanded] = useState(app.status === "pending");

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
                {typeMeta.label}
              </span>
              <span
                className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider ${
                  STATUS_STYLES[app.status] || STATUS_STYLES.pending
                }`}
              >
                {app.status}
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
            {expanded ? "Hide Details" : "Inspect Application"}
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
                    Clinical Bio & Overview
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

                {/* Uploaded photos preview */}
                {(app.coverImage || (app.gallery && app.gallery.length > 0)) && (
                  <div>
                    <p className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
                      Submitted Photos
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
                        Verification & Publishing Options
                      </p>

                      <div>
                        <label className="text-[11px] font-bold text-slate-600">
                          Dedicated Profile URL Slug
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
                          Assign Verification Badge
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
                            Feature on Main Website & Network
                          </p>
                          <p className="text-[11px] text-slate-500">
                            Pin in featured partner cards on `/` and `/network`
                          </p>
                        </div>
                        <input
                          type="checkbox"
                          checked={featured}
                          onChange={(e) => setFeatured(e.target.checked)}
                          className="h-4 w-4 accent-sea-600"
                        />
                      </label>

                      <div>
                        <label className="text-[11px] font-bold text-slate-600">
                          Internal Review Note (optional)
                        </label>
                        <textarea
                          rows={2}
                          value={note}
                          onChange={(e) => setNote(e.target.value)}
                          placeholder="License verified, credentials confirmed..."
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
                          })
                        }
                        className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-3 text-xs font-extrabold text-white shadow-lg shadow-emerald-600/20 transition-all hover:bg-emerald-500"
                      >
                        <CheckCircle2 className="h-4 w-4" />
                        Approve & Publish Automatically
                      </button>

                      <button
                        type="button"
                        onClick={() => onRejected(app.id, note)}
                        className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-4 py-2.5 text-xs font-bold text-rose-700 transition-colors hover:bg-rose-100"
                      >
                        <XCircle className="h-4 w-4" />
                        Reject Application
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
/*  Dedicated ArkMed Network Admin Panel (/network/admin)                      */
/* -------------------------------------------------------------------------- */

export default function NetworkAdminPage() {
  const store = useNetworkStore();
  const [lang, setLang] = useAppLang();
  const [unlocked, setUnlocked] = useState(false);
  const [passcode, setPasscode] = useState("");
  const [authError, setAuthError] = useState("");

  const [section, setSection] = useState("applications");
  const [appStatusFilter, setAppStatusFilter] = useState("pending");
  const [partnerSearch, setPartnerSearch] = useState("");
  const [exportTypeFilter, setExportTypeFilter] = useState("all");
  const [exportSpecialtyFilter, setExportSpecialtyFilter] = useState("all");
  const [exportCountryFilter, setExportCountryFilter] = useState("all");
  const [exportTierFilter, setExportTierFilter] = useState("all");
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
    "Approved Date",
    "Assets Folder",
  ];

  const toPartnerRow = (p) => {
    const { avg, count } = getPartnerRating(p);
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

  const handleLogin = (e) => {
    e.preventDefault();
    if (passcode.trim().toLowerCase() === ADMIN_PASSCODE) {
      setUnlocked(true);
      setAuthError("");
    } else {
      setAuthError("Incorrect admin passcode. Try arkmed2026.");
    }
  };

  const handleApprove = async (id, options) => {
    const created = await approveApplication(id, options);
    if (created) {
      showToast(
        `${created.name} approved! Saved to SQLite & live at /network/${created.slug}.`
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
                  Admin
                </span>
              </span>
            </Link>
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-sea-500/20 text-sea-300">
              <Lock className="h-4 w-4" />
            </span>
          </div>

          <h1 className="mt-6 text-2xl font-extrabold">
            ArkMed Network Admin Panel
          </h1>
          <p className="mt-2 text-xs leading-relaxed text-slate-300">
            Review incoming doctor, clinic, and hospital applications. Approved
            partners automatically publish to <strong>ArkMed Network</strong>{" "}
            and the main website.
          </p>

          {pendingApps.length > 0 && (
            <div className="mt-4 flex items-center gap-2 rounded-2xl border border-amber-400/30 bg-amber-400/10 px-3.5 py-2.5 text-xs font-semibold text-amber-200">
              <Clock className="h-4 w-4 shrink-0" />
              {pendingApps.length} pending partner{" "}
              {pendingApps.length === 1 ? "application" : "applications"}{" "}
              awaiting review
            </div>
          )}

          <form onSubmit={handleLogin} className="mt-6 space-y-3">
            <div>
              <label className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Admin Passcode
              </label>
              <div className="relative mt-1.5">
                <KeyRound className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="password"
                  value={passcode}
                  onChange={(e) => setPasscode(e.target.value)}
                  placeholder="Enter passcode (arkmed2026)"
                  className="w-full rounded-xl border border-white/15 bg-white/10 py-3 pl-10 pr-4 text-sm text-white placeholder:text-slate-400 outline-none focus:border-sea-400"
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
              Unlock Admin Dashboard
            </button>
          </form>

          <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-4 text-xs">
            <button
              type="button"
              onClick={() => setUnlocked(true)}
              className="cursor-pointer font-bold text-sea-300 hover:text-white"
            >
              Quick Demo Access →
            </button>
            <Link
              href="/network"
              className="inline-flex items-center gap-1 text-slate-400 hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to Network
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
                <span className="ml-2 rounded-full bg-sea-500/20 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-sea-300">
                  Admin Panel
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
              Live ArkMed Network
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>

            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-semibold text-slate-300 hover:text-white"
            >
              Main Website
            </Link>

            <button
              type="button"
              onClick={() => {
                resetNetworkStore();
                showToast("Demo data restored to default seed state.");
              }}
              title="Reset demo data"
              className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-white/10 px-3 py-1.5 text-xs font-semibold text-slate-400 hover:border-white/25 hover:text-white"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Reset Demo</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setUnlocked(false);
                setPasscode("");
              }}
              className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-white/10 px-3 py-1.5 text-xs font-semibold text-slate-300 hover:bg-white/10"
            >
              <LogOut className="h-3.5 w-3.5" />
              Lock
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        {/* Live SQLite Database & Per-Partner Uploads Storage Strip */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-sea-200/80 bg-white px-4 py-3 text-xs shadow-xs">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5">
            <span className="inline-flex items-center gap-1.5 font-bold text-ark-900">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              SQLite Database:
              <code className="rounded bg-slate-100 px-2 py-0.5 font-mono text-[11px] font-semibold text-sea-800">
                {store.storageMeta?.databaseFile || "database/arkmed.sqlite"}
              </code>
            </span>
            <span className="inline-flex items-center gap-1.5 font-bold text-ark-900">
              Partner Assets Folder:
              <code className="rounded bg-slate-100 px-2 py-0.5 font-mono text-[11px] font-semibold text-sea-800">
                {store.storageMeta?.uploadsDir || "public/uploads/network/<partner-slug>/"}
              </code>
            </span>
          </div>
          <span className="text-[11px] font-semibold text-slate-400">
            Auto-synced backend storage
          </span>
        </div>

        {/* KPI Overview Grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-3xl border border-amber-200 bg-gradient-to-br from-amber-50 to-white p-5 shadow-xs">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-amber-700">
                Pending Requests
              </span>
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
                <Clock className="h-4 w-4" />
              </span>
            </div>
            <p className="mt-3 text-3xl font-black text-ark-900">
              {pendingApps.length}
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Awaiting medical board approval
            </p>
          </div>

          <div className="rounded-3xl border border-sea-200 bg-gradient-to-br from-sea-50/70 to-white p-5 shadow-xs">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-sea-700">
                Live Partners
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
              doctors ·{" "}
              {(store.partners || []).filter((p) => p.type !== "doctor").length}{" "}
              clinics & hospitals
            </p>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-xs">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Patient Reviews
              </span>
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-100 text-ark-900">
                <MessageSquare className="h-4 w-4" />
              </span>
            </div>
            <p className="mt-3 text-3xl font-black text-ark-900">
              {allReviews.length}
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Across all published profiles
            </p>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-xs">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Consult Inquiries
              </span>
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-100 text-ark-900">
                <Inbox className="h-4 w-4" />
              </span>
            </div>
            <p className="mt-3 text-3xl font-black text-ark-900">
              {(store.inquiries || []).length}
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Direct patient requests logged
            </p>
          </div>
        </div>

        {/* Section Tabs */}
        <div className="mt-8 flex flex-wrap items-center gap-2 border-b border-slate-200 pb-4">
          {[
            {
              id: "applications",
              label: "Partner Applications",
              count: pendingApps.length,
              highlight: pendingApps.length > 0,
            },
            {
              id: "partners",
              label: "Published Partners",
              count: (store.partners || []).length,
            },
            {
              id: "export",
              label: "Categorize & Excel Export",
              count: (store.partners || []).length,
            },
            {
              id: "reviews",
              label: "Reviews Moderation",
              count: allReviews.length,
            },
            {
              id: "inquiries",
              label: "Patient Inquiries",
              count: (store.inquiries || []).length,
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
                  { id: "pending", label: `Pending (${pendingApps.length})` },
                  { id: "approved", label: `Approved (${approvedApps.length})` },
                  { id: "rejected", label: `Rejected (${rejectedApps.length})` },
                  {
                    id: "all",
                    label: `All (${(store.applications || []).length})`,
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
                      onApproved={handleApprove}
                      onRejected={handleReject}
                      onRestored={handleRestore}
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
                  placeholder="Search published partners..."
                  className="w-full rounded-full border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-xs outline-none focus:border-sea-400"
                />
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleExportDoctorsXlsx}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-sea-300 bg-sea-50 px-4 py-2 text-xs font-bold text-sea-800 hover:bg-sea-100"
                >
                  <FileSpreadsheet className="h-3.5 w-3.5" />
                  Export Doctors (.xlsx)
                </button>
                <button
                  type="button"
                  onClick={handleExportWorkbookXlsx}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-emerald-600 px-4 py-2 text-xs font-extrabold text-white shadow-sm hover:bg-emerald-500"
                >
                  <Download className="h-3.5 w-3.5" />
                  Export All (.xlsx)
                </button>
              </div>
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
                          {p.featured ? "Featured on Main" : "Feature"}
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
                              Unhide
                            </>
                          ) : (
                            <>
                              <EyeOff className="h-3 w-3" />
                              Pause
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
                        Remove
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

        {/* SECTION 3: Reviews Moderation */}
        {section === "reviews" && (
          <div className="mt-6 space-y-3">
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
        )}

        {/* SECTION 4: Patient Inquiries */}
        {section === "inquiries" && (
          <div className="mt-6 space-y-3">
            {(store.inquiries || []).length === 0 ? (
              <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-12 text-center">
                <Inbox className="mx-auto h-9 w-9 text-slate-300" />
                <p className="mt-3 text-sm font-bold text-ark-900">
                  No consultation inquiries yet
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  When patients request consultations from a doctor or hospital
                  card on ArkMed Network, they appear here.
                </p>
              </div>
            ) : (
              (store.inquiries || []).map((inq) => (
                <div
                  key={inq.id}
                  className="rounded-3xl border border-slate-200 bg-white p-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-bold text-sea-600">
                        {inq.id}
                      </span>
                      <span className="text-sm font-extrabold text-ark-900">
                        {inq.patientName}
                      </span>
                      <span className="text-xs text-slate-400">→</span>
                      <span className="text-xs font-bold text-ark-800">
                        {inq.partnerName}
                      </span>
                    </div>
                    <span className="text-xs text-slate-400">
                      {formatDate(inq.createdAt)}
                    </span>
                  </div>
                  <p className="mt-2 text-xs text-slate-600 sm:text-sm">
                    {inq.message}
                  </p>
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
                </div>
              ))
            )}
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

