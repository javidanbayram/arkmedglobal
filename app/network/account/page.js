"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  ArrowUpRight,
  Award,
  Bookmark,
  CalendarCheck,
  CheckCircle2,
  Eye,
  EyeOff,
  Globe2,
  Heart,
  History,
  LogOut,
  Mail,
  MapPin,
  Phone,
  Save,
  Settings,
  Sparkles,
  Star,
  Stethoscope,
  Trophy,
  User,
  UserCheck,
  UserPlus,
} from "lucide-react";

import logoMarkLight from "../../../public/network-logo-mark-light.png";
import { LanguageSwitcher, useAppLang } from "../../../lib/langStore";
import { getPortalT } from "../../../lib/portalTranslations";
import { NETWORK_TRANSLATIONS } from "../networkTranslations";
import { LeaderboardTable } from "../../../components/LeaderboardModal";
import SiteFooter from "../../../components/SiteFooter";
import { POINT_RULES, getCustomerTier } from "../../../lib/gamification";
import {
  COUNTRIES,
  fetchCustomerMe,
  getCountryFlag,
  getInitials,
  getPartnerRating,
  loginCustomer,
  logoutCustomer,
  registerCustomer,
  toggleBookmarkPartner,
  toggleFollowPartner,
  toggleLikePartner,
  updateCustomerProfile,
  useNetworkStore,
} from "../../../lib/networkStore";

const EASE = [0.22, 1, 0.36, 1];

function formatDate(iso) {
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

function PartnerMiniCard({ partner, pt, ntTypes, onRemove, removeLabel }) {
  const { avg, count } = getPartnerRating(partner);
  const flag = getCountryFlag(partner.country);
  return (
    <div className="flex flex-col justify-between rounded-3xl border border-slate-200/90 bg-white p-5 shadow-xs transition-all hover:border-sea-300">
      <div className="flex items-start gap-3.5">
        {partner.avatar ? (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img
            src={partner.avatar}
            alt={partner.name}
            className="h-12 w-12 shrink-0 rounded-2xl border border-slate-200 object-cover"
          />
        ) : (
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-ark-900 to-sea-600 text-sm font-extrabold text-white">
            {getInitials(partner.name)}
          </div>
        )}
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="rounded-full bg-sea-50 px-2 py-0.5 text-[10px] font-bold text-sea-800">
              {ntTypes[partner.type] || partner.type}
            </span>
            <span className="inline-flex items-center gap-0.5 text-[11px] font-bold text-amber-600">
              <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
              {avg.toFixed(1)} ({count})
            </span>
          </div>
          <Link
            href={`/concierge/${partner.slug}`}
            className="mt-1 block truncate text-sm font-extrabold text-ark-900 hover:text-sea-600"
          >
            {partner.name}
          </Link>
          <p className="truncate text-xs text-slate-500">
            {flag} {partner.city}, {partner.country} · {partner.specialty}
          </p>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3.5">
        <Link
          href={`/concierge/${partner.slug}`}
          className="inline-flex items-center gap-1 rounded-full bg-ark-950 px-3.5 py-1.5 text-[11px] font-bold text-white hover:bg-sea-600"
        >
          {pt.common.openProfile}
          <ArrowUpRight className="h-3 w-3" />
        </Link>
        <div className="flex items-center gap-2">
          <Link
            href={`/concierge/${partner.slug}#consult`}
            className="rounded-full border border-sea-300 bg-sea-50 px-3 py-1.5 text-[11px] font-bold text-sea-800 hover:bg-sea-100"
          >
            {pt.account.consultBtn}
          </Link>
          {onRemove && (
            <button
              type="button"
              onClick={onRemove}
              className="cursor-pointer rounded-full border border-slate-200 px-3 py-1.5 text-[11px] font-semibold text-slate-500 hover:border-rose-200 hover:bg-rose-50 hover:text-rose-600"
            >
              {removeLabel}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default function CustomerAccountPage() {
  const store = useNetworkStore();
  const [lang, setLang] = useAppLang();
  const pt = getPortalT(lang);
  const at = pt.account;
  const am = pt.authModal;
  const lb = pt.leaderboard;
  const ntTypes = (NETWORK_TRANSLATIONS[lang] || NETWORK_TRANSLATIONS.en)
    .typeLabels;

  const [loading, setLoading] = useState(true);
  const [portal, setPortal] = useState(null);

  const [authTab, setAuthTab] = useState("register");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [phone, setPhone] = useState("");
  const [country, setCountry] = useState("Azerbaijan");
  const [city, setCity] = useState("Baku");
  const [showPwd, setShowPwd] = useState(false);
  const [authBusy, setAuthBusy] = useState(false);
  const [authError, setAuthError] = useState("");
  const [showAuthNotice, setShowAuthNotice] = useState(false);

  const [activeTab, setActiveTab] = useState("following");
  const [editName, setEditName] = useState("");
  const [editPhone, setEditPhone] = useState("");
  const [editCountry, setEditCountry] = useState("Azerbaijan");
  const [editCity, setEditCity] = useState("Baku");
  const [editBio, setEditBio] = useState("");
  const [savingProfile, setSavingProfile] = useState(false);
  const [toast, setToast] = useState("");

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 3200);
  };

  const syncPortalState = (data) => {
    setPortal(data);
    if (data?.customer) {
      setEditName(data.customer.name || "");
      setEditPhone(data.customer.phone || "");
      setEditCountry(data.customer.country || "Azerbaijan");
      setEditCity(data.customer.city || "Baku");
      setEditBio(data.customer.bio || "");
    }
  };

  const reloadPortal = async () => {
    const res = await fetchCustomerMe();
    if (res?.authenticated && res.customer) {
      syncPortalState(res);
    } else {
      setPortal(null);
    }
  };

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        if (typeof window !== "undefined") {
          const params = new URLSearchParams(window.location.search);
          if (params.get("reason") === "auth" && mounted) {
            setShowAuthNotice(true);
          }
        }
        const res = await fetchCustomerMe();
        if (mounted && res?.authenticated && res.customer) {
          syncPortalState(res);
        }
      } finally {
        if (mounted) setLoading(false);
      }
    })();
    return () => {
      mounted = false;
    };
  }, []);

  const customer = portal?.customer || null;
  const interactions = portal?.interactions || {
    followedIds: [],
    likedIds: [],
    savedIds: [],
  };
  const pointEvents = portal?.pointEvents || [];
  const inquiries = portal?.inquiries || [];
  const leaderboard = portal?.leaderboard || store.leaderboard || [];

  const partnersById = useMemo(() => {
    const map = {};
    for (const p of store.partners || []) map[p.id] = p;
    return map;
  }, [store.partners]);

  const followedPartners = useMemo(
    () =>
      (interactions.followedIds || [])
        .map((id) => partnersById[id])
        .filter(Boolean),
    [interactions.followedIds, partnersById]
  );
  const savedPartners = useMemo(
    () =>
      (interactions.savedIds || [])
        .map((id) => partnersById[id])
        .filter(Boolean),
    [interactions.savedIds, partnersById]
  );
  const likedPartners = useMemo(
    () =>
      (interactions.likedIds || [])
        .map((id) => partnersById[id])
        .filter(Boolean),
    [interactions.likedIds, partnersById]
  );

  const handleAuthSubmit = async (e) => {
    e.preventDefault();
    if (authBusy) return;
    setAuthBusy(true);
    setAuthError("");
    try {
      const res =
        authTab === "register"
          ? await registerCustomer({ name, email, password, phone, country, city })
          : await loginCustomer(email, password);
      syncPortalState(res);
      setPassword("");
      showToast(
        authTab === "register"
          ? `${am.welcomeToast} ${res.customer.name}! +${POINT_RULES.signup.points} ${am.awardedToast}`
          : `${am.signedInAs} ${res.customer.name}!`
      );
    } catch (err) {
      setAuthError(err.message || "Could not authenticate.");
    } finally {
      setAuthBusy(false);
    }
  };

  const handleLogout = async () => {
    await logoutCustomer();
    setPortal(null);
  };

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    if (savingProfile) return;
    setSavingProfile(true);
    try {
      const res = await updateCustomerProfile({
        name: editName,
        phone: editPhone,
        country: editCountry,
        city: editCity,
        bio: editBio,
      });
      syncPortalState(res);
      showToast(at.profileUpdatedToast);
    } catch (err) {
      showToast(err.message || "Could not update profile.");
    } finally {
      setSavingProfile(false);
    }
  };

  const handleRemoveInteraction = async (partnerId, kind) => {
    try {
      if (kind === "follow") await toggleFollowPartner(partnerId);
      else if (kind === "save") await toggleBookmarkPartner(partnerId);
      else if (kind === "like") await toggleLikePartner(partnerId);
      await reloadPortal();
    } catch {}
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-ark-950 font-sans text-white">
        <div className="text-center">
          <div className="mx-auto h-10 w-10 animate-spin rounded-full border-2 border-sea-400 border-t-transparent" />
          <p className="mt-3 text-xs font-semibold text-slate-300">
            {at.loading}
          </p>
        </div>
      </div>
    );
  }

  /* Customer Sign Up / Sign In View */
  if (!customer) {
    return (
      <div className="min-h-screen bg-ark-950 px-4 py-8 font-sans text-white antialiased sm:px-6">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Link href="/concierge" className="inline-flex items-center gap-2">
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
                  {at.memberBadge}
                </span>
              </span>
            </Link>
            <div className="flex items-center gap-2">
              <LanguageSwitcher lang={lang} setLang={setLang} dark />
              <Link
                href="/concierge"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-bold text-slate-200 hover:bg-white/10"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                ArkMed Concierge
              </Link>
            </div>
          </div>

          <div className="mt-10 grid items-start gap-8 lg:grid-cols-[1.05fr_1fr]">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: EASE }}
              className="rounded-[2rem] border border-white/10 bg-white/[0.06] p-7 shadow-2xl backdrop-blur-2xl sm:p-8"
            >
              <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/30 bg-amber-400/15 px-3 py-1 text-[11px] font-bold text-amber-200">
                <Trophy className="h-3.5 w-3.5" />
                {at.heroPill}
              </span>
              <h1 className="mt-4 text-2xl font-extrabold sm:text-3xl">
                {authTab === "register" ? at.createTitle : at.signInTitle}
              </h1>
              <p className="mt-2 text-xs leading-relaxed text-slate-300">
                {at.heroSub}
              </p>

              {showAuthNotice && (
                <div className="mt-4 rounded-2xl border border-amber-400/35 bg-amber-400/15 px-4 py-3 text-xs font-semibold text-amber-100">
                  {pt.authModal.warningDefault}
                </div>
              )}

              <div className="mt-6 grid grid-cols-2 gap-2 rounded-2xl bg-white/10 p-1">
                <button
                  type="button"
                  onClick={() => {
                    setAuthTab("register");
                    setAuthError("");
                  }}
                  className={`cursor-pointer rounded-xl py-2.5 text-xs font-extrabold transition-all ${
                    authTab === "register"
                      ? "bg-sea-500 text-ark-950 shadow-sm"
                      : "text-slate-300 hover:text-white"
                  }`}
                >
                  {am.tabRegister} (+{POINT_RULES.signup.points} {pt.common.pts})
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setAuthTab("login");
                    setAuthError("");
                  }}
                  className={`cursor-pointer rounded-xl py-2.5 text-xs font-extrabold transition-all ${
                    authTab === "login"
                      ? "bg-sea-500 text-ark-950 shadow-sm"
                      : "text-slate-300 hover:text-white"
                  }`}
                >
                  {am.tabLogin}
                </button>
              </div>

              <form onSubmit={handleAuthSubmit} className="mt-5 space-y-3.5">
                {authTab === "register" && (
                  <div>
                    <label className="text-[11px] font-bold text-slate-300">
                      {am.fullName}
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={am.fullNamePh}
                      className="mt-1 w-full rounded-xl border border-white/15 bg-white/10 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-400 outline-none focus:border-sea-400"
                    />
                  </div>
                )}

                <div>
                  <label className="text-[11px] font-bold text-slate-300">
                    {am.email}
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={am.emailPh}
                    className="mt-1 w-full rounded-xl border border-white/15 bg-white/10 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-400 outline-none focus:border-sea-400"
                  />
                </div>

                <div>
                  <label className="text-[11px] font-bold text-slate-300">
                    {am.password}
                  </label>
                  <div className="relative mt-1">
                    <input
                      type={showPwd ? "text" : "password"}
                      required
                      minLength={6}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder={
                        authTab === "register"
                          ? am.passwordPhRegister
                          : am.passwordPhLogin
                      }
                      className="w-full rounded-xl border border-white/15 bg-white/10 py-2.5 pe-10 ps-3.5 text-sm text-white placeholder:text-slate-400 outline-none focus:border-sea-400"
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

                {authTab === "register" && (
                  <div className="grid gap-3 sm:grid-cols-3">
                    <div>
                      <label className="text-[11px] font-bold text-slate-300">
                        {am.phoneOpt}
                      </label>
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+994 50..."
                        className="mt-1 w-full rounded-xl border border-white/15 bg-white/10 px-3 py-2 text-xs text-white placeholder:text-slate-400 outline-none focus:border-sea-400"
                      />
                    </div>
                    <div>
                      <label className="text-[11px] font-bold text-slate-300">
                        {am.country}
                      </label>
                      <select
                        value={country}
                        onChange={(e) => setCountry(e.target.value)}
                        className="mt-1 w-full rounded-xl border border-white/15 bg-ark-900 px-2.5 py-2 text-xs text-white outline-none focus:border-sea-400"
                      >
                        {COUNTRIES.map((c) => (
                          <option key={c.name} value={c.name}>
                            {c.flag} {c.name}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="text-[11px] font-bold text-slate-300">
                        {am.city}
                      </label>
                      <input
                        type="text"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        placeholder="Baku"
                        className="mt-1 w-full rounded-xl border border-white/15 bg-white/10 px-3 py-2 text-xs text-white placeholder:text-slate-400 outline-none focus:border-sea-400"
                      />
                    </div>
                  </div>
                )}

                {authError && (
                  <p className="rounded-xl border border-rose-400/40 bg-rose-500/15 px-3.5 py-2.5 text-xs font-semibold text-rose-200">
                    {authError}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={authBusy}
                  className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-sea-500 py-3 text-sm font-extrabold text-ark-950 shadow-lg shadow-sea-500/25 transition-colors hover:bg-sea-400 disabled:opacity-60"
                >
                  <UserPlus className="h-4 w-4" />
                  {authBusy
                    ? am.pleaseWait
                    : authTab === "register"
                    ? `${am.submitRegister} +${POINT_RULES.signup.points} ${pt.common.pts}`
                    : am.submitLogin}
                </button>
              </form>
            </motion.div>

            {/* Right: Live Leaderboard Preview & Points Guide */}
            <div className="space-y-5 rounded-[2rem] border border-white/10 bg-white p-6 text-ark-900 shadow-2xl sm:p-7">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <p className="text-[11px] font-extrabold uppercase tracking-wider text-sea-600">
                    {at.gamificationEyebrow}
                  </p>
                  <h2 className="mt-0.5 text-lg font-extrabold text-ark-900">
                    {at.communityLeaderboard}
                  </h2>
                </div>
                <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-amber-100 text-amber-600">
                  <Trophy className="h-5 w-5" />
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                {[
                  { label: lb.signUp, pts: POINT_RULES.signup.points },
                  { label: lb.followDoctor, pts: POINT_RULES.follow.points },
                  { label: lb.consultation, pts: POINT_RULES.consult.points },
                  { label: lb.savePartner, pts: POINT_RULES.save.points },
                  { label: lb.likePartner, pts: POINT_RULES.like.points },
                  { label: lb.writeReview, pts: POINT_RULES.review.points },
                ].map((r) => (
                  <div
                    key={r.label}
                    className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs"
                  >
                    <span className="font-semibold text-slate-600">
                      {r.label}
                    </span>
                    <span className="font-mono font-black text-sea-700">
                      +{r.pts}
                    </span>
                  </div>
                ))}
              </div>

              <LeaderboardTable leaderboard={leaderboard} compact />
            </div>
          </div>
        </div>
        <div className="mt-16 -mx-4 -mb-8 sm:-mx-6">
          <SiteFooter lang={lang} />
        </div>
      </div>
    );
  }

  /* Authenticated Customer Personal Profile & Gamification Dashboard */
  const tier = getCustomerTier(customer.points);
  const tierName = pt.tiers[tier.id] || tier.name;
  const nextTierName = tier.nextTier
    ? pt.tiers[tier.nextTier.id] || tier.nextTier.name
    : null;
  const flag = getCountryFlag(customer.country);

  return (
    <div className="min-h-screen bg-slate-50 font-sans antialiased">
      <header className="sticky top-0 z-40 border-b border-white/10 bg-ark-950 text-white shadow-lg">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-6">
          <Link href="/concierge" className="flex items-center gap-2">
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
              <span className="ms-2 rounded-full bg-amber-400/20 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-amber-200">
                {at.myProfileBadge}
              </span>
            </div>
          </Link>

          <div className="flex flex-wrap items-center gap-2">
            <LanguageSwitcher lang={lang} setLang={setLang} dark />

            <Link
              href="/concierge"
              className="inline-flex items-center gap-1.5 rounded-full border border-sea-400/40 bg-sea-500/15 px-3.5 py-1.5 text-xs font-bold text-sea-200 hover:bg-sea-500/25"
            >
              <Globe2 className="h-3.5 w-3.5" />
              {at.exploreDoctors}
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
          <div className="grid gap-6 bg-gradient-to-r from-ark-950 via-ark-900 to-sea-900 p-6 text-white sm:p-8 lg:grid-cols-[1.25fr_1fr]">
            <div className="flex items-start gap-4">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border-2 border-white/25 bg-white/10 text-xl font-black text-sea-200 shadow-lg sm:h-20 sm:w-20">
                {getInitials(customer.name)}
              </div>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[10px] font-extrabold ${tier.badgeCls}`}
                  >
                    <Award className="h-3 w-3" />
                    {tierName}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full border border-amber-400/35 bg-amber-400/20 px-2.5 py-0.5 text-[10px] font-extrabold text-amber-200">
                    <Trophy className="h-3 w-3" />
                    {pt.common.rank} #{customer.rank || 1}
                  </span>
                </div>
                <h1 className="mt-2 text-2xl font-extrabold sm:text-3xl">
                  {customer.name}
                </h1>
                <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-300">
                  <span className="inline-flex items-center gap-1">
                    <Mail className="h-3.5 w-3.5 text-sea-300" />
                    {customer.email}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5 text-sea-300" />
                    {flag} {customer.city}, {customer.country}
                  </span>
                </div>
                {customer.bio && (
                  <p className="mt-2.5 max-w-xl text-xs leading-relaxed text-slate-300">
                    {customer.bio}
                  </p>
                )}
              </div>
            </div>

            <div className="rounded-2xl border border-white/15 bg-white/[0.08] p-5 backdrop-blur-md">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold uppercase tracking-wider text-sea-200">
                  {at.rewardPointsTitle}
                </span>
                <span className="inline-flex items-center gap-1 font-mono text-2xl font-black text-amber-300">
                  <Sparkles className="h-5 w-5" />
                  {customer.points}
                  <span className="text-xs font-bold text-slate-300">
                    {pt.common.pts}
                  </span>
                </span>
              </div>

              <div className="mt-3">
                <div className="flex items-center justify-between text-[11px] text-slate-300">
                  <span>{tierName}</span>
                  <span>
                    {nextTierName
                      ? `${tier.pointsToNext} ${at.ptsToNext} ${nextTierName}`
                      : at.maxTier}
                  </span>
                </div>
                <div className="mt-1.5 h-2.5 overflow-hidden rounded-full bg-white/15">
                  <div
                    style={{ width: `${tier.progress}%` }}
                    className={`h-full rounded-full bg-gradient-to-r ${tier.barCls} transition-all duration-500`}
                  />
                </div>
              </div>

              <div className="mt-4 grid grid-cols-4 gap-2 text-center">
                {[
                  { label: at.statFollowing, val: followedPartners.length },
                  { label: at.statSaved, val: savedPartners.length },
                  { label: at.statLiked, val: likedPartners.length },
                  { label: at.statConsults, val: inquiries.length },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-xl bg-white/10 px-2 py-2"
                  >
                    <p className="font-mono text-base font-black text-white">
                      {stat.val}
                    </p>
                    <p className="text-[10px] font-semibold text-slate-300">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 bg-slate-50/80 px-6 py-3 text-xs">
            <span className="font-extrabold text-ark-900">{at.earnMore}</span>
            <div className="flex flex-wrap items-center gap-3 text-[11px] font-semibold text-slate-600">
              <span>
                {lb.followDoctor}:{" "}
                <strong className="text-sea-700">
                  +{POINT_RULES.follow.points} {pt.common.pts}
                </strong>
              </span>
              <span>
                {lb.consultation}:{" "}
                <strong className="text-emerald-700">
                  +{POINT_RULES.consult.points} {pt.common.pts}
                </strong>
              </span>
              <span>
                {lb.savePartner}:{" "}
                <strong className="text-amber-700">
                  +{POINT_RULES.save.points} {pt.common.pts}
                </strong>
              </span>
              <span>
                {lb.likePartner}:{" "}
                <strong className="text-rose-600">
                  +{POINT_RULES.like.points} {pt.common.pts}
                </strong>
              </span>
              <span>
                {lb.writeReview}:{" "}
                <strong className="text-indigo-700">
                  +{POINT_RULES.review.points} {pt.common.pts}
                </strong>
              </span>
            </div>
          </div>
        </div>

        <div className="mt-7 flex flex-wrap items-center gap-2 border-b border-slate-200 pb-4">
          {[
            {
              id: "following",
              label: at.tabFollowing,
              icon: UserCheck,
              count: followedPartners.length,
            },
            {
              id: "saved",
              label: at.tabSaved,
              icon: Bookmark,
              count: savedPartners.length + likedPartners.length,
            },
            {
              id: "consults",
              label: at.tabConsults,
              icon: CalendarCheck,
              count: inquiries.length,
            },
            {
              id: "leaderboard",
              label: at.tabLeaderboard,
              icon: Trophy,
              count: leaderboard.length,
            },
            {
              id: "settings",
              label: at.tabSettings,
              icon: Settings,
              count: null,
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
                {t.count !== null && (
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] font-extrabold ${
                      active
                        ? "bg-white/15 text-sea-200"
                        : "bg-slate-100 text-slate-600"
                    }`}
                  >
                    {t.count}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {activeTab === "following" && (
          <div className="mt-6">
            {followedPartners.length === 0 ? (
              <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-12 text-center">
                <Stethoscope className="mx-auto h-10 w-10 text-sea-400" />
                <h3 className="mt-3 text-base font-extrabold text-ark-900">
                  {at.emptyFollowingTitle}
                </h3>
                <p className="mt-1 text-xs text-slate-500">
                  {at.emptyFollowingSub}
                </p>
                <Link
                  href="/concierge"
                  className="mt-5 inline-flex items-center gap-2 rounded-full bg-ark-950 px-6 py-2.5 text-xs font-bold text-white hover:bg-sea-600"
                >
                  {pt.common.exploreNetwork}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            ) : (
              <div className="grid gap-4 md:grid-cols-2">
                {followedPartners.map((p) => (
                  <PartnerMiniCard
                    key={p.id}
                    partner={p}
                    pt={pt}
                    ntTypes={ntTypes}
                    removeLabel={at.unfollow}
                    onRemove={() => handleRemoveInteraction(p.id, "follow")}
                  />
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === "saved" && (
          <div className="mt-6 space-y-8">
            <div>
              <h3 className="mb-3 flex items-center gap-2 text-sm font-extrabold text-ark-900">
                <Bookmark className="h-4 w-4 text-sea-600" />
                {at.savedHeading} ({savedPartners.length})
              </h3>
              {savedPartners.length === 0 ? (
                <p className="rounded-2xl border border-dashed border-slate-200 bg-white p-6 text-center text-xs text-slate-400">
                  {at.emptySaved}
                </p>
              ) : (
                <div className="grid gap-4 md:grid-cols-2">
                  {savedPartners.map((p) => (
                    <PartnerMiniCard
                      key={p.id}
                      partner={p}
                      pt={pt}
                      ntTypes={ntTypes}
                      removeLabel={at.unsave}
                      onRemove={() => handleRemoveInteraction(p.id, "save")}
                    />
                  ))}
                </div>
              )}
            </div>

            <div>
              <h3 className="mb-3 flex items-center gap-2 text-sm font-extrabold text-ark-900">
                <Heart className="h-4 w-4 text-rose-500" />
                {at.likedHeading} ({likedPartners.length})
              </h3>
              {likedPartners.length === 0 ? (
                <p className="rounded-2xl border border-dashed border-slate-200 bg-white p-6 text-center text-xs text-slate-400">
                  {at.emptyLiked}
                </p>
              ) : (
                <div className="grid gap-4 md:grid-cols-2">
                  {likedPartners.map((p) => (
                    <PartnerMiniCard
                      key={p.id}
                      partner={p}
                      pt={pt}
                      ntTypes={ntTypes}
                      removeLabel={at.unlike}
                      onRemove={() => handleRemoveInteraction(p.id, "like")}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === "consults" && (
          <div className="mt-6 space-y-3">
            {inquiries.length === 0 ? (
              <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-12 text-center">
                <CalendarCheck className="mx-auto h-10 w-10 text-emerald-400" />
                <h3 className="mt-3 text-base font-extrabold text-ark-900">
                  {at.emptyConsultsTitle}
                </h3>
                <p className="mt-1 text-xs text-slate-500">
                  {at.emptyConsultsSub}
                </p>
                <Link
                  href="/concierge"
                  className="mt-5 inline-flex items-center gap-2 rounded-full bg-ark-950 px-6 py-2.5 text-xs font-bold text-white hover:bg-sea-600"
                >
                  {at.browseDoctors}
                </Link>
              </div>
            ) : (
              inquiries.map((inq) => {
                const partner = partnersById[inq.partnerId];
                const inqStatus = inq.status || "pending_admin";
                return (
                  <div
                    key={inq.id}
                    className="rounded-3xl border border-slate-200 bg-white p-5 shadow-xs"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-[11px] font-bold text-slate-400">
                          {inq.id}
                        </span>
                        <span className="text-sm font-extrabold text-ark-900">
                          {inq.partnerName}
                        </span>
                        <span
                          className={`rounded-full border px-2.5 py-0.5 text-[10px] font-extrabold ${
                            inqStatus === "approved"
                              ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                              : inqStatus === "rejected"
                              ? "border-rose-200 bg-rose-50 text-rose-700"
                              : "border-amber-200 bg-amber-50 text-amber-800"
                          }`}
                        >
                          {inqStatus === "approved"
                            ? at.consultApproved
                            : inqStatus === "rejected"
                            ? at.consultRejected
                            : at.consultPendingAdmin}
                        </span>
                        <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[10px] font-extrabold text-emerald-700">
                          {at.consultEarnedBadge}
                        </span>
                      </div>
                      <span className="text-xs text-slate-400">
                        {formatDate(inq.createdAt)}
                      </span>
                    </div>
                    <p className="mt-2.5 rounded-2xl bg-slate-50 p-3.5 text-xs leading-relaxed text-slate-700">
                      {inq.message}
                    </p>
                    {inq.adminNote && (
                      <p
                        className={`mt-2 rounded-xl px-3 py-2 text-[11px] ${
                          inqStatus === "rejected"
                            ? "bg-rose-50 text-rose-800"
                            : "bg-emerald-50 text-emerald-800"
                        }`}
                      >
                        <strong>{at.consultAdminNote}</strong> {inq.adminNote}
                      </p>
                    )}
                    {partner && (
                      <div className="mt-3 flex justify-end">
                        <Link
                          href={`/concierge/${partner.slug}`}
                          className="inline-flex items-center gap-1 text-xs font-bold text-sea-600 hover:underline"
                        >
                          {at.viewPartner} {partner.name}
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </Link>
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>
        )}

        {activeTab === "leaderboard" && (
          <div className="mt-6 grid gap-6 lg:grid-cols-[1.35fr_1fr]">
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs">
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <h3 className="text-base font-extrabold text-ark-900">
                    {lb.title}
                  </h3>
                  <p className="text-xs text-slate-500">{at.leaderboardSub}</p>
                </div>
                <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-extrabold text-amber-800">
                  {lb.yourRank} #{customer.rank || 1}
                </span>
              </div>

              <LeaderboardTable
                leaderboard={leaderboard}
                currentCustomerId={customer.id}
              />
            </div>

            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs">
              <h3 className="mb-4 flex items-center gap-2 text-base font-extrabold text-ark-900">
                <History className="h-4 w-4 text-sea-600" />
                {at.pointsActivity} ({customer.points} {pt.common.pts})
              </h3>
              {pointEvents.length === 0 ? (
                <p className="py-8 text-center text-xs text-slate-400">
                  {at.emptyActivity}
                </p>
              ) : (
                <div className="space-y-2.5">
                  {pointEvents.map((ev) => (
                    <div
                      key={ev.id}
                      className="flex items-center justify-between gap-3 rounded-2xl border border-slate-100 bg-slate-50/70 px-3.5 py-2.5 text-xs"
                    >
                      <div className="min-w-0">
                        <p className="truncate font-bold text-ark-900">
                          {ev.description || ev.action}
                        </p>
                        <p className="text-[10px] text-slate-400">
                          {formatDate(ev.createdAt)}
                        </p>
                      </div>
                      <span
                        className={`shrink-0 rounded-full px-2.5 py-0.5 font-mono text-[11px] font-black ${
                          ev.points >= 0
                            ? "bg-emerald-100 text-emerald-800"
                            : "bg-slate-200 text-slate-600"
                        }`}
                      >
                        {ev.points >= 0 ? `+${ev.points}` : ev.points}{" "}
                        {pt.common.pts}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === "settings" && (
          <form
            onSubmit={handleSaveProfile}
            className="mt-6 max-w-2xl space-y-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-xs"
          >
            <h3 className="flex items-center gap-2 text-base font-extrabold text-ark-900">
              <User className="h-4 w-4 text-sea-600" />
              {at.settingsTitle}
            </h3>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="text-[11px] font-bold text-slate-600">
                  {am.fullName}
                </label>
                <input
                  type="text"
                  required
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50/60 px-3.5 py-2.5 text-xs outline-none focus:border-sea-500 focus:bg-white"
                />
              </div>
              <div>
                <label className="text-[11px] font-bold text-slate-600">
                  {am.phoneOpt}
                </label>
                <div className="relative mt-1">
                  <Phone className="pointer-events-none absolute start-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                  <input
                    type="tel"
                    value={editPhone}
                    onChange={(e) => setEditPhone(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50/60 py-2.5 pe-3.5 ps-9 text-xs outline-none focus:border-sea-500 focus:bg-white"
                  />
                </div>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="text-[11px] font-bold text-slate-600">
                  {am.country}
                </label>
                <select
                  value={editCountry}
                  onChange={(e) => setEditCountry(e.target.value)}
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
                  {am.city}
                </label>
                <input
                  type="text"
                  value={editCity}
                  onChange={(e) => setEditCity(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50/60 px-3.5 py-2.5 text-xs outline-none focus:border-sea-500 focus:bg-white"
                />
              </div>
            </div>

            <div>
              <label className="text-[11px] font-bold text-slate-600">
                {at.bioLabel}
              </label>
              <textarea
                rows={3}
                value={editBio}
                onChange={(e) => setEditBio(e.target.value)}
                placeholder={at.bioPh}
                className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50/60 px-3.5 py-2.5 text-xs outline-none focus:border-sea-500 focus:bg-white"
              />
            </div>

            <button
              type="submit"
              disabled={savingProfile}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-ark-950 px-6 py-2.5 text-xs font-extrabold text-white shadow-sm hover:bg-sea-600 disabled:opacity-60"
            >
              <Save className="h-3.5 w-3.5" />
              {savingProfile ? pt.common.saving : at.saveProfileBtn}
            </button>
          </form>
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
