"use client";

import { useState, useMemo } from "react";
import { usePathname } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  ArrowUpRight,
  Award,
  BadgeCheck,
  Bookmark,
  Building2,
  CalendarCheck,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Download,
  ExternalLink,
  FileText,
  Globe2,
  Heart,
  Hospital,
  Languages,
  Link2,
  Lock,
  Mail,
  MapPin,
  MessageSquare,
  Package,
  Percent,
  Phone,
  Send,
  Share2,
  ShieldCheck,
  Sparkles,
  Star,
  Stethoscope,
  Tag,
  ThumbsUp,
  Trophy,
  User,
  UserCheck,
  UserPlus,
  Users,
  X,
} from "lucide-react";

import logoMark from "../../../public/network-logo-mark.png";
import { LanguageSwitcher, useAppLang } from "../../../lib/langStore";
import { NETWORK_TRANSLATIONS } from "../networkTranslations";
import { getPortalT } from "../../../lib/portalTranslations";
import { getSupplyCompanyT } from "../../../lib/supplyCompanyConfig";
import {
  PROCUREMENT_CATEGORIES,
  getHomeSectionsT,
} from "../../../lib/homeSectionsData";
import CustomerAuthModal from "../../../components/CustomerAuthModal";
import LeaderboardModal from "../../../components/LeaderboardModal";
import SiteFooter from "../../../components/SiteFooter";
import { ProfileQrBadge } from "../../../components/PartnerQrCode";
import {
  AUTH_REQUIRED_MESSAGE,
  COVER_THEMES,
  POINT_RULES,
  addPartnerReview,
  findPartnerBySlug,
  getCountryFlag,
  getInitials,
  getPartnerRating,
  submitConsultationInquiry,
  toggleBookmarkPartner,
  toggleFollowPartner,
  toggleLikePartner,
  toggleReviewHelpful,
  useNetworkStore,
} from "../../../lib/networkStore";

const EASE = [0.22, 1, 0.36, 1];

const TYPE_META = {
  doctor: {
    icon: Stethoscope,
    pill: "bg-sky-500/20 text-sky-200 border-sky-400/35",
  },
  clinic: {
    icon: Building2,
    pill: "bg-sea-400/20 text-sea-200 border-sea-400/35",
  },
  hospital: {
    icon: Hospital,
    pill: "bg-amber-400/20 text-amber-200 border-amber-400/35",
  },
  supply_company: {
    icon: Package,
    pill: "bg-indigo-400/25 text-indigo-100 border-indigo-300/45",
  },
};

function StarRow({ rating = 5, size = "sm" }) {
  const cls = size === "lg" ? "h-4 w-4" : "h-3.5 w-3.5";
  return (
    <div className="inline-flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((n) => (
        <Star
          key={n}
          className={`${cls} ${
            n <= Math.round(rating)
              ? "fill-amber-400 text-amber-400"
              : "text-slate-300"
          }`}
        />
      ))}
    </div>
  );
}

export default function PartnerProfileClient({ slug }) {
  const pathname = usePathname();
  const resolvedSlug = useMemo(() => {
    const match = String(pathname || "").match(
      /\/(?:concierge|network)\/([^/?#]+)\/?$/
    );
    const fromPath = match ? decodeURIComponent(match[1]) : "";
    if (
      fromPath &&
      ![
        "admin",
        "partner",
        "account",
        "agreement",
        "doctors",
        "clinics",
        "hospitals",
        "suppliers",
      ].includes(fromPath.toLowerCase())
    ) {
      return fromPath;
    }
    return slug;
  }, [pathname, slug]);
  const store = useNetworkStore();
  const [lang, setLang] = useAppLang();
  const nt = NETWORK_TRANSLATIONS[lang] || NETWORK_TRANSLATIONS.en;
  const pt = getPortalT(lang);

  const [reviewAuthor, setReviewAuthor] = useState("");
  const [reviewProcedure, setReviewProcedure] = useState("");
  const [reviewRating, setReviewRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [reviewComment, setReviewComment] = useState("");
  const [reviewSuccess, setReviewSuccess] = useState(false);

  const [consultName, setConsultName] = useState("");
  const [consultEmail, setConsultEmail] = useState("");
  const [consultPhone, setConsultPhone] = useState("");
  const [consultMessage, setConsultMessage] = useState("");
  const [rfqOrg, setRfqOrg] = useState("");
  const [rfqCategory, setRfqCategory] = useState("");
  const [consultSentId, setConsultSentId] = useState(null);

  const [lightboxImg, setLightboxImg] = useState(null);
  const [copied, setCopied] = useState(false);
  const [authModalState, setAuthModalState] = useState(null);
  const [leaderboardOpen, setLeaderboardOpen] = useState(false);
  const [toast, setToast] = useState("");

  const customer = store.customer || null;

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 3200);
  };

  const requireCustomerAuth = () => {
    if (customer) return true;
    setAuthModalState({
      warningMessage: pt.authModal.warningDefault,
      initialTab: "register",
    });
    return false;
  };

  const activePartners = useMemo(
    () => (store.partners || []).filter((p) => p.active !== false),
    [store.partners]
  );

  const partner = useMemo(
    () => findPartnerBySlug(activePartners, resolvedSlug),
    [activePartners, resolvedSlug]
  );

  const relatedPartners = useMemo(() => {
    if (!partner) return [];
    return activePartners
      .filter((p) => p.id !== partner.id)
      .sort((a, b) => {
        const aMatch = a.specialty === partner.specialty ? 1 : 0;
        const bMatch = b.specialty === partner.specialty ? 1 : 0;
        return bMatch - aMatch || (b.likes || 0) - (a.likes || 0);
      })
      .slice(0, 3);
  }, [activePartners, partner]);

  if (!partner) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-slate-50 px-6 text-center font-sans">
        <span className="flex h-16 w-16 items-center justify-center rounded-3xl bg-ark-950 text-sea-300 shadow-lg">
          <Stethoscope className="h-8 w-8" />
        </span>
        <h1 className="mt-5 text-2xl font-extrabold text-ark-900">
          {pt.common.profileNotFound}
        </h1>
        <p className="mt-2 max-w-md text-sm text-slate-500">
          {pt.common.profileNotFoundSub}{" "}
          <span className="font-mono font-bold text-ark-900">
            /concierge/{slug}
          </span>
          {pt.common.profileNotFoundTail}
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link
            href="/concierge"
            className="inline-flex items-center gap-2 rounded-full bg-ark-950 px-6 py-3 text-xs font-bold text-white shadow-lg hover:bg-sea-600"
          >
            <ArrowLeft className="h-4 w-4" />
            ArkMed Concierge
          </Link>
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-6 py-3 text-xs font-bold text-ark-900 hover:bg-slate-100"
          >
            {pt.common.mainWebsite}
          </Link>
        </div>
      </div>
    );
  }

  const meta = TYPE_META[partner.type] || TYPE_META.doctor;
  const TypeIcon = meta.icon;
  const typeLabel = nt.typeLabels[partner.type] || partner.type;
  const { avg, count } = getPartnerRating(partner);
  const flag = getCountryFlag(partner.country);
  const isSupply = partner.type === "supply_company";
  const sp = partner.supplyProfile || {};
  const sc = getSupplyCompanyT(lang);
  const scp = sc.profile;
  const pr = getHomeSectionsT(lang).procurement;
  const rfqCategoryOptions = Array.from(
    new Set([
      ...(Array.isArray(sp.productCategories) ? sp.productCategories : []),
      ...PROCUREMENT_CATEGORIES.map((c) => pr.categories[c.id]?.title).filter(
        Boolean
      ),
    ])
  );
  const effectiveRfqCategory = rfqCategory || rfqCategoryOptions[0] || "";
  const socialLinksList = String(sp.socialLinks || "")
    .split(/[\n,]+/)
    .map((s) => s.trim())
    .filter(Boolean);

  const liked = store.userInteractions.likedIds.includes(partner.id);
  const followed = store.userInteractions.followedIds.includes(partner.id);
  const bookmarked = store.userInteractions.bookmarkedIds.includes(partner.id);
  const helpfulReviewIds = store.userInteractions.helpfulReviewIds;

  const isSuperAdminViewer = Boolean(store.auth?.isSuperAdmin);
  const isOwningPartnerViewer =
    Boolean(store.auth?.partnerId) && store.auth.partnerId === partner.id;
  const canSeeAdminCommercial = isSuperAdminViewer || isOwningPartnerViewer;
  const netArkMedShare =
    partner.commissionRate != null && partner.clientDiscountRate != null
      ? Number((partner.commissionRate - partner.clientDiscountRate).toFixed(2))
      : partner.commissionRate ?? null;

  const ratingCounts = [5, 4, 3, 2, 1].map((star) => ({
    star,
    n: (partner.reviews || []).filter((r) => Math.round(r.rating) === star)
      .length,
  }));

  const handleCopyLink = () => {
    const url =
      typeof window !== "undefined"
        ? window.location.href
        : `https://arkmed.az/concierge/${partner.slug}`;
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(url).catch(() => {});
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2400);
  };

  const handleFollowClick = async () => {
    if (!requireCustomerAuth()) return;
    try {
      const res = await toggleFollowPartner(partner.id);
      if (res?.active) {
        showToast(
          `+${POINT_RULES.follow.points} ${pt.common.pts}! ${pt.toasts.following} ${partner.name}`
        );
      } else {
        showToast(`${pt.toasts.unfollowed} ${partner.name}`);
      }
    } catch (err) {
      if (err.code === "CUSTOMER_AUTH_REQUIRED") {
        setAuthModalState({
          warningMessage: pt.authModal.warningDefault,
          initialTab: "register",
        });
      }
    }
  };

  const handleLikeClick = async () => {
    if (!requireCustomerAuth()) return;
    try {
      const res = await toggleLikePartner(partner.id);
      if (res?.active) {
        showToast(
          `+${POINT_RULES.like.points} ${pt.common.pts}! ${pt.toasts.liked} ${partner.name}`
        );
      } else {
        showToast(`${pt.toasts.removedLike} ${partner.name}`);
      }
    } catch (err) {
      if (err.code === "CUSTOMER_AUTH_REQUIRED") {
        setAuthModalState({
          warningMessage: pt.authModal.warningDefault,
          initialTab: "register",
        });
      }
    }
  };

  const handleBookmarkClick = async () => {
    if (!requireCustomerAuth()) return;
    try {
      const res = await toggleBookmarkPartner(partner.id);
      if (res?.active) {
        showToast(
          `+${POINT_RULES.save.points} ${pt.common.pts}! ${pt.toasts.savedToProfile} ${partner.name}`
        );
      } else {
        showToast(`${pt.toasts.removedSaved} ${partner.name}`);
      }
    } catch (err) {
      if (err.code === "CUSTOMER_AUTH_REQUIRED") {
        setAuthModalState({
          warningMessage: pt.authModal.warningDefault,
          initialTab: "register",
        });
      }
    }
  };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    if (!requireCustomerAuth()) return;
    if (!reviewComment.trim()) return;
    try {
      const created = await addPartnerReview(partner.id, {
        author: reviewAuthor || customer?.name || "Verified Patient",
        rating: reviewRating,
        procedure: reviewProcedure || partner.specialty,
        comment: reviewComment,
      });
      setReviewAuthor("");
      setReviewProcedure("");
      setReviewComment("");
      setReviewRating(5);
      setReviewSuccess(true);
      if (created?.pointsAwarded) {
        showToast(
          `+${created.pointsAwarded} ${pt.common.pts}! ${pt.toasts.reviewThanks}`
        );
      }
      setTimeout(() => setReviewSuccess(false), 3000);
    } catch (err) {
      if (err.code === "CUSTOMER_AUTH_REQUIRED") {
        setAuthModalState({
          warningMessage: pt.authModal.warningDefault,
          initialTab: "register",
        });
      }
    }
  };

  const handleConsultSubmit = async (e) => {
    e.preventDefault();
    if (!requireCustomerAuth()) return;
    const finalName = (consultName || customer?.name || "").trim();
    const finalEmail = (consultEmail || customer?.email || "").trim();
    const finalPhone = (consultPhone || customer?.phone || "").trim();
    if (!finalName || !finalEmail) return;
    if (isSupply && (!rfqOrg.trim() || !consultMessage.trim())) return;

    const finalMessage = isSupply
      ? `[RFQ · ${pr.rfq.title}]\n${pr.rfq.orgLabel.replace(/\s*\*$/, "")}: ${rfqOrg.trim()}\n${pr.rfq.catLabel.replace(/\s*\*$/, "")}: ${effectiveRfqCategory}\n${pr.rfq.qtyLabel.replace(/\s*\*$/, "")}: ${consultMessage.trim()}`
      : consultMessage;

    try {
      const inq = await submitConsultationInquiry(partner, {
        patientName: finalName,
        email: finalEmail,
        phone: finalPhone,
        message: finalMessage,
      });
      if (inq) {
        setConsultSentId(inq.id);
        showToast(
          `+${inq.pointsAwarded || POINT_RULES.consult.points} ${pt.common.pts}! ${pt.toasts.consultSent} ${partner.name}!`
        );
      }
      setConsultName("");
      setConsultEmail("");
      setConsultPhone("");
      setConsultMessage("");
      setRfqOrg("");
    } catch (err) {
      if (err.code === "CUSTOMER_AUTH_REQUIRED") {
        setAuthModalState({
          warningMessage: pt.authModal.warningDefault,
          initialTab: "register",
        });
      }
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans antialiased">
      {/* Slim Sticky Glass Header */}
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/85 backdrop-blur-2xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <Link
              href="/concierge"
              className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1.5 text-xs font-bold text-ark-900 transition-colors hover:border-sea-400 hover:bg-sea-50"
            >
              <ArrowLeft className="h-3.5 w-3.5 text-sea-600" />
              <span>ArkMed Concierge</span>
            </Link>

            <Link
              href="/"
              className="hidden items-center gap-2 sm:inline-flex"
            >
              <Image
                src={logoMark}
                alt="ArkMED"
                width={700}
                height={477}
                className="h-7 w-auto"
              />
              <span className="text-sm font-extrabold tracking-tight text-ark-900">
                Ark<span className="text-sea-500">MED</span>
              </span>
            </Link>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleCopyLink}
              className="hidden cursor-pointer items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-600 transition-colors hover:border-sea-300 hover:text-ark-900 sm:inline-flex"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-600" />
                  <span className="text-emerald-700">{pt.common.copied}</span>
                </>
              ) : (
                <>
                  <Link2 className="h-3.5 w-3.5 text-sea-600" />
                  <span className="font-mono text-[11px]">
                    /concierge/{partner.slug}
                  </span>
                </>
              )}
            </button>

            {customer && (
              <button
                type="button"
                onClick={() => setLeaderboardOpen(true)}
                className="hidden cursor-pointer items-center gap-1.5 rounded-full border border-amber-200 bg-amber-50 px-3 py-1.5 text-xs font-bold text-amber-800 hover:bg-amber-100 md:inline-flex"
              >
                <Trophy className="h-3.5 w-3.5 text-amber-600" />
                <span>{pt.common.leaderboard}</span>
              </button>
            )}

            {customer ? (
              <Link
                href="/account"
                className="inline-flex items-center gap-1.5 rounded-full border border-sea-300 bg-sea-50 px-3 py-1.5 text-xs font-extrabold text-ark-900 hover:bg-sea-100"
              >
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-ark-950 text-[9px] font-black text-sea-300">
                  {getInitials(customer.name)}
                </span>
                <span className="hidden sm:inline">
                  {customer.name.split(" ")[0]}
                </span>
                <span className="rounded-full bg-amber-400/25 px-1.5 py-0.5 font-mono text-[10px] font-black text-amber-800">
                  {customer.points} {pt.common.pts}
                </span>
              </Link>
            ) : (
              <button
                type="button"
                onClick={() =>
                  setAuthModalState({
                    warningMessage: "",
                    initialTab: "register",
                  })
                }
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-sea-300 bg-sea-50 px-3 py-1.5 text-xs font-bold text-sea-800 hover:bg-sea-100"
              >
                <User className="h-3.5 w-3.5 text-sea-600" />
                <span className="hidden sm:inline">{pt.common.myAccount}</span>
              </button>
            )}

            <LanguageSwitcher lang={lang} setLang={setLang} />
          </div>
        </div>
      </header>

      {/* Hero Cover Banner */}
      <div
        className={`relative h-56 w-full overflow-hidden bg-gradient-to-br sm:h-72 ${
          partner.coverTheme || COVER_THEMES[0]
        }`}
      >
        {partner.coverImage ? (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img
            src={partner.coverImage}
            alt=""
            className="h-full w-full object-cover opacity-80"
          />
        ) : (
          <div
            aria-hidden
            className="absolute inset-0 opacity-[0.12] [background-image:linear-gradient(#fff_1px,transparent_1px),linear-gradient(90deg,#fff_1px,transparent_1px)] [background-size:36px_36px]"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-ark-950/90 via-ark-950/35 to-transparent" />

        <div className="relative mx-auto flex h-full max-w-6xl items-start justify-between px-4 pt-6 sm:px-6">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1 text-xs font-bold backdrop-blur-md ${meta.pill}`}
            >
              <TypeIcon className="h-3.5 w-3.5" />
              {typeLabel}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-ark-950/60 px-3.5 py-1 text-xs font-semibold text-sea-200 backdrop-blur-md">
              <BadgeCheck className="h-3.5 w-3.5 text-sea-300" />
              {partner.verifiedBadge || "ArkMed Verified"}
            </span>
            {partner.featured && (
              <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-3 py-1 text-xs font-bold text-white backdrop-blur-md">
                <Sparkles className="h-3.5 w-3.5 text-sea-300" />
                {nt.card.featured}
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={handleCopyLink}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/20 bg-ark-950/50 px-3.5 py-1.5 text-xs font-bold text-white backdrop-blur-md transition-colors hover:bg-ark-950/80"
          >
            {copied ? (
              <Check className="h-3.5 w-3.5 text-sea-300" />
            ) : (
              <Share2 className="h-3.5 w-3.5 text-sea-300" />
            )}
            <span>{copied ? "Link Copied" : nt.card.share}</span>
          </button>
        </div>
      </div>

      {/* Main Content Container */}
      <main className="mx-auto max-w-6xl px-4 pb-24 sm:px-6">
        {/* Profile Header Card (Linktree Hub + Social Stats) */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: EASE }}
          className="relative z-10 -mt-20 rounded-[2.25rem] border border-slate-200/90 bg-white p-6 shadow-2xl shadow-ark-950/10 sm:p-9"
        >
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-start">
            {/* Avatar + Core Identity */}
            <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center">
              <div className="relative shrink-0">
                {partner.avatar ? (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img
                    src={partner.avatar}
                    alt={partner.name}
                    className="h-24 w-24 rounded-3xl border-4 border-white object-cover shadow-xl sm:h-28 sm:w-28"
                  />
                ) : (
                  <div className="flex h-24 w-24 items-center justify-center rounded-3xl border-4 border-white bg-gradient-to-br from-ark-900 via-ark-800 to-sea-600 text-3xl font-extrabold text-white shadow-xl sm:h-28 sm:w-28">
                    {getInitials(partner.name)}
                  </div>
                )}
                <span
                  title="Verified ArkMed Partner"
                  className="absolute -bottom-1 -end-1 flex h-7 w-7 items-center justify-center rounded-full border-2 border-white bg-sea-500 text-white shadow-md"
                >
                  <Check className="h-4 w-4 stroke-[3]" />
                </span>
              </div>

              <div>
                <div className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 font-mono text-[11px] font-bold text-slate-600">
                  <span>arkmed.az/concierge/{partner.slug}</span>
                  <button
                    type="button"
                    onClick={handleCopyLink}
                    aria-label="Copy profile link"
                    className="cursor-pointer text-sea-600 hover:text-ark-900"
                  >
                    {copied ? (
                      <Check className="h-3.5 w-3.5 text-emerald-600" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                  </button>
                </div>

                <h1 className="mt-2.5 text-2xl font-black tracking-tight text-ark-900 sm:text-4xl">
                  {partner.name}
                </h1>
                <p className="mt-1 text-sm font-bold text-sea-600 sm:text-base">
                  {partner.title}
                </p>

                <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-slate-600">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-ark-900">
                    <span>{flag}</span>
                    {partner.city}, {partner.country}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Award className="h-4 w-4 text-sea-600" />
                    {isSupply && sp.establishmentYear
                      ? `${scp.establishedIn} ${sp.establishmentYear}`
                      : `${partner.experienceYears}+ ${nt.card.yrs}`}
                  </span>
                  {partner.bedsCount ? (
                    <span className="inline-flex items-center gap-1">
                      <Hospital className="h-4 w-4 text-sea-600" />
                      {partner.bedsCount} {nt.card.beds}
                    </span>
                  ) : partner.specialistsCount ? (
                    <span className="inline-flex items-center gap-1">
                      <Users className="h-4 w-4 text-sea-600" />
                      {partner.specialistsCount} {nt.card.specialists}
                    </span>
                  ) : null}
                  <a
                    href="#reviews"
                    className="inline-flex items-center gap-1.5 font-bold text-ark-900 hover:text-sea-600"
                  >
                    <StarRow rating={avg} />
                    <span>{avg.toFixed(1)}</span>
                    <span className="font-normal text-slate-500">
                      ({count} {count === 1 ? nt.card.review : nt.card.reviews})
                    </span>
                  </a>
                </div>
              </div>
            </div>

            {/* Social Interaction Controls + Scannable Linktree QR Badge */}
            <div className="flex flex-wrap items-center gap-3.5 lg:justify-end">
              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={handleLikeClick}
                  className={`inline-flex cursor-pointer items-center gap-2 rounded-full border px-4 py-2.5 text-xs font-bold transition-all ${
                    liked
                      ? "border-rose-200 bg-rose-50 text-rose-600"
                      : "border-slate-200 bg-white text-slate-700 hover:border-rose-200 hover:text-rose-500"
                  }`}
                >
                  <Heart className={`h-4 w-4 ${liked ? "fill-current" : ""}`} />
                  <span>{partner.likes || 0}</span>
                </button>

                <button
                  type="button"
                  onClick={handleFollowClick}
                  className={`inline-flex cursor-pointer items-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold shadow-sm transition-all ${
                    followed
                      ? "border border-sea-300 bg-sea-50 text-sea-700"
                      : "bg-ark-950 text-white hover:bg-sea-600"
                  }`}
                >
                  {followed ? (
                    <>
                      <UserCheck className="h-4 w-4" />
                      {nt.card.following} ({partner.followers || 0})
                    </>
                  ) : (
                    <>
                      <UserPlus className="h-4 w-4" />
                      {nt.card.follow} ({partner.followers || 0})
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleBookmarkClick}
                  aria-label="Save partner"
                  className={`flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border transition-all ${
                    bookmarked
                      ? "border-sea-400 bg-sea-50 text-sea-600"
                      : "border-slate-200 bg-white text-slate-500 hover:border-sea-300"
                  }`}
                >
                  <Bookmark
                    className={`h-4 w-4 ${bookmarked ? "fill-current" : ""}`}
                  />
                </button>
              </div>

              <ProfileQrBadge partner={partner} />
            </div>
          </div>

          {/* Admin / Super Admin Only Commercial Terms & ArkMed Client Discount Banner */}
          {canSeeAdminCommercial &&
            (partner.clientDiscountRate != null ||
              partner.commissionRate != null) && (
              <div className="mt-6 rounded-2xl border border-indigo-200 bg-gradient-to-r from-indigo-50/90 via-emerald-50/60 to-white p-4 sm:p-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-900 px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-white">
                      <Lock className="h-3 w-3 text-sea-300" />
                      {isSuperAdminViewer
                        ? pt.commercialBanner.superAdminView
                        : pt.commercialBanner.partnerAdminView}
                    </span>

                    {partner.clientDiscountRate != null && (
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-300 bg-emerald-100/90 px-3.5 py-1 text-xs font-extrabold text-emerald-900">
                        <Tag className="h-3.5 w-3.5 text-emerald-700" />
                        {partner.clientDiscountRate}
                        {pt.commercialBanner.discountLabel}
                      </span>
                    )}

                    {partner.commissionRate != null && (
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-200 bg-white px-3 py-1 text-xs font-bold text-indigo-900">
                        <Percent className="h-3.5 w-3.5 text-indigo-600" />
                        {pt.commercialBanner.commissionLabel}{" "}
                        {partner.commissionRate}%
                      </span>
                    )}

                    {isSuperAdminViewer && netArkMedShare != null && (
                      <span className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-bold text-ark-900">
                        {pt.commercialBanner.netShareLabel} {netArkMedShare}%
                      </span>
                    )}
                  </div>

                  <Link
                    href={isSuperAdminViewer ? "/admin" : "/partner"}
                    className="inline-flex items-center gap-1 text-xs font-bold text-indigo-700 hover:text-ark-900 hover:underline"
                  >
                    {isSuperAdminViewer
                      ? pt.commercialBanner.manageInSuperAdmin
                      : pt.commercialBanner.editInPartnerPortal}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
                {isSuperAdminViewer && partner.outreachNotes && (
                  <p className="mt-2 text-[11px] text-slate-600">
                    <strong className="text-indigo-950">
                      {pt.commercialBanner.internalNote}
                    </strong>{" "}
                    {partner.outreachNotes}
                  </p>
                )}
              </div>
            )}

          {/* Linktree-Style Quick Action Links Bar */}
          <div
            className={`mt-7 grid gap-3 border-t border-slate-100 pt-6 sm:grid-cols-2 ${
              isSupply && partner.website ? "lg:grid-cols-4" : "lg:grid-cols-3"
            }`}
          >
            <a
              href="#consult"
              onClick={(e) => {
                if (!customer) {
                  e.preventDefault();
                  requireCustomerAuth();
                }
              }}
              className="group flex items-center justify-between rounded-2xl bg-ark-950 px-5 py-4 text-white shadow-lg shadow-ark-950/15 transition-all hover:-translate-y-0.5 hover:bg-sea-600"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-sea-300">
                  <CalendarCheck className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-extrabold">
                    {isSupply ? pr.rfq.title : nt.profile.tabConsult}
                  </p>
                  <p className="text-[11px] text-sea-200">
                    {isSupply ? scp.contactCompanyBtn : partner.consultationFee}
                  </p>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 text-sea-300 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            {isSupply && partner.website && (
              <a
                href={
                  partner.website.startsWith("http")
                    ? partner.website
                    : `https://${partner.website}`
                }
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-2xl border border-indigo-200 bg-indigo-50/70 px-5 py-4 text-ark-900 transition-all hover:-translate-y-0.5 hover:border-indigo-400 hover:bg-indigo-100/70"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-indigo-600 shadow-xs">
                    <Globe2 className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-extrabold">
                      {scp.officialWebsiteBtn}
                    </p>
                    <p className="truncate text-[11px] text-slate-500">
                      {partner.website.replace(/^https?:\/\//, "")}
                    </p>
                  </div>
                </div>
                <ExternalLink className="h-4 w-4 text-indigo-500" />
              </a>
            )}

            {partner.phone && (
              <a
                href={`tel:${partner.phone}`}
                className="group flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50/70 px-5 py-4 text-ark-900 transition-all hover:-translate-y-0.5 hover:border-sea-400 hover:bg-sea-50/60"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-sea-600 shadow-xs">
                    <Phone className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-extrabold">{pt.common.callDirect}</p>
                    <p dir="ltr" className="truncate text-[11px] text-slate-500">
                      {partner.phone}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-slate-400 group-hover:text-sea-600" />
              </a>
            )}

            <a
              href={`mailto:${partner.email}`}
              className="group flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50/70 px-5 py-4 text-ark-900 transition-all hover:-translate-y-0.5 hover:border-sea-400 hover:bg-sea-50/60"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-sea-600 shadow-xs">
                  <Mail className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-extrabold">Email Office</p>
                  <p className="truncate text-[11px] text-slate-500">
                    {partner.email}
                  </p>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 text-slate-400 group-hover:text-sea-600" />
            </a>
          </div>
        </motion.section>

        {/* Two-Column Full Profile Body */}
        <div className="mt-8 grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-start">
          {/* Left Column: About, Expertise, Gallery, Reviews */}
          <div className="space-y-8">
            {/* About & Specialties (or Supply Company Overview, Activity, Products, Brands, Docs & Catalog) */}
            <section className="rounded-[2rem] border border-slate-200/90 bg-white p-6 shadow-sm sm:p-8">
              <h2 className="text-xs font-extrabold uppercase tracking-wider text-sea-600">
                {isSupply ? scp.companyOverview : nt.profile.about}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-700 sm:text-base">
                {partner.bio}
              </p>

              {isSupply ? (
                <>
                  {/* 4. Field of Activity (Manufacturer / Distributor / Supplier + Activity Fields) */}
                  <div className="mt-7 border-t border-slate-100 pt-6">
                    <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
                      {scp.fieldOfActivity}
                    </h3>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {(sp.businessRoles || []).map((role) => (
                        <span
                          key={role}
                          className="rounded-full bg-ark-950 px-3.5 py-1.5 text-xs font-extrabold text-sea-200"
                        >
                          {role}
                        </span>
                      ))}
                      {(sp.activityFields || []).map((af) => (
                        <span
                          key={af}
                          className="rounded-full border border-indigo-200 bg-indigo-50/70 px-3.5 py-1.5 text-xs font-semibold text-indigo-900"
                        >
                          {af}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* 5. Product & Service Categories */}
                  <div className="mt-6 border-t border-slate-100 pt-6">
                    <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
                      {scp.productCategories}
                    </h3>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {(
                        (sp.productCategories && sp.productCategories.length > 0
                          ? sp.productCategories
                          : partner.expertise) || []
                      ).map((cat) => (
                        <span
                          key={cat}
                          className="rounded-full border border-sea-200 bg-sea-50/70 px-3.5 py-1.5 text-xs font-semibold text-ark-900"
                        >
                          {cat}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* 6. International Brands Represented */}
                  {(sp.representsInternationalBrands ||
                    sp.internationalBrands) && (
                    <div className="mt-6 border-t border-slate-100 pt-6">
                      <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
                        {scp.internationalBrands}
                      </h3>
                      <p className="mt-2.5 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold text-ark-900">
                        {sp.internationalBrands || sc.yes}
                      </p>
                    </div>
                  )}

                  {/* 7. Certificates & Verified Documents */}
                  {((sp.certifications && sp.certifications.length > 0) ||
                    (sp.certificateDocs && sp.certificateDocs.length > 0) ||
                    (sp.registrationDocs && sp.registrationDocs.length > 0)) && (
                    <div className="mt-6 border-t border-slate-100 pt-6">
                      <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
                        {scp.certificatesDocs}
                      </h3>
                      {sp.certifications && sp.certifications.length > 0 && (
                        <div className="mt-3 flex flex-wrap gap-2">
                          {sp.certifications.map((cert) => (
                            <span
                              key={cert}
                              className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1.5 text-xs font-extrabold text-emerald-800"
                            >
                              <BadgeCheck className="h-3.5 w-3.5" />
                              {cert}
                            </span>
                          ))}
                        </div>
                      )}
                      {((sp.certificateDocs && sp.certificateDocs.length > 0) ||
                        (sp.registrationDocs &&
                          sp.registrationDocs.length > 0)) && (
                        <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                          {[
                            ...(sp.certificateDocs || []),
                            ...(sp.registrationDocs || []),
                          ].map((doc, idx) => (
                            <a
                              key={`${doc.name}-${idx}`}
                              href={doc.url || "#"}
                              target={doc.url ? "_blank" : undefined}
                              rel="noopener noreferrer"
                              className="flex items-center justify-between gap-2 rounded-2xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-xs font-bold text-ark-900 transition-colors hover:border-sea-400 hover:bg-sea-50/60"
                            >
                              <span className="flex min-w-0 items-center gap-2">
                                <FileText className="h-4 w-4 shrink-0 text-emerald-600" />
                                <span className="truncate">{doc.name}</span>
                              </span>
                              {doc.url && (
                                <ExternalLink className="h-3.5 w-3.5 shrink-0 text-sea-600" />
                              )}
                            </a>
                          ))}
                        </div>
                      )}
                    </div>
                  )}

                  {/* 8. Product Catalog & Company Presentation */}
                  {(sp.productCatalogDoc ||
                    sp.companyPresentation ||
                    sp.hasProductCatalog) && (
                    <div className="mt-6 border-t border-slate-100 pt-6">
                      <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
                        {scp.productCatalog}
                      </h3>
                      <div className="mt-3 flex flex-wrap gap-3">
                        {sp.productCatalogDoc?.url && (
                          <a
                            href={sp.productCatalogDoc.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 rounded-2xl bg-ark-950 px-5 py-3 text-xs font-extrabold text-white shadow-md transition-colors hover:bg-sea-600"
                          >
                            <Download className="h-4 w-4 text-sea-300" />
                            <span>{scp.downloadCatalog}</span>
                          </a>
                        )}
                        {sp.companyPresentation?.url && (
                          <a
                            href={sp.companyPresentation.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 rounded-2xl border border-sea-300 bg-sea-50 px-5 py-3 text-xs font-extrabold text-sea-900 transition-colors hover:bg-sea-100"
                          >
                            <FileText className="h-4 w-4 text-sea-700" />
                            <span>{scp.downloadPresentation}</span>
                          </a>
                        )}
                        {!sp.productCatalogDoc?.url && sp.hasProductCatalog && (
                          <a
                            href="#consult"
                            className="inline-flex items-center gap-2 rounded-2xl border border-sea-300 bg-sea-50 px-4 py-2.5 text-xs font-bold text-sea-900 hover:bg-sea-100"
                          >
                            <FileText className="h-4 w-4 text-sea-700" />
                            <span>{scp.productCatalog} — {scp.contactCompanyBtn}</span>
                          </a>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Operational & Cooperation Capabilities */}
                  <div className="mt-6 border-t border-slate-100 pt-6">
                    <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
                      {scp.operationalCapabilities}
                    </h3>
                    <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                      {[
                        {
                          label: scp.exportExperience,
                          val: sp.hasExportExperience,
                        },
                        {
                          label: scp.intlDistribution,
                          val: sp.internationalDistribution,
                        },
                        {
                          label: scp.installationSupport,
                          val: sp.installationSupport,
                        },
                        {
                          label: scp.maintenanceTraining,
                          val: sp.maintenanceTraining,
                        },
                      ].map((item) => (
                        <div
                          key={item.label}
                          className="flex items-center justify-between rounded-xl border border-slate-200/80 bg-slate-50/70 px-3.5 py-2.5 text-xs"
                        >
                          <span className="font-semibold text-slate-700">
                            {item.label}
                          </span>
                          <span
                            className={`rounded-full px-2.5 py-0.5 text-[10px] font-extrabold ${
                              item.val
                                ? "bg-emerald-100 text-emerald-800"
                                : "bg-slate-200 text-slate-600"
                            }`}
                          >
                            {item.val ? sc.yes : sc.no}
                          </span>
                        </div>
                      ))}
                    </div>
                    {sp.operatingCountries && (
                      <p className="mt-3 text-xs text-slate-600">
                        <strong className="text-ark-900">
                          {scp.operatingIn}:
                        </strong>{" "}
                        {sp.operatingCountries}
                      </p>
                    )}
                    {sp.targetCooperationCountries && (
                      <p className="mt-1.5 text-xs text-slate-600">
                        <strong className="text-ark-900">
                          {scp.targetMarkets}:
                        </strong>{" "}
                        {sp.targetCooperationCountries}
                      </p>
                    )}
                  </div>
                </>
              ) : (
                <>
                  <div className="mt-7 border-t border-slate-100 pt-6">
                    <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
                      {nt.profile.expertise}
                    </h3>
                    <div className="mt-3 flex flex-wrap gap-2">
                      <span className="rounded-full bg-ark-950 px-3.5 py-1.5 text-xs font-bold text-sea-200">
                        {partner.specialty}
                      </span>
                      {(partner.expertise || []).map((exp) => (
                        <span
                          key={exp}
                          className="rounded-full border border-sea-200 bg-sea-50/70 px-3.5 py-1.5 text-xs font-semibold text-ark-900"
                        >
                          {exp}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 border-t border-slate-100 pt-6">
                    <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
                      {nt.profile.languages}
                    </h3>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {(partner.languages || []).map((l) => (
                        <span
                          key={l}
                          className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1.5 text-xs font-semibold text-slate-700"
                        >
                          <Languages className="h-3.5 w-3.5 text-sea-600" />
                          {l}
                        </span>
                      ))}
                    </div>
                  </div>
                </>
              )}
            </section>

            {/* Photo Gallery */}
            {partner.gallery && partner.gallery.length > 0 && (
              <section className="rounded-[2rem] border border-slate-200/90 bg-white p-6 shadow-sm sm:p-8">
                <h2 className="text-xs font-extrabold uppercase tracking-wider text-sea-600">
                  {nt.profile.gallery}
                </h2>
                <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {partner.gallery.map((src, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setLightboxImg(src)}
                      className="group overflow-hidden rounded-2xl border border-slate-200"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={src}
                        alt={`${partner.name} photo ${i + 1}`}
                        className="h-36 w-full cursor-pointer object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </button>
                  ))}
                </div>
              </section>
            )}

            {/* Patient Reviews Section */}
            <section
              id="reviews"
              className="scroll-mt-24 rounded-[2rem] border border-slate-200/90 bg-white p-6 shadow-sm sm:p-8"
            >
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-6">
                <div>
                  <h2 className="text-xs font-extrabold uppercase tracking-wider text-sea-600">
                    {nt.profile.tabReviews} ({count})
                  </h2>
                  <p className="mt-1 text-xl font-extrabold text-ark-900">
                    Verified Patient Feedback
                  </p>
                </div>

                <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2.5">
                  <span className="text-3xl font-black text-ark-900">
                    {avg.toFixed(1)}
                  </span>
                  <div>
                    <StarRow rating={avg} size="lg" />
                    <p className="text-[11px] text-slate-500">
                      {count} {nt.profile.verifiedReviews}
                    </p>
                  </div>
                </div>
              </div>

              {/* Rating bars */}
              <div className="mt-5 grid gap-2 sm:grid-cols-5">
                {ratingCounts.map(({ star, n }) => {
                  const pct = count > 0 ? Math.round((n / count) * 100) : 0;
                  return (
                    <div
                      key={star}
                      className="rounded-xl border border-slate-100 bg-slate-50/70 p-2.5 text-center text-xs"
                    >
                      <span className="font-bold text-ark-900">{star}★</span>
                      <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-slate-200">
                        <div
                          style={{ width: `${pct}%` }}
                          className="h-full rounded-full bg-amber-400"
                        />
                      </div>
                      <span className="mt-1 block text-[10px] text-slate-400">
                        {n}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* Existing Reviews */}
              <div className="mt-6 space-y-3.5">
                {(partner.reviews || []).length === 0 ? (
                  <div className="rounded-3xl border border-dashed border-slate-200 p-8 text-center">
                    <MessageSquare className="mx-auto h-8 w-8 text-slate-300" />
                    <p className="mt-3 text-sm font-bold text-ark-900">
                      {nt.profile.noReviewsTitle}
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      {nt.profile.noReviewsSub} {partner.name}.
                    </p>
                  </div>
                ) : (
                  (partner.reviews || []).map((rev) => {
                    const isHelpful = helpfulReviewIds.includes(rev.id);
                    return (
                      <div
                        key={rev.id}
                        className="rounded-3xl border border-slate-200/80 bg-slate-50/50 p-5"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-sea-100 text-xs font-extrabold text-sea-800">
                              {getInitials(rev.author)}
                            </div>
                            <div>
                              <div className="flex items-center gap-1.5">
                                <p className="text-xs font-bold text-ark-900 sm:text-sm">
                                  {rev.author}
                                </p>
                                {rev.verifiedPatient && (
                                  <span className="inline-flex items-center gap-0.5 rounded-full bg-sea-50 px-2 py-0.5 text-[10px] font-semibold text-sea-700">
                                    <BadgeCheck className="h-3 w-3" />
                                    {nt.profile.verified}
                                  </span>
                                )}
                              </div>
                              <p className="text-[11px] text-slate-400">
                                {rev.procedure} · {rev.date}
                              </p>
                            </div>
                          </div>
                          <StarRow rating={rev.rating} />
                        </div>

                        <p className="mt-3 text-xs leading-relaxed text-slate-600 sm:text-sm">
                          {rev.comment}
                        </p>

                        <div className="mt-3 flex justify-end">
                          <button
                            type="button"
                            onClick={() =>
                              toggleReviewHelpful(partner.id, rev.id)
                            }
                            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-semibold transition-colors ${
                              isHelpful
                                ? "border-sea-300 bg-sea-50 text-sea-700"
                                : "border-slate-200 bg-white text-slate-500 hover:border-sea-200 hover:text-ark-900"
                            }`}
                          >
                            <ThumbsUp className="h-3 w-3" />
                            {nt.profile.helpful} ({rev.helpful || 0})
                          </button>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>

              {/* Leave a Review Form */}
              <form
                onSubmit={handleReviewSubmit}
                className="mt-7 rounded-3xl border border-sea-200 bg-sea-50/50 p-6"
              >
                <h3 className="text-base font-extrabold text-ark-900">
                  {nt.profile.leaveReview}
                </h3>
                <p className="mt-0.5 text-xs text-slate-500">
                  {nt.profile.leaveReviewSub}
                </p>

                <div className="mt-3 flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onMouseEnter={() => setHoverRating(star)}
                      onMouseLeave={() => setHoverRating(0)}
                      onClick={() => setReviewRating(star)}
                      className="cursor-pointer p-0.5 transition-transform hover:scale-110"
                    >
                      <Star
                        className={`h-6 w-6 ${
                          star <= (hoverRating || reviewRating)
                            ? "fill-amber-400 text-amber-400"
                            : "text-slate-300"
                        }`}
                      />
                    </button>
                  ))}
                  <span className="ms-2 text-xs font-bold text-ark-800">
                    {reviewRating}.0 / 5.0
                  </span>
                </div>

                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  <input
                    type="text"
                    required
                    value={reviewAuthor}
                    onChange={(e) => setReviewAuthor(e.target.value)}
                    placeholder={nt.profile.yourName}
                    className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs text-ark-900 outline-none focus:border-sea-500"
                  />
                  <input
                    type="text"
                    value={reviewProcedure}
                    onChange={(e) => setReviewProcedure(e.target.value)}
                    placeholder={nt.profile.procedurePlaceholder}
                    className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs text-ark-900 outline-none focus:border-sea-500"
                  />
                </div>
                <textarea
                  rows={3}
                  required
                  value={reviewComment}
                  onChange={(e) => setReviewComment(e.target.value)}
                  placeholder={nt.profile.commentPlaceholder}
                  className="mt-3 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs text-ark-900 outline-none focus:border-sea-500"
                />

                <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="submit"
                    className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-ark-950 px-6 py-2.5 text-xs font-bold text-white transition-colors hover:bg-sea-600"
                  >
                    <Send className="h-3.5 w-3.5" />
                    {nt.profile.publishReview}
                  </button>
                  {reviewSuccess && (
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-sea-700">
                      <CheckCircle2 className="h-4 w-4" />
                      {nt.profile.reviewPublished}
                    </span>
                  )}
                </div>
              </form>
            </section>
          </div>

          {/* Right Sidebar: Credentials, Direct Contact & Consultation Form */}
          <aside className="space-y-6 lg:sticky lg:top-20">
            {/* Credentials Card */}
            <div className="rounded-[2rem] border border-slate-200/90 bg-white p-6 shadow-sm">
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
                {nt.profile.credentials}
              </h3>
              <ul className="mt-4 space-y-3.5 text-xs text-slate-700">
                <li className="flex items-start gap-3">
                  <Award className="mt-0.5 h-4 w-4 shrink-0 text-sea-600" />
                  <div>
                    <p className="font-bold text-ark-900">
                      {nt.profile.experience}
                    </p>
                    <p className="text-slate-500">
                      {partner.experienceYears}+ {nt.profile.experienceSub}
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-sea-600" />
                  <div>
                    <p className="font-bold text-ark-900">
                      {nt.profile.accreditation}
                    </p>
                    <p className="text-slate-500">{partner.accreditation}</p>
                  </div>
                </li>
                {partner.licenseNumber && (
                  <li className="flex items-start gap-3">
                    <BadgeCheck className="mt-0.5 h-4 w-4 shrink-0 text-sea-600" />
                    <div>
                      <p className="font-bold text-ark-900">
                        {nt.profile.license}
                      </p>
                      <p className="font-mono text-slate-500">
                        {partner.licenseNumber}
                      </p>
                    </div>
                  </li>
                )}
                <li className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-sea-600" />
                  <div>
                    <p className="font-bold text-ark-900">
                      {nt.profile.consultation}
                    </p>
                    <p className="text-slate-500">
                      {partner.consultationFee} · {nt.profile.repliesIn}{" "}
                      {partner.responseTime || "~2 hrs"}
                    </p>
                  </div>
                </li>
              </ul>

              <div className="mt-5 border-t border-slate-100 pt-5">
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
                  {nt.profile.contact}
                </h4>
                <ul className="mt-3 space-y-2.5 text-xs text-slate-700">
                  <li className="flex items-start gap-2.5">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-sea-600" />
                    <span>
                      {flag}{" "}
                      {partner.address || `${partner.city}, ${partner.country}`}
                    </span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Mail className="h-4 w-4 shrink-0 text-sea-600" />
                    <a
                      href={`mailto:${partner.email}`}
                      className="truncate font-medium text-ark-800 hover:text-sea-600"
                    >
                      {partner.email}
                    </a>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Phone className="h-4 w-4 shrink-0 text-sea-600" />
                    <span dir="ltr">{partner.phone}</span>
                  </li>
                  {isSupply && sp.contactPerson && (
                    <li className="flex items-start gap-2.5">
                      <User className="mt-0.5 h-4 w-4 shrink-0 text-sea-600" />
                      <span>
                        <strong className="text-ark-900">
                          {scp.contactPerson}:
                        </strong>{" "}
                        {sp.contactPerson}
                      </span>
                    </li>
                  )}
                  {isSupply && partner.website && (
                    <li className="flex items-center gap-2.5">
                      <Globe2 className="h-4 w-4 shrink-0 text-sea-600" />
                      <a
                        href={
                          partner.website.startsWith("http")
                            ? partner.website
                            : `https://${partner.website}`
                        }
                        target="_blank"
                        rel="noopener noreferrer"
                        className="truncate font-semibold text-sea-700 hover:underline"
                      >
                        {partner.website}
                      </a>
                    </li>
                  )}
                </ul>

                {isSupply && socialLinksList.length > 0 && (
                  <div className="mt-4 border-t border-slate-100 pt-4">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                      {scp.socialLinks}
                    </p>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {socialLinksList.map((link, idx) => {
                        const href = link.startsWith("http")
                          ? link
                          : `https://${link}`;
                        return (
                          <a
                            key={idx}
                            href={href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-semibold text-sea-700 hover:border-sea-400"
                          >
                            <span className="max-w-[160px] truncate">
                              {link.replace(/^https?:\/\//, "")}
                            </span>
                            <ExternalLink className="h-3 w-3 shrink-0" />
                          </a>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Direct Consultation / Supplier RFQ Form Card */}
            <div
              id="consult"
              className="scroll-mt-24 rounded-[2rem] border border-sea-200/80 bg-gradient-to-br from-ark-950 via-ark-900 to-sea-950 p-6 text-white shadow-xl shadow-ark-950/20"
            >
              {consultSentId ? (
                <div className="py-6 text-center">
                  <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-sea-500 text-ark-950">
                    <CheckCircle2 className="h-6 w-6" />
                  </span>
                  <h3 className="mt-4 text-lg font-extrabold">
                    {isSupply ? pr.rfq.sentTitle : nt.profile.consultSentTitle}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-300">
                    <span className="font-mono font-bold text-sea-300">
                      {consultSentId}
                    </span>{" "}
                    {nt.profile.consultSentSub}{" "}
                    <span className="font-bold text-white">{partner.name}</span>{" "}
                    {nt.profile.consultSentReply}{" "}
                    <span className="font-semibold text-sea-300">
                      {partner.responseTime || "~2 hrs"}
                    </span>
                    .
                  </p>
                  <button
                    type="button"
                    onClick={() => setConsultSentId(null)}
                    className="mt-5 cursor-pointer rounded-full bg-white px-5 py-2 text-xs font-bold text-ark-950"
                  >
                    {isSupply ? pr.tabRfq : nt.profile.sendAnother}
                  </button>
                </div>
              ) : isSupply ? (
                <form onSubmit={handleConsultSubmit} className="space-y-3.5">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-400/20 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-indigo-200">
                        <Package className="h-3 w-3 text-sea-300" />
                        {pr.tabRfq}
                      </span>
                      <span className="rounded-full bg-amber-400/20 px-2.5 py-0.5 font-mono text-[10px] font-extrabold text-amber-200">
                        +{POINT_RULES.consult.points} {pt.common.pts}{" "}
                        {pt.toasts.consultRewardBadge}
                      </span>
                    </div>
                    <h3 className="mt-2.5 text-lg font-extrabold">
                      {pr.rfq.title}
                    </h3>
                    <p className="mt-1 text-xs text-slate-300">
                      {pr.rfq.sub}
                    </p>
                  </div>

                  <div>
                    <label className="text-[11px] font-bold text-sea-200">
                      {pr.rfq.orgLabel}
                    </label>
                    <input
                      type="text"
                      required
                      value={rfqOrg}
                      onChange={(e) => setRfqOrg(e.target.value)}
                      placeholder={pr.rfq.orgLabel.replace(/\s*\*$/, "")}
                      className="mt-1 w-full rounded-xl border border-white/15 bg-white/10 px-3.5 py-2.5 text-xs text-white placeholder:text-slate-400 outline-none focus:border-sea-400"
                    />
                  </div>

                  <div>
                    <label className="text-[11px] font-bold text-sea-200">
                      {pr.rfq.contactLabel}
                    </label>
                    <input
                      type="text"
                      required
                      value={consultName !== "" ? consultName : customer?.name || ""}
                      onChange={(e) => setConsultName(e.target.value)}
                      placeholder={pr.rfq.contactLabel.replace(/\s*\*$/, "")}
                      className="mt-1 w-full rounded-xl border border-white/15 bg-white/10 px-3.5 py-2.5 text-xs text-white placeholder:text-slate-400 outline-none focus:border-sea-400"
                    />
                  </div>

                  <div>
                    <label className="text-[11px] font-bold text-sea-200">
                      {pr.rfq.catLabel}
                    </label>
                    <select
                      value={effectiveRfqCategory}
                      onChange={(e) => setRfqCategory(e.target.value)}
                      className="mt-1 w-full rounded-xl border border-white/15 bg-ark-900 px-3.5 py-2.5 text-xs font-semibold text-white outline-none focus:border-sea-400"
                    >
                      {rfqCategoryOptions.map((catLabel) => (
                        <option key={catLabel} value={catLabel}>
                          {catLabel}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="text-[11px] font-bold text-sea-200">
                      {pr.rfq.emailLabel}
                    </label>
                    <input
                      type="email"
                      required
                      value={consultEmail !== "" ? consultEmail : customer?.email || ""}
                      onChange={(e) => setConsultEmail(e.target.value)}
                      placeholder={pr.rfq.emailLabel.replace(/\s*\*$/, "")}
                      className="mt-1 w-full rounded-xl border border-white/15 bg-white/10 px-3.5 py-2.5 text-xs text-white placeholder:text-slate-400 outline-none focus:border-sea-400"
                    />
                  </div>

                  <div>
                    <label className="text-[11px] font-bold text-sea-200">
                      {pr.rfq.phoneLabel}
                    </label>
                    <input
                      type="tel"
                      required
                      value={consultPhone !== "" ? consultPhone : customer?.phone || ""}
                      onChange={(e) => setConsultPhone(e.target.value)}
                      placeholder="+994 50 000 00 00"
                      className="mt-1 w-full rounded-xl border border-white/15 bg-white/10 px-3.5 py-2.5 text-xs text-white placeholder:text-slate-400 outline-none focus:border-sea-400"
                    />
                  </div>

                  <div>
                    <label className="text-[11px] font-bold text-sea-200">
                      {pr.rfq.qtyLabel}
                    </label>
                    <textarea
                      rows={3}
                      required
                      value={consultMessage}
                      onChange={(e) => setConsultMessage(e.target.value)}
                      placeholder={pr.rfq.qtyPh}
                      className="mt-1 w-full rounded-xl border border-white/15 bg-white/10 px-3.5 py-2.5 text-xs text-white placeholder:text-slate-400 outline-none focus:border-sea-400"
                    />
                  </div>

                  <button
                    type="submit"
                    className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-sea-500 px-5 py-3 text-xs font-extrabold text-ark-950 shadow-lg shadow-sea-500/25 transition-colors hover:bg-sea-400"
                  >
                    <Send className="h-3.5 w-3.5" />
                    {pr.rfq.submit}
                  </button>
                </form>
              ) : (
                <form onSubmit={handleConsultSubmit} className="space-y-3.5">
                  <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-sea-400/15 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-sea-300">
                      <Sparkles className="h-3 w-3" />
                      {partner.consultationFee}
                    </span>
                    <span className="rounded-full bg-amber-400/20 px-2.5 py-0.5 font-mono text-[10px] font-extrabold text-amber-200">
                      +{POINT_RULES.consult.points} {pt.common.pts}{" "}
                      {pt.toasts.consultRewardBadge}
                    </span>
                  </div>
                    <h3 className="mt-2.5 text-lg font-extrabold">
                      {nt.profile.requestConsultWith} {partner.name}
                    </h3>
                    <p className="mt-1 text-xs text-slate-300">
                      {nt.profile.consultSub}
                    </p>
                  </div>

                  <input
                    type="text"
                    required
                    value={consultName !== "" ? consultName : customer?.name || ""}
                    onChange={(e) => setConsultName(e.target.value)}
                    placeholder={nt.profile.fullName}
                    className="w-full rounded-xl border border-white/15 bg-white/10 px-3.5 py-2.5 text-xs text-white placeholder:text-slate-400 outline-none focus:border-sea-400"
                  />
                  <input
                    type="email"
                    required
                    value={consultEmail !== "" ? consultEmail : customer?.email || ""}
                    onChange={(e) => setConsultEmail(e.target.value)}
                    placeholder={nt.profile.emailAddress}
                    className="w-full rounded-xl border border-white/15 bg-white/10 px-3.5 py-2.5 text-xs text-white placeholder:text-slate-400 outline-none focus:border-sea-400"
                  />
                  <input
                    type="tel"
                    value={consultPhone !== "" ? consultPhone : customer?.phone || ""}
                    onChange={(e) => setConsultPhone(e.target.value)}
                    placeholder={nt.profile.phoneWhatsapp}
                    className="w-full rounded-xl border border-white/15 bg-white/10 px-3.5 py-2.5 text-xs text-white placeholder:text-slate-400 outline-none focus:border-sea-400"
                  />
                  <textarea
                    rows={3}
                    required
                    value={consultMessage}
                    onChange={(e) => setConsultMessage(e.target.value)}
                    placeholder={nt.profile.inquiryPlaceholder}
                    className="w-full rounded-xl border border-white/15 bg-white/10 px-3.5 py-2.5 text-xs text-white placeholder:text-slate-400 outline-none focus:border-sea-400"
                  />

                  <button
                    type="submit"
                    className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-sea-500 px-5 py-3 text-xs font-extrabold text-ark-950 shadow-lg shadow-sea-500/25 transition-colors hover:bg-sea-400"
                  >
                    <Send className="h-3.5 w-3.5" />
                    {nt.profile.submitConsult}
                  </button>
                </form>
              )}
            </div>
          </aside>
        </div>

        {/* Related Partners in ArkMed Network */}
        {relatedPartners.length > 0 && (
          <section className="mt-14">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-extrabold text-ark-900 sm:text-xl">
                {pt.common.moreVerifiedPartners}
              </h2>
              <Link
                href="/concierge"
                className="inline-flex items-center gap-1 text-xs font-bold text-sea-600 hover:text-ark-900"
              >
                {pt.common.exploreAll}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="mt-5 grid gap-4 sm:grid-cols-3">
              {relatedPartners.map((rel) => {
                const relRating = getPartnerRating(rel);
                return (
                  <Link
                    key={rel.id}
                    href={`/concierge/${rel.slug}`}
                    className="group flex items-center gap-3.5 rounded-3xl border border-slate-200 bg-white p-4 shadow-xs transition-all hover:-translate-y-0.5 hover:border-sea-300 hover:shadow-md"
                  >
                    {rel.avatar ? (
                      /* eslint-disable-next-line @next/next/no-img-element */
                      <img
                        src={rel.avatar}
                        alt={rel.name}
                        className="h-12 w-12 shrink-0 rounded-2xl object-cover"
                      />
                    ) : (
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-ark-900 text-xs font-extrabold text-white">
                        {getInitials(rel.name)}
                      </div>
                    )}
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-extrabold text-ark-900 group-hover:text-sea-600">
                        {rel.name}
                      </p>
                      <p className="truncate text-xs text-slate-500">
                        {rel.specialty}
                      </p>
                      <div className="mt-1 flex items-center gap-2 text-[11px] text-slate-400">
                        <span>
                          {getCountryFlag(rel.country)} {rel.city}
                        </span>
                        <span className="font-bold text-amber-500">
                          ★ {relRating.avg.toFixed(1)}
                        </span>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>
        )}
      </main>

      {/* Toast Notification */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            className="fixed right-5 top-20 z-50 flex items-center gap-2 rounded-2xl border border-sea-300/40 bg-ark-950 px-4 py-3 text-xs font-semibold text-white shadow-xl"
          >
            <CheckCircle2 className="h-4 w-4 text-emerald-400" />
            {toast}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Customer Auth Gate Modal */}
      <AnimatePresence>
        {authModalState && (
          <CustomerAuthModal
            warningMessage={authModalState.warningMessage}
            initialTab={authModalState.initialTab}
            onClose={() => setAuthModalState(null)}
            onSuccess={(res, mode) =>
              showToast(
                mode === "register"
                  ? `${pt.authModal.welcomeToast} ${res.customer.name}! +${POINT_RULES.signup.points} ${pt.authModal.awardedToast}`
                  : `${pt.authModal.signedInAs} ${res.customer.name} (${res.customer.points} ${pt.common.pts})`
              )
            }
          />
        )}
      </AnimatePresence>

      {/* Leaderboard Modal (registered clients only) */}
      <AnimatePresence>
        {customer && leaderboardOpen && (
          <LeaderboardModal
            leaderboard={store.leaderboard || []}
            customer={customer}
            onClose={() => setLeaderboardOpen(false)}
            onOpenAuth={() =>
              setAuthModalState({
                warningMessage: "",
                initialTab: "register",
              })
            }
          />
        )}
      </AnimatePresence>

      {/* Gallery Lightbox */}
      <AnimatePresence>
        {lightboxImg && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxImg(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-ark-950/85 p-6 backdrop-blur-md"
          >
            <button
              type="button"
              onClick={() => setLightboxImg(null)}
              className="absolute right-6 top-6 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25"
            >
              <X className="h-5 w-5" />
            </button>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={lightboxImg}
              alt="Facility preview"
              className="max-h-[85vh] max-w-4xl rounded-3xl object-contain shadow-2xl"
            />
          </motion.div>
        )}
      </AnimatePresence>

      <SiteFooter lang={lang} />
    </div>
  );
}

