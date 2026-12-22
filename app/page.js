"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";
import {
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  BadgeCheck,
  Building2,
  CalendarCheck,
  ChevronDown,
  Hospital,
  LogIn,
  Mail,
  MapPin,
  Menu,
  Package,
  Phone,
  QrCode,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Trophy,
  Users,
  X,
} from "lucide-react";

import logoMark from "../public/logo-mark.png";
import logoFullLight from "../public/logo-full-light.png";
import { LANGUAGES, TRANSLATIONS } from "./translations";
import { LanguageSwitcher, useAppLang } from "../lib/langStore";
import { ARKMED_CONTACT } from "../lib/homeSectionsData";
import { getPlatformCopy } from "../lib/networkHubTranslations";

const EASE = [0.22, 1, 0.36, 1];

const CONCIERGE_ICONS = [BadgeCheck, Trophy, CalendarCheck, QrCode];
const NETWORK_CAT_ICONS = {
  doctors: Stethoscope,
  clinics: Building2,
  hospitals: Hospital,
  suppliers: Package,
};

/* -------------------------------------------------------------------------- */
/*  Navbar (Only: ArkMed Network, ArkMed Concierge, FAQ)                      */
/* -------------------------------------------------------------------------- */

function Navbar({ lang, setLang }) {
  const pc = getPlatformCopy(lang);
  const t = TRANSLATIONS[lang] || TRANSLATIONS.en;
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 28,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { label: pc.nav.network, href: "/network", isRoute: true },
    { label: pc.nav.concierge, href: "/concierge", isRoute: true, highlight: true },
    { label: pc.nav.faq, href: "#faq", isRoute: false },
  ];

  return (
    <motion.header
      initial={{ y: -32, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.65, ease: EASE }}
      className="pointer-events-none fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4"
    >
      <div
        className={`pointer-events-auto relative mx-auto w-full max-w-6xl rounded-3xl transition-all duration-500 ${
          scrolled
            ? "border border-sea-200/70 bg-white/85 shadow-[0_16px_48px_-12px_rgba(12,38,65,0.18)] backdrop-blur-2xl"
            : "border border-slate-200/70 bg-white/75 shadow-[0_8px_30px_rgba(12,38,65,0.06)] backdrop-blur-xl"
        }`}
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-sea-400/60 to-transparent"
        />

        <nav
          aria-label="Primary"
          className="relative flex items-center justify-between gap-3 px-4 py-3 sm:px-6"
        >
          {/* Logo */}
          <a
            href="#"
            aria-label="ArkMED home"
            className="group flex shrink-0 items-center gap-2.5 whitespace-nowrap"
          >
            <Image
              src={logoMark}
              alt=""
              width={700}
              height={477}
              priority
              className="h-8 w-auto transition-transform duration-300 group-hover:scale-105 sm:h-9"
            />
            <div className="flex flex-col">
              <span className="text-xl font-extrabold leading-none tracking-tight text-ark-900">
                Ark<span className="text-sea-500">MED</span>
              </span>
              <span className="mt-0.5 text-[8.5px] font-semibold uppercase tracking-[0.14em] text-slate-400">
                {t.nav.brandSub}
              </span>
            </div>
          </a>

          {/* Center desktop navigation — ONLY ArkMed Network, ArkMed Concierge, FAQ */}
          <ul className="hidden items-center gap-1 rounded-full border border-slate-200/80 bg-slate-100/75 p-1 shadow-inner shadow-slate-900/5 backdrop-blur-md md:flex">
            {navLinks.map((item) => (
              <li key={item.href}>
                {item.isRoute ? (
                  <Link
                    href={item.href}
                    className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-4 py-2 text-xs font-bold tracking-wide transition-all duration-200 sm:text-[13px] ${
                      item.highlight
                        ? "bg-ark-950 text-white shadow-sm hover:bg-sea-600"
                        : "text-slate-700 hover:bg-white hover:text-ark-950 hover:shadow-xs"
                    }`}
                  >
                    {item.highlight && (
                      <span className="h-1.5 w-1.5 rounded-full bg-sea-400 shadow-[0_0_8px_#568b8d]" />
                    )}
                    <span>{item.label}</span>
                  </Link>
                ) : (
                  <a
                    href={item.href}
                    className="inline-flex items-center whitespace-nowrap rounded-full px-4 py-2 text-xs font-bold tracking-wide text-slate-700 transition-all duration-200 hover:bg-white hover:text-ark-950 hover:shadow-xs sm:text-[13px]"
                  >
                    {item.label}
                  </a>
                )}
              </li>
            ))}
          </ul>

          {/* Right actions: Language switcher + Client Account + mobile menu */}
          <div className="flex shrink-0 items-center gap-2">
            <LanguageSwitcher lang={lang} setLang={setLang} />

            <Link
              href="/account"
              className="hidden items-center gap-1.5 whitespace-nowrap rounded-full border border-slate-200/90 bg-white px-3.5 py-2 text-xs font-bold text-ark-900 transition-colors hover:border-sea-400 hover:bg-sea-50 sm:inline-flex"
            >
              <Users className="h-3.5 w-3.5 text-sea-600" />
              <span>{pc.nav.clientAccount}</span>
            </Link>

            <button
              type="button"
              aria-label="Toggle menu"
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-ark-900 md:hidden"
            >
              {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </nav>

        {/* Scroll progress indicator */}
        <motion.div
          aria-hidden
          style={{ scaleX }}
          className={`pointer-events-none absolute inset-x-6 bottom-0 h-[2px] origin-left rounded-full bg-gradient-to-r from-sea-600 via-sea-400 to-ark-700 transition-opacity duration-300 ${
            scrolled ? "opacity-100" : "opacity-0"
          }`}
        />

        {/* Mobile menu */}
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25, ease: EASE }}
              className="overflow-hidden border-t border-slate-200/70 md:hidden"
            >
              <div className="space-y-3 px-4 pb-5 pt-4">
                <div className="grid grid-cols-4 gap-1.5 rounded-2xl bg-slate-100 p-1.5">
                  {LANGUAGES.map((item) => (
                    <button
                      key={item.code}
                      type="button"
                      onClick={() => setLang(item.code)}
                      className={`flex cursor-pointer items-center justify-center gap-1 rounded-xl py-1.5 text-xs font-bold ${
                        item.code === lang
                          ? "bg-ark-950 text-white"
                          : "text-slate-600"
                      }`}
                    >
                      <span>{item.flag}</span>
                      <span>{item.label}</span>
                    </button>
                  ))}
                </div>

                <div className="flex flex-col gap-1.5">
                  {navLinks.map((item) =>
                    item.isRoute ? (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setOpen(false)}
                        className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-bold text-ark-900"
                      >
                        <span>{item.label}</span>
                        <ArrowUpRight className="h-4 w-4 text-sea-600" />
                      </Link>
                    ) : (
                      <a
                        key={item.href}
                        href={item.href}
                        onClick={() => setOpen(false)}
                        className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-bold text-ark-900"
                      >
                        <span>{item.label}</span>
                        <ArrowUpRight className="h-4 w-4 text-sea-600" />
                      </a>
                    )
                  )}

                  <Link
                    href="/account"
                    onClick={() => setOpen(false)}
                    className="flex items-center justify-between rounded-2xl bg-ark-950 px-4 py-3 text-sm font-bold text-white"
                  >
                    <span>{pc.nav.clientAccount}</span>
                    <Users className="h-4 w-4 text-sea-300" />
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
}

/* -------------------------------------------------------------------------- */
/*  Section 1: ArkMed Concierge (Exclusively for Clients)                     */
/* -------------------------------------------------------------------------- */

function ConciergeHomeSection({ lang }) {
  const c = getPlatformCopy(lang).home.concierge;

  return (
    <section
      id="concierge"
      className="relative overflow-hidden bg-gradient-to-b from-slate-50 via-white to-slate-50 pb-24 pt-32 sm:pb-28 sm:pt-40"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-60 [background-image:radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:26px_26px] [mask-image:radial-gradient(ellipse_at_top,black_25%,transparent_75%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 top-16 h-[28rem] w-[28rem] rounded-full bg-sea-200/45 blur-[130px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -left-24 bottom-0 h-96 w-96 rounded-full bg-sky-200/35 blur-[120px]"
      />

      <div className="relative mx-auto max-w-7xl px-6">
        <div className="grid gap-12 lg:grid-cols-[1.08fr_1fr] lg:items-center">
          {/* Left Copy + CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: EASE }}
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-sea-200 bg-sea-50/90 px-4 py-1.5 text-xs font-bold text-sea-800 shadow-2xs">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sea-500 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-sea-600" />
              </span>
              {c.badge}
            </span>

            <h1 className="mt-6 text-4xl font-black tracking-tight text-ark-950 sm:text-6xl">
              {c.title}{" "}
              <span className="bg-gradient-to-r from-ark-800 via-sea-600 to-sea-400 bg-clip-text text-transparent">
                {c.titleHighlight}
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
              {c.subtitle}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                href="/concierge"
                className="group inline-flex items-center gap-2 rounded-full bg-ark-950 px-7 py-3.5 text-sm font-extrabold text-white shadow-xl shadow-ark-950/20 transition-all hover:-translate-y-0.5 hover:bg-sea-600"
              >
                <Sparkles className="h-4 w-4 text-sea-300" />
                <span>{c.primaryCta}</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>

              <Link
                href="/account"
                className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-6 py-3.5 text-sm font-bold text-ark-900 shadow-xs transition-all hover:border-sea-400 hover:bg-sea-50"
              >
                <Users className="h-4 w-4 text-sea-600" />
                <span>{c.secondaryCta}</span>
              </Link>
            </div>

            {/* Trust Stats */}
            <div className="mt-10 grid max-w-md grid-cols-3 gap-4 border-t border-slate-200/80 pt-6">
              {c.stats.map((s) => (
                <div key={s.label}>
                  <p className="text-xl font-black text-ark-900 sm:text-2xl">
                    {s.value}
                  </p>
                  <p className="mt-0.5 text-[11px] font-medium text-slate-500">
                    {s.label}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Feature Cards */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.1, ease: EASE }}
            className="grid gap-4 sm:grid-cols-2"
          >
            {c.highlights.map((item, idx) => {
              const Icon = CONCIERGE_ICONS[idx] || BadgeCheck;
              return (
                <div
                  key={item.title}
                  className="group rounded-3xl border border-slate-200/90 bg-white/90 p-6 shadow-sm backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-sea-300 hover:shadow-xl hover:shadow-sea-900/10"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-ark-950 text-sea-300 shadow-sm transition-transform duration-300 group-hover:scale-110 group-hover:bg-sea-600 group-hover:text-white">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h2 className="mt-4 text-base font-extrabold text-ark-900">
                    {item.title}
                  </h2>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  Section 2: ArkMed Network (Exclusively for Corporate & Medical Partners)  */
/* -------------------------------------------------------------------------- */

function NetworkHomeSection({ lang }) {
  const n = getPlatformCopy(lang).home.network;

  return (
    <section
      id="network"
      className="relative overflow-hidden bg-ark-950 py-24 text-white sm:py-28"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -left-32 top-0 h-96 w-96 rounded-full bg-sea-500/20 blur-[130px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-sky-500/15 blur-[130px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.06] [background-image:linear-gradient(#fff_1px,transparent_1px),linear-gradient(90deg,#fff_1px,transparent_1px)] [background-size:46px_46px]"
      />

      <div className="relative mx-auto max-w-7xl px-6">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-sea-400/30 bg-sea-400/15 px-4 py-1.5 text-xs font-bold text-sea-200">
              <ShieldCheck className="h-3.5 w-3.5 text-sea-300" />
              {n.badge}
            </span>

            <h2 className="mt-5 text-3xl font-black tracking-tight sm:text-5xl">
              {n.title}{" "}
              <span className="bg-gradient-to-r from-sea-300 via-sky-200 to-white bg-clip-text text-transparent">
                {n.titleHighlight}
              </span>
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
              {n.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/network"
              className="group inline-flex items-center gap-2 rounded-full bg-sea-500 px-7 py-3.5 text-sm font-extrabold text-ark-950 shadow-xl shadow-sea-500/25 transition-all hover:-translate-y-0.5 hover:bg-sea-400"
            >
              <span>{n.primaryCta}</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href="/partner"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-6 py-3.5 text-sm font-bold text-white backdrop-blur transition-colors hover:bg-white/20"
            >
              <LogIn className="h-4 w-4 text-sea-300" />
              <span>{n.secondaryCta}</span>
            </Link>
          </div>
        </div>

        {/* Partner Category Preview Cards -> Sub-Landing Pages */}
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {n.categories.map((cat, idx) => {
            const Icon = NETWORK_CAT_ICONS[cat.id] || Stethoscope;
            return (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.07, ease: EASE }}
              >
                <Link
                  href={cat.href}
                  className="group flex h-full flex-col justify-between rounded-3xl border border-white/10 bg-white/[0.05] p-6 backdrop-blur-md transition-all duration-300 hover:-translate-y-1.5 hover:border-sea-400/50 hover:bg-white/[0.09]"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-sea-500/20 text-sea-300 transition-transform duration-300 group-hover:scale-110">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="font-mono text-xs font-bold text-white/30">
                        0{idx + 1}
                      </span>
                    </div>
                    <p className="mt-4 text-[10px] font-extrabold uppercase tracking-wider text-sea-300">
                      {cat.tag}
                    </p>
                    <h3 className="mt-1 text-lg font-extrabold text-white">
                      {cat.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-slate-300">
                      {cat.desc}
                    </p>
                  </div>

                  <span className="mt-5 inline-flex items-center gap-1.5 border-t border-white/10 pt-4 text-xs font-bold text-sea-300 transition-transform group-hover:translate-x-0.5">
                    <span>{n.learnMore}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  Section 3: Frequently Asked Questions (#faq)                              */
/* -------------------------------------------------------------------------- */

function FaqHomeSection({ lang }) {
  const faq = getPlatformCopy(lang).home.faq;
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <section
      id="faq"
      className="relative overflow-hidden bg-slate-50 py-24 sm:py-28"
    >
      <div className="mx-auto max-w-4xl px-6">
        <div className="text-center">
          <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-sea-700">
            <span className="h-px w-6 bg-current" />
            {faq.eyebrow}
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-ark-900 sm:text-5xl">
            {faq.title}{" "}
            <span className="bg-gradient-to-r from-ark-800 to-sea-500 bg-clip-text text-transparent">
              {faq.titleHighlight}
            </span>
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-slate-600">
            {faq.subtitle}
          </p>
        </div>

        <div className="mt-12 space-y-3">
          {faq.items.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={item.q}
                className={`overflow-hidden rounded-3xl border bg-white transition-all duration-300 ${
                  isOpen
                    ? "border-sea-300 shadow-lg shadow-sea-900/5"
                    : "border-slate-200/90 hover:border-sea-200"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 px-6 py-5 text-start"
                >
                  <div className="min-w-0">
                    <span className="inline-block rounded-full bg-sea-50 px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-sea-700">
                      {item.cat}
                    </span>
                    <h3 className="mt-1.5 text-sm font-extrabold text-ark-900 sm:text-base">
                      {item.q}
                    </h3>
                  </div>
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                      isOpen
                        ? "rotate-180 border-ark-950 bg-ark-950 text-white"
                        : "border-slate-200 bg-slate-50 text-slate-500"
                    }`}
                  >
                    <ChevronDown className="h-4 w-4" />
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: EASE }}
                      className="overflow-hidden"
                    >
                      <p className="border-t border-slate-100 px-6 pb-6 pt-4 text-sm leading-relaxed text-slate-600">
                        {item.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  Footer                                                                    */
/* -------------------------------------------------------------------------- */

function Footer({ lang }) {
  const t = TRANSLATIONS[lang] || TRANSLATIONS.en;
  const pc = getPlatformCopy(lang);
  const nh = pc.networkHub;

  return (
    <footer className="relative overflow-hidden bg-ark-950 text-slate-400">
      <div
        aria-hidden
        className="absolute left-1/2 top-0 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-sea-400/60 to-transparent"
      />

      <div className="relative mx-auto grid max-w-7xl gap-12 px-6 pb-12 pt-16 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr]">
        <div>
          <Image
            src={logoFullLight}
            alt="ArkMED Global Health"
            width={900}
            height={812}
            className="h-28 w-auto"
          />
          <p className="mt-4 max-w-xs text-sm">{t.footer.tagline}</p>
          <ul className="mt-6 space-y-2.5 text-sm">
            {[
              [Mail, ARKMED_CONTACT.email],
              [Phone, ARKMED_CONTACT.phonePrimary],
              [MapPin, ARKMED_CONTACT.address],
            ].map(([Icon, text]) => (
              <li key={text} className="flex items-center gap-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/5 text-sea-400">
                  <Icon className="h-4 w-4" />
                </span>
                <span>{text}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-bold text-white">{pc.nav.concierge}</h4>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li>
              <Link href="/concierge" className="transition-colors hover:text-sea-300">
                {pc.nav.concierge}
              </Link>
            </li>
            <li>
              <Link href="/account" className="transition-colors hover:text-sea-300">
                {pc.nav.clientAccount}
              </Link>
            </li>
            <li>
              <a href="#faq" className="transition-colors hover:text-sea-300">
                {pc.nav.faq}
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-bold text-white">{pc.nav.network}</h4>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li>
              <Link href="/network" className="transition-colors hover:text-sea-300">
                {pc.nav.network}
              </Link>
            </li>
            <li>
              <Link href="/network/doctors" className="transition-colors hover:text-sea-300">
                {nh.categories.doctors.title}
              </Link>
            </li>
            <li>
              <Link href="/network/clinics" className="transition-colors hover:text-sea-300">
                {nh.categories.clinics.title}
              </Link>
            </li>
            <li>
              <Link href="/network/hospitals" className="transition-colors hover:text-sea-300">
                {nh.categories.hospitals.title}
              </Link>
            </li>
            <li>
              <Link href="/network/suppliers" className="transition-colors hover:text-sea-300">
                {nh.categories.suppliers.title}
              </Link>
            </li>
            <li>
              <Link href="/partner" className="transition-colors hover:text-sea-300">
                {pc.nav.partnerLogin}
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="relative border-t border-white/10 py-6">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 text-xs sm:flex-row">
          <p>{t.footer.rights}</p>
          <a
            href="#"
            aria-label="Back to top"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-sea-300 transition-colors hover:border-sea-400/60"
          >
            <ArrowUp className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}

/* -------------------------------------------------------------------------- */
/*  Main Page (arkmed.az — Strictly 3 Sections: Concierge, Network, FAQ)      */
/* -------------------------------------------------------------------------- */

export default function HomePage() {
  const [lang, setLang] = useAppLang();

  return (
    <main className="overflow-x-clip bg-white font-sans antialiased">
      <Navbar lang={lang} setLang={setLang} />
      <ConciergeHomeSection lang={lang} />
      <NetworkHomeSection lang={lang} />
      <FaqHomeSection lang={lang} />
      <Footer lang={lang} />
    </main>
  );
}
