"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Building2,
  CheckCircle2,
  Hospital,
  LogIn,
  Package,
  ShieldCheck,
  Sparkles,
  Stethoscope,
} from "lucide-react";

import logoMark from "../../public/network-logo-mark.png";
import { LanguageSwitcher, useAppLang } from "../../lib/langStore";
import { getPlatformCopy } from "../../lib/networkHubTranslations";
import PartnerApplicationForm from "../../components/PartnerApplicationForm";
import SiteFooter from "../../components/SiteFooter";

const EASE = [0.22, 1, 0.36, 1];

const CAT_CONFIG = [
  {
    key: "doctors",
    href: "/network/doctors",
    icon: Stethoscope,
    accent: "from-sky-500/20 to-sea-500/20",
    pill: "bg-sky-50 text-sky-700 border-sky-200",
    dark: true,
  },
  {
    key: "clinics",
    href: "/network/clinics",
    icon: Building2,
    accent: "from-sea-500/20 to-emerald-500/20",
    pill: "bg-sea-50 text-sea-700 border-sea-200",
    dark: false,
  },
  {
    key: "hospitals",
    href: "/network/hospitals",
    icon: Hospital,
    accent: "from-amber-500/20 to-sea-500/20",
    pill: "bg-amber-50 text-amber-800 border-amber-200",
    dark: false,
  },
  {
    key: "suppliers",
    href: "/network/suppliers",
    icon: Package,
    accent: "from-indigo-500/20 to-sea-500/20",
    pill: "bg-indigo-50 text-indigo-700 border-indigo-200",
    dark: true,
  },
];

/* -------------------------------------------------------------------------- */
/*  NEW ArkMed Network — Exclusively for Corporate & Medical Partners         */
/* -------------------------------------------------------------------------- */

export default function ArkMedNetworkPartnerHub() {
  const [lang, setLang] = useAppLang();
  const pc = getPlatformCopy(lang);
  const nh = pc.networkHub;

  return (
    <div className="min-h-screen bg-slate-50 font-sans antialiased">
      {/* Top Sticky Glass Header */}
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur-2xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-2.5">
            <Link href="/" className="flex shrink-0 items-center gap-2">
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
                  {nh.brandSub}
                </span>
              </div>
            </Link>

            <span className="hidden h-5 w-px bg-slate-200 md:block" />

            <div className="hidden items-center gap-1 rounded-full border border-slate-200 bg-slate-100/80 p-1 md:flex">
              <Link
                href="/"
                className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold text-slate-600 transition-colors hover:bg-white hover:text-ark-900"
              >
                <ArrowLeft className="h-3 w-3" />
                {pc.nav.mainHome}
              </Link>
              <span className="rounded-full bg-ark-950 px-3 py-1 text-xs font-bold text-white shadow-xs">
                {pc.nav.network}
              </span>
              <Link
                href="/concierge"
                className="rounded-full px-3 py-1 text-xs font-bold text-slate-600 transition-colors hover:bg-white hover:text-ark-900"
              >
                {pc.nav.concierge}
              </Link>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <LanguageSwitcher lang={lang} setLang={setLang} />
            <Link
              href="/partner"
              className="hidden items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-ark-900 transition-colors hover:border-sea-400 hover:bg-sea-50 sm:inline-flex"
            >
              <LogIn className="h-3.5 w-3.5 text-sea-600" />
              <span>{pc.nav.partnerLogin}</span>
            </Link>
            <a
              href="#partner-application-form"
              className="inline-flex items-center gap-1.5 rounded-full bg-ark-950 px-4 py-2 text-xs font-bold text-white shadow-lg shadow-ark-950/20 transition-colors hover:bg-sea-600"
            >
              <span>{nh.jumpToForm}</span>
              <ArrowDown className="h-3.5 w-3.5 text-sea-300" />
            </a>
          </div>
        </div>
      </header>

      {/* Partner Hub Hero */}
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

        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-sea-400/30 bg-sea-400/10 px-3.5 py-1 text-xs font-semibold text-sea-200">
              <span className="h-2 w-2 rounded-full bg-sea-400" />
              {nh.heroBadge}
            </div>

            <h1 className="mt-5 text-3xl font-black tracking-tight sm:text-5xl lg:text-6xl">
              {nh.heroTitle}{" "}
              <span className="bg-gradient-to-r from-sea-300 via-sky-200 to-white bg-clip-text text-transparent">
                {nh.heroTitleHighlight}
              </span>
            </h1>

            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
              {nh.heroSub}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#partner-application-form"
                className="inline-flex items-center gap-2 rounded-full bg-sea-500 px-6 py-3 text-xs font-extrabold text-ark-950 shadow-xl shadow-sea-500/25 transition-all hover:-translate-y-0.5 hover:bg-sea-400 sm:text-sm"
              >
                <Sparkles className="h-4 w-4" />
                <span>{nh.jumpToForm}</span>
                <ArrowDown className="h-4 w-4" />
              </a>
              <Link
                href="/partner"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-6 py-3 text-xs font-bold text-white backdrop-blur transition-colors hover:bg-white/20 sm:text-sm"
              >
                <LogIn className="h-4 w-4 text-sea-300" />
                <span>{nh.partnerPortal}</span>
              </Link>
              <Link
                href="/concierge"
                className="inline-flex items-center gap-1.5 rounded-full border border-sea-400/30 bg-sea-500/10 px-5 py-3 text-xs font-bold text-sea-200 transition-colors hover:bg-sea-500/20 sm:text-sm"
              >
                <span>{pc.nav.concierge}</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Partner Categories Grid (Sub-Landing Pages for Doctors, Clinics, Hospitals, Supply Companies) */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-sea-700">
              <span className="h-px w-6 bg-current" />
              {nh.categoriesEyebrow}
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-ark-900 sm:text-5xl">
              {nh.categoriesTitle}{" "}
              <span className="bg-gradient-to-r from-ark-800 to-sea-500 bg-clip-text text-transparent">
                {nh.categoriesHighlight}
              </span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-slate-600">
            {nh.categoriesSub}
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {CAT_CONFIG.map((cfg, idx) => {
            const cat = nh.categories[cfg.key];
            const Icon = cfg.icon;
            return (
              <motion.article
                key={cfg.key}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.08, ease: EASE }}
                className={`group relative flex flex-col justify-between overflow-hidden rounded-[2.25rem] border p-7 shadow-lg transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl sm:p-9 ${
                  cfg.dark
                    ? "border-ark-800 bg-gradient-to-br from-ark-950 via-ark-900 to-sea-950 text-white"
                    : "border-slate-200/90 bg-white text-ark-900"
                }`}
              >
                <div
                  aria-hidden
                  className={`pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-gradient-to-br blur-3xl ${cfg.accent}`}
                />

                <div className="relative">
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider ${
                        cfg.dark
                          ? "border-sea-400/30 bg-sea-400/15 text-sea-200"
                          : cfg.pill
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5" />
                      {cat.badge}
                    </span>
                    <span
                      className={`flex h-12 w-12 items-center justify-center rounded-2xl ${
                        cfg.dark
                          ? "bg-white/10 text-sea-300"
                          : "bg-ark-950 text-sea-300"
                      }`}
                    >
                      <Icon className="h-6 w-6" />
                    </span>
                  </div>

                  <h3 className="mt-5 text-2xl font-black tracking-tight sm:text-3xl">
                    {cat.title}
                  </h3>
                  <p
                    className={`mt-2.5 text-sm leading-relaxed ${
                      cfg.dark ? "text-slate-300" : "text-slate-600"
                    }`}
                  >
                    {cat.subtitle}
                  </p>

                  {/* Top 3 category benefits preview */}
                  <ul className="mt-5 space-y-2">
                    {cat.benefits.slice(0, 3).map((b) => (
                      <li
                        key={b.title}
                        className={`flex items-start gap-2.5 text-xs font-semibold ${
                          cfg.dark ? "text-slate-200" : "text-slate-700"
                        }`}
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sea-500" />
                        <span>{b.title}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div
                  className={`relative mt-8 flex flex-wrap items-center justify-between gap-3 border-t pt-6 ${
                    cfg.dark ? "border-white/10" : "border-slate-100"
                  }`}
                >
                  <Link
                    href={cfg.href}
                    className={`inline-flex items-center gap-2 rounded-full px-6 py-3 text-xs font-extrabold shadow-lg transition-all group-hover:gap-3 sm:text-sm ${
                      cfg.dark
                        ? "bg-sea-500 text-ark-950 hover:bg-sea-400 shadow-sea-500/25"
                        : "bg-ark-950 text-white hover:bg-sea-600 shadow-ark-950/15"
                    }`}
                  >
                    <span>{nh.openCategoryBtn}</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>

                  <Link
                    href={cfg.href}
                    aria-label={cat.title}
                    className={`flex h-10 w-10 items-center justify-center rounded-full border transition-transform group-hover:rotate-45 ${
                      cfg.dark
                        ? "border-white/15 bg-white/10 text-sea-300"
                        : "border-slate-200 bg-slate-50 text-ark-900"
                    }`}
                  >
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* How Approval -> ArkMed Concierge Works */}
        <div className="mt-16 rounded-[2.25rem] border border-slate-200 bg-white p-7 shadow-sm sm:p-10">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-sea-700">
                <span className="h-px w-6 bg-current" />
                {nh.howEyebrow}
              </span>
              <h3 className="mt-2 text-2xl font-extrabold text-ark-900 sm:text-3xl">
                {nh.howTitle}{" "}
                <span className="text-sea-600">{nh.howHighlight}</span>
              </h3>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-sea-200 bg-sea-50 px-3.5 py-1.5 text-xs font-bold text-sea-800">
              <ShieldCheck className="h-4 w-4" />
              Super Admin → ArkMed Concierge
            </span>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {nh.steps.map((s) => (
              <div
                key={s.num}
                className="rounded-3xl border border-slate-200/80 bg-slate-50/70 p-6"
              >
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-ark-950 font-mono text-xs font-black text-sea-300">
                  {s.num}
                </span>
                <h4 className="mt-4 text-base font-extrabold text-ark-900">
                  {s.title}
                </h4>
                <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm">
                  {s.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Embedded Full Partner Registration Form */}
      <section className="mx-auto max-w-5xl px-4 pb-24 sm:px-6">
        <div className="mb-8 text-center">
          <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-sea-700">
            <span className="h-px w-6 bg-current" />
            {nh.formEyebrow}
          </span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-ark-900 sm:text-4xl">
            {nh.formTitle}
          </h2>
          <p className="mx-auto mt-2 max-w-2xl text-sm text-slate-600">
            {nh.formSub}
          </p>
        </div>

        <PartnerApplicationForm
          defaultType="doctor"
          id="partner-application-form"
        />
      </section>

      <SiteFooter lang={lang} />
    </div>
  );
}
