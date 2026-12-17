"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  AlertCircle,
  ArrowLeft,
  ArrowUpRight,
  BadgeCheck,
  Building2,
  CheckCircle2,
  Clock,
  Edit3,
  Eye,
  EyeOff,
  FileCheck2,
  Globe2,
  Hospital,
  ImagePlus,
  Inbox,
  KeyRound,
  Lock,
  LogOut,
  Mail,
  MessageSquare,
  Percent,
  Phone,
  Plus,
  RotateCcw,
  Send,
  ShieldCheck,
  Sparkles,
  Star,
  Stethoscope,
  Tag,
  Upload,
  X,
  XCircle,
} from "lucide-react";

import logoMarkLight from "../../../public/logo-mark-light.png";
import { LanguageSwitcher, useAppLang } from "../../../lib/langStore";
import {
  COUNTRIES,
  SPECIALTIES,
  fetchPartnerPortalMe,
  getCountryFlag,
  getInitials,
  getPartnerRating,
  loginPartner,
  logoutPartner,
  submitPartnerProfileUpdate,
  uploadPartnerImage,
} from "../../../lib/networkStore";

const EASE = [0.22, 1, 0.36, 1];

const LANGUAGE_OPTIONS = [
  "Azerbaijani",
  "English",
  "Russian",
  "Turkish",
  "Arabic",
  "German",
  "French",
  "Spanish",
];

const FIELD_LABELS = {
  name: "Partner Name",
  title: "Title / Tagline",
  specialty: "Primary Specialty",
  expertise: "Areas of Expertise",
  experienceYears: "Experience (Years)",
  bedsCount: "Hospital Beds",
  specialistsCount: "Specialists Count",
  country: "Country",
  city: "City",
  address: "Clinic / Hospital Address",
  phone: "Phone / WhatsApp",
  website: "Website",
  languages: "Languages Spoken",
  accreditation: "Accreditation",
  licenseNumber: "License Number",
  consultationFee: "First Consultation",
  responseTime: "Typical Response Time",
  bio: "Clinical Bio",
  avatar: "Profile Photo / Logo",
  coverImage: "Cover Banner",
  gallery: "Facility Gallery",
};

const TYPE_META = {
  doctor: {
    label: "Doctor",
    icon: Stethoscope,
    cls: "bg-sky-500/20 text-sky-200 border-sky-400/30",
  },
  clinic: {
    label: "Clinic",
    icon: Building2,
    cls: "bg-sea-500/20 text-sea-200 border-sea-400/30",
  },
  hospital: {
    label: "Hospital",
    icon: Hospital,
    cls: "bg-amber-500/20 text-amber-200 border-amber-400/30",
  },
};

function formatDate(iso) {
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
    return String(iso).slice(0, 16);
  }
}

function buildDraftFromPartner(p) {
  if (!p) return null;
  return {
    name: p.name || "",
    title: p.title || "",
    specialty: p.specialty || SPECIALTIES[0],
    expertise: Array.isArray(p.expertise) ? [...p.expertise] : [],
    experienceYears: String(p.experienceYears ?? 5),
    bedsCount: p.bedsCount != null ? String(p.bedsCount) : "",
    specialistsCount: p.specialistsCount != null ? String(p.specialistsCount) : "",
    country: p.country || "Azerbaijan",
    city: p.city || "",
    address: p.address || "",
    phone: p.phone || "",
    website: p.website || "",
    languages: Array.isArray(p.languages) ? [...p.languages] : ["English"],
    accreditation: p.accreditation || "",
    licenseNumber: p.licenseNumber || "",
    consultationFee: p.consultationFee || "",
    responseTime: p.responseTime || "~2 hrs",
    bio: p.bio || "",
    avatar: p.avatar || "",
    coverImage: p.coverImage || "",
    gallery: Array.isArray(p.gallery) ? [...p.gallery] : [],
  };
}

function renderDiffValue(field, val) {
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
  if (Array.isArray(val)) {
    return val.length > 0 ? val.join(", ") : "—";
  }
  if (val === null || val === undefined || val === "") {
    return <span className="italic text-slate-400">Empty</span>;
  }
  return String(val);
}

export default function PartnerPortalPage() {
  const [lang, setLang] = useAppLang();
  const [loadingSession, setLoadingSession] = useState(true);
  const [portal, setPortal] = useState(null); // { partner, account, updateRequests, inquiries }
  const [draft, setDraft] = useState(null);

  // Login form state
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [showPwd, setShowPwd] = useState(false);
  const [loggingIn, setLoggingIn] = useState(false);
  const [loginError, setLoginError] = useState("");
  const [loginStatusCode, setLoginStatusCode] = useState(null);

  // Dashboard UI state
  const [activeTab, setActiveTab] = useState("edit");
  const [expertiseInput, setExpertiseInput] = useState("");
  const [partnerNote, setPartnerNote] = useState("");
  const [uploading, setUploading] = useState(false);
  const [submittingUpdate, setSubmittingUpdate] = useState(false);
  const [formError, setFormError] = useState("");
  const [toast, setToast] = useState("");

  const avatarInputRef = useRef(null);
  const coverInputRef = useRef(null);
  const galleryInputRef = useRef(null);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 3800);
  };

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const res = await fetchPartnerPortalMe();
        if (active && res?.authenticated && res.partner) {
          setPortal(res);
          setDraft(buildDraftFromPartner(res.partner));
        }
      } finally {
        if (active) setLoadingSession(false);
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  const partner = portal?.partner || null;
  const updateRequests = portal?.updateRequests || [];
  const inquiries = portal?.inquiries || [];
  const pendingUpdatesCount = updateRequests.filter(
    (r) => r.status === "pending"
  ).length;

  const changedFieldList = useMemo(() => {
    if (!partner || !draft) return [];
    const base = buildDraftFromPartner(partner);
    const changed = [];
    for (const key of Object.keys(base)) {
      if (JSON.stringify(base[key]) !== JSON.stringify(draft[key])) {
        changed.push(key);
      }
    }
    return changed;
  }, [partner, draft]);

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!loginEmail.trim() || !loginPassword || loggingIn) return;
    setLoggingIn(true);
    setLoginError("");
    setLoginStatusCode(null);
    try {
      const res = await loginPartner(loginEmail, loginPassword);
      setPortal(res);
      setDraft(buildDraftFromPartner(res.partner));
      setLoginPassword("");
    } catch (err) {
      setLoginError(err.message || "Could not sign in.");
      setLoginStatusCode(err.code || null);
    } finally {
      setLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    await logoutPartner();
    setPortal(null);
    setDraft(null);
    setLoginPassword("");
  };

  const handleSinglePhoto = async (e, field, kind) => {
    const file = e.target.files?.[0];
    if (!file || !partner) return;
    setUploading(true);
    setFormError("");
    try {
      const url = await uploadPartnerImage(file, partner.slug, kind);
      setDraft((prev) => ({ ...prev, [field]: url }));
    } catch (err) {
      setFormError(err.message || "Could not upload image.");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  const handleGalleryUpload = async (e) => {
    if (!partner || !draft) return;
    const files = Array.from(e.target.files || []).slice(
      0,
      4 - (draft.gallery?.length || 0)
    );
    if (files.length === 0) return;
    setUploading(true);
    setFormError("");
    try {
      const urls = await Promise.all(
        files.map((f, idx) =>
          uploadPartnerImage(
            f,
            partner.slug,
            `gallery-${(draft.gallery?.length || 0) + idx + 1}`
          )
        )
      );
      setDraft((prev) => ({
        ...prev,
        gallery: [...(prev.gallery || []), ...urls].slice(0, 4),
      }));
    } catch (err) {
      setFormError(err.message || "Could not upload gallery images.");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  const handleSubmitUpdate = async (e) => {
    e.preventDefault();
    if (!draft || !partner || submittingUpdate) return;
    if (changedFieldList.length === 0) {
      setFormError("Modify at least one field before submitting an update request.");
      return;
    }

    setSubmittingUpdate(true);
    setFormError("");
    try {
      const payload = {
        ...draft,
        experienceYears: Number(draft.experienceYears) || 0,
        bedsCount: draft.bedsCount !== "" ? Number(draft.bedsCount) : null,
        specialistsCount:
          draft.specialistsCount !== "" ? Number(draft.specialistsCount) : null,
      };
      const res = await submitPartnerProfileUpdate(payload, partnerNote);
      if (res?.partner) {
        setPortal({
          authenticated: true,
          partner: res.partner,
          account: res.account || portal.account,
          updateRequests: res.updateRequests || [],
          inquiries: res.inquiries || [],
        });
      }
      setPartnerNote("");
      showToast(
        `Update request ${res?.request?.id || ""} sent to ArkMed Super Admin for approval!`
      );
      setActiveTab("history");
    } catch (err) {
      setFormError(err.message || "Failed to submit update request.");
    } finally {
      setSubmittingUpdate(false);
    }
  };

  if (loadingSession) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-ark-950 font-sans text-white">
        <div className="text-center">
          <div className="mx-auto h-10 w-10 animate-spin rounded-full border-2 border-sea-400 border-t-transparent" />
          <p className="mt-3 text-xs font-semibold text-slate-300">
            Verifying Partner Portal session...
          </p>
        </div>
      </div>
    );
  }

  /* ------------------------------------------------------------------------ */
  /*  Partner Login Screen                                                    */
  /* ------------------------------------------------------------------------ */
  if (!partner || !draft) {
    return (
      <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-ark-950 p-6 font-sans text-white antialiased">
        <div
          aria-hidden
          className="pointer-events-none absolute -left-24 -top-24 h-96 w-96 rounded-full bg-sea-500/20 blur-[120px]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-24 -right-24 h-96 w-96 rounded-full bg-sky-400/15 blur-[120px]"
        />

        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.4, ease: EASE }}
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
                <span className="text-[11px] font-semibold uppercase tracking-widest text-slate-400">
                  Partner
                </span>
              </span>
            </Link>
            <LanguageSwitcher lang={lang} setLang={setLang} dark />
          </div>

          <h1 className="mt-6 text-2xl font-extrabold">
            Partner Account Portal
          </h1>
          <p className="mt-2 text-xs leading-relaxed text-slate-300">
            For approved <strong>Doctors, Clinics &amp; Hospitals</strong> in
            the ArkMed Network. Sign in with the email and password you
            registered during onboarding to manage your dedicated profile and
            submit update requests.
          </p>

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <div>
              <label className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Registered Partner Email
              </label>
              <div className="relative mt-1.5">
                <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="email"
                  required
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  placeholder="doctor@clinic.az"
                  className="w-full rounded-xl border border-white/15 bg-white/10 py-3 pl-10 pr-4 text-sm text-white placeholder:text-slate-400 outline-none focus:border-sea-400"
                />
              </div>
            </div>

            <div>
              <label className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Password
              </label>
              <div className="relative mt-1.5">
                <KeyRound className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type={showPwd ? "text" : "password"}
                  required
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  placeholder="Enter your account password"
                  className="w-full rounded-xl border border-white/15 bg-white/10 py-3 pl-10 pr-10 text-sm text-white placeholder:text-slate-400 outline-none focus:border-sea-400"
                />
                <button
                  type="button"
                  onClick={() => setShowPwd((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-slate-400 hover:text-white"
                >
                  {showPwd ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            {loginError && (
              <div
                className={`flex items-start gap-2 rounded-2xl border p-3.5 text-xs leading-relaxed ${
                  loginStatusCode === "PENDING" ||
                  loginStatusCode === "PENDING_APPROVAL"
                    ? "border-amber-400/40 bg-amber-500/15 text-amber-200"
                    : "border-rose-400/40 bg-rose-500/15 text-rose-200"
                }`}
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{loginError}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={loggingIn}
              className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-sea-500 py-3 text-sm font-extrabold text-ark-950 shadow-lg shadow-sea-500/25 transition-colors hover:bg-sea-400 disabled:opacity-60"
            >
              <ShieldCheck className="h-4 w-4" />
              {loggingIn ? "Signing In..." : "Sign In to My Partner Account"}
            </button>
          </form>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-4 text-xs">
            <Link
              href="/network"
              className="inline-flex items-center gap-1 font-semibold text-sea-300 hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              ArkMed Network
            </Link>
            <Link
              href="/network/agreement"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-400 hover:text-white"
            >
              Partner Agreement
            </Link>
          </div>
        </motion.div>
      </div>
    );
  }

  /* ------------------------------------------------------------------------ */
  /*  Authenticated Partner Account Dashboard                                 */
  /* ------------------------------------------------------------------------ */
  const meta = TYPE_META[partner.type] || TYPE_META.doctor;
  const TypeIcon = meta.icon;
  const flag = getCountryFlag(partner.country);
  const { avg, count } = getPartnerRating(partner);

  return (
    <div className="min-h-screen bg-slate-50 font-sans antialiased">
      {/* Top Partner Header */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-ark-950 text-white shadow-lg">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-6">
          <div className="flex items-center gap-3">
            <Link href="/network" className="flex items-center gap-2">
              <Image
                src={logoMarkLight}
                alt="ArkMED"
                width={700}
                height={477}
                className="h-8 w-auto"
              />
              <div>
                <span className="text-base font-extrabold tracking-tight">
                  Ark<span className="text-sea-300">MED</span>
                </span>
                <span className="ml-2 rounded-full bg-sea-500/20 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-sea-300">
                  Partner Portal
                </span>
              </div>
            </Link>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <LanguageSwitcher lang={lang} setLang={setLang} dark />

            <Link
              href={`/network/${partner.slug}`}
              className="inline-flex items-center gap-1.5 rounded-full border border-sea-400/40 bg-sea-500/15 px-3.5 py-1.5 text-xs font-bold text-sea-200 transition-colors hover:bg-sea-500/25"
            >
              <Globe2 className="h-3.5 w-3.5" />
              View Live Profile
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>

            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-semibold text-slate-300 hover:bg-white/10 hover:text-white"
            >
              <LogOut className="h-3.5 w-3.5" />
              Sign Out
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        {/* Partner Identity & Commercial Terms Card */}
        <div className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-sm">
          <div className="bg-gradient-to-r from-ark-950 via-ark-900 to-sea-900 p-6 text-white sm:p-7">
            <div className="flex flex-col justify-between gap-5 md:flex-row md:items-center">
              <div className="flex items-center gap-4">
                {partner.avatar ? (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img
                    src={partner.avatar}
                    alt={partner.name}
                    className="h-16 w-16 shrink-0 rounded-2xl border-2 border-white/25 object-cover shadow-lg"
                  />
                ) : (
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border-2 border-white/20 bg-white/10 text-xl font-black text-sea-200">
                    {getInitials(partner.name)}
                  </div>
                )}

                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[10px] font-bold ${meta.cls}`}
                    >
                      <TypeIcon className="h-3 w-3" />
                      {meta.label}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/35 bg-emerald-500/20 px-2.5 py-0.5 text-[10px] font-bold text-emerald-200">
                      <BadgeCheck className="h-3 w-3" />
                      {partner.verifiedBadge}
                    </span>
                  </div>
                  <h1 className="mt-1.5 text-xl font-extrabold sm:text-2xl">
                    {partner.name}
                  </h1>
                  <p className="text-xs text-sea-200">
                    {partner.title} · {flag} {partner.city}, {partner.country}
                  </p>
                </div>
              </div>

              <div className="flex flex-col items-start gap-2 md:items-end">
                <div className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1 font-mono text-[11px] text-slate-200">
                  <Lock className="h-3 w-3 text-sea-300" />
                  Login: {portal.account?.email || partner.email}
                </div>
                <div className="flex items-center gap-3 text-xs text-slate-300">
                  <span className="inline-flex items-center gap-1">
                    <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                    {avg.toFixed(1)} ({count} reviews)
                  </span>
                  <span>·</span>
                  <span className="font-mono text-sea-300">
                    /network/{partner.slug}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Commercial Discount & Governance Notice Strip */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 bg-slate-50/70 px-6 py-4">
            <div className="flex flex-wrap items-center gap-2.5">
              {partner.clientDiscountRate != null ? (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-300 bg-emerald-50 px-3.5 py-1.5 text-xs font-extrabold text-emerald-800">
                  <Tag className="h-3.5 w-3.5 text-emerald-600" />
                  ArkMed Client Discount: {partner.clientDiscountRate}% OFF for
                  ArkMed-referred clients
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-600">
                  <Tag className="h-3.5 w-3.5 text-slate-400" />
                  ArkMed Client Discount: Managed by Super Admin
                </span>
              )}

              {partner.commissionRate != null && (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-200 bg-indigo-50 px-3.5 py-1.5 text-xs font-bold text-indigo-800">
                  <Percent className="h-3.5 w-3.5 text-indigo-600" />
                  Agreed ArkMed Commission: {partner.commissionRate}%
                </span>
              )}
            </div>

            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-slate-500">
              <ShieldCheck className="h-4 w-4 text-sea-600" />
              All profile edits require ArkMed Super Admin approval before going
              live
            </span>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="mt-7 flex flex-wrap items-center gap-2 border-b border-slate-200 pb-4">
          {[
            {
              id: "edit",
              label: "Edit My Profile",
              icon: Edit3,
              badge:
                changedFieldList.length > 0
                  ? `${changedFieldList.length} edited`
                  : null,
              highlight: changedFieldList.length > 0,
            },
            {
              id: "history",
              label: "Approval Requests",
              icon: FileCheck2,
              badge:
                pendingUpdatesCount > 0
                  ? `${pendingUpdatesCount} pending`
                  : String(updateRequests.length),
              highlight: pendingUpdatesCount > 0,
            },
            {
              id: "inquiries",
              label: "Inquiries & Reviews",
              icon: Inbox,
              badge: String(inquiries.length + (partner.reviews?.length || 0)),
              highlight: false,
            },
          ].map((t) => {
            const Icon = t.icon;
            const active = activeTab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setActiveTab(t.id)}
                className={`inline-flex cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-xs font-bold transition-all ${
                  active
                    ? "bg-ark-950 text-white shadow-sm"
                    : "border border-slate-200 bg-white text-slate-600 hover:border-sea-300 hover:text-ark-900"
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{t.label}</span>
                {t.badge && (
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] font-extrabold ${
                      t.highlight
                        ? "bg-amber-500 text-white"
                        : active
                        ? "bg-white/15 text-sea-200"
                        : "bg-slate-100 text-slate-600"
                    }`}
                  >
                    {t.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* TAB 1: Edit Profile (Sends Approval Request to Super Admin) */}
        {activeTab === "edit" && (
          <form onSubmit={handleSubmitUpdate} className="mt-6 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-amber-200 bg-amber-50/70 px-4 py-3 text-xs text-amber-900">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 shrink-0 text-amber-600" />
                <span>
                  Any change you submit here is sent automatically to the{" "}
                  <strong>ArkMed Super Admin</strong> for verification. Your
                  live public profile updates immediately once approved.
                </span>
              </div>
              {changedFieldList.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    setDraft(buildDraftFromPartner(partner));
                    setFormError("");
                  }}
                  className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-amber-300 bg-white px-3 py-1 text-[11px] font-bold text-amber-900 hover:bg-amber-100"
                >
                  <RotateCcw className="h-3 w-3" />
                  Revert Unsaved ({changedFieldList.length})
                </button>
              )}
            </div>

            {/* Section A: Core Identity */}
            <div className="space-y-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-xs">
              <p className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                1. Identity &amp; Clinical Credentials
              </p>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-[11px] font-bold text-slate-600">
                    Display Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={draft.name}
                    onChange={(e) =>
                      setDraft((p) => ({ ...p, name: e.target.value }))
                    }
                    className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50/60 px-3.5 py-2.5 text-xs text-ark-900 outline-none focus:border-sea-500 focus:bg-white"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-bold text-slate-600">
                    Title / Headline *
                  </label>
                  <input
                    type="text"
                    required
                    value={draft.title}
                    onChange={(e) =>
                      setDraft((p) => ({ ...p, title: e.target.value }))
                    }
                    className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50/60 px-3.5 py-2.5 text-xs text-ark-900 outline-none focus:border-sea-500 focus:bg-white"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label className="text-[11px] font-bold text-slate-600">
                    Primary Specialty
                  </label>
                  <select
                    value={draft.specialty}
                    onChange={(e) =>
                      setDraft((p) => ({ ...p, specialty: e.target.value }))
                    }
                    className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50/60 px-3.5 py-2.5 text-xs text-ark-900 outline-none focus:border-sea-500 focus:bg-white"
                  >
                    {SPECIALTIES.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-[11px] font-bold text-slate-600">
                    Years of Experience
                  </label>
                  <input
                    type="number"
                    min="0"
                    max="100"
                    value={draft.experienceYears}
                    onChange={(e) =>
                      setDraft((p) => ({
                        ...p,
                        experienceYears: e.target.value,
                      }))
                    }
                    className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50/60 px-3.5 py-2.5 text-xs text-ark-900 outline-none focus:border-sea-500 focus:bg-white"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-bold text-slate-600">
                    Typical Response Time
                  </label>
                  <input
                    type="text"
                    value={draft.responseTime}
                    onChange={(e) =>
                      setDraft((p) => ({ ...p, responseTime: e.target.value }))
                    }
                    placeholder="~2 hrs"
                    className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50/60 px-3.5 py-2.5 text-xs text-ark-900 outline-none focus:border-sea-500 focus:bg-white"
                  />
                </div>
              </div>

              {partner.type !== "doctor" && (
                <div className="grid gap-4 sm:grid-cols-2">
                  {partner.type === "hospital" && (
                    <div>
                      <label className="text-[11px] font-bold text-slate-600">
                        Total Hospital Beds
                      </label>
                      <input
                        type="number"
                        min="0"
                        value={draft.bedsCount}
                        onChange={(e) =>
                          setDraft((p) => ({ ...p, bedsCount: e.target.value }))
                        }
                        className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50/60 px-3.5 py-2.5 text-xs text-ark-900 outline-none focus:border-sea-500 focus:bg-white"
                      />
                    </div>
                  )}
                  <div>
                    <label className="text-[11px] font-bold text-slate-600">
                      Number of Specialists
                    </label>
                    <input
                      type="number"
                      min="0"
                      value={draft.specialistsCount}
                      onChange={(e) =>
                        setDraft((p) => ({
                          ...p,
                          specialistsCount: e.target.value,
                        }))
                      }
                      className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50/60 px-3.5 py-2.5 text-xs text-ark-900 outline-none focus:border-sea-500 focus:bg-white"
                    />
                  </div>
                </div>
              )}

              {/* Expertise tags */}
              <div>
                <label className="text-[11px] font-bold text-slate-600">
                  Procedures &amp; Expertise Tags
                </label>
                <div className="mt-1 flex gap-2">
                  <input
                    type="text"
                    value={expertiseInput}
                    onChange={(e) => setExpertiseInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        const clean = expertiseInput.trim();
                        if (clean && !draft.expertise.includes(clean)) {
                          setDraft((p) => ({
                            ...p,
                            expertise: [...p.expertise, clean],
                          }));
                        }
                        setExpertiseInput("");
                      }
                    }}
                    placeholder="Add procedure or specialty tag..."
                    className="flex-1 rounded-xl border border-slate-200 bg-slate-50/60 px-3.5 py-2 text-xs outline-none focus:border-sea-500 focus:bg-white"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      const clean = expertiseInput.trim();
                      if (clean && !draft.expertise.includes(clean)) {
                        setDraft((p) => ({
                          ...p,
                          expertise: [...p.expertise, clean],
                        }));
                      }
                      setExpertiseInput("");
                    }}
                    className="inline-flex cursor-pointer items-center gap-1 rounded-xl bg-ark-950 px-3.5 py-2 text-xs font-bold text-white hover:bg-sea-600"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    Add
                  </button>
                </div>
                {draft.expertise.length > 0 && (
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {draft.expertise.map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center gap-1.5 rounded-full border border-sea-200 bg-sea-50 px-3 py-1 text-xs font-semibold text-ark-900"
                      >
                        {tag}
                        <button
                          type="button"
                          onClick={() =>
                            setDraft((p) => ({
                              ...p,
                              expertise: p.expertise.filter((x) => x !== tag),
                            }))
                          }
                          className="cursor-pointer text-slate-400 hover:text-rose-600"
                        >
                          <X className="h-3 w-3" />
                        </button>
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label className="text-[11px] font-bold text-slate-600">
                    Accreditations
                  </label>
                  <input
                    type="text"
                    value={draft.accreditation}
                    onChange={(e) =>
                      setDraft((p) => ({ ...p, accreditation: e.target.value }))
                    }
                    className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50/60 px-3.5 py-2.5 text-xs outline-none focus:border-sea-500 focus:bg-white"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-bold text-slate-600">
                    License Number
                  </label>
                  <input
                    type="text"
                    value={draft.licenseNumber}
                    onChange={(e) =>
                      setDraft((p) => ({ ...p, licenseNumber: e.target.value }))
                    }
                    className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50/60 px-3.5 py-2.5 text-xs outline-none focus:border-sea-500 focus:bg-white"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-bold text-slate-600">
                    First Consultation Fee / Policy
                  </label>
                  <input
                    type="text"
                    value={draft.consultationFee}
                    onChange={(e) =>
                      setDraft((p) => ({
                        ...p,
                        consultationFee: e.target.value,
                      }))
                    }
                    className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50/60 px-3.5 py-2.5 text-xs outline-none focus:border-sea-500 focus:bg-white"
                  />
                </div>
              </div>

              <div>
                <label className="text-[11px] font-bold text-slate-600">
                  Languages Spoken
                </label>
                <div className="mt-1.5 flex flex-wrap gap-1.5">
                  {LANGUAGE_OPTIONS.map((l) => {
                    const on = draft.languages.includes(l);
                    return (
                      <button
                        key={l}
                        type="button"
                        onClick={() =>
                          setDraft((p) => ({
                            ...p,
                            languages: on
                              ? p.languages.filter((x) => x !== l)
                              : [...p.languages, l],
                          }))
                        }
                        className={`cursor-pointer rounded-full border px-3 py-1 text-[11px] font-semibold transition-all ${
                          on
                            ? "border-ark-950 bg-ark-950 text-white"
                            : "border-slate-200 bg-white text-slate-600 hover:border-sea-300"
                        }`}
                      >
                        {l}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="text-[11px] font-bold text-slate-600">
                  Clinical Bio &amp; Overview
                </label>
                <textarea
                  rows={4}
                  value={draft.bio}
                  onChange={(e) =>
                    setDraft((p) => ({ ...p, bio: e.target.value }))
                  }
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50/60 px-3.5 py-2.5 text-xs leading-relaxed text-ark-900 outline-none focus:border-sea-500 focus:bg-white"
                />
              </div>
            </div>

            {/* Section B: Contact & Location */}
            <div className="space-y-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-xs">
              <p className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                2. Contact &amp; Location
              </p>

              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label className="text-[11px] font-bold text-slate-600">
                    Country
                  </label>
                  <select
                    value={draft.country}
                    onChange={(e) =>
                      setDraft((p) => ({ ...p, country: e.target.value }))
                    }
                    className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50/60 px-3.5 py-2.5 text-xs outline-none focus:border-sea-500 focus:bg-white"
                  >
                    {COUNTRIES.map((c) => (
                      <option key={c.name} value={c.name}>
                        {c.flag} {c.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-[11px] font-bold text-slate-600">
                    City
                  </label>
                  <input
                    type="text"
                    value={draft.city}
                    onChange={(e) =>
                      setDraft((p) => ({ ...p, city: e.target.value }))
                    }
                    className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50/60 px-3.5 py-2.5 text-xs outline-none focus:border-sea-500 focus:bg-white"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-bold text-slate-600">
                    Phone / WhatsApp
                  </label>
                  <input
                    type="tel"
                    value={draft.phone}
                    onChange={(e) =>
                      setDraft((p) => ({ ...p, phone: e.target.value }))
                    }
                    className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50/60 px-3.5 py-2.5 text-xs outline-none focus:border-sea-500 focus:bg-white"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-[11px] font-bold text-slate-600">
                    Full Street Address
                  </label>
                  <input
                    type="text"
                    value={draft.address}
                    onChange={(e) =>
                      setDraft((p) => ({ ...p, address: e.target.value }))
                    }
                    className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50/60 px-3.5 py-2.5 text-xs outline-none focus:border-sea-500 focus:bg-white"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-bold text-slate-600">
                    Website URL
                  </label>
                  <input
                    type="url"
                    value={draft.website}
                    onChange={(e) =>
                      setDraft((p) => ({ ...p, website: e.target.value }))
                    }
                    placeholder="https://clinic.az"
                    className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50/60 px-3.5 py-2.5 text-xs outline-none focus:border-sea-500 focus:bg-white"
                  />
                </div>
              </div>
            </div>

            {/* Section C: Photos */}
            <div className="space-y-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-xs">
              <p className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                3. Photos &amp; Visual Assets (Saved to your folder on approval)
              </p>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50/50 p-4">
                  <p className="text-xs font-bold text-ark-900">
                    Profile Photo / Logo
                  </p>
                  <input
                    ref={avatarInputRef}
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleSinglePhoto(e, "avatar", "avatar")}
                    className="hidden"
                  />
                  <div className="mt-3 flex items-center gap-3">
                    {draft.avatar ? (
                      <div className="relative">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={draft.avatar}
                          alt="Avatar"
                          className="h-14 w-14 rounded-2xl object-cover"
                        />
                        <button
                          type="button"
                          onClick={() =>
                            setDraft((p) => ({ ...p, avatar: "" }))
                          }
                          className="absolute -right-1.5 -top-1.5 flex h-5 w-5 cursor-pointer items-center justify-center rounded-full bg-rose-500 text-white"
                        >
                          <X className="h-3 w-3" />
                        </button>
                      </div>
                    ) : (
                      <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
                        <Upload className="h-5 w-5" />
                      </span>
                    )}
                    <button
                      type="button"
                      disabled={uploading}
                      onClick={() => avatarInputRef.current?.click()}
                      className="cursor-pointer rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-ark-900 hover:border-sea-400 hover:bg-sea-50"
                    >
                      {draft.avatar ? "Change Photo" : "Upload Photo"}
                    </button>
                  </div>
                </div>

                <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50/50 p-4">
                  <p className="text-xs font-bold text-ark-900">
                    Cover Banner Photo
                  </p>
                  <input
                    ref={coverInputRef}
                    type="file"
                    accept="image/*"
                    onChange={(e) =>
                      handleSinglePhoto(e, "coverImage", "cover")
                    }
                    className="hidden"
                  />
                  <div className="mt-3 flex items-center gap-3">
                    {draft.coverImage ? (
                      <div className="relative">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={draft.coverImage}
                          alt="Cover"
                          className="h-14 w-24 rounded-xl object-cover"
                        />
                        <button
                          type="button"
                          onClick={() =>
                            setDraft((p) => ({ ...p, coverImage: "" }))
                          }
                          className="absolute -right-1.5 -top-1.5 flex h-5 w-5 cursor-pointer items-center justify-center rounded-full bg-rose-500 text-white"
                        >
                          <X className="h-3 w-3" />
                        </button>
                      </div>
                    ) : (
                      <span className="flex h-14 w-24 items-center justify-center rounded-xl bg-gradient-to-br from-ark-900 to-sea-600 text-sea-200">
                        <ImagePlus className="h-5 w-5" />
                      </span>
                    )}
                    <button
                      type="button"
                      disabled={uploading}
                      onClick={() => coverInputRef.current?.click()}
                      className="cursor-pointer rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-ark-900 hover:border-sea-400 hover:bg-sea-50"
                    >
                      {draft.coverImage ? "Change Cover" : "Upload Cover"}
                    </button>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50/50 p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-xs font-bold text-ark-900">
                    Facility / Certificates Gallery ({draft.gallery.length}/4)
                  </p>
                  <input
                    ref={galleryInputRef}
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={handleGalleryUpload}
                    className="hidden"
                  />
                  <button
                    type="button"
                    disabled={uploading || draft.gallery.length >= 4}
                    onClick={() => galleryInputRef.current?.click()}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-sea-300 bg-sea-50 px-3.5 py-2 text-xs font-bold text-sea-800 hover:bg-sea-100 disabled:opacity-50"
                  >
                    <ImagePlus className="h-3.5 w-3.5" />
                    Add Gallery Photos
                  </button>
                </div>
                {draft.gallery.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-2.5">
                    {draft.gallery.map((src, idx) => (
                      <div key={idx} className="relative">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={src}
                          alt={`Gallery ${idx + 1}`}
                          className="h-16 w-20 rounded-xl border border-slate-200 object-cover"
                        />
                        <button
                          type="button"
                          onClick={() =>
                            setDraft((p) => ({
                              ...p,
                              gallery: p.gallery.filter((_, i) => i !== idx),
                            }))
                          }
                          className="absolute -right-1.5 -top-1.5 flex h-5 w-5 cursor-pointer items-center justify-center rounded-full bg-rose-500 text-white"
                        >
                          <X className="h-3 w-3" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Submit Update Request Bar */}
            <div className="space-y-4 rounded-3xl border border-sea-200 bg-white p-6 shadow-xs">
              <div>
                <label className="text-[11px] font-bold text-slate-600">
                  Note for ArkMed Super Admin (optional — explain what you
                  updated)
                </label>
                <input
                  type="text"
                  value={partnerNote}
                  onChange={(e) => setPartnerNote(e.target.value)}
                  placeholder="e.g., Updated clinic phone number and added new JCI certificate photo..."
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50/60 px-3.5 py-2.5 text-xs outline-none focus:border-sea-500 focus:bg-white"
                />
              </div>

              {formError && (
                <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-2.5 text-xs font-semibold text-rose-700">
                  {formError}
                </div>
              )}

              <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
                <div className="text-xs text-slate-500">
                  {changedFieldList.length > 0 ? (
                    <span>
                      <strong className="text-ark-900">
                        {changedFieldList.length} field
                        {changedFieldList.length === 1 ? "" : "s"} modified:
                      </strong>{" "}
                      {changedFieldList
                        .map((k) => FIELD_LABELS[k] || k)
                        .join(", ")}
                    </span>
                  ) : (
                    <span>
                      Edit any field above to create an approval request.
                    </span>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={
                    submittingUpdate ||
                    uploading ||
                    changedFieldList.length === 0
                  }
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-ark-950 px-6 py-3 text-xs font-extrabold text-white shadow-lg shadow-ark-950/20 transition-all hover:bg-sea-600 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <Send className="h-3.5 w-3.5" />
                  {submittingUpdate
                    ? "Submitting Request..."
                    : "Submit Changes for Super Admin Approval"}
                </button>
              </div>
            </div>
          </form>
        )}

        {/* TAB 2: Profile Update Requests History */}
        {activeTab === "history" && (
          <div className="mt-6 space-y-4">
            {updateRequests.length === 0 ? (
              <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-12 text-center">
                <FileCheck2 className="mx-auto h-10 w-10 text-sea-400" />
                <h3 className="mt-3 text-base font-extrabold text-ark-900">
                  No profile update requests yet
                </h3>
                <p className="mt-1 text-xs text-slate-500">
                  Whenever you edit your profile in the &ldquo;Edit My
                  Profile&rdquo; tab, a request is sent to ArkMed Super Admin
                  and tracked here.
                </p>
              </div>
            ) : (
              updateRequests.map((req) => (
                <div
                  key={req.id}
                  className="overflow-hidden rounded-3xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-xs font-bold text-slate-500">
                        {req.id}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider ${
                          req.status === "approved"
                            ? "border-emerald-200 bg-emerald-100 text-emerald-800"
                            : req.status === "rejected"
                            ? "border-rose-200 bg-rose-100 text-rose-800"
                            : "border-amber-200 bg-amber-100 text-amber-800"
                        }`}
                      >
                        {req.status === "approved" && (
                          <CheckCircle2 className="h-3 w-3" />
                        )}
                        {req.status === "rejected" && (
                          <XCircle className="h-3 w-3" />
                        )}
                        {req.status === "pending" && (
                          <Clock className="h-3 w-3" />
                        )}
                        {req.status === "pending"
                          ? "Pending Super Admin Review"
                          : req.status}
                      </span>
                      <span className="text-xs text-slate-500">
                        Submitted {formatDate(req.submittedAt)}
                      </span>
                    </div>

                    {req.reviewedAt && (
                      <span className="text-xs text-slate-400">
                        Reviewed {formatDate(req.reviewedAt)}
                      </span>
                    )}
                  </div>

                  {req.partnerNote && (
                    <p className="mt-3 rounded-xl bg-slate-50 px-3.5 py-2 text-xs text-slate-600">
                      <strong>Your note:</strong> {req.partnerNote}
                    </p>
                  )}

                  {req.adminNote && (
                    <p
                      className={`mt-2 rounded-xl px-3.5 py-2 text-xs ${
                        req.status === "rejected"
                          ? "bg-rose-50 text-rose-800"
                          : "bg-emerald-50 text-emerald-800"
                      }`}
                    >
                      <strong>ArkMed Super Admin note:</strong> {req.adminNote}
                    </p>
                  )}

                  <div className="mt-4 overflow-x-auto rounded-2xl border border-slate-200">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-slate-50 text-[10px] font-extrabold uppercase tracking-wider text-slate-500">
                        <tr>
                          <th className="px-4 py-2.5">Field</th>
                          <th className="px-4 py-2.5">Previous Value</th>
                          <th className="px-4 py-2.5">Requested Change</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {(req.changedFields || []).map((field) => (
                          <tr key={field}>
                            <td className="px-4 py-3 font-bold text-ark-900">
                              {FIELD_LABELS[field] || field}
                            </td>
                            <td className="px-4 py-3 text-slate-500">
                              {renderDiffValue(field, req.previous?.[field])}
                            </td>
                            <td className="px-4 py-3 font-semibold text-sea-800">
                              {renderDiffValue(field, req.proposed?.[field])}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* TAB 3: Patient Inquiries & Reviews */}
        {activeTab === "inquiries" && (
          <div className="mt-6 grid gap-6 lg:grid-cols-2">
            <div className="space-y-3 rounded-3xl border border-slate-200 bg-white p-6 shadow-xs">
              <h3 className="flex items-center gap-2 text-sm font-extrabold text-ark-900">
                <Inbox className="h-4 w-4 text-sea-600" />
                Patient Consultation Inquiries ({inquiries.length})
              </h3>
              {inquiries.length === 0 ? (
                <p className="py-8 text-center text-xs text-slate-400">
                  No direct consultation requests received yet.
                </p>
              ) : (
                inquiries.map((inq) => (
                  <div
                    key={inq.id}
                    className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4 text-xs"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-extrabold text-ark-900">
                        {inq.patientName}
                      </span>
                      <span className="font-mono text-[10px] text-slate-400">
                        {formatDate(inq.createdAt)}
                      </span>
                    </div>
                    <p className="mt-1.5 text-slate-600">{inq.message}</p>
                    <div className="mt-2.5 flex flex-wrap gap-3 text-[11px] text-slate-500">
                      <span className="inline-flex items-center gap-1">
                        <Mail className="h-3 w-3 text-sea-600" />
                        {inq.email}
                      </span>
                      {inq.phone && (
                        <span className="inline-flex items-center gap-1">
                          <Phone className="h-3 w-3 text-sea-600" />
                          {inq.phone}
                        </span>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="space-y-3 rounded-3xl border border-slate-200 bg-white p-6 shadow-xs">
              <h3 className="flex items-center gap-2 text-sm font-extrabold text-ark-900">
                <MessageSquare className="h-4 w-4 text-sea-600" />
                Patient Reviews ({partner.reviews?.length || 0})
              </h3>
              {!partner.reviews || partner.reviews.length === 0 ? (
                <p className="py-8 text-center text-xs text-slate-400">
                  No patient reviews posted yet.
                </p>
              ) : (
                partner.reviews.map((rev) => (
                  <div
                    key={rev.id}
                    className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4 text-xs"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-extrabold text-ark-900">
                        {rev.author}
                      </span>
                      <span className="inline-flex items-center gap-0.5 font-bold text-amber-600">
                        <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                        {rev.rating}.0
                      </span>
                    </div>
                    {rev.procedure && (
                      <p className="mt-0.5 text-[11px] font-semibold text-sea-700">
                        {rev.procedure}
                      </p>
                    )}
                    <p className="mt-1.5 leading-relaxed text-slate-600">
                      {rev.comment}
                    </p>
                  </div>
                ))
              )}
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
            exit={{ opacity: 0, y: 20 }}
            className="fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-2xl bg-ark-950 px-5 py-3 text-xs font-bold text-white shadow-2xl"
          >
            <CheckCircle2 className="h-4 w-4 text-emerald-400" />
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

