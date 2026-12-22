"use client";

import { useState, useMemo, useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  ArrowUpRight,
  Award,
  BadgeCheck,
  Bookmark,
  Building2,
  Check,
  CheckCircle2,
  Clock,
  Eye,
  EyeOff,
  ExternalLink,
  FileText,
  Filter,
  Globe2,
  Heart,
  Hospital,
  ImagePlus,
  KeyRound,
  Link2,
  Lock,
  LogIn,
  MapPin,
  MessageSquare,
  Package,
  PenTool,
  Plus,
  Scale,
  Search,
  Send,
  Share2,
  ShieldCheck,
  Sparkles,
  Star,
  Stethoscope,
  Trophy,
  Upload,
  User,
  UserCheck,
  UserPlus,
  Users,
  X,
} from "lucide-react";

import logoMark from "../../public/network-logo-mark.png";
import { LanguageSwitcher, useAppLang } from "../../lib/langStore";
import { NETWORK_TRANSLATIONS } from "./networkTranslations";
import { getPortalT } from "../../lib/portalTranslations";
import { getSupplyCompanyT } from "../../lib/supplyCompanyConfig";
import CustomerAuthModal from "../../components/CustomerAuthModal";
import LeaderboardModal from "../../components/LeaderboardModal";
import SupplyCompanyApplicationFields from "../../components/SupplyCompanyApplicationFields";
import {
  AUTH_REQUIRED_MESSAGE,
  COUNTRIES,
  COVER_THEMES,
  POINT_RULES,
  SPECIALTIES,
  getCountryFlag,
  getInitials,
  getPartnerRating,
  slugifyHandle,
  submitPartnerApplication,
  toggleBookmarkPartner,
  toggleFollowPartner,
  toggleLikePartner,
  uploadPartnerImage,
  useNetworkStore,
} from "../../lib/networkStore";

const EASE = [0.22, 1, 0.36, 1];

const TYPE_META = {
  doctor: {
    label: "Doctor",
    plural: "Doctors",
    icon: Stethoscope,
    pill: "bg-sky-500/15 text-sky-200 border-sky-400/30",
    lightPill: "bg-sky-50 text-sky-700 border-sky-200",
  },
  clinic: {
    label: "Clinic",
    plural: "Clinics",
    icon: Building2,
    pill: "bg-sea-400/20 text-sea-200 border-sea-400/30",
    lightPill: "bg-sea-50 text-sea-700 border-sea-200",
  },
  hospital: {
    label: "Hospital",
    plural: "Hospitals",
    icon: Hospital,
    pill: "bg-amber-400/20 text-amber-200 border-amber-400/30",
    lightPill: "bg-amber-50 text-amber-700 border-amber-200",
  },
  supply_company: {
    label: "Medical Supply Company",
    plural: "Medical Supply Companies",
    icon: Package,
    pill: "bg-indigo-400/25 text-indigo-100 border-indigo-300/40",
    lightPill: "bg-indigo-50 text-indigo-700 border-indigo-200",
  },
};

const LANGUAGE_OPTIONS = [
  "English",
  "Azerbaijani",
  "Russian",
  "Turkish",
  "German",
  "Arabic",
  "French",
  "Spanish",
];

/* -------------------------------------------------------------------------- */
/*  Reusable Avatar + Stars                                                    */
/* -------------------------------------------------------------------------- */

function PartnerAvatar({ partner, size = "md" }) {
  const sizes = {
    sm: "h-12 w-12 text-sm rounded-2xl",
    md: "h-16 w-16 text-lg rounded-2xl",
    lg: "h-20 w-20 text-2xl rounded-3xl",
  };
  const cls = sizes[size] || sizes.md;

  if (partner.avatar) {
    return (
      /* eslint-disable-next-line @next/next/no-img-element */
      <img
        src={partner.avatar}
        alt={partner.name}
        className={`${cls} shrink-0 border-4 border-white object-cover shadow-lg`}
      />
    );
  }

  return (
    <div
      className={`${cls} flex shrink-0 items-center justify-center border-4 border-white bg-gradient-to-br from-ark-900 via-ark-800 to-sea-600 font-extrabold text-white shadow-lg`}
    >
      {getInitials(partner.name)}
    </div>
  );
}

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

/* -------------------------------------------------------------------------- */
/*  Partner Social Card                                                        */
/* -------------------------------------------------------------------------- */

function PartnerCard({
  partner,
  nt,
  liked,
  followed,
  bookmarked,
  compared,
  onToggleCompare,
  onShare,
  onFollow,
  onLike,
  onBookmark,
  onConsult,
}) {
  const meta = TYPE_META[partner.type] || TYPE_META.doctor;
  const TypeIcon = meta.icon;
  const typeLabel = nt.typeLabels[partner.type] || meta.label;
  const { avg, count } = getPartnerRating(partner);
  const flag = getCountryFlag(partner.country);
  const profileHref = `/network/${partner.slug}`;
  const isSupply = partner.type === "supply_company";
  const sp = partner.supplyProfile || {};

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.35, ease: EASE }}
      className="group relative flex flex-col overflow-hidden rounded-[2rem] border border-slate-200/90 bg-white shadow-lg shadow-slate-900/[0.04] transition-all duration-300 hover:-translate-y-1 hover:border-sea-300 hover:shadow-2xl hover:shadow-sea-900/10"
    >
      {/* Cover banner */}
      <div
        className={`relative h-36 w-full overflow-hidden bg-gradient-to-br ${
          partner.coverTheme || COVER_THEMES[0]
        }`}
      >
        {partner.coverImage ? (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img
            src={partner.coverImage}
            alt=""
            className="h-full w-full object-cover opacity-80 transition-transform duration-700 group-hover:scale-105"
          />
        ) : (
          <div
            aria-hidden
            className="absolute inset-0 opacity-[0.14] [background-image:linear-gradient(#fff_1px,transparent_1px),linear-gradient(90deg,#fff_1px,transparent_1px)] [background-size:28px_28px]"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-ark-950/75 via-ark-950/20 to-transparent" />

        {/* Top badges */}
        <div className="absolute inset-x-5 top-4 flex items-center justify-between gap-2">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-bold backdrop-blur-md ${meta.pill}`}
          >
            <TypeIcon className="h-3.5 w-3.5" />
            {typeLabel}
          </span>

          <div className="flex items-center gap-2">
            {partner.featured && (
              <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-3 py-1 text-[10px] font-bold text-white backdrop-blur-md">
                <Sparkles className="h-3 w-3 text-sea-300" />
                {nt.card.featured}
              </span>
            )}
            <button
              type="button"
              onClick={() => onBookmark(partner)}
              aria-label="Save partner"
              className={`flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border backdrop-blur-md transition-all ${
                bookmarked
                  ? "border-sea-300 bg-sea-500 text-white"
                  : "border-white/20 bg-ark-950/40 text-white/80 hover:bg-ark-950/70 hover:text-white"
              }`}
            >
              <Bookmark
                className={`h-3.5 w-3.5 ${bookmarked ? "fill-current" : ""}`}
              />
            </button>
          </div>
        </div>

        {/* Bottom-end accreditation pill on cover */}
        <div className="absolute bottom-4 end-5">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-ark-950/60 px-3 py-1 text-[10px] font-semibold text-sea-200 backdrop-blur-md">
            <BadgeCheck className="h-3.5 w-3.5 text-sea-300" />
            {partner.verifiedBadge || "ArkMed Verified"}
          </span>
        </div>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col px-6 pb-6">
        {/* Avatar + Follow row */}
        <div className="flex items-start justify-between gap-3">
          <Link href={profileHref} className="relative z-10 -mt-8 block">
            <PartnerAvatar partner={partner} size="md" />
            <span
              title="Verified ArkMed Partner"
              className="absolute -bottom-1 -end-1 flex h-5 w-5 items-center justify-center rounded-full border-2 border-white bg-sea-500 text-white shadow-xs"
            >
              <Check className="h-3 w-3 stroke-[3]" />
            </span>
          </Link>

          <div className="flex items-center gap-2 pt-3">
            <button
              type="button"
              onClick={() => onFollow(partner)}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold transition-all ${
                followed
                  ? "border border-sea-300 bg-sea-50 text-sea-700"
                  : "bg-ark-950 text-white hover:bg-ark-800"
              }`}
            >
              {followed ? (
                <>
                  <UserCheck className="h-3.5 w-3.5" />
                  {nt.card.following}
                </>
              ) : (
                <>
                  <UserPlus className="h-3.5 w-3.5" />
                  {nt.card.follow}
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => onToggleCompare(partner.id)}
              title="Compare side-by-side"
              className={`flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border text-xs transition-all ${
                compared
                  ? "border-sea-500 bg-sea-500 text-white shadow-sm"
                  : "border-slate-200 bg-slate-50 text-slate-500 hover:border-sea-300 hover:text-ark-900"
              }`}
            >
              <Scale className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Name & Title + Linktree Handle */}
        <div className="mt-4">
          <Link
            href={profileHref}
            className="block text-start text-lg font-extrabold leading-snug text-ark-900 transition-colors hover:text-sea-600"
          >
            {partner.name}
          </Link>
          <p className="mt-0.5 text-xs font-semibold text-sea-600">
            {partner.title}
          </p>
          <Link
            href={profileHref}
            className="mt-1.5 inline-flex items-center gap-1 rounded-full bg-slate-100/90 px-2.5 py-0.5 font-mono text-[10px] font-bold text-slate-500 transition-colors hover:bg-sea-50 hover:text-sea-700"
          >
            <Link2 className="h-3 w-3 text-sea-600" />
            /network/{partner.slug}
          </Link>
        </div>

        {/* Location + Experience + Rating */}
        <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-slate-500">
          <span className="inline-flex items-center gap-1 font-medium text-slate-700">
            <span>{flag}</span>
            {partner.city}, {partner.country}
          </span>
          <span className="inline-flex items-center gap-1">
            <Award className="h-3.5 w-3.5 text-sea-500" />
            {isSupply && sp.establishmentYear
              ? `Est. ${sp.establishmentYear}`
              : `${partner.experienceYears}+ ${nt.card.yrs}`}
          </span>
          {partner.bedsCount ? (
            <span className="inline-flex items-center gap-1">
              <Hospital className="h-3.5 w-3.5 text-sea-500" />
              {partner.bedsCount} {nt.card.beds}
            </span>
          ) : partner.specialistsCount ? (
            <span className="inline-flex items-center gap-1">
              <Users className="h-3.5 w-3.5 text-sea-500" />
              {partner.specialistsCount} {nt.card.specialists}
            </span>
          ) : null}
        </div>

        {/* Rating + Consultation pill */}
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-slate-100 bg-slate-50/80 px-3 py-2">
          <Link
            href={`${profileHref}#reviews`}
            className="flex items-center gap-1.5 text-xs font-bold text-ark-900 hover:text-sea-700"
          >
            <StarRow rating={avg} />
            <span>{avg.toFixed(1)}</span>
            <span className="font-normal text-slate-500">
              ({count} {count === 1 ? nt.card.review : nt.card.reviews})
            </span>
          </Link>

          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-sea-700">
            <Clock className="h-3 w-3" />
            {partner.responseTime || "~2 hrs"}
          </span>
        </div>

        {/* Bio snippet */}
        <p className="mt-3 line-clamp-2 text-xs leading-relaxed text-slate-600">
          {partner.bio}
        </p>

        {/* Expertise tags */}
        <div className="mt-3 flex flex-wrap gap-1.5">
          <span className="rounded-full bg-ark-900/5 px-2.5 py-0.5 text-[11px] font-semibold text-ark-800">
            {partner.specialty}
          </span>
          {(partner.expertise || []).slice(0, 2).map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-slate-200/80 bg-white px-2.5 py-0.5 text-[11px] font-medium text-slate-600"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Gallery preview strip if photos exist */}
        {partner.gallery && partner.gallery.length > 0 && (
          <div className="mt-3 flex gap-1.5">
            {partner.gallery.slice(0, 3).map((img, i) => (
              <Link key={i} href={profileHref}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={img}
                  alt={`${partner.name} facility ${i + 1}`}
                  className="h-12 w-16 rounded-xl border border-slate-200 object-cover transition-transform hover:scale-105"
                />
              </Link>
            ))}
          </div>
        )}

        {/* Social engagement bar */}
        <div className="mt-auto pt-4">
          <div className="flex items-center justify-between border-t border-slate-100 pt-3 text-xs text-slate-500">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => onLike(partner)}
                className={`inline-flex cursor-pointer items-center gap-1 font-semibold transition-colors ${
                  liked
                    ? "text-rose-500"
                    : "text-slate-500 hover:text-rose-500"
                }`}
              >
                <Heart className={`h-4 w-4 ${liked ? "fill-current" : ""}`} />
                <span>{partner.likes || 0}</span>
              </button>

              <Link
                href={`${profileHref}#reviews`}
                className="inline-flex items-center gap-1 font-semibold text-slate-500 transition-colors hover:text-ark-900"
              >
                <MessageSquare className="h-4 w-4" />
                <span>{count}</span>
              </Link>

              <span className="inline-flex items-center gap-1 font-medium text-slate-400">
                <Users className="h-3.5 w-3.5" />
                {partner.followers || 0}
              </span>
            </div>

            <button
              type="button"
              onClick={() => onShare(partner)}
              className="inline-flex cursor-pointer items-center gap-1 text-slate-400 transition-colors hover:text-sea-600"
            >
              <Share2 className="h-3.5 w-3.5" />
              <span>{nt.card.share}</span>
            </button>
          </div>

          {/* Primary actions */}
          <div className="mt-3 grid grid-cols-2 gap-2">
            <Link
              href={profileHref}
              className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-ark-900 transition-colors hover:border-sea-300 hover:bg-sea-50"
            >
              {nt.card.profileReviews}
            </Link>
            <button
              type="button"
              onClick={() => onConsult(partner)}
              className="inline-flex cursor-pointer items-center justify-center gap-1 rounded-xl bg-sea-600 px-3 py-2 text-xs font-bold text-white shadow-sm transition-colors hover:bg-sea-500"
            >
              <span>{isSupply ? "Contact" : nt.card.consult}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

/* -------------------------------------------------------------------------- */
/*  Side-by-Side Comparison Modal                                              */
/* -------------------------------------------------------------------------- */

function CompareModal({ partners, nt, onClose, onRemove }) {
  if (!partners || partners.length === 0) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-ark-950/75 p-4 backdrop-blur-md"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96 }}
        onClick={(e) => e.stopPropagation()}
        className="max-h-[90vh] w-full max-w-5xl overflow-y-auto rounded-[2rem] border border-sea-200/50 bg-white p-6 shadow-2xl sm:p-8"
      >
        <div className="flex items-center justify-between gap-4 border-b border-slate-200 pb-4">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-sea-600">
              <Scale className="h-3.5 w-3.5" />
              {nt.compare.eyebrow}
            </span>
            <h2 className="mt-1 text-xl font-extrabold text-ark-900">
              {nt.compare.title} ({partners.length}/3)
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-slate-200 text-slate-500 hover:bg-slate-100"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {partners.map((p) => {
            const { avg, count } = getPartnerRating(p);
            const meta = TYPE_META[p.type] || TYPE_META.doctor;
            return (
              <div
                key={p.id}
                className="relative flex flex-col rounded-3xl border border-slate-200 bg-slate-50/70 p-5"
              >
                <button
                  type="button"
                  onClick={() => onRemove(p.id)}
                  aria-label="Remove from comparison"
                  className="absolute right-3 top-3 flex h-7 w-7 cursor-pointer items-center justify-center rounded-full bg-white text-slate-400 shadow-xs hover:text-rose-500"
                >
                  <X className="h-3.5 w-3.5" />
                </button>

                <div className="flex items-center gap-3">
                  <PartnerAvatar partner={p} size="sm" />
                  <div className="min-w-0">
                    <span
                      className={`inline-block rounded-full border px-2 py-0.5 text-[10px] font-bold ${meta.lightPill}`}
                    >
                      {nt.typeLabels[p.type] || meta.label}
                    </span>
                    <h3 className="mt-1 truncate text-sm font-extrabold text-ark-900">
                      {p.name}
                    </h3>
                  </div>
                </div>

                <dl className="mt-4 space-y-3 text-xs">
                  <div className="flex justify-between border-b border-slate-200/70 pb-2">
                    <dt className="text-slate-500">{nt.compare.rating}</dt>
                    <dd className="font-bold text-ark-900">
                      ★ {avg.toFixed(1)} ({count})
                    </dd>
                  </div>
                  <div className="flex justify-between border-b border-slate-200/70 pb-2">
                    <dt className="text-slate-500">{nt.compare.location}</dt>
                    <dd className="font-semibold text-ark-900">
                      {getCountryFlag(p.country)} {p.city}, {p.country}
                    </dd>
                  </div>
                  <div className="flex justify-between border-b border-slate-200/70 pb-2">
                    <dt className="text-slate-500">{nt.compare.specialty}</dt>
                    <dd className="text-end font-semibold text-ark-900">
                      {p.specialty}
                    </dd>
                  </div>
                  <div className="flex justify-between border-b border-slate-200/70 pb-2">
                    <dt className="text-slate-500">{nt.compare.experience}</dt>
                    <dd className="font-bold text-sea-700">
                      {p.experienceYears}+ {nt.compare.years}
                    </dd>
                  </div>
                  <div className="flex justify-between border-b border-slate-200/70 pb-2">
                    <dt className="text-slate-500">{nt.compare.verification}</dt>
                    <dd className="font-semibold text-ark-900">
                      {p.verifiedBadge}
                    </dd>
                  </div>
                  <div className="flex justify-between border-b border-slate-200/70 pb-2">
                    <dt className="text-slate-500">{nt.compare.consultation}</dt>
                    <dd className="font-semibold text-sea-700">
                      {p.consultationFee}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-slate-500">{nt.compare.languages}</dt>
                    <dd className="mt-1 flex flex-wrap gap-1">
                      {(p.languages || []).map((l) => (
                        <span
                          key={l}
                          className="rounded-full bg-white px-2 py-0.5 text-[10px] font-semibold text-slate-700"
                        >
                          {l}
                        </span>
                      ))}
                    </dd>
                  </div>
                </dl>

                <Link
                  href={`/network/${p.slug}`}
                  onClick={onClose}
                  className="mt-5 inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-ark-950 py-2.5 text-xs font-bold text-white transition-colors hover:bg-sea-600"
                >
                  {nt.compare.openProfile}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            );
          })}
        </div>
      </motion.div>
    </motion.div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Partner Application Modal (Doctor / Clinic / Hospital)                     */
/* -------------------------------------------------------------------------- */

function ApplicationModal({ nt, pt, lang, onClose }) {
  const sc = getSupplyCompanyT(lang);
  const [type, setType] = useState("doctor");
  const [name, setName] = useState("");
  const [customSlug, setCustomSlug] = useState("");
  const [title, setTitle] = useState("");
  const [specialty, setSpecialty] = useState(SPECIALTIES[0]);
  const [expertiseInput, setExpertiseInput] = useState("");
  const [expertise, setExpertise] = useState([]);
  const [experienceYears, setExperienceYears] = useState("10");
  const [bedsCount, setBedsCount] = useState("");
  const [specialistsCount, setSpecialistsCount] = useState("");
  const [country, setCountry] = useState("Azerbaijan");
  const [city, setCity] = useState("Baku");
  const [address, setAddress] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [phone, setPhone] = useState("");
  const [website, setWebsite] = useState("");
  const [accreditation, setAccreditation] = useState("");
  const [licenseNumber, setLicenseNumber] = useState("");
  const [consultationFee, setConsultationFee] = useState("Free 1st Review");
  const [languages, setLanguages] = useState(["English", "Azerbaijani"]);
  const [bio, setBio] = useState("");
  const [avatar, setAvatar] = useState("");
  const [coverImage, setCoverImage] = useState("");
  const [gallery, setGallery] = useState([]);
  const [supply, setSupply] = useState({
    establishmentYear: "",
    contactPerson: "",
    activityFields: [],
    activityOther: "",
    productCategories: [],
    productCategoryOther: "",
    businessRoles: [],
    representsInternationalBrands: false,
    internationalBrands: "",
    certifications: [],
    certificationsOther: "",
    registrationDocs: [],
    operatingCountries: "",
    hasExportExperience: false,
    exportExperienceDetails: "",
    internationalDistribution: false,
    installationSupport: false,
    maintenanceTraining: false,
    hasProductCatalog: false,
    targetCooperationCountries: "",
    companyPresentation: null,
    productCatalogDoc: null,
    certificateDocs: [],
    expectations: "",
    socialLinks: "",
  });
  const [privacyAccepted, setPrivacyAccepted] = useState(false);
  const [agreementSignature, setAgreementSignature] = useState("");
  const [uploading, setUploading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [uploadError, setUploadError] = useState("");
  const [submittedApp, setSubmittedApp] = useState(null);

  const avatarInputRef = useRef(null);
  const coverInputRef = useRef(null);
  const galleryInputRef = useRef(null);

  const effectiveSlug = customSlug || (name ? slugifyHandle(name) : "draft");

  const toggleLanguage = (lang) => {
    setLanguages((prev) =>
      prev.includes(lang) ? prev.filter((l) => l !== lang) : [...prev, lang]
    );
  };

  const addExpertiseTag = () => {
    const clean = expertiseInput.trim();
    if (!clean) return;
    if (!expertise.includes(clean)) {
      setExpertise((prev) => [...prev, clean]);
    }
    setExpertiseInput("");
  };

  const handleSinglePhoto = async (e, setter, kind) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setUploadError("");
    try {
      const savedUrl = await uploadPartnerImage(file, effectiveSlug, kind);
      setter(savedUrl);
    } catch (err) {
      setUploadError(err.message || "Could not upload image.");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  const handleGalleryPhotos = async (e) => {
    const files = Array.from(e.target.files || []).slice(0, 4 - gallery.length);
    if (files.length === 0) return;
    setUploading(true);
    setUploadError("");
    try {
      const uploadedUrls = await Promise.all(
        files.map((f, idx) =>
          uploadPartnerImage(f, effectiveSlug, `gallery-${gallery.length + idx + 1}`)
        )
      );
      setGallery((prev) => [...prev, ...uploadedUrls].slice(0, 4));
    } catch (err) {
      setUploadError(err.message || "Could not upload gallery image.");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !phone.trim() || submitting) return;
    if (password.length < 6) {
      setUploadError(pt.applyExtra.errPwdShort);
      return;
    }
    if (password !== confirmPassword) {
      setUploadError(pt.applyExtra.errPwdMismatch);
      return;
    }
    if (!privacyAccepted) {
      setUploadError(pt.applyExtra.errPrivacy);
      return;
    }
    if (!agreementSignature.trim()) {
      setUploadError(pt.applyExtra.errSignature);
      return;
    }

    setSubmitting(true);
    setUploadError("");
    try {
      const isSupply = type === "supply_company";
      const allActivities = isSupply
        ? [
            ...(supply.activityFields || []).filter((x) => x !== "Other"),
            ...(supply.activityFields?.includes("Other") &&
            supply.activityOther?.trim()
              ? [supply.activityOther.trim()]
              : []),
          ]
        : [];
      const allCategories = isSupply
        ? [
            ...(supply.productCategories || []).filter((x) => x !== "Other"),
            ...(supply.productCategories?.includes("Other") &&
            supply.productCategoryOther?.trim()
              ? [supply.productCategoryOther.trim()]
              : []),
          ]
        : [];
      const allCerts = isSupply
        ? [
            ...(supply.certifications || []),
            ...(supply.certificationsOther?.trim()
              ? [supply.certificationsOther.trim()]
              : []),
          ]
        : [];
      const estYearNum = Number(supply.establishmentYear);
      const computedSupplyYears =
        isSupply && estYearNum >= 1900 && estYearNum <= 2026
          ? Math.max(1, 2026 - estYearNum)
          : Number(experienceYears) || 5;

      const created = await submitPartnerApplication({
        type,
        name,
        slug: customSlug || slugifyHandle(name),
        title: isSupply
          ? allActivities.slice(0, 2).join(" · ") || sc.categoryShort
          : title,
        specialty: isSupply
          ? allCategories[0] || sc.categoryShort
          : specialty,
        expertise: isSupply
          ? allCategories.length > 0
            ? allCategories
            : [sc.categoryShort]
          : expertise.length > 0
          ? expertise
          : [specialty],
        experienceYears: isSupply ? computedSupplyYears : experienceYears,
        bedsCount: type === "hospital" ? bedsCount : undefined,
        specialistsCount:
          type === "clinic" || type === "hospital"
            ? specialistsCount
            : undefined,
        country,
        city,
        address,
        email,
        password,
        phone,
        website,
        accreditation: isSupply
          ? allCerts.join(", ") || "Medical Supply Partner Applicant"
          : accreditation,
        licenseNumber,
        consultationFee: isSupply ? "B2B Partnership" : consultationFee,
        languages,
        bio:
          bio.trim() ||
          (isSupply
            ? `${name.trim()} — ${
                allActivities.join(", ") || sc.categoryFullName
              } based in ${city}, ${country}.`
            : ""),
        avatar,
        coverImage,
        gallery,
        supplyProfile: isSupply
          ? {
              ...supply,
              activityFields: allActivities,
              productCategories: allCategories,
              certifications: allCerts,
            }
          : {},
        privacyAccepted,
        agreementSignature: agreementSignature.trim(),
      });
      setSubmittedApp(created);
    } catch (err) {
      setUploadError(err.message || "Could not submit application.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-ark-950/75 p-3 backdrop-blur-md sm:p-6"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 24 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 16 }}
        transition={{ duration: 0.3, ease: EASE }}
        onClick={(e) => e.stopPropagation()}
        className="relative flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-[2rem] border border-sea-200/50 bg-white shadow-2xl"
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-slate-200 bg-gradient-to-r from-ark-950 via-ark-900 to-sea-900 px-6 py-5 text-white">
          <div>
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-sea-300">
              <Sparkles className="h-3.5 w-3.5" />
              {type === "supply_company" ? sc.categoryFullName : nt.apply.eyebrow}
            </span>
            <h2 className="mt-0.5 text-lg font-extrabold sm:text-xl">
              {type === "supply_company" ? sc.formTitle : nt.apply.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close application form"
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition-colors hover:bg-white/20"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 sm:p-7">
          {submittedApp ? (
            <div className="py-8 text-center">
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 320, damping: 20 }}
                className="mx-auto flex h-16 w-16 items-center justify-center rounded-3xl bg-sea-100 text-sea-600"
              >
                <CheckCircle2 className="h-9 w-9" />
              </motion.span>
              <h3 className="mt-5 text-2xl font-extrabold text-ark-900">
                {nt.apply.submittedTitle}
              </h3>
              <p className="mx-auto mt-2 max-w-md text-sm text-slate-600">
                {nt.apply.submittedThank}{" "}
                <span className="font-bold text-ark-900">
                  {submittedApp.name}
                </span>
                . {nt.apply.submittedBody1}{" "}
                <span className="rounded bg-slate-100 px-2 py-0.5 font-mono text-xs font-bold text-ark-900">
                  {submittedApp.id}
                </span>{" "}
                {nt.apply.submittedBody2}
              </p>

              <div className="mx-auto mt-4 inline-flex items-center gap-2 rounded-full border border-sea-200 bg-sea-50 px-4 py-2 font-mono text-xs font-bold text-sea-800">
                <Link2 className="h-3.5 w-3.5" />
                arkmed.az/network/{submittedApp.slug}
              </div>

              <div className="mx-auto mt-4 max-w-md rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4 text-start text-xs text-emerald-950">
                <p className="flex items-center gap-1.5 font-extrabold text-emerald-900">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                  {sc.receiptTitle}
                </p>
                <p className="mt-1 leading-relaxed text-emerald-800">
                  {sc.receiptAdminLine}
                </p>
                <p className="mt-1 leading-relaxed text-emerald-800">
                  {sc.receiptEmailLine}{" "}
                  <span className="font-mono font-bold text-emerald-950">
                    {submittedApp.email}
                  </span>
                </p>
              </div>

              <div className="mx-auto mt-3 max-w-md rounded-2xl border border-slate-200 bg-slate-50 p-4 text-start text-xs text-slate-600">
                <p className="flex items-center gap-1.5 font-extrabold text-ark-900">
                  <KeyRound className="h-3.5 w-3.5 text-sea-600" />
                  {pt.applyExtra.submittedPortalTitle}
                </p>
                <p className="mt-1 leading-relaxed">
                  {pt.applyExtra.submittedPortalPre}{" "}
                  <Link
                    href="/partner"
                    className="font-bold text-sea-700 underline"
                  >
                    /partner
                  </Link>{" "}
                  {pt.applyExtra.submittedPortalMid}{" "}
                  <span className="font-mono font-bold text-ark-900">
                    {submittedApp.email}
                  </span>{" "}
                  {pt.applyExtra.submittedPortalPost}
                </p>
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                <Link
                  href="/partner"
                  className="inline-flex items-center gap-1.5 rounded-full border border-sea-300 bg-sea-50 px-5 py-3 text-xs font-bold text-sea-800 transition-colors hover:bg-sea-100"
                >
                  <LogIn className="h-3.5 w-3.5" />
                  {pt.common.partnerPortal}
                </Link>
                <button
                  type="button"
                  onClick={onClose}
                  className="cursor-pointer rounded-full bg-ark-950 px-7 py-3 text-xs font-bold text-white shadow-lg shadow-ark-950/20 transition-colors hover:bg-sea-600"
                >
                  {nt.apply.backToNetwork}
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Step 1: Entity Type (4 Categories) */}
              <div>
                <label className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                  {nt.apply.step1}
                </label>
                <div className="mt-2.5 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                  {[
                    {
                      id: "doctor",
                      label: nt.apply.catDoctor,
                      sub: nt.apply.catDoctorSub,
                      icon: Stethoscope,
                    },
                    {
                      id: "clinic",
                      label: nt.apply.catClinic,
                      sub: nt.apply.catClinicSub,
                      icon: Building2,
                    },
                    {
                      id: "hospital",
                      label: nt.apply.catHospital,
                      sub: nt.apply.catHospitalSub,
                      icon: Hospital,
                    },
                    {
                      id: "supply_company",
                      label: sc.categoryShort,
                      sub: sc.categorySub,
                      icon: Package,
                    },
                  ].map((opt) => {
                    const Icon = opt.icon;
                    const active = type === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setType(opt.id)}
                        className={`flex cursor-pointer flex-col items-start rounded-2xl border p-3.5 text-start transition-all ${
                          active
                            ? "border-sea-500 bg-sea-50/80 ring-1 ring-sea-500"
                            : "border-slate-200 bg-white hover:border-sea-300"
                        }`}
                      >
                        <span
                          className={`flex h-9 w-9 items-center justify-center rounded-xl ${
                            active
                              ? "bg-ark-950 text-sea-300"
                              : "bg-slate-100 text-slate-500"
                          }`}
                        >
                          <Icon className="h-4 w-4" />
                        </span>
                        <span className="mt-2.5 text-xs font-extrabold text-ark-900">
                          {opt.label}
                        </span>
                        <span className="text-[10.5px] leading-snug text-slate-500">
                          {opt.sub}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {type === "supply_company" ? (
                <SupplyCompanyApplicationFields
                  sc={sc}
                  pt={pt}
                  name={name}
                  setName={setName}
                  customSlug={customSlug}
                  setCustomSlug={setCustomSlug}
                  country={country}
                  setCountry={setCountry}
                  city={city}
                  setCity={setCity}
                  website={website}
                  setWebsite={setWebsite}
                  email={email}
                  setEmail={setEmail}
                  phone={phone}
                  setPhone={setPhone}
                  password={password}
                  setPassword={setPassword}
                  confirmPassword={confirmPassword}
                  setConfirmPassword={setConfirmPassword}
                  showPassword={showPassword}
                  setShowPassword={setShowPassword}
                  bio={bio}
                  setBio={setBio}
                  avatar={avatar}
                  setAvatar={setAvatar}
                  supply={supply}
                  setSupply={setSupply}
                  uploading={uploading}
                  setUploading={setUploading}
                  setUploadError={setUploadError}
                />
              ) : (
                <>
              {/* Step 2: Identity & Expertise */}
              <div className="space-y-4 rounded-3xl border border-slate-200/80 bg-slate-50/60 p-5">
                <p className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                  {nt.apply.step2}
                </p>

                <div className="grid gap-3.5 sm:grid-cols-2">
                  <div>
                    <label className="text-[11px] font-bold text-slate-600">
                      {type === "doctor"
                        ? nt.apply.doctorName
                        : type === "hospital"
                        ? nt.apply.hospitalName
                        : nt.apply.clinicName}
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={
                        type === "doctor"
                          ? "Dr. Kamran Hasanov, MD"
                          : "Baku Modern Medical Center"
                      }
                      className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs text-ark-900 outline-none focus:border-sea-500"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-bold text-slate-600">
                      {type === "doctor"
                        ? nt.apply.roleTitle
                        : nt.apply.headlineTagline}
                    </label>
                    <input
                      type="text"
                      required
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      placeholder={
                        type === "doctor"
                          ? "Senior Cardiovascular Surgeon"
                          : "JCI-Accredited Multi-Specialty Hospital"
                      }
                      className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs text-ark-900 outline-none focus:border-sea-500"
                    />
                  </div>
                </div>

                {/* Custom Linktree URL handle */}
                <div>
                  <label className="text-[11px] font-bold text-slate-600">
                    {pt.applyExtra.urlHandleLabel}
                  </label>
                  <div
                    dir="ltr"
                    className="mt-1 flex items-center overflow-hidden rounded-xl border border-slate-200 bg-white focus-within:border-sea-500"
                  >
                    <span className="border-r border-slate-200 bg-slate-50 px-3 py-2.5 font-mono text-[11px] font-semibold text-slate-500">
                      arkmed.az/network/
                    </span>
                    <input
                      type="text"
                      value={customSlug}
                      onChange={(e) =>
                        setCustomSlug(
                          e.target.value
                            .toLowerCase()
                            .replace(/[^a-z0-9-]/g, "")
                        )
                      }
                      placeholder={
                        name ? slugifyHandle(name) : "cavidanbayramli"
                      }
                      className="min-w-0 flex-1 px-3 py-2.5 font-mono text-xs font-bold text-ark-900 outline-none"
                    />
                  </div>
                </div>

                <div className="grid gap-3.5 sm:grid-cols-3">
                  <div className="sm:col-span-2">
                    <label className="text-[11px] font-bold text-slate-600">
                      {nt.apply.primarySpecialty}
                    </label>
                    <select
                      value={specialty}
                      onChange={(e) => setSpecialty(e.target.value)}
                      className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs text-ark-900 outline-none focus:border-sea-500"
                    >
                      {SPECIALTIES.map((sp) => (
                        <option key={sp} value={sp}>
                          {sp}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="text-[11px] font-bold text-slate-600">
                      {nt.apply.yearsExp}
                    </label>
                    <input
                      type="number"
                      min="1"
                      max="100"
                      required
                      value={experienceYears}
                      onChange={(e) => setExperienceYears(e.target.value)}
                      className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs text-ark-900 outline-none focus:border-sea-500"
                    />
                  </div>
                </div>

                {type !== "doctor" && (
                  <div className="grid gap-3.5 sm:grid-cols-2">
                    <div>
                      <label className="text-[11px] font-bold text-slate-600">
                        {nt.apply.specialistsCount}
                      </label>
                      <input
                        type="number"
                        min="1"
                        value={specialistsCount}
                        onChange={(e) => setSpecialistsCount(e.target.value)}
                        placeholder="25"
                        className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs text-ark-900 outline-none focus:border-sea-500"
                      />
                    </div>
                    {type === "hospital" && (
                      <div>
                        <label className="text-[11px] font-bold text-slate-600">
                          {nt.apply.bedsCount}
                        </label>
                        <input
                          type="number"
                          min="1"
                          value={bedsCount}
                          onChange={(e) => setBedsCount(e.target.value)}
                          placeholder="180"
                          className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs text-ark-900 outline-none focus:border-sea-500"
                        />
                      </div>
                    )}
                  </div>
                )}

                {/* Specific procedures / expertise tags */}
                <div>
                  <label className="text-[11px] font-bold text-slate-600">
                    {nt.apply.keyProcedures}
                  </label>
                  <div className="mt-1 flex gap-2">
                    <input
                      type="text"
                      value={expertiseInput}
                      onChange={(e) => setExpertiseInput(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          e.preventDefault();
                          addExpertiseTag();
                        }
                      }}
                      placeholder="Robotic Knee Replacement, All-on-4 Implants"
                      className="flex-1 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs text-ark-900 outline-none focus:border-sea-500"
                    />
                    <button
                      type="button"
                      onClick={addExpertiseTag}
                      className="inline-flex cursor-pointer items-center gap-1 rounded-xl bg-ark-950 px-3.5 py-2 text-xs font-bold text-white hover:bg-sea-600"
                    >
                      <Plus className="h-3.5 w-3.5" />
                      {nt.apply.addBtn}
                    </button>
                  </div>
                  {expertise.length > 0 && (
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {expertise.map((tag) => (
                        <span
                          key={tag}
                          className="inline-flex items-center gap-1 rounded-full border border-sea-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-ark-800"
                        >
                          {tag}
                          <button
                            type="button"
                            onClick={() =>
                              setExpertise((prev) =>
                                prev.filter((item) => item !== tag)
                              )
                            }
                            className="cursor-pointer text-slate-400 hover:text-rose-500"
                          >
                            <X className="h-3 w-3" />
                          </button>
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <div className="grid gap-3.5 sm:grid-cols-3">
                  <div>
                    <label className="text-[11px] font-bold text-slate-600">
                      {nt.apply.accreditations}
                    </label>
                    <input
                      type="text"
                      value={accreditation}
                      onChange={(e) => setAccreditation(e.target.value)}
                      placeholder="JCI, ISO 9001, ESC"
                      className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs outline-none focus:border-sea-500"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-bold text-slate-600">
                      {nt.apply.licenseNum}
                    </label>
                    <input
                      type="text"
                      value={licenseNumber}
                      onChange={(e) => setLicenseNumber(e.target.value)}
                      placeholder="AZ-MED-20491"
                      className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs outline-none focus:border-sea-500"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-bold text-slate-600">
                      {nt.apply.firstConsult}
                    </label>
                    <input
                      type="text"
                      value={consultationFee}
                      onChange={(e) => setConsultationFee(e.target.value)}
                      placeholder="Free 1st Review"
                      className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs outline-none focus:border-sea-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-[11px] font-bold text-slate-600">
                    {nt.apply.languagesSpoken}
                  </label>
                  <div className="mt-1.5 flex flex-wrap gap-1.5">
                    {LANGUAGE_OPTIONS.map((lang) => {
                      const on = languages.includes(lang);
                      return (
                        <button
                          key={lang}
                          type="button"
                          onClick={() => toggleLanguage(lang)}
                          className={`cursor-pointer rounded-full border px-3 py-1 text-[11px] font-semibold transition-all ${
                            on
                              ? "border-ark-950 bg-ark-950 text-white"
                              : "border-slate-200 bg-white text-slate-600 hover:border-sea-300"
                          }`}
                        >
                          {lang}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label className="text-[11px] font-bold text-slate-600">
                    {nt.apply.bioLabel}
                  </label>
                  <textarea
                    rows={3}
                    required
                    value={bio}
                    onChange={(e) => setBio(e.target.value)}
                    placeholder={nt.apply.bioPlaceholder}
                    className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs text-ark-900 outline-none focus:border-sea-500"
                  />
                </div>
              </div>

              {/* Step 3: Contact & Location */}
              <div className="space-y-4 rounded-3xl border border-slate-200/80 bg-slate-50/60 p-5">
                <p className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                  {nt.apply.step3}
                </p>

                <div className="grid gap-3.5 sm:grid-cols-2">
                  <div>
                    <label className="text-[11px] font-bold text-slate-600">
                      {nt.apply.emailLabel}{" "}
                      <span className="font-semibold text-sea-600">
                        {pt.applyExtra.portalLoginTag}
                      </span>
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="doctor@clinic.az"
                      className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs outline-none focus:border-sea-500"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-bold text-slate-600">
                      {nt.apply.phoneLabel}
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+994 50 000 00 00"
                      className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs outline-none focus:border-sea-500"
                    />
                  </div>
                </div>

                {/* Partner Portal Account Password */}
                <div className="rounded-2xl border border-sea-200/80 bg-white p-4">
                  <div className="flex items-center justify-between gap-2">
                    <p className="flex items-center gap-1.5 text-xs font-extrabold text-ark-900">
                      <Lock className="h-3.5 w-3.5 text-sea-600" />
                      {pt.applyExtra.portalCredsTitle}
                    </p>
                    <span className="rounded-full bg-sea-50 px-2.5 py-0.5 text-[10px] font-bold text-sea-700">
                      {pt.applyExtra.portalCredsBadge}
                    </span>
                  </div>
                  <p className="mt-1 text-[11px] text-slate-500">
                    {pt.applyExtra.portalCredsSub}
                  </p>
                  <div className="mt-3 grid gap-3 sm:grid-cols-2">
                    <div>
                      <label className="text-[11px] font-bold text-slate-600">
                        {pt.applyExtra.passwordLabel}
                      </label>
                      <div className="relative mt-1">
                        <input
                          type={showPassword ? "text" : "password"}
                          required
                          minLength={6}
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          placeholder={pt.applyExtra.passwordPh}
                          className="w-full rounded-xl border border-slate-200 bg-slate-50/70 py-2.5 pe-9 ps-3.5 text-xs text-ark-900 outline-none focus:border-sea-500 focus:bg-white"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword((v) => !v)}
                          aria-label="Toggle password visibility"
                          className="absolute end-2.5 top-1/2 -translate-y-1/2 cursor-pointer text-slate-400 hover:text-ark-900"
                        >
                          {showPassword ? (
                            <EyeOff className="h-3.5 w-3.5" />
                          ) : (
                            <Eye className="h-3.5 w-3.5" />
                          )}
                        </button>
                      </div>
                    </div>
                    <div>
                      <label className="text-[11px] font-bold text-slate-600">
                        {pt.applyExtra.confirmPasswordLabel}
                      </label>
                      <input
                        type={showPassword ? "text" : "password"}
                        required
                        minLength={6}
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        placeholder={pt.applyExtra.confirmPasswordPh}
                        className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-xs text-ark-900 outline-none focus:border-sea-500 focus:bg-white"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid gap-3.5 sm:grid-cols-3">
                  <div>
                    <label className="text-[11px] font-bold text-slate-600">
                      {nt.apply.countryLabel}
                    </label>
                    <select
                      value={country}
                      onChange={(e) => setCountry(e.target.value)}
                      className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs outline-none focus:border-sea-500"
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
                      {nt.apply.cityLabel}
                    </label>
                    <input
                      type="text"
                      required
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="Baku"
                      className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs outline-none focus:border-sea-500"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-bold text-slate-600">
                      {nt.apply.websiteLabel}
                    </label>
                    <input
                      type="url"
                      value={website}
                      onChange={(e) => setWebsite(e.target.value)}
                      placeholder="https://clinic.az"
                      className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs outline-none focus:border-sea-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-[11px] font-bold text-slate-600">
                    {nt.apply.addressLabel}
                  </label>
                  <input
                    type="text"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder={nt.apply.addressLabel}
                    className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs outline-none focus:border-sea-500"
                  />
                </div>
              </div>

              {/* Step 4: Photos Upload */}
              <div className="space-y-4 rounded-3xl border border-slate-200/80 bg-slate-50/60 p-5">
                <p className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                  {nt.apply.step4}
                </p>

                <div className="grid gap-4 sm:grid-cols-2">
                  {/* Profile / Logo photo */}
                  <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-4">
                    <p className="text-xs font-bold text-ark-900">
                      {type === "doctor"
                        ? nt.apply.portraitPhoto
                        : nt.apply.logoPhoto}
                    </p>
                    <p className="mt-0.5 text-[11px] text-slate-400">
                      {nt.apply.autoOptimized}
                    </p>
                    <input
                      ref={avatarInputRef}
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleSinglePhoto(e, setAvatar, "avatar")}
                      className="hidden"
                    />
                    <div className="mt-3 flex items-center gap-3">
                      {avatar ? (
                        <div className="relative">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={avatar}
                            alt="Avatar preview"
                            className="h-14 w-14 rounded-2xl object-cover"
                          />
                          <button
                            type="button"
                            onClick={() => setAvatar("")}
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
                        className="cursor-pointer rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-bold text-ark-900 hover:border-sea-400 hover:bg-sea-50"
                      >
                        {avatar ? nt.apply.changePhoto : nt.apply.uploadPhoto}
                      </button>
                    </div>
                  </div>

                  {/* Cover banner */}
                  <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-4">
                    <p className="text-xs font-bold text-ark-900">
                      {nt.apply.coverPhoto}
                    </p>
                    <p className="mt-0.5 text-[11px] text-slate-400">
                      {nt.apply.coverSub}
                    </p>
                    <input
                      ref={coverInputRef}
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleSinglePhoto(e, setCoverImage, "cover")}
                      className="hidden"
                    />
                    <div className="mt-3 flex items-center gap-3">
                      {coverImage ? (
                        <div className="relative">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={coverImage}
                            alt="Cover preview"
                            className="h-14 w-24 rounded-xl object-cover"
                          />
                          <button
                            type="button"
                            onClick={() => setCoverImage("")}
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
                        className="cursor-pointer rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-bold text-ark-900 hover:border-sea-400 hover:bg-sea-50"
                      >
                        {coverImage ? nt.apply.changeCover : nt.apply.uploadCover}
                      </button>
                    </div>
                  </div>
                </div>

                {/* Gallery upload */}
                <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <p className="text-xs font-bold text-ark-900">
                        {nt.apply.galleryTitle}
                      </p>
                      <p className="text-[11px] text-slate-400">
                        {nt.apply.gallerySub}
                      </p>
                    </div>
                    <input
                      ref={galleryInputRef}
                      type="file"
                      accept="image/*"
                      multiple
                      onChange={handleGalleryPhotos}
                      className="hidden"
                    />
                    <button
                      type="button"
                      disabled={uploading || gallery.length >= 4}
                      onClick={() => galleryInputRef.current?.click()}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-sea-300 bg-sea-50 px-3.5 py-2 text-xs font-bold text-sea-800 hover:bg-sea-100 disabled:opacity-50"
                    >
                      <ImagePlus className="h-3.5 w-3.5" />
                      {nt.apply.addGallery} ({gallery.length}/4)
                    </button>
                  </div>

                  {gallery.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-2.5">
                      {gallery.map((src, i) => (
                        <div key={i} className="relative">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={src}
                            alt={`Gallery ${i + 1}`}
                            className="h-16 w-20 rounded-xl border border-slate-200 object-cover"
                          />
                          <button
                            type="button"
                            onClick={() =>
                              setGallery((prev) =>
                                prev.filter((_, idx) => idx !== i)
                              )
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
                </>
              )}

              {/* Step 5: Privacy Policy, Partner Agreement & Digital Signature */}
              <div className="space-y-4 rounded-3xl border border-sea-200/90 bg-gradient-to-br from-sea-50/60 via-white to-slate-50 p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-ark-900">
                    <FileText className="h-3.5 w-3.5 text-sea-600" />
                    {pt.applyExtra.step5Title}
                  </p>
                  <Link
                    href="/network/agreement"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-sea-300 bg-white px-3.5 py-1.5 text-[11px] font-bold text-sea-800 shadow-2xs transition-colors hover:border-sea-500 hover:bg-sea-50"
                  >
                    <FileText className="h-3.5 w-3.5 text-sea-600" />
                    {pt.applyExtra.openSampleDoc}
                    <ExternalLink className="h-3 w-3" />
                  </Link>
                </div>

                <p className="text-xs leading-relaxed text-slate-600">
                  {pt.applyExtra.step5Sub}
                </p>

                <label className="flex cursor-pointer items-start gap-3 rounded-2xl border border-slate-200 bg-white p-3.5 transition-colors hover:border-sea-400">
                  <input
                    type="checkbox"
                    required
                    checked={privacyAccepted}
                    onChange={(e) => setPrivacyAccepted(e.target.checked)}
                    className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer accent-sea-600"
                  />
                  <span className="text-xs leading-relaxed text-slate-700">
                    {pt.applyExtra.checkboxPre}{" "}
                    <Link
                      href="/network/agreement"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-bold text-sea-700 underline hover:text-ark-900"
                    >
                      {pt.applyExtra.checkboxLink}
                    </Link>{" "}
                    {pt.applyExtra.checkboxPost}
                  </span>
                </label>

                <div className="rounded-2xl border border-slate-200 bg-white p-4">
                  <label className="flex items-center gap-1.5 text-[11px] font-bold text-slate-600">
                    <PenTool className="h-3.5 w-3.5 text-sea-600" />
                    {pt.applyExtra.signatureLabel}
                  </label>
                  <input
                    type="text"
                    required
                    value={agreementSignature}
                    onChange={(e) => setAgreementSignature(e.target.value)}
                    placeholder={name || "Dr. Leyla Mammadova"}
                    className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-xs font-semibold text-ark-900 outline-none focus:border-sea-500 focus:bg-white"
                  />
                  {agreementSignature.trim() && (
                    <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-dashed border-sea-300 bg-sea-50/40 px-3.5 py-2">
                      <span className="font-serif text-base italic font-semibold text-ark-900">
                        {agreementSignature.trim()}
                      </span>
                      <span className="font-mono text-[10px] font-semibold text-sea-700">
                        {pt.applyExtra.signedElectronically} ·{" "}
                        {new Date().toISOString().slice(0, 10)}
                      </span>
                    </div>
                  )}
                </div>
              </div>

              {uploadError && (
                <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-semibold text-rose-700">
                  {uploadError}
                </div>
              )}

              {/* Submit bar */}
              <div className="flex flex-col items-center justify-between gap-3 border-t border-slate-200 pt-5 sm:flex-row">
                <p className="flex items-center gap-1.5 text-xs text-slate-500">
                  <ShieldCheck className="h-4 w-4 text-sea-600" />
                  {nt.apply.boardNote}
                </p>
                <button
                  type="submit"
                  disabled={uploading || submitting}
                  className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-ark-950 px-7 py-3 text-sm font-bold text-white shadow-xl shadow-ark-950/20 transition-all hover:bg-sea-600 disabled:opacity-60 sm:w-auto"
                >
                  <Send className="h-4 w-4" />
                  {type === "supply_company" ? sc.submitBtn : nt.apply.submitApp}
                </button>
              </div>
            </form>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Main ArkMed Network Page (/network)                                        */
/* -------------------------------------------------------------------------- */

export default function ArkMedNetworkPage() {
  const router = useRouter();
  const store = useNetworkStore();
  const [lang, setLang] = useAppLang();
  const nt = NETWORK_TRANSLATIONS[lang] || NETWORK_TRANSLATIONS.en;
  const pt = getPortalT(lang);

  const [query, setQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [specialtyFilter, setSpecialtyFilter] = useState("all");
  const [countryFilter, setCountryFilter] = useState("all");
  const [sortBy, setSortBy] = useState("featured");
  const [savedOnly, setSavedOnly] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const reqType = params.get("type");
    if (
      reqType &&
      ["doctor", "clinic", "hospital", "supply_company"].includes(reqType)
    ) {
      const raf = window.requestAnimationFrame(() => setTypeFilter(reqType));
      return () => window.cancelAnimationFrame(raf);
    }
  }, []);

  const [applyOpen, setApplyOpen] = useState(false);
  const [compareIds, setCompareIds] = useState([]);
  const [compareOpen, setCompareOpen] = useState(false);
  const [leaderboardOpen, setLeaderboardOpen] = useState(false);
  const [authModalState, setAuthModalState] = useState(null); // { warningMessage, initialTab }
  const [toast, setToast] = useState("");

  const customer = store.customer || null;

  const activePartners = useMemo(
    () => (store.partners || []).filter((p) => p.active !== false),
    [store.partners]
  );

  const stats = useMemo(() => {
    const doctors = activePartners.filter((p) => p.type === "doctor").length;
    const facilities = activePartners.filter((p) => p.type !== "doctor").length;
    const reviews = activePartners.reduce(
      (sum, p) => sum + (p.reviews?.length || 0),
      0
    );
    const countries = new Set(activePartners.map((p) => p.country)).size;
    return {
      total: activePartners.length,
      doctors,
      facilities,
      reviews,
      countries,
    };
  }, [activePartners]);

  const availableCountries = useMemo(
    () => Array.from(new Set(activePartners.map((p) => p.country))).sort(),
    [activePartners]
  );

  const availableSpecialties = useMemo(
    () => Array.from(new Set(activePartners.map((p) => p.specialty))).sort(),
    [activePartners]
  );

  const filteredPartners = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = activePartners.filter((p) => {
      if (typeFilter !== "all" && p.type !== typeFilter) return false;
      if (specialtyFilter !== "all" && p.specialty !== specialtyFilter)
        return false;
      if (countryFilter !== "all" && p.country !== countryFilter) return false;
      if (savedOnly && !store.userInteractions.bookmarkedIds.includes(p.id))
        return false;
      if (!q) return true;
      const haystack = [
        p.name,
        p.title,
        p.specialty,
        p.city,
        p.country,
        p.bio,
        p.accreditation,
        ...(p.expertise || []),
        ...(p.languages || []),
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });

    return [...list].sort((a, b) => {
      if (sortBy === "rating") {
        return getPartnerRating(b).avg - getPartnerRating(a).avg;
      }
      if (sortBy === "likes") {
        return (b.likes || 0) - (a.likes || 0);
      }
      if (sortBy === "followers") {
        return (b.followers || 0) - (a.followers || 0);
      }
      if (sortBy === "experience") {
        return (b.experienceYears || 0) - (a.experienceYears || 0);
      }
      if (sortBy === "newest") {
        return new Date(b.approvedAt || 0) - new Date(a.approvedAt || 0);
      }
      if (Boolean(b.featured) !== Boolean(a.featured)) {
        return b.featured ? 1 : -1;
      }
      return (b.likes || 0) - (a.likes || 0);
    });
  }, [
    activePartners,
    typeFilter,
    specialtyFilter,
    countryFilter,
    savedOnly,
    query,
    sortBy,
    store.userInteractions.bookmarkedIds,
  ]);

  const comparedPartners = useMemo(
    () => activePartners.filter((p) => compareIds.includes(p.id)),
    [activePartners, compareIds]
  );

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

  const handleFollow = async (partner) => {
    if (!requireCustomerAuth()) return;
    try {
      const res = await toggleFollowPartner(partner.id);
      if (res?.active) {
        showToast(
          `+${POINT_RULES.follow.points} ${pt.common.pts}! ${pt.toasts.following} ${partner.name}`
        );
      } else {
        showToast(
          `${pt.toasts.unfollowed} ${partner.name} (-${POINT_RULES.follow.points} ${pt.common.pts})`
        );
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

  const handleLike = async (partner) => {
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

  const handleBookmark = async (partner) => {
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

  const handleConsult = (partner) => {
    if (!requireCustomerAuth()) return;
    router.push(`/network/${partner.slug}#consult`);
  };

  const handleToggleCompare = (id) => {
    setCompareIds((prev) => {
      if (prev.includes(id)) return prev.filter((item) => item !== id);
      if (prev.length >= 3) {
        showToast(nt.compare.maxToast);
        return prev;
      }
      return [...prev, id];
    });
  };

  const handleShare = (partner) => {
    const base =
      typeof window !== "undefined"
        ? `${window.location.origin}${window.location.pathname.replace(/\/$/, "")}`
        : "";
    const url = base ? `${base}/${partner.slug}` : "";
    if (typeof navigator !== "undefined" && navigator.clipboard && url) {
      navigator.clipboard.writeText(url).catch(() => {});
    }
    showToast(`${nt.shareToast} /network/${partner.slug}`);
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans antialiased">
      {/* Top Sticky Glass Header */}
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/85 backdrop-blur-2xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-2.5 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-2.5">
            <Link
              href="/"
              className="group flex shrink-0 items-center gap-2 rounded-full pe-1 transition-opacity hover:opacity-90"
            >
              <Image
                src={logoMark}
                alt="ArkMED"
                width={700}
                height={477}
                className="h-8 w-auto"
              />
              <div className="hidden flex-col sm:flex">
                <span className="text-lg font-extrabold leading-none tracking-tight text-ark-900">
                  Ark<span className="text-sea-500">MED</span>
                </span>
                <span className="text-[8.5px] font-bold uppercase tracking-[0.16em] text-sea-600">
                  {nt.brandSub}
                </span>
              </div>
            </Link>

            <span className="hidden h-5 w-px bg-slate-200 md:block" />

            <Link
              href="/"
              className="hidden items-center gap-1 whitespace-nowrap rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-600 transition-colors hover:border-sea-300 hover:text-ark-900 md:inline-flex"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              {nt.mainSite}
            </Link>
          </div>

          {/* Center live search (desktop) */}
          <div className="relative hidden max-w-sm flex-1 lg:block">
            <Search className="pointer-events-none absolute start-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={nt.searchPlaceholder}
              className="w-full rounded-full border border-slate-200 bg-slate-100/70 py-2 pe-4 ps-10 text-xs text-ark-900 outline-none transition-all focus:border-sea-400 focus:bg-white focus:ring-2 focus:ring-sea-500/15"
            />
          </div>

          {/* Right actions: Language Bar + Leaderboard + Customer Account + Partner Login + Apply */}
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <LanguageSwitcher lang={lang} setLang={setLang} />

            <button
              type="button"
              onClick={() => setLeaderboardOpen(true)}
              title={pt.common.leaderboard}
              className="inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full border border-amber-200 bg-amber-50/90 px-3 py-2 text-xs font-bold text-amber-800 transition-colors hover:border-amber-300 hover:bg-amber-100"
            >
              <Trophy className="h-3.5 w-3.5 text-amber-600" />
              <span className="hidden xl:inline">{pt.common.leaderboard}</span>
            </button>

            {customer ? (
              <Link
                href="/account"
                className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-sea-300 bg-sea-50 px-3 py-1.5 text-xs font-extrabold text-ark-900 transition-colors hover:bg-sea-100"
              >
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-ark-950 text-[9px] font-black text-sea-300">
                  {getInitials(customer.name)}
                </span>
                <span className="hidden max-w-[90px] truncate sm:inline">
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
                className="inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full border border-sea-300 bg-sea-50 px-3.5 py-2 text-xs font-bold text-sea-800 transition-colors hover:bg-sea-100"
              >
                <User className="h-3.5 w-3.5 text-sea-600" />
                <span className="hidden sm:inline">{pt.common.myAccount}</span>
              </button>
            )}

            <Link
              href="/partner"
              className="hidden items-center gap-1.5 whitespace-nowrap rounded-full border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-ark-900 transition-colors hover:border-sea-400 hover:bg-sea-50 md:inline-flex"
            >
              <LogIn className="h-3.5 w-3.5 text-sea-600" />
              <span>{pt.common.partnerLogin}</span>
            </Link>

            <button
              type="button"
              onClick={() => setApplyOpen(true)}
              className="inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full bg-ark-950 px-3.5 py-2 text-xs font-bold text-white shadow-lg shadow-ark-950/20 transition-all hover:bg-sea-600"
            >
              <Plus className="h-3.5 w-3.5 text-sea-300" />
              <span>{nt.applyToJoin}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Hero / Social Network Banner */}
      <section className="relative overflow-hidden bg-ark-950 text-white">
        <div
          aria-hidden
          className="pointer-events-none absolute -left-24 -top-24 h-96 w-96 rounded-full bg-sea-500/20 blur-[120px]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-24 right-0 h-96 w-96 rounded-full bg-sea-400/15 blur-[120px]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-[0.06] [background-image:linear-gradient(#fff_1px,transparent_1px),linear-gradient(90deg,#fff_1px,transparent_1px)] [background-size:48px_48px]"
        />

        <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-sea-400/30 bg-sea-400/10 px-3.5 py-1 text-xs font-semibold text-sea-200">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sea-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-sea-400" />
                </span>
                {nt.heroBadge}
              </div>

              <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-5xl">
                {nt.heroTitle}{" "}
                <span className="bg-gradient-to-r from-sea-300 via-sea-200 to-white bg-clip-text text-transparent">
                  {nt.heroTitleHighlight}
                </span>
              </h1>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
                {nt.heroSub}
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => setApplyOpen(true)}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-sea-500 px-5 py-2.5 text-xs font-extrabold text-ark-950 shadow-lg shadow-sea-500/25 transition-all hover:bg-sea-400 sm:text-sm"
                >
                  <Sparkles className="h-4 w-4" />
                  {nt.applyBtn}
                </button>
                <button
                  type="button"
                  onClick={() => setLeaderboardOpen(true)}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-amber-400/35 bg-amber-400/15 px-5 py-2.5 text-xs font-extrabold text-amber-200 backdrop-blur-md transition-all hover:bg-amber-400/25 sm:text-sm"
                >
                  <Trophy className="h-4 w-4 text-amber-300" />
                  {pt.common.leaderboardRewards}
                </button>
              </div>
            </div>

            {/* Live Network Pulse Stats */}
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
              {[
                { label: nt.stats.partners, value: stats.total, icon: BadgeCheck },
                { label: nt.stats.doctors, value: stats.doctors, icon: Stethoscope },
                { label: nt.stats.facilities, value: stats.facilities, icon: Hospital },
                { label: nt.stats.reviews, value: stats.reviews, icon: Star },
              ].map((s) => {
                const Icon = s.icon;
                return (
                  <div
                    key={s.label}
                    className="rounded-2xl border border-white/10 bg-white/[0.06] px-4 py-3.5 backdrop-blur-md"
                  >
                    <Icon className="h-4 w-4 text-sea-300" />
                    <p className="mt-2 text-2xl font-black text-white">
                      {s.value}
                    </p>
                    <p className="text-[11px] text-slate-400">{s.label}</p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Mobile Search bar */}
          <div className="relative mt-6 lg:hidden">
            <Search className="pointer-events-none absolute start-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={nt.searchMobilePlaceholder}
              className="w-full rounded-full border border-white/15 bg-white/10 py-2.5 pe-4 ps-11 text-xs text-white placeholder:text-slate-400 outline-none focus:border-sea-400"
            />
          </div>
        </div>
      </section>

      {/* Interactive Filter & Discovery Bar */}
      <section className="mx-auto max-w-7xl px-4 pt-8 sm:px-6">
        <div className="flex flex-col gap-4 rounded-3xl border border-slate-200/90 bg-white p-4 shadow-sm lg:flex-row lg:items-center lg:justify-between">
          {/* Entity Type Segmented Tabs (Doctor vs Clinic vs Hospital vs Supply Company) */}
          <div className="flex flex-wrap items-center gap-1 rounded-2xl bg-slate-100 p-1">
            {[
              { id: "all", label: nt.tabs.all, icon: Globe2 },
              { id: "doctor", label: nt.tabs.doctor, icon: Stethoscope },
              { id: "clinic", label: nt.tabs.clinic, icon: Building2 },
              { id: "hospital", label: nt.tabs.hospital, icon: Hospital },
              {
                id: "supply_company",
                label: nt.tabs.supply_company,
                icon: Package,
              },
            ].map((tab) => {
              const Icon = tab.icon;
              const active = typeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setTypeFilter(tab.id)}
                  className={`relative flex cursor-pointer items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition-colors ${
                    active
                      ? "text-white"
                      : "text-slate-600 hover:text-ark-900"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="network-type-pill"
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 32,
                      }}
                      className="absolute inset-0 rounded-xl bg-ark-950 shadow-sm"
                    />
                  )}
                  <Icon
                    className={`relative h-3.5 w-3.5 ${
                      active ? "text-sea-300" : "text-sea-600"
                    }`}
                  />
                  <span className="relative">{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Secondary Filters */}
          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs text-slate-600">
              <Filter className="h-3.5 w-3.5 text-sea-600" />
              <select
                value={specialtyFilter}
                onChange={(e) => setSpecialtyFilter(e.target.value)}
                aria-label="Filter by specialty"
                className="cursor-pointer bg-transparent font-semibold text-ark-900 outline-none"
              >
                <option value="all">{nt.allSpecialties}</option>
                {availableSpecialties.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>

            <div className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs text-slate-600">
              <MapPin className="h-3.5 w-3.5 text-sea-600" />
              <select
                value={countryFilter}
                onChange={(e) => setCountryFilter(e.target.value)}
                aria-label="Filter by country"
                className="cursor-pointer bg-transparent font-semibold text-ark-900 outline-none"
              >
                <option value="all">{nt.allCountries}</option>
                {availableCountries.map((c) => (
                  <option key={c} value={c}>
                    {getCountryFlag(c)} {c}
                  </option>
                ))}
              </select>
            </div>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              aria-label="Sort partners"
              className="cursor-pointer rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-ark-900 outline-none"
            >
              <option value="featured">{nt.sort.featured}</option>
              <option value="rating">{nt.sort.rating}</option>
              <option value="likes">{nt.sort.likes}</option>
              <option value="followers">{nt.sort.followers}</option>
              <option value="experience">{nt.sort.experience}</option>
              <option value="newest">{nt.sort.newest}</option>
            </select>

            <button
              type="button"
              onClick={() => setSavedOnly((v) => !v)}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-bold transition-all ${
                savedOnly
                  ? "border-sea-500 bg-sea-500 text-white"
                  : "border-slate-200 bg-white text-slate-600 hover:border-sea-300"
              }`}
            >
              <Bookmark
                className={`h-3.5 w-3.5 ${savedOnly ? "fill-current" : ""}`}
              />
              {nt.saved} ({store.userInteractions.bookmarkedIds.length})
            </button>
          </div>
        </div>

        {/* Active results summary */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-2 px-1 text-xs text-slate-500">
          <p>
            {nt.showing}{" "}
            <span className="font-extrabold text-ark-900">
              {filteredPartners.length}
            </span>{" "}
            {filteredPartners.length === 1
              ? nt.approvedPartner
              : nt.approvedPartners}
            {typeFilter !== "all"
              ? ` ${nt.inWord} ${nt.typePlurals[typeFilter]}`
              : ""}
          </p>

          {(query ||
            typeFilter !== "all" ||
            specialtyFilter !== "all" ||
            countryFilter !== "all" ||
            savedOnly) && (
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setTypeFilter("all");
                setSpecialtyFilter("all");
                setCountryFilter("all");
                setSavedOnly(false);
              }}
              className="cursor-pointer font-bold text-sea-600 hover:text-ark-900"
            >
              {nt.resetFilters}
            </button>
          )}
        </div>
      </section>

      {/* Main Partner Social Grid */}
      <main className="mx-auto max-w-7xl px-4 pb-24 pt-5 sm:px-6">
        {filteredPartners.length === 0 ? (
          <div className="rounded-[2rem] border border-dashed border-slate-300 bg-white p-14 text-center">
            <Search className="mx-auto h-10 w-10 text-slate-300" />
            <h3 className="mt-4 text-lg font-extrabold text-ark-900">
              {nt.noResultsTitle}
            </h3>
            <p className="mx-auto mt-1 max-w-md text-xs text-slate-500">
              {nt.noResultsSub}
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setTypeFilter("all");
                setSpecialtyFilter("all");
                setCountryFilter("all");
                setSavedOnly(false);
              }}
              className="mt-5 cursor-pointer rounded-full bg-ark-950 px-5 py-2.5 text-xs font-bold text-white"
            >
              {nt.showAllBtn}
            </button>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {filteredPartners.map((partner) => (
                <PartnerCard
                  key={partner.id}
                  partner={partner}
                  nt={nt}
                  liked={store.userInteractions.likedIds.includes(partner.id)}
                  followed={store.userInteractions.followedIds.includes(
                    partner.id
                  )}
                  bookmarked={store.userInteractions.bookmarkedIds.includes(
                    partner.id
                  )}
                  compared={compareIds.includes(partner.id)}
                  onToggleCompare={handleToggleCompare}
                  onShare={handleShare}
                  onFollow={handleFollow}
                  onLike={handleLike}
                  onBookmark={handleBookmark}
                  onConsult={handleConsult}
                />
              ))}
            </AnimatePresence>
          </div>
        )}

        {/* Bottom Partner Application Invitation Banner */}
        <div className="mt-16 overflow-hidden rounded-[2.25rem] bg-gradient-to-br from-ark-950 via-ark-900 to-sea-900 p-8 text-white shadow-2xl shadow-ark-950/20 sm:p-12">
          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-sea-400/30 bg-sea-400/10 px-3 py-1 text-xs font-bold text-sea-200">
                <Stethoscope className="h-3.5 w-3.5" />
                {nt.banner.badge}
              </span>
              <h2 className="mt-3 text-2xl font-extrabold tracking-tight sm:text-3xl">
                {nt.banner.title}
              </h2>
              <p className="mt-2 text-sm text-slate-300">{nt.banner.sub}</p>
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => setApplyOpen(true)}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-white px-6 py-3 text-xs font-extrabold text-ark-950 shadow-lg transition-transform hover:scale-105 sm:text-sm"
              >
                <Plus className="h-4 w-4 text-sea-600" />
                {nt.banner.openForm}
              </button>
            </div>
          </div>
        </div>
      </main>

      {/* Floating Comparison Bar */}
      <AnimatePresence>
        {comparedPartners.length > 0 && (
          <motion.div
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 80, opacity: 0 }}
            className="fixed bottom-5 left-1/2 z-40 flex w-[calc(100%-2rem)] max-w-2xl -translate-x-1/2 flex-wrap items-center justify-between gap-3 rounded-2xl border border-sea-400/40 bg-ark-950/95 px-5 py-3 text-white shadow-2xl backdrop-blur-xl"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-sea-500/20 text-sea-300">
                <Scale className="h-4 w-4" />
              </span>
              <div className="text-xs">
                <p className="font-bold">
                  {nt.compare.barTitle} {comparedPartners.length}{" "}
                  {nt.compare.of3}
                </p>
                <p className="truncate text-[11px] text-slate-400">
                  {comparedPartners.map((p) => p.name).join(" · ")}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setCompareIds([])}
                className="cursor-pointer rounded-full px-3 py-1.5 text-xs font-semibold text-slate-400 hover:text-white"
              >
                {nt.compare.clear}
              </button>
              <button
                type="button"
                onClick={() => setCompareOpen(true)}
                className="cursor-pointer rounded-full bg-sea-500 px-4 py-1.5 text-xs font-extrabold text-ark-950 hover:bg-sea-400"
              >
                {nt.compare.compareNow}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Toast Notification */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            className="fixed right-5 top-20 z-50 flex items-center gap-2 rounded-2xl border border-sea-300/40 bg-ark-950 px-4 py-3 text-xs font-semibold text-white shadow-xl"
          >
            <CheckCircle2 className="h-4 w-4 text-sea-300" />
            {toast}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Modals */}
      <AnimatePresence>
        {applyOpen && (
          <ApplicationModal
            nt={nt}
            pt={pt}
            lang={lang}
            onClose={() => setApplyOpen(false)}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {compareOpen && (
          <CompareModal
            partners={comparedPartners}
            nt={nt}
            onClose={() => setCompareOpen(false)}
            onRemove={(id) =>
              setCompareIds((prev) => prev.filter((item) => item !== id))
            }
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {leaderboardOpen && (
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
    </div>
  );
}

