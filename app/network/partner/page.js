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
  Trash2,
  Upload,
  X,
  XCircle,
} from "lucide-react";

import logoMarkLight from "../../../public/network-logo-mark-light.png";
import { LanguageSwitcher, useAppLang } from "../../../lib/langStore";
import { getPortalT } from "../../../lib/portalTranslations";
import { NETWORK_TRANSLATIONS } from "../networkTranslations";
import { PartnerPortalQrCard } from "../../../components/PartnerQrCode";
import SiteFooter from "../../../components/SiteFooter";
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
  submitReviewDeletionRequest,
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

const TYPE_META = {
  doctor: {
    icon: Stethoscope,
    cls: "bg-sky-500/20 text-sky-200 border-sky-400/30",
  },
  clinic: {
    icon: Building2,
    cls: "bg-sea-500/20 text-sea-200 border-sea-400/30",
  },
  hospital: {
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
    specialistsCount:
      p.specialistsCount != null ? String(p.specialistsCount) : "",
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

function renderDiffValue(field, val, commonT) {
  if (field === "avatar" || field === "coverImage") {
    if (!val)
      return <span className="italic text-slate-400">{commonT.none}</span>;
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
      return <span className="italic text-slate-400">{commonT.noPhotos}</span>;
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
    return <span className="italic text-slate-400">{commonT.empty}</span>;
  }
  return String(val);
}

export default function PartnerPortalPage() {
  const [lang, setLang] = useAppLang();
  const pt = getPortalT(lang);
  const pp = pt.partner;
  const nt = NETWORK_TRANSLATIONS[lang] || NETWORK_TRANSLATIONS.en;

  const [loadingSession, setLoadingSession] = useState(true);
  const [portal, setPortal] = useState(null);
  const [draft, setDraft] = useState(null);

  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [showPwd, setShowPwd] = useState(false);
  const [loggingIn, setLoggingIn] = useState(false);
  const [loginError, setLoginError] = useState("");
  const [loginStatusCode, setLoginStatusCode] = useState(null);

  const [activeTab, setActiveTab] = useState("edit");
  const [expertiseInput, setExpertiseInput] = useState("");
  const [partnerNote, setPartnerNote] = useState("");
  const [uploading, setUploading] = useState(false);
  const [submittingUpdate, setSubmittingUpdate] = useState(false);
  const [formError, setFormError] = useState("");
  const [toast, setToast] = useState("");
  const [deletionTargetId, setDeletionTargetId] = useState(null);
  const [deletionReason, setDeletionReason] = useState("");
  const [deletionBusy, setDeletionBusy] = useState(false);
  const [deletionError, setDeletionError] = useState("");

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
  const reviewDeletionRequests = portal?.reviewDeletionRequests || [];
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
      setFormError(pp.errNoChanges);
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
          reviewDeletionRequests:
            res.reviewDeletionRequests || portal.reviewDeletionRequests || [],
        });
      }
      setPartnerNote("");
      showToast(`${res?.request?.id || ""} ${pp.sentToast}`);
      setActiveTab("history");
    } catch (err) {
      setFormError(err.message || "Failed to submit update request.");
    } finally {
      setSubmittingUpdate(false);
    }
  };

  const handleRequestReviewDeletion = async (reviewId) => {
    if (deletionBusy) return;
    setDeletionBusy(true);
    setDeletionError("");
    try {
      const res = await submitReviewDeletionRequest(reviewId, deletionReason);
      if (res?.partner) {
        setPortal({
          authenticated: true,
          partner: res.partner,
          account: res.account || portal.account,
          updateRequests: res.updateRequests || portal.updateRequests || [],
          inquiries: res.inquiries || portal.inquiries || [],
          reviewDeletionRequests: res.reviewDeletionRequests || [],
        });
      }
      setDeletionTargetId(null);
      setDeletionReason("");
      showToast(pp.deletionRequestedToast);
    } catch (err) {
      setDeletionError(err.message || "Could not submit deletion request.");
    } finally {
      setDeletionBusy(false);
    }
  };

  if (loadingSession) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-ark-950 font-sans text-white">
        <div className="text-center">
          <div className="mx-auto h-10 w-10 animate-spin rounded-full border-2 border-sea-400 border-t-transparent" />
          <p className="mt-3 text-xs font-semibold text-slate-300">
            {pp.verifying}
          </p>
        </div>
      </div>
    );
  }

  /* Partner Login Screen */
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
                  {pp.badge}
                </span>
              </span>
            </Link>
            <LanguageSwitcher lang={lang} setLang={setLang} dark />
          </div>

          <h1 className="mt-6 text-2xl font-extrabold">{pp.loginTitle}</h1>
          <p className="mt-2 text-xs leading-relaxed text-slate-300">
            {pp.loginSub}
          </p>

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <div>
              <label className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                {pp.emailLabel}
              </label>
              <div className="relative mt-1.5">
                <Mail className="pointer-events-none absolute start-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="email"
                  required
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  placeholder="doctor@clinic.az"
                  className="w-full rounded-xl border border-white/15 bg-white/10 py-3 pe-4 ps-10 text-sm text-white placeholder:text-slate-400 outline-none focus:border-sea-400"
                />
              </div>
            </div>

            <div>
              <label className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                {pp.passwordLabel}
              </label>
              <div className="relative mt-1.5">
                <KeyRound className="pointer-events-none absolute start-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type={showPwd ? "text" : "password"}
                  required
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  placeholder={pp.passwordPh}
                  className="w-full rounded-xl border border-white/15 bg-white/10 py-3 pe-10 ps-10 text-sm text-white placeholder:text-slate-400 outline-none focus:border-sea-400"
                />
                <button
                  type="button"
                  onClick={() => setShowPwd((v) => !v)}
                  className="absolute end-3 top-1/2 -translate-y-1/2 cursor-pointer text-slate-400 hover:text-white"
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
              {loggingIn ? pp.signingIn : pp.signInBtn}
            </button>
          </form>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-4 text-xs">
            <Link
              href="/network"
              className="inline-flex items-center gap-1 font-semibold text-sea-300 hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              {pt.common.arkmedNetwork}
            </Link>
            <Link
              href="/network/agreement"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-400 hover:text-white"
            >
              {pp.agreementLink}
            </Link>
          </div>
        </motion.div>
      </div>
    );
  }

  /* Authenticated Partner Account Dashboard */
  const meta = TYPE_META[partner.type] || TYPE_META.doctor;
  const TypeIcon = meta.icon;
  const typeLabel = nt.typeLabels[partner.type] || partner.type;
  const flag = getCountryFlag(partner.country);
  const { avg, count } = getPartnerRating(partner);

  return (
    <div className="min-h-screen bg-slate-50 font-sans antialiased">
      <header className="sticky top-0 z-40 border-b border-white/10 bg-ark-950 text-white shadow-lg">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-6">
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
              <span className="ms-2 rounded-full bg-sea-500/20 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-sea-300">
                {pp.portalBadge}
              </span>
            </div>
          </Link>

          <div className="flex flex-wrap items-center gap-2">
            <LanguageSwitcher lang={lang} setLang={setLang} dark />

            <Link
              href={`/concierge/${partner.slug}`}
              className="inline-flex items-center gap-1.5 rounded-full border border-sea-400/40 bg-sea-500/15 px-3.5 py-1.5 text-xs font-bold text-sea-200 transition-colors hover:bg-sea-500/25"
            >
              <Globe2 className="h-3.5 w-3.5" />
              {pp.viewLiveProfile}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>

            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-semibold text-slate-300 hover:bg-white/10 hover:text-white"
            >
              <LogOut className="h-3.5 w-3.5" />
              {pt.common.signOut}
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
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
                      {typeLabel}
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
                  {pp.loginTag} {portal.account?.email || partner.email}
                </div>
                <div className="flex items-center gap-3 text-xs text-slate-300">
                  <span className="inline-flex items-center gap-1">
                    <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                    {avg.toFixed(1)} ({count} {nt.card.reviews})
                  </span>
                  <span>·</span>
                  <span className="font-mono text-sea-300">
                    /concierge/{partner.slug}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 bg-slate-50/70 px-6 py-4">
            <div className="flex flex-wrap items-center gap-2.5">
              {partner.clientDiscountRate != null ? (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-300 bg-emerald-50 px-3.5 py-1.5 text-xs font-extrabold text-emerald-800">
                  <Tag className="h-3.5 w-3.5 text-emerald-600" />
                  {pp.discountActive} {partner.clientDiscountRate}
                  {pp.discountSuffix}
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-600">
                  <Tag className="h-3.5 w-3.5 text-slate-400" />
                  {pp.discountManaged}
                </span>
              )}

              {partner.commissionRate != null && (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-200 bg-indigo-50 px-3.5 py-1.5 text-xs font-bold text-indigo-800">
                  <Percent className="h-3.5 w-3.5 text-indigo-600" />
                  {pp.commissionAgreed} {partner.commissionRate}%
                </span>
              )}
            </div>

            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-slate-500">
              <ShieldCheck className="h-4 w-4 text-sea-600" />
              {pp.approvalGovernanceNote}
            </span>
          </div>
        </div>

        {/* Partner-Only Branded ArkMed QR Code Card & High-Res PNG Downloader */}
        <div className="mt-6">
          <PartnerPortalQrCard partner={partner} />
        </div>

        <div className="mt-7 flex flex-wrap items-center gap-2 border-b border-slate-200 pb-4">
          {[
            {
              id: "edit",
              label: pp.tabEdit,
              icon: Edit3,
              badge:
                changedFieldList.length > 0
                  ? `${changedFieldList.length} ${pp.editedWord}`
                  : null,
              highlight: changedFieldList.length > 0,
            },
            {
              id: "history",
              label: pp.tabHistory,
              icon: FileCheck2,
              badge:
                pendingUpdatesCount > 0
                  ? `${pendingUpdatesCount} ${pp.pendingWord}`
                  : String(updateRequests.length),
              highlight: pendingUpdatesCount > 0,
            },
            {
              id: "inquiries",
              label: pp.tabInquiries,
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

        {activeTab === "edit" && (
          <form onSubmit={handleSubmitUpdate} className="mt-6 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-amber-200 bg-amber-50/70 px-4 py-3 text-xs text-amber-900">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 shrink-0 text-amber-600" />
                <span>{pp.editBanner}</span>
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
                  {pp.revertUnsaved} ({changedFieldList.length})
                </button>
              )}
            </div>

            {/* Section A */}
            <div className="space-y-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-xs">
              <p className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                {pp.sec1}
              </p>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-[11px] font-bold text-slate-600">
                    {pp.displayName}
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
                    {pp.titleHeadline}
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
                    {pp.primarySpecialty}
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
                    {pp.yearsExp}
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
                    {pp.responseTime}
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
                        {pp.totalBeds}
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
                      {pp.numSpecialists}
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

              <div>
                <label className="text-[11px] font-bold text-slate-600">
                  {pp.proceduresTags}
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
                    placeholder={pp.addTagPh}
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
                    {pp.addBtn}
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
                    {pp.accreditations}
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
                    {pp.licenseNum}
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
                    {pp.consultFeePolicy}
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
                  {pp.languagesSpoken}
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
                  {pp.clinicalBio}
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

            {/* Section B */}
            <div className="space-y-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-xs">
              <p className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                {pp.sec2}
              </p>

              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label className="text-[11px] font-bold text-slate-600">
                    {pp.country}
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
                    {pp.city}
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
                    {pp.phoneWhatsapp}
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
                    {pp.streetAddress}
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
                    {pp.websiteUrl}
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

            {/* Section C */}
            <div className="space-y-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-xs">
              <p className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                {pp.sec3}
              </p>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50/50 p-4">
                  <p className="text-xs font-bold text-ark-900">
                    {pp.profilePhotoLogo}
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
                          className="absolute -end-1.5 -top-1.5 flex h-5 w-5 cursor-pointer items-center justify-center rounded-full bg-rose-500 text-white"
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
                      {draft.avatar ? pp.changePhoto : pp.uploadPhoto}
                    </button>
                  </div>
                </div>

                <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50/50 p-4">
                  <p className="text-xs font-bold text-ark-900">
                    {pp.coverBannerPhoto}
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
                          className="absolute -end-1.5 -top-1.5 flex h-5 w-5 cursor-pointer items-center justify-center rounded-full bg-rose-500 text-white"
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
                      {draft.coverImage ? pp.changeCover : pp.uploadCover}
                    </button>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50/50 p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-xs font-bold text-ark-900">
                    {pp.facilityGallery} ({draft.gallery.length}/4)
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
                    {pp.addGalleryPhotos}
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
                          className="absolute -end-1.5 -top-1.5 flex h-5 w-5 cursor-pointer items-center justify-center rounded-full bg-rose-500 text-white"
                        >
                          <X className="h-3 w-3" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Submit Bar */}
            <div className="space-y-4 rounded-3xl border border-sea-200 bg-white p-6 shadow-xs">
              <div>
                <label className="text-[11px] font-bold text-slate-600">
                  {pp.noteForAdminLabel}
                </label>
                <input
                  type="text"
                  value={partnerNote}
                  onChange={(e) => setPartnerNote(e.target.value)}
                  placeholder={pp.noteForAdminPh}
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
                        {changedFieldList.length} {pp.fieldsModified}
                      </strong>{" "}
                      {changedFieldList
                        .map((k) => pt.fieldLabels[k] || k)
                        .join(", ")}
                    </span>
                  ) : (
                    <span>{pp.editAnyHint}</span>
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
                  {submittingUpdate ? pp.submittingReq : pp.submitForApproval}
                </button>
              </div>
            </div>
          </form>
        )}

        {activeTab === "history" && (
          <div className="mt-6 space-y-4">
            {updateRequests.length === 0 ? (
              <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-12 text-center">
                <FileCheck2 className="mx-auto h-10 w-10 text-sea-400" />
                <h3 className="mt-3 text-base font-extrabold text-ark-900">
                  {pp.emptyHistoryTitle}
                </h3>
                <p className="mt-1 text-xs text-slate-500">
                  {pp.emptyHistorySub}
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
                          ? pp.pendingSuperAdmin
                          : req.status === "approved"
                          ? pt.common.approved
                          : pt.common.rejected}
                      </span>
                      <span className="text-xs text-slate-500">
                        {pp.submittedOn} {formatDate(req.submittedAt)}
                      </span>
                    </div>

                    {req.reviewedAt && (
                      <span className="text-xs text-slate-400">
                        {pp.reviewedOn} {formatDate(req.reviewedAt)}
                      </span>
                    )}
                  </div>

                  {req.partnerNote && (
                    <p className="mt-3 rounded-xl bg-slate-50 px-3.5 py-2 text-xs text-slate-600">
                      <strong>{pp.yourNote}</strong> {req.partnerNote}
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
                      <strong>{pp.superAdminNote}</strong> {req.adminNote}
                    </p>
                  )}

                  <div className="mt-4 overflow-x-auto rounded-2xl border border-slate-200">
                    <table className="w-full text-start text-xs">
                      <thead className="bg-slate-50 text-[10px] font-extrabold uppercase tracking-wider text-slate-500">
                        <tr>
                          <th className="px-4 py-2.5">{pp.colField}</th>
                          <th className="px-4 py-2.5">{pp.colPrevious}</th>
                          <th className="px-4 py-2.5">{pp.colRequested}</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {(req.changedFields || []).map((field) => (
                          <tr key={field}>
                            <td className="px-4 py-3 font-bold text-ark-900">
                              {pt.fieldLabels[field] || field}
                            </td>
                            <td className="px-4 py-3 text-slate-500">
                              {renderDiffValue(
                                field,
                                req.previous?.[field],
                                pt.common
                              )}
                            </td>
                            <td className="px-4 py-3 font-semibold text-sea-800">
                              {renderDiffValue(
                                field,
                                req.proposed?.[field],
                                pt.common
                              )}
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

        {activeTab === "inquiries" && (
          <div className="mt-6 grid gap-6 lg:grid-cols-2">
            <div className="space-y-3 rounded-3xl border border-slate-200 bg-white p-6 shadow-xs">
              <div>
                <h3 className="flex items-center gap-2 text-sm font-extrabold text-ark-900">
                  <Inbox className="h-4 w-4 text-sea-600" />
                  {pp.patientInquiriesTitle} ({inquiries.length})
                </h3>
                <p className="mt-1 text-[11px] text-slate-500">
                  {pp.inquiriesApprovedNote}
                </p>
              </div>
              {inquiries.length === 0 ? (
                <p className="py-8 text-center text-xs text-slate-400">
                  {pp.noInquiries}
                </p>
              ) : (
                inquiries.map((inq) => (
                  <div
                    key={inq.id}
                    className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4 text-xs"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-extrabold text-ark-900">
                          {inq.patientName}
                        </span>
                        <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-700">
                          <CheckCircle2 className="h-3 w-3" />
                          {pp.forwardedByAdmin}
                        </span>
                      </div>
                      <span className="font-mono text-[10px] text-slate-400">
                        {formatDate(inq.reviewedAt || inq.createdAt)}
                      </span>
                    </div>
                    <p className="mt-1.5 text-slate-600">{inq.message}</p>
                    {inq.adminNote && (
                      <p className="mt-2 rounded-xl bg-emerald-50 px-3 py-1.5 text-[11px] text-emerald-800">
                        <strong>{pp.superAdminNote}</strong> {inq.adminNote}
                      </p>
                    )}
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
                {pp.patientReviewsTitle} ({partner.reviews?.length || 0})
              </h3>
              {deletionError && (
                <div className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2 text-xs font-semibold text-rose-700">
                  {deletionError}
                </div>
              )}
              {!partner.reviews || partner.reviews.length === 0 ? (
                <p className="py-8 text-center text-xs text-slate-400">
                  {pp.noReviews}
                </p>
              ) : (
                partner.reviews.map((rev) => {
                  const latestReq = reviewDeletionRequests.find(
                    (r) => r.reviewId === rev.id
                  );
                  const isPendingDel = latestReq?.status === "pending";
                  const isRejectedDel = latestReq?.status === "rejected";
                  const isEditingThis = deletionTargetId === rev.id;
                  return (
                    <div
                      key={rev.id}
                      className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4 text-xs"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-extrabold text-ark-900">
                            {rev.author}
                          </span>
                          <span className="inline-flex items-center gap-0.5 font-bold text-amber-600">
                            <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                            {rev.rating}.0
                          </span>
                          {rev.date && (
                            <span className="text-[10px] text-slate-400">
                              · {rev.date}
                            </span>
                          )}
                        </div>

                        {!isPendingDel && !isEditingThis && (
                          <button
                            type="button"
                            onClick={() => {
                              setDeletionTargetId(rev.id);
                              setDeletionReason("");
                              setDeletionError("");
                            }}
                            className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-rose-200 bg-white px-2.5 py-1 text-[10px] font-bold text-rose-600 transition-colors hover:bg-rose-50"
                          >
                            <Trash2 className="h-3 w-3" />
                            {pp.requestDeletion}
                          </button>
                        )}
                      </div>
                      {rev.procedure && (
                        <p className="mt-0.5 text-[11px] font-semibold text-sea-700">
                          {rev.procedure}
                        </p>
                      )}
                      <p className="mt-1.5 leading-relaxed text-slate-600">
                        {rev.comment}
                      </p>

                      {isPendingDel && (
                        <div className="mt-2.5 rounded-xl border border-amber-200 bg-amber-50 px-3 py-2 text-[11px] text-amber-900">
                          <div className="flex items-center gap-1.5 font-bold">
                            <Clock className="h-3.5 w-3.5 text-amber-600" />
                            <span>{pp.deletionPendingBadge}</span>
                          </div>
                          {latestReq.reason && (
                            <p className="mt-1 text-amber-800">
                              <strong>{pp.yourReason}</strong> {latestReq.reason}
                            </p>
                          )}
                        </div>
                      )}

                      {isRejectedDel && !isEditingThis && (
                        <div className="mt-2.5 rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-[11px] text-rose-800">
                          <div className="flex items-center gap-1.5 font-bold">
                            <XCircle className="h-3.5 w-3.5 text-rose-600" />
                            <span>{pp.deletionRejectedBadge}</span>
                          </div>
                          {latestReq.adminNote && (
                            <p className="mt-1">
                              <strong>{pp.superAdminNote}</strong>{" "}
                              {latestReq.adminNote}
                            </p>
                          )}
                        </div>
                      )}

                      {isEditingThis && (
                        <div className="mt-3 space-y-2 rounded-xl border border-rose-200 bg-white p-3">
                          <textarea
                            rows={2}
                            value={deletionReason}
                            onChange={(e) => setDeletionReason(e.target.value)}
                            placeholder={pp.deletionReasonPh}
                            className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-ark-900 outline-none focus:border-rose-400 focus:bg-white"
                          />
                          <div className="flex flex-wrap items-center justify-end gap-2">
                            <button
                              type="button"
                              onClick={() => {
                                setDeletionTargetId(null);
                                setDeletionReason("");
                                setDeletionError("");
                              }}
                              className="cursor-pointer rounded-full border border-slate-200 bg-white px-3 py-1 text-[11px] font-bold text-slate-600 hover:bg-slate-50"
                            >
                              {pp.cancelBtn}
                            </button>
                            <button
                              type="button"
                              disabled={deletionBusy}
                              onClick={() => handleRequestReviewDeletion(rev.id)}
                              className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-rose-600 px-3.5 py-1 text-[11px] font-extrabold text-white hover:bg-rose-500 disabled:opacity-50"
                            >
                              <Send className="h-3 w-3" />
                              {pp.submitDeletionReq}
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })
              )}

              {reviewDeletionRequests.filter((r) => r.status === "approved")
                .length > 0 && (
                <div className="mt-4 border-t border-slate-100 pt-4">
                  <p className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
                    {pp.deletionHistoryTitle}
                  </p>
                  <div className="mt-2 space-y-2">
                    {reviewDeletionRequests
                      .filter((r) => r.status === "approved")
                      .map((r) => (
                        <div
                          key={r.id}
                          className="rounded-xl border border-emerald-200/80 bg-emerald-50/50 p-3 text-[11px] text-emerald-950"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="font-bold">
                              {r.reviewAuthor} · ★ {r.reviewRating}.0
                            </span>
                            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-extrabold text-emerald-800">
                              <CheckCircle2 className="h-3 w-3" />
                              {pp.deletionApprovedBadge}
                            </span>
                          </div>
                          <p className="mt-1 line-clamp-2 text-slate-600">
                            “{r.reviewComment}”
                          </p>
                        </div>
                      ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </main>

      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="fixed bottom-6 end-6 z-50 flex items-center gap-2 rounded-2xl bg-ark-950 px-5 py-3 text-xs font-bold text-white shadow-2xl"
          >
            <CheckCircle2 className="h-4 w-4 text-emerald-400" />
            {toast}
          </motion.div>
        )}
      </AnimatePresence>

      <SiteFooter lang={lang} />
    </div>
  );
}
