"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  Building2,
  CheckCircle2,
  Hospital,
  LogIn,
  Package,
  ShieldCheck,
  Sparkles,
  Stethoscope,
} from "lucide-react";

import logoMark from "../public/network-logo-mark.png";
import { LanguageSwitcher, useAppLang } from "../lib/langStore";
import { getPlatformCopy } from "../lib/networkHubTranslations";
import PartnerApplicationForm from "./PartnerApplicationForm";
import SiteFooter from "./SiteFooter";

const EASE = [0.22, 1, 0.36, 1];

const CAT_ICONS = {
  doctors: Stethoscope,
  clinics: Building2,
  hospitals: Hospital,
  suppliers: Package,
};

export default function NetworkCategoryLanding({ categoryKey = "doctors" }) {
  const [lang, setLang] = useAppLang();
  const pc = getPlatformCopy(lang);
  const nh = pc.networkHub;
  const cat = nh.categories[categoryKey] || nh.categories.doctors;
  const Icon = CAT_ICONS[categoryKey] || Stethoscope;

  const categoryNav = [
    { key: "doctors", href: "/network/doctors", label: nh.categories.doctors.title, icon: Stethoscope },
    { key: "clinics", href: "/network/clinics", label: nh.categories.clinics.title, icon: Building2 },
    { key: "hospitals", href: "/network/hospitals", label: nh.categories.hospitals.title, icon: Hospital },
    { key: "suppliers", href: "/network/suppliers", label: nh.categories.suppliers.title, icon: Package },
  ];

  return (
    <div className="min-h-screen bg-slate-50 font-sans antialiased">
      {/* Sticky Header with ArkMed Network & ArkMed Concierge */}
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur-2xl">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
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
                href="/network"
                className="inline-flex items-center gap-1 rounded-full bg-ark-950 px-3 py-1 text-xs font-bold text-white shadow-xs"
              >
                <ArrowLeft className="h-3 w-3 text-sea-300" />
                {pc.nav.network}
              </Link>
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
              className="inline-flex items-center gap-1.5 rounded-full bg-ark-950 px-4 py-2 text-xs font-bold text-white shadow-md transition-colors hover:bg-sea-600"
            >
              <span>{nh.jumpToForm}</span>
              <ArrowDown className="h-3.5 w-3.5 text-sea-300" />
            </a>
          </div>
        </div>

        {/* Category Switcher Sub-Bar */}
        <div className="border-t border-slate-100 bg-slate-50/80">
          <div className="mx-auto flex max-w-7xl items-center gap-1.5 overflow-x-auto px-4 py-2 sm:px-6">
            <Link
              href="/network"
              className="shrink-0 rounded-full border border-slate-200 bg-white px-3 py-1 text-[11px] font-bold text-slate-600 transition-colors hover:border-sea-300 hover:text-ark-900"
            >
              ← {nh.backToNetwork}
            </Link>
            {categoryNav.map((item) => {
              const ItemIcon = item.icon;
              const isCurrent = item.key === categoryKey;
              return (
                <Link
                  key={item.key}
                  href={item.href}
                  className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-1 text-[11px] font-bold transition-all ${
                    isCurrent
                      ? "bg-sea-600 text-white shadow-xs"
                      : "border border-slate-200 bg-white text-slate-600 hover:border-sea-300 hover:text-ark-900"
                  }`}
                >
                  <ItemIcon className="h-3 w-3" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </header>

      {/* Category Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-ark-950 via-ark-900 to-sea-950 py-16 text-white sm:py-20">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-sea-400/20 blur-[120px]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-[0.06] [background-image:linear-gradient(#fff_1px,transparent_1px),linear-gradient(90deg,#fff_1px,transparent_1px)] [background-size:44px_44px]"
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-10 lg:grid-cols-[1.25fr_0.9fr] lg:items-center">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-sea-400/35 bg-sea-400/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-sea-200">
                <Icon className="h-3.5 w-3.5 text-sea-300" />
                {cat.badge}
              </span>

              <h1 className="mt-5 text-3xl font-black tracking-tight sm:text-5xl">
                {cat.headline}{" "}
                <span className="bg-gradient-to-r from-sea-300 via-sky-200 to-white bg-clip-text text-transparent">
                  {cat.headlineHighlight}
                </span>
              </h1>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
                {cat.subtitle}
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="#partner-application-form"
                  className="inline-flex items-center gap-2 rounded-full bg-sea-500 px-6 py-3 text-xs font-extrabold text-ark-950 shadow-xl shadow-sea-500/25 transition-all hover:-translate-y-0.5 hover:bg-sea-400 sm:text-sm"
                >
                  <Sparkles className="h-4 w-4" />
                  <span>{cat.ctaText}</span>
                  <ArrowDown className="h-4 w-4" />
                </a>
                <Link
                  href="/concierge"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-6 py-3 text-xs font-bold text-white backdrop-blur transition-colors hover:bg-white/20 sm:text-sm"
                >
                  <span>{pc.nav.concierge}</span>
                  <ArrowRight className="h-4 w-4 text-sea-300" />
                </Link>
              </div>
            </div>

            <div className="grid gap-3.5 sm:grid-cols-3 lg:grid-cols-1">
              {cat.metrics.map((m) => (
                <div
                  key={m.label}
                  className="flex items-center justify-between rounded-3xl border border-white/10 bg-white/[0.06] px-5 py-4 backdrop-blur-md"
                >
                  <div>
                    <p className="text-lg font-black text-sea-300">{m.value}</p>
                    <p className="mt-0.5 text-xs font-medium text-slate-300">
                      {m.label}
                    </p>
                  </div>
                  <BadgeCheck className="h-6 w-6 shrink-0 text-sea-400/80" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-sea-700">
            <span className="h-px w-6 bg-current" />
            {nh.whyJoinEyebrow}
          </span>
          <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-ark-900 sm:text-4xl">
            {nh.whyJoinTitle}
          </h2>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {cat.benefits.map((b, idx) => (
            <motion.div
              key={b.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.05, ease: EASE }}
              className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-xs transition-all hover:-translate-y-1 hover:border-sea-300 hover:shadow-lg"
            >
              <div className="flex items-center justify-between">
                <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-sea-50 text-sea-700 ring-1 ring-sea-100">
                  <CheckCircle2 className="h-5 w-5" />
                </span>
                <span className="font-mono text-xs font-bold text-slate-300">
                  0{idx + 1}
                </span>
              </div>
              <h3 className="mt-4 text-base font-extrabold text-ark-900">
                {b.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm">
                {b.desc}
              </p>
            </motion.div>
          ))}
        </div>

        {/* 3-Step Approval Flow Strip */}
        <div className="mt-14 rounded-[2rem] border border-sea-200/80 bg-gradient-to-r from-ark-950 via-ark-900 to-sea-950 p-6 text-white sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-widest text-sea-300">
                {nh.howEyebrow}
              </p>
              <h3 className="mt-1 text-xl font-extrabold">
                {nh.howTitle}{" "}
                <span className="text-sea-300">{nh.howHighlight}</span>
              </h3>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-sea-400/30 bg-sea-400/10 px-3.5 py-1 text-xs font-bold text-sea-200">
              <ShieldCheck className="h-3.5 w-3.5" />
              Super Admin Verified
            </span>
          </div>

          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {nh.steps.map((s) => (
              <div
                key={s.num}
                className="rounded-2xl border border-white/10 bg-white/[0.04] p-4"
              >
                <span className="font-mono text-xs font-black text-sea-300">
                  STEP {s.num}
                </span>
                <h4 className="mt-1.5 text-sm font-extrabold text-white">
                  {s.title}
                </h4>
                <p className="mt-1 text-xs leading-relaxed text-slate-300">
                  {s.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Embedded Partner Application Form (pre-selected to this category) */}
      <div className="mx-auto max-w-5xl px-4 pb-24 sm:px-6">
        <PartnerApplicationForm
          defaultType={cat.type}
          id="partner-application-form"
        />
      </div>

      <SiteFooter lang={lang} />
    </div>
  );
}

