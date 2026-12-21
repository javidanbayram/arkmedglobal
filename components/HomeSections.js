"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Accessibility,
  Activity,
  ArrowRight,
  ArrowUpRight,
  Baby,
  BadgeCheck,
  BarChart3,
  BedDouble,
  Bot,
  Building2,
  CalendarCheck,
  Check,
  CheckCircle2,
  Clock,
  Cpu,
  Droplets,
  ExternalLink,
  Eye,
  FileCheck2,
  FileUp,
  FlaskConical,
  Globe2,
  Handshake,
  HeartHandshake,
  HeartPulse,
  Languages,
  Lock,
  Mail,
  MapPin,
  Megaphone,
  MessageCircle,
  Package,
  Phone,
  Pill,
  Plane,
  ScanLine,
  Scissors,
  Send,
  ShieldCheck,
  Smile,
  Sparkles,
  Stethoscope,
  Syringe,
  UserCheck,
  Video,
  X,
} from "lucide-react";

import {
  MEDICAL_SERVICES,
  getLocalizedService,
} from "../lib/medicalServicesData";
import {
  ARKMED_CONTACT,
  PROCUREMENT_CATEGORIES,
  getHomeSectionsT,
} from "../lib/homeSectionsData";
import {
  submitGeneralPatientInquiry,
  submitSiteForm,
} from "../lib/networkStore";

const EASE = [0.22, 1, 0.36, 1];
const viewport = { once: true, amount: 0.15 };

const SERVICE_ICONS = {
  Baby,
  Smile,
  Scissors,
  Sparkles,
  Activity,
  HeartHandshake,
  Droplets,
  Eye,
  Accessibility,
  HeartPulse,
  Stethoscope,
};

const PROC_ICONS = {
  Cpu,
  Stethoscope,
  Syringe,
  FlaskConical,
  Building2,
  ScanLine,
  Accessibility,
  BedDouble,
  Pill,
};

const WHY_ICONS = [
  UserCheck,
  Building2,
  Languages,
  Plane,
  ShieldCheck,
  HeartPulse,
];

const STAGE_ICONS = [
  MessageCircle,
  FileCheck2,
  Video,
  CalendarCheck,
  Plane,
  Stethoscope,
  HeartHandshake,
];

function SectionEyebrow({ children, light = false }) {
  return (
    <span
      className={`inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] ${
        light ? "text-sea-300" : "text-sea-700"
      }`}
    >
      <span className="h-px w-6 bg-current" />
      {children}
    </span>
  );
}

/* -------------------------------------------------------------------------- */
/*  2. MEDICAL TOURISM (11 Services in Exact Order -> /services/<slug>)       */
/* -------------------------------------------------------------------------- */

export function MedicalTourismSection({ lang = "en" }) {
  const hs = getHomeSectionsT(lang).medicalTourism;

  return (
    <section
      id="medical-tourism"
      className="relative overflow-hidden bg-slate-50 py-24 sm:py-28"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-60 [background-image:radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:24px_24px] [mask-image:radial-gradient(ellipse_at_top,black_20%,transparent_75%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-32 top-20 h-96 w-96 rounded-full bg-sea-200/40 blur-[110px]"
      />

      <div className="relative mx-auto max-w-7xl px-6">
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewport}
            transition={{ duration: 0.7, ease: EASE }}
          >
            <SectionEyebrow>{hs.eyebrow}</SectionEyebrow>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-ark-900 sm:text-5xl">
              {hs.title}{" "}
              <span className="bg-gradient-to-r from-ark-800 to-sea-500 bg-clip-text text-transparent">
                {hs.titleHighlight}
              </span>
            </h2>
          </motion.div>
          <p className="max-w-md text-sm leading-relaxed text-slate-600">
            {hs.subtitle}
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {MEDICAL_SERVICES.map((srv, idx) => {
            const loc = getLocalizedService(srv, lang);
            const Icon = SERVICE_ICONS[srv.icon] || Stethoscope;
            return (
              <motion.div
                key={srv.slug}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={viewport}
                transition={{ duration: 0.55, delay: idx * 0.04, ease: EASE }}
                className={srv.order === 11 ? "sm:col-span-2 lg:col-span-1 xl:col-span-2" : ""}
              >
                <Link
                  href={`/services/${srv.slug}`}
                  className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200/90 bg-white p-6 shadow-xs transition-all duration-300 hover:-translate-y-1.5 hover:border-sea-400 hover:shadow-xl hover:shadow-sea-900/10"
                >
                  <div
                    aria-hidden
                    className={`pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-gradient-to-br opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100 ${srv.accent}`}
                  />
                  <div className="relative flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-sea-50 text-sea-700 ring-1 ring-sea-100 transition-all duration-300 group-hover:-rotate-6 group-hover:bg-ark-950 group-hover:text-sea-300">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="font-mono text-xs font-bold text-slate-300">
                      {String(srv.order).padStart(2, "0")}
                    </span>
                  </div>

                  <h3 className="relative mt-4 text-base font-extrabold text-ark-900 transition-colors group-hover:text-sea-700">
                    {loc.title}
                  </h3>
                  <p className="relative mt-2 flex-1 text-xs leading-relaxed text-slate-600">
                    {loc.shortDesc}
                  </p>

                  <div className="relative mt-5 flex items-center justify-between border-t border-slate-100 pt-3.5 text-xs">
                    <span className="font-semibold text-slate-400">
                      {loc.procedures.length} {hs.proceduresWord} · {srv.duration}
                    </span>
                    <span className="inline-flex items-center gap-1 font-bold text-sea-700 transition-transform group-hover:translate-x-0.5">
                      {hs.viewDetails}
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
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
/*  3. WHY CHOOSE ARKMED? (6 Key Advantages)                                  */
/* -------------------------------------------------------------------------- */

export function WhyChooseSection({ lang = "en" }) {
  const wc = getHomeSectionsT(lang).whyChoose;

  return (
    <section id="why-us" className="relative overflow-hidden bg-white py-24 sm:py-28">
      <div
        aria-hidden
        className="pointer-events-none absolute -left-32 top-1/3 h-96 w-96 rounded-full bg-sea-100/70 blur-[120px]"
      />
      <div className="relative mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <SectionEyebrow>{wc.eyebrow}</SectionEyebrow>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-ark-900 sm:text-5xl">
            {wc.title}{" "}
            <span className="bg-gradient-to-r from-ark-800 to-sea-500 bg-clip-text text-transparent">
              {wc.titleHighlight}
            </span>
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
            {wc.subtitle}
          </p>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {wc.items.map((item, idx) => {
            const Icon = WHY_ICONS[idx] || ShieldCheck;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={viewport}
                transition={{ duration: 0.55, delay: idx * 0.06, ease: EASE }}
                className="group rounded-3xl border border-slate-200/90 bg-slate-50/60 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-sea-300 hover:bg-white hover:shadow-xl hover:shadow-sea-900/10 sm:p-7"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-ark-950 text-sea-300 shadow-sm transition-transform duration-300 group-hover:scale-110 group-hover:bg-sea-600 group-hover:text-white">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="font-mono text-xs font-bold text-slate-300">
                    0{idx + 1}
                  </span>
                </div>
                <h3 className="mt-5 text-lg font-extrabold text-ark-900">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {item.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  4. HOW IT WORKS (Patient Engagement Stages)                               */
/* -------------------------------------------------------------------------- */

export function HowItWorksSection({ lang = "en" }) {
  const hw = getHomeSectionsT(lang).howItWorks;

  return (
    <section
      id="how-it-works"
      className="relative overflow-hidden bg-slate-50 py-24 sm:py-28"
    >
      <div className="relative mx-auto max-w-7xl px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <SectionEyebrow>{hw.eyebrow}</SectionEyebrow>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-ark-900 sm:text-5xl">
              {hw.title}{" "}
              <span className="bg-gradient-to-r from-ark-800 to-sea-500 bg-clip-text text-transparent">
                {hw.titleHighlight}
              </span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-slate-600">
            {hw.subtitle}
          </p>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {hw.stages.map((st, idx) => {
            const Icon = STAGE_ICONS[idx] || CheckCircle2;
            return (
              <motion.div
                key={st.num}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={viewport}
                transition={{ duration: 0.55, delay: idx * 0.05, ease: EASE }}
                className={`relative flex flex-col rounded-3xl border border-slate-200/90 bg-white p-6 shadow-xs transition-all hover:-translate-y-1 hover:border-sea-400 hover:shadow-lg ${
                  idx === hw.stages.length - 1
                    ? "sm:col-span-2 lg:col-span-2 bg-gradient-to-br from-ark-950 via-ark-900 to-sea-950 text-white border-ark-800"
                    : ""
                }`}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider ${
                      idx === hw.stages.length - 1
                        ? "bg-sea-400/20 text-sea-300"
                        : "bg-sea-50 text-sea-700"
                    }`}
                  >
                    {hw.stageLabel} {st.num}
                  </span>
                  <span
                    className={`flex h-10 w-10 items-center justify-center rounded-xl ${
                      idx === hw.stages.length - 1
                        ? "bg-white/10 text-sea-300"
                        : "bg-slate-100 text-ark-900"
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                  </span>
                </div>

                <h3
                  className={`mt-4 text-base font-extrabold ${
                    idx === hw.stages.length - 1 ? "text-white" : "text-ark-900"
                  }`}
                >
                  {st.title}
                </h3>
                <p
                  className={`mt-2 flex-1 text-xs leading-relaxed sm:text-sm ${
                    idx === hw.stages.length - 1
                      ? "text-slate-300"
                      : "text-slate-600"
                  }`}
                >
                  {st.desc}
                </p>

                {idx === hw.stages.length - 1 && (
                  <div className="mt-5">
                    <a
                      href="#contact"
                      className="inline-flex items-center gap-2 rounded-full bg-sea-500 px-5 py-2.5 text-xs font-extrabold text-ark-950 shadow-lg shadow-sea-500/25 transition-colors hover:bg-sea-400"
                    >
                      {hw.cta}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  9. DESTINATIONS (Azerbaijan: Baku, Ganja, Naftalan, Goygol)               */
/* -------------------------------------------------------------------------- */

export function DestinationsSection({ lang = "en" }) {
  const dest = getHomeSectionsT(lang).destinations;

  return (
    <section
      id="destinations"
      className="relative overflow-hidden bg-white py-24 sm:py-28"
    >
      <div className="relative mx-auto max-w-7xl px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <SectionEyebrow>{dest.eyebrow}</SectionEyebrow>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-ark-900 sm:text-5xl">
              {dest.title}{" "}
              <span className="bg-gradient-to-r from-ark-800 to-sea-500 bg-clip-text text-transparent">
                {dest.titleHighlight}
              </span>
            </h2>
          </div>
          <div className="max-w-md space-y-3">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-sea-200 bg-sea-50 px-3 py-1 text-xs font-bold text-sea-800">
              <span>🇦🇿</span> {dest.badge}
            </span>
            <p className="text-sm leading-relaxed text-slate-600">
              {dest.subtitle}
            </p>
          </div>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {dest.places.map((p, idx) => (
            <motion.article
              key={p.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewport}
              transition={{ duration: 0.55, delay: idx * 0.08, ease: EASE }}
              className="group flex flex-col overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-sea-400 hover:shadow-xl"
            >
              <div
                className={`relative h-36 bg-gradient-to-br p-5 text-white ${p.gradient}`}
              >
                <div
                  aria-hidden
                  className="absolute inset-0 opacity-[0.12] [background-image:linear-gradient(#fff_1px,transparent_1px),linear-gradient(90deg,#fff_1px,transparent_1px)] [background-size:28px_28px]"
                />
                <div className="relative flex items-center justify-between">
                  <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider backdrop-blur">
                    <MapPin className="h-3 w-3 text-sea-300" />
                    Azerbaijan
                  </span>
                  <span className="font-mono text-xs font-bold text-white/40">
                    0{idx + 1}
                  </span>
                </div>
                <h3 className="relative mt-6 text-2xl font-black tracking-tight">
                  {p.name}
                </h3>
              </div>

              <div className="flex flex-1 flex-col p-5">
                <p className="text-xs font-extrabold uppercase tracking-wider text-sea-700">
                  {p.tagline}
                </p>
                <p className="mt-2.5 flex-1 text-xs leading-relaxed text-slate-600">
                  {p.desc}
                </p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {p.highlights.map((h) => (
                    <span
                      key={h}
                      className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-[10px] font-bold text-ark-900"
                    >
                      {h}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="mt-10 text-center">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full bg-ark-950 px-7 py-3.5 text-xs font-extrabold text-white shadow-lg shadow-ark-950/20 transition-all hover:bg-sea-600 sm:text-sm"
          >
            <Plane className="h-4 w-4 text-sea-300" />
            {dest.exploreCta}
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  5. ARKMED CONCIERGE (COMING SOON — Non-Active Preview)                    */
/* -------------------------------------------------------------------------- */

export function ConciergeComingSoonSection({ lang = "en" }) {
  const c = getHomeSectionsT(lang).concierge;

  return (
    <section
      id="concierge"
      className="relative overflow-hidden bg-slate-50 py-24 sm:py-28"
    >
      <div className="relative mx-auto max-w-6xl px-6">
        <div className="relative overflow-hidden rounded-[2.5rem] border border-sea-200/80 bg-gradient-to-br from-ark-950 via-ark-900 to-sea-950 p-8 text-white shadow-2xl shadow-ark-950/20 sm:p-12">
          <div
            aria-hidden
            className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-sea-400/20 blur-[110px]"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-[0.06] [background-image:linear-gradient(#fff_1px,transparent_1px),linear-gradient(90deg,#fff_1px,transparent_1px)] [background-size:44px_44px]"
          />

          <div className="relative grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-center">
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <SectionEyebrow light>{c.eyebrow}</SectionEyebrow>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/40 bg-amber-400/20 px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-amber-200">
                  <Clock className="h-3.5 w-3.5" />
                  {c.comingSoonBadge}
                </span>
              </div>

              <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
                {c.title}{" "}
                <span className="bg-gradient-to-r from-sea-300 to-amber-200 bg-clip-text text-transparent">
                  {c.titleHighlight}
                </span>
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-300">
                {c.subtitle}
              </p>

              <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
                {c.features.map((f) => (
                  <li
                    key={f}
                    className="flex items-center gap-2.5 rounded-2xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5 text-xs font-semibold text-slate-200"
                  >
                    <Check className="h-3.5 w-3.5 shrink-0 text-sea-300" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <span
                  aria-disabled="true"
                  className="inline-flex cursor-not-allowed items-center gap-2 rounded-full border border-white/15 bg-white/10 px-5 py-2.5 text-xs font-bold text-slate-300 opacity-80"
                >
                  <Lock className="h-3.5 w-3.5 text-amber-300" />
                  {c.disabledBtn}
                </span>
              </div>
              <p className="mt-3 text-[11px] text-slate-400">{c.notActiveNote}</p>
            </div>

            <div className="space-y-4">
              <div className="rounded-3xl border border-white/15 bg-white/[0.06] p-5 backdrop-blur">
                <div className="flex items-center justify-between">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/20 text-emerald-300">
                    <MessageCircle className="h-5 w-5" />
                  </span>
                  <span className="rounded-full bg-amber-400/20 px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-amber-200">
                    {c.comingSoonBadge}
                  </span>
                </div>
                <h3 className="mt-3.5 text-base font-extrabold text-white">
                  {c.whatsappRoadTitle}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-300">
                  {c.whatsappRoadDesc}
                </p>
              </div>

              <div className="rounded-3xl border border-sea-400/30 bg-white/[0.06] p-5 backdrop-blur">
                <div className="flex items-center justify-between">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-sea-400/20 text-sea-300">
                    <Bot className="h-5 w-5" />
                  </span>
                  <span className="rounded-full bg-sea-400/20 px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-sea-200">
                    AI Roadmap · {c.comingSoonBadge}
                  </span>
                </div>
                <h3 className="mt-3.5 text-base font-extrabold text-white">
                  {c.aiRoadTitle}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-300">
                  {c.aiRoadDesc}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  7. MEDICAL CONSULTING & HEALTHCARE MARKETING                              */
/* -------------------------------------------------------------------------- */

export function ConsultingMarketingSection({ lang = "en" }) {
  const cm = getHomeSectionsT(lang).consultingMarketing;
  const f = cm.form;
  const [track, setTrack] = useState("consulting");
  const [org, setOrg] = useState("");
  const [contact, setContact] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [err, setErr] = useState("");
  const [refId, setRefId] = useState(null);

  const selectTrackAndScroll = (nextTrack) => {
    setTrack(nextTrack);
    setRefId(null);
    if (typeof document !== "undefined") {
      document
        .getElementById("consulting-b2b-form")
        ?.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  const trackLabel =
    track === "marketing"
      ? f.trackMarketing
      : track === "both"
      ? f.trackBoth
      : f.trackConsulting;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!org.trim() || !contact.trim() || !email.trim() || !message.trim() || submitting) {
      return;
    }
    setSubmitting(true);
    setErr("");
    try {
      const created = await submitSiteForm({
        category: "consulting_marketing",
        source: track === "marketing" ? "healthcare_marketing" : track === "both" ? "consulting_and_marketing" : "medical_consulting",
        organization: org.trim(),
        contactName: contact.trim(),
        email: email.trim(),
        phone: phone.trim(),
        roleOrTopic: trackLabel,
        message: message.trim(),
        metadata: { track, lang },
      });
      setRefId(created?.id || "CON-SUBMITTED");
      setOrg("");
      setContact("");
      setEmail("");
      setPhone("");
      setMessage("");
    } catch (error) {
      setErr(error.message || "Could not submit request.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="consulting"
      className="relative overflow-hidden bg-white py-24 sm:py-28"
    >
      <div className="relative mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <SectionEyebrow>{cm.eyebrow}</SectionEyebrow>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-ark-900 sm:text-5xl">
            {cm.title}{" "}
            <span className="bg-gradient-to-r from-ark-800 to-sea-500 bg-clip-text text-transparent">
              {cm.titleHighlight}
            </span>
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
            {cm.subtitle}
          </p>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          {/* Pillar 1: Medical Consulting */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewport}
            transition={{ duration: 0.6, ease: EASE }}
            className="flex flex-col justify-between rounded-[2rem] border border-slate-200 bg-gradient-to-br from-ark-950 via-ark-900 to-sea-950 p-8 text-white shadow-xl"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-sea-400/15 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-sea-300">
                  {cm.consulting.badge}
                </span>
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-sea-300">
                  <BarChart3 className="h-6 w-6" />
                </span>
              </div>
              <h3 className="mt-5 text-2xl font-extrabold sm:text-3xl">
                {cm.consulting.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                {cm.consulting.desc}
              </p>

              <ul className="mt-6 space-y-3">
                {cm.consulting.points.map((pt) => (
                  <li
                    key={pt}
                    className="flex items-start gap-3 text-xs font-medium text-slate-200 sm:text-sm"
                  >
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-sea-400/20 text-sea-300">
                      <Check className="h-3 w-3" />
                    </span>
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 border-t border-white/10 pt-6">
              <button
                type="button"
                onClick={() => selectTrackAndScroll("consulting")}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-sea-500 px-6 py-3 text-xs font-extrabold text-ark-950 shadow-lg shadow-sea-500/25 transition-colors hover:bg-sea-400"
              >
                {cm.consulting.cta}
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </motion.div>

          {/* Pillar 2: Healthcare Marketing */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewport}
            transition={{ duration: 0.6, delay: 0.1, ease: EASE }}
            className="flex flex-col justify-between rounded-[2rem] border border-sea-200 bg-gradient-to-br from-sea-50 via-white to-white p-8 text-ark-900 shadow-lg"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-sea-100 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-sea-800">
                  {cm.marketing.badge}
                </span>
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-ark-950 text-sea-300">
                  <Megaphone className="h-6 w-6" />
                </span>
              </div>
              <h3 className="mt-5 text-2xl font-extrabold sm:text-3xl">
                {cm.marketing.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                {cm.marketing.desc}
              </p>

              <ul className="mt-6 space-y-3">
                {cm.marketing.points.map((pt) => (
                  <li
                    key={pt}
                    className="flex items-start gap-3 text-xs font-medium text-slate-700 sm:text-sm"
                  >
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-sea-100 text-sea-700">
                      <Check className="h-3 w-3" />
                    </span>
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 border-t border-slate-200 pt-6">
              <button
                type="button"
                onClick={() => selectTrackAndScroll("marketing")}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-ark-950 px-6 py-3 text-xs font-extrabold text-white shadow-lg shadow-ark-950/20 transition-colors hover:bg-sea-600"
              >
                {cm.marketing.cta}
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </motion.div>
        </div>

        {/* Dedicated B2B Consulting & Healthcare Marketing Inquiry Form -> Super Admin */}
        <div
          id="consulting-b2b-form"
          className="mt-10 overflow-hidden rounded-[2rem] border border-slate-200 bg-slate-50/80 p-6 shadow-sm sm:p-8"
        >
          {refId ? (
            <div className="py-8 text-center">
              <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700">
                <CheckCircle2 className="h-6 w-6" />
              </span>
              <h4 className="mt-3 text-lg font-extrabold text-ark-900">
                {f.sentTitle}
              </h4>
              <p className="mt-1 text-xs text-slate-600">
                <span className="font-mono font-bold text-sea-700">{refId}</span>{" "}
                {f.sentDesc}
              </p>
              <button
                type="button"
                onClick={() => setRefId(null)}
                className="mt-4 cursor-pointer rounded-full bg-ark-950 px-5 py-2 text-xs font-bold text-white hover:bg-sea-600"
              >
                {f.sendAnother}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h4 className="text-lg font-extrabold text-ark-900">
                    {f.title}
                  </h4>
                  <p className="mt-0.5 text-xs text-slate-500">{f.sub}</p>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {[
                    { id: "consulting", label: f.trackConsulting },
                    { id: "marketing", label: f.trackMarketing },
                    { id: "both", label: f.trackBoth },
                  ].map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setTrack(opt.id)}
                      className={`cursor-pointer rounded-full px-3.5 py-1.5 text-[11px] font-bold transition-all ${
                        track === opt.id
                          ? "bg-ark-950 text-white shadow-xs"
                          : "border border-slate-200 bg-white text-slate-600 hover:border-sea-300"
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <div>
                  <label className="text-[11px] font-bold text-slate-600">
                    {f.orgLabel}
                  </label>
                  <input
                    type="text"
                    required
                    value={org}
                    onChange={(e) => setOrg(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs text-ark-900 outline-none focus:border-sea-500"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-bold text-slate-600">
                    {f.contactLabel}
                  </label>
                  <input
                    type="text"
                    required
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs text-ark-900 outline-none focus:border-sea-500"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-bold text-slate-600">
                    {f.emailLabel}
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs text-ark-900 outline-none focus:border-sea-500"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-bold text-slate-600">
                    {f.phoneLabel}
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+994 50 000 00 00"
                    className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs text-ark-900 outline-none focus:border-sea-500"
                  />
                </div>
              </div>

              <div>
                <label className="text-[11px] font-bold text-slate-600">
                  {f.msgLabel}
                </label>
                <textarea
                  rows={3}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={f.msgPh}
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs text-ark-900 outline-none focus:border-sea-500"
                />
              </div>

              {err && (
                <p className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2 text-xs font-semibold text-rose-700">
                  {err}
                </p>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-ark-950 px-7 py-3 text-xs font-extrabold text-white shadow-lg transition-colors hover:bg-sea-600 disabled:opacity-60"
              >
                <Send className="h-3.5 w-3.5" />
                {submitting ? f.submittingBtn : f.submitBtn}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  8. MEDICAL PROCUREMENT (9 Categories + Catalog + RFQ + Supplier Contact)  */
/* -------------------------------------------------------------------------- */

export function ProcurementSection({ lang = "en" }) {
  const pr = getHomeSectionsT(lang).procurement;
  const [selectedCat, setSelectedCat] = useState(PROCUREMENT_CATEGORIES[0].id);
  const [activeTab, setActiveTab] = useState("rfq");

  // RFQ state
  const [org, setOrg] = useState("");
  const [person, setPerson] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [specs, setSpecs] = useState("");
  const [rfqBusy, setRfqBusy] = useState(false);
  const [rfqErr, setRfqErr] = useState("");
  const [rfqRef, setRfqRef] = useState(null);

  // Supplier contact state
  const [supRole, setSupRole] = useState("clinic");
  const [supOrg, setSupOrg] = useState("");
  const [supEmail, setSupEmail] = useState("");
  const [supMsg, setSupMsg] = useState("");
  const [supBusy, setSupBusy] = useState(false);
  const [supErr, setSupErr] = useState("");
  const [supRef, setSupRef] = useState(null);

  const currentCatObj =
    PROCUREMENT_CATEGORIES.find((c) => c.id === selectedCat) ||
    PROCUREMENT_CATEGORIES[0];
  const currentCatT = pr.categories[selectedCat] || pr.categories.equipment;

  const submitRfq = async (e) => {
    e.preventDefault();
    if (!org.trim() || !person.trim() || !email.trim() || !specs.trim() || rfqBusy) return;
    setRfqBusy(true);
    setRfqErr("");
    try {
      const created = await submitSiteForm({
        category: "procurement_rfq",
        source: "procurement_rfq",
        organization: org.trim(),
        contactName: person.trim(),
        email: email.trim(),
        phone: phone.trim(),
        roleOrTopic: currentCatT.title,
        message: specs.trim(),
        metadata: {
          categoryId: selectedCat,
          cert: currentCatObj.cert,
          leadTime: currentCatObj.leadTime,
          lang,
        },
      });
      setRfqRef(created?.id || "RFQ-SUBMITTED");
      setOrg("");
      setPerson("");
      setEmail("");
      setPhone("");
      setSpecs("");
    } catch (error) {
      setRfqErr(error.message || "Could not submit RFQ.");
    } finally {
      setRfqBusy(false);
    }
  };

  const submitSupplier = async (e) => {
    e.preventDefault();
    if (!supOrg.trim() || !supEmail.trim() || !supMsg.trim() || supBusy) return;
    setSupBusy(true);
    setSupErr("");
    try {
      const created = await submitSiteForm({
        category: "procurement_supplier",
        source: "procurement_supplier",
        organization: supOrg.trim(),
        contactName: supOrg.trim(),
        email: supEmail.trim(),
        roleOrTopic:
          supRole === "clinic"
            ? pr.supplier.roleClinic
            : pr.supplier.roleManufacturer,
        message: supMsg.trim(),
        metadata: {
          role: supRole,
          categoryId: selectedCat,
          categoryTitle: currentCatT.title,
          lang,
        },
      });
      setSupRef(created?.id || "SUP-SUBMITTED");
      setSupOrg("");
      setSupEmail("");
      setSupMsg("");
    } catch (error) {
      setSupErr(error.message || "Could not submit supplier inquiry.");
    } finally {
      setSupBusy(false);
    }
  };

  return (
    <section
      id="procurement"
      className="relative overflow-hidden bg-slate-50 py-24 sm:py-28"
    >
      <div className="relative mx-auto max-w-7xl px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <SectionEyebrow>{pr.eyebrow}</SectionEyebrow>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-ark-900 sm:text-5xl">
              {pr.title}{" "}
              <span className="bg-gradient-to-r from-ark-800 to-sea-500 bg-clip-text text-transparent">
                {pr.titleHighlight}
              </span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-slate-600">
            {pr.subtitle}
          </p>
        </div>

        {/* Product Catalog Grid (9 Offerings) */}
        <div className="mt-12">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <h3 className="flex items-center gap-2 text-sm font-extrabold text-ark-900">
              <Package className="h-4 w-4 text-sea-600" />
              {pr.catalogTitle}
            </h3>
            <p className="text-xs text-slate-500">{pr.catalogHint}</p>
          </div>

          <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
            {PROCUREMENT_CATEGORIES.map((cat) => {
              const Icon = PROC_ICONS[cat.icon] || Package;
              const ct = pr.categories[cat.id];
              const active = selectedCat === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => {
                    setSelectedCat(cat.id);
                    setActiveTab("rfq");
                  }}
                  className={`group flex cursor-pointer flex-col rounded-3xl border p-5 text-start transition-all duration-300 ${
                    active
                      ? "border-sea-500 bg-ark-950 text-white shadow-xl shadow-ark-950/15"
                      : "border-slate-200 bg-white text-ark-900 hover:-translate-y-0.5 hover:border-sea-300 hover:shadow-md"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`flex h-10 w-10 items-center justify-center rounded-xl ${
                        active
                          ? "bg-sea-500/20 text-sea-300"
                          : "bg-sea-50 text-sea-700"
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                        active
                          ? "bg-white/10 text-sea-200"
                          : "bg-slate-100 text-slate-500"
                      }`}
                    >
                      {cat.cert}
                    </span>
                  </div>

                  <h4 className="mt-3.5 text-sm font-extrabold">{ct.title}</h4>
                  <p
                    className={`mt-1 text-xs leading-relaxed ${
                      active ? "text-slate-300" : "text-slate-500"
                    }`}
                  >
                    {ct.desc}
                  </p>

                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {cat.samples.map((s) => (
                      <span
                        key={s}
                        className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                          active
                            ? "bg-white/10 text-slate-200"
                            : "bg-slate-100 text-slate-600"
                        }`}
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* RFQ Form + Contact Suppliers Desk */}
        <div className="mt-10 overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-lg">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 bg-slate-50/80 px-6 py-4">
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setActiveTab("rfq")}
                className={`cursor-pointer rounded-full px-4 py-2 text-xs font-extrabold transition-all ${
                  activeTab === "rfq"
                    ? "bg-ark-950 text-white shadow-sm"
                    : "border border-slate-200 bg-white text-slate-600 hover:border-sea-300"
                }`}
              >
                {pr.tabRfq}
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("supplier")}
                className={`cursor-pointer rounded-full px-4 py-2 text-xs font-extrabold transition-all ${
                  activeTab === "supplier"
                    ? "bg-ark-950 text-white shadow-sm"
                    : "border border-slate-200 bg-white text-slate-600 hover:border-sea-300"
                }`}
              >
                {pr.tabSupplier}
              </button>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-sea-200 bg-sea-50 px-3 py-1 text-[11px] font-bold text-sea-800">
              <BadgeCheck className="h-3.5 w-3.5" />
              {currentCatT.title} · {currentCatObj.leadTime}
            </span>
          </div>

          <div className="p-6 sm:p-8">
            {activeTab === "rfq" ? (
              rfqRef ? (
                <div className="py-8 text-center">
                  <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700">
                    <CheckCircle2 className="h-6 w-6" />
                  </span>
                  <h4 className="mt-3 text-lg font-extrabold text-ark-900">
                    {pr.rfq.sentTitle}
                  </h4>
                  <p className="mt-1 text-xs text-slate-600">
                    <span className="font-mono font-bold text-sea-700">
                      {rfqRef}
                    </span>{" "}
                    {pr.rfq.sentDesc}
                  </p>
                  <button
                    type="button"
                    onClick={() => setRfqRef(null)}
                    className="mt-4 cursor-pointer rounded-full bg-ark-950 px-5 py-2 text-xs font-bold text-white"
                  >
                    {pr.tabRfq}
                  </button>
                </div>
              ) : (
                <form onSubmit={submitRfq} className="space-y-4">
                  <div>
                    <h4 className="text-lg font-extrabold text-ark-900">
                      {pr.rfq.title}
                    </h4>
                    <p className="mt-1 text-xs text-slate-500">{pr.rfq.sub}</p>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    <div>
                      <label className="text-[11px] font-bold text-slate-600">
                        {pr.rfq.orgLabel}
                      </label>
                      <input
                        type="text"
                        required
                        value={org}
                        onChange={(e) => setOrg(e.target.value)}
                        className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs outline-none focus:border-sea-500 focus:bg-white"
                      />
                    </div>
                    <div>
                      <label className="text-[11px] font-bold text-slate-600">
                        {pr.rfq.contactLabel}
                      </label>
                      <input
                        type="text"
                        required
                        value={person}
                        onChange={(e) => setPerson(e.target.value)}
                        className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs outline-none focus:border-sea-500 focus:bg-white"
                      />
                    </div>
                    <div>
                      <label className="text-[11px] font-bold text-slate-600">
                        {pr.rfq.catLabel}
                      </label>
                      <select
                        value={selectedCat}
                        onChange={(e) => setSelectedCat(e.target.value)}
                        className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs font-semibold text-ark-900 outline-none focus:border-sea-500 focus:bg-white"
                      >
                        {PROCUREMENT_CATEGORIES.map((c) => (
                          <option key={c.id} value={c.id}>
                            {pr.categories[c.id].title}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="text-[11px] font-bold text-slate-600">
                        {pr.rfq.emailLabel}
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs outline-none focus:border-sea-500 focus:bg-white"
                      />
                    </div>
                    <div>
                      <label className="text-[11px] font-bold text-slate-600">
                        {pr.rfq.phoneLabel}
                      </label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+994 50 000 00 00"
                        className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs outline-none focus:border-sea-500 focus:bg-white"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-[11px] font-bold text-slate-600">
                      {pr.rfq.qtyLabel}
                    </label>
                    <textarea
                      rows={3}
                      required
                      value={specs}
                      onChange={(e) => setSpecs(e.target.value)}
                      placeholder={pr.rfq.qtyPh}
                      className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs outline-none focus:border-sea-500 focus:bg-white"
                    />
                  </div>
                  {rfqErr && (
                    <p className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2 text-xs font-semibold text-rose-700">
                      {rfqErr}
                    </p>
                  )}
                  <button
                    type="submit"
                    disabled={rfqBusy}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-ark-950 px-7 py-3 text-xs font-extrabold text-white shadow-lg transition-colors hover:bg-sea-600 disabled:opacity-60"
                  >
                    <Send className="h-3.5 w-3.5" />
                    {rfqBusy ? "..." : pr.rfq.submit}
                  </button>
                </form>
              )
            ) : supRef ? (
              <div className="py-8 text-center">
                <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700">
                  <CheckCircle2 className="h-6 w-6" />
                </span>
                <h4 className="mt-3 text-lg font-extrabold text-ark-900">
                  {pr.supplier.sentTitle}
                </h4>
                <p className="mt-1 text-xs text-slate-600">
                  <span className="font-mono font-bold text-sea-700">
                    {supRef}
                  </span>{" "}
                  · {pr.supplier.sentDesc}
                </p>
                <button
                  type="button"
                  onClick={() => setSupRef(null)}
                  className="mt-4 cursor-pointer rounded-full bg-ark-950 px-5 py-2 text-xs font-bold text-white"
                >
                  {pr.tabSupplier}
                </button>
              </div>
            ) : (
              <form onSubmit={submitSupplier} className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h4 className="text-lg font-extrabold text-ark-900">
                      {pr.supplier.title}
                    </h4>
                    <p className="mt-1 text-xs text-slate-500">
                      {pr.supplier.sub}
                    </p>
                  </div>
                  <a
                    href={`mailto:${ARKMED_CONTACT.procurementEmail}`}
                    className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1.5 text-xs font-bold text-ark-900 hover:border-sea-400"
                  >
                    <Mail className="h-3.5 w-3.5 text-sea-600" />
                    {pr.supplier.directEmailLabel}{" "}
                    {ARKMED_CONTACT.procurementEmail}
                  </a>
                </div>

                <div className="flex flex-wrap gap-2">
                  {[
                    { id: "clinic", label: pr.supplier.roleClinic },
                    { id: "manufacturer", label: pr.supplier.roleManufacturer },
                  ].map((r) => (
                    <button
                      key={r.id}
                      type="button"
                      onClick={() => setSupRole(r.id)}
                      className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-bold transition-all ${
                        supRole === r.id
                          ? "bg-sea-600 text-white"
                          : "border border-slate-200 bg-slate-50 text-slate-600"
                      }`}
                    >
                      {r.label}
                    </button>
                  ))}
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <input
                    type="text"
                    required
                    value={supOrg}
                    onChange={(e) => setSupOrg(e.target.value)}
                    placeholder={pr.rfq.orgLabel}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs outline-none focus:border-sea-500 focus:bg-white"
                  />
                  <input
                    type="email"
                    required
                    value={supEmail}
                    onChange={(e) => setSupEmail(e.target.value)}
                    placeholder={pr.rfq.emailLabel}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs outline-none focus:border-sea-500 focus:bg-white"
                  />
                </div>
                <textarea
                  rows={3}
                  required
                  value={supMsg}
                  onChange={(e) => setSupMsg(e.target.value)}
                  placeholder={pr.supplier.msgPh}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs outline-none focus:border-sea-500 focus:bg-white"
                />
                {supErr && (
                  <p className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2 text-xs font-semibold text-rose-700">
                    {supErr}
                  </p>
                )}
                <button
                  type="submit"
                  disabled={supBusy}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-sea-600 px-7 py-3 text-xs font-extrabold text-white shadow-lg transition-colors hover:bg-ark-950 disabled:opacity-60"
                >
                  <Handshake className="h-4 w-4" />
                  {supBusy ? "..." : pr.supplier.submit}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  10. CONTACT US (Official Info, Socials, Service Select & Secure Upload)   */
/* -------------------------------------------------------------------------- */

export function ContactUsSection({ lang = "en" }) {
  const ct = getHomeSectionsT(lang).contact;
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState("");
  const [message, setMessage] = useState("");
  const [files, setFiles] = useState([]);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [refId, setRefId] = useState(null);

  const handleFiles = (e) => {
    const picked = Array.from(e.target.files || []).slice(0, 4 - files.length);
    setFiles((prev) =>
      [...prev, ...picked.map((f) => ({ name: f.name, size: f.size }))].slice(
        0,
        4
      )
    );
    e.target.value = "";
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (
      !name.trim() ||
      !email.trim() ||
      !phone.trim() ||
      !message.trim() ||
      submitting
    )
      return;
    setSubmitting(true);
    setSubmitError("");
    try {
      const created = await submitGeneralPatientInquiry({
        patientName: name.trim(),
        email: email.trim(),
        phone: phone.trim(),
        serviceName: service || "Medical Tourism",
        message: message.trim(),
        attachments: files,
        source: "main_site",
      });
      setRefId(created?.id || "PAT-SUBMITTED");
      setName("");
      setEmail("");
      setPhone("");
      setService("");
      setMessage("");
      setFiles([]);
    } catch (err) {
      setSubmitError(err.message || "Could not submit your inquiry.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="relative bg-white py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.25fr] lg:items-start">
          {/* Left: Official Contact Information & Social Media */}
          <div className="rounded-[2.25rem] bg-gradient-to-br from-ark-950 via-ark-900 to-sea-950 p-8 text-white shadow-2xl shadow-ark-950/20 sm:p-10">
            <SectionEyebrow light>{ct.eyebrow}</SectionEyebrow>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
              {ct.title}{" "}
              <span className="bg-gradient-to-r from-sea-300 to-sea-200 bg-clip-text text-transparent">
                {ct.titleHighlight}
              </span>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              {ct.subtitle}
            </p>

            <div className="mt-8 space-y-4 text-sm">
              <a
                href={`tel:${ARKMED_CONTACT.phonePrimary.replace(/\s+/g, "")}`}
                className="flex items-start gap-3.5 rounded-2xl border border-white/10 bg-white/[0.05] p-4 transition-colors hover:border-sea-400/50"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sea-500/20 text-sea-300">
                  <Phone className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    {ct.phoneLabel}
                  </p>
                  <p dir="ltr" className="mt-0.5 font-extrabold text-white">
                    {ARKMED_CONTACT.phonePrimary}
                  </p>
                  <p dir="ltr" className="text-xs text-slate-400">
                    {ARKMED_CONTACT.phoneOffice}
                  </p>
                </div>
              </a>

              <a
                href={`mailto:${ARKMED_CONTACT.email}`}
                className="flex items-start gap-3.5 rounded-2xl border border-white/10 bg-white/[0.05] p-4 transition-colors hover:border-sea-400/50"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sea-500/20 text-sea-300">
                  <Mail className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    {ct.emailLabel}
                  </p>
                  <p className="mt-0.5 font-extrabold text-white">
                    {ARKMED_CONTACT.email}
                  </p>
                </div>
              </a>

              <a
                href={`https://wa.me/${ARKMED_CONTACT.whatsappNumber}`}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between gap-3.5 rounded-2xl border border-emerald-400/35 bg-emerald-500/15 p-4 transition-colors hover:bg-emerald-500/25"
              >
                <div className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500 text-ark-950">
                    <MessageCircle className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-200">
                      {ct.whatsappLabel}
                    </p>
                    <p dir="ltr" className="mt-0.5 font-extrabold text-white">
                      {ARKMED_CONTACT.whatsappDisplay}
                    </p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500 px-3 py-1 text-[11px] font-extrabold text-ark-950">
                  {ct.whatsappAction}
                  <ExternalLink className="h-3 w-3" />
                </span>
              </a>

              <div className="flex items-start gap-3.5 rounded-2xl border border-white/10 bg-white/[0.05] p-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sea-500/20 text-sea-300">
                  <MapPin className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    {ct.addressLabel}
                  </p>
                  <p className="mt-0.5 font-bold text-white">
                    {ARKMED_CONTACT.address}
                  </p>
                </div>
              </div>
            </div>

            {/* Social Media Accounts */}
            <div className="mt-7 border-t border-white/10 pt-6">
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                {ct.socialLabel}
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {ARKMED_CONTACT.socials.map((soc) => (
                  <a
                    key={soc.name}
                    href={soc.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1.5 text-xs font-bold text-slate-200 transition-colors hover:border-sea-400 hover:text-white"
                  >
                    <Globe2 className="h-3 w-3 text-sea-300" />
                    <span>{soc.name}</span>
                    <ArrowUpRight className="h-3 w-3 opacity-70" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Inquiry Form with Medical Service Selector & Secure Medical Document Upload */}
          <div className="rounded-[2.25rem] border border-slate-200 bg-slate-50/70 p-7 shadow-sm sm:p-10">
            {refId ? (
              <div className="py-12 text-center">
                <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700">
                  <CheckCircle2 className="h-7 w-7" />
                </span>
                <h3 className="mt-4 text-2xl font-extrabold text-ark-900">
                  {ct.sentTitle}
                </h3>
                <p className="mx-auto mt-2 max-w-md text-sm text-slate-600">
                  <span className="font-mono font-bold text-sea-700">
                    {refId}
                  </span>{" "}
                  {ct.sentSub}
                </p>
                <button
                  type="button"
                  onClick={() => setRefId(null)}
                  className="mt-6 cursor-pointer rounded-full bg-ark-950 px-6 py-2.5 text-xs font-extrabold text-white hover:bg-sea-600"
                >
                  {ct.sendAnother}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <h3 className="text-xl font-extrabold text-ark-900">
                    {ct.formTitle}
                  </h3>
                  <p className="mt-1 text-xs text-slate-500">{ct.formSub}</p>
                </div>

                {/* ArkMed Network Patient Account Login Banner */}
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-sea-200 bg-sea-50/70 px-4 py-3">
                  <div className="min-w-0">
                    <p className="text-xs font-extrabold text-ark-900">
                      {ct.networkLoginTitle}
                    </p>
                    <p className="text-[11px] text-slate-600">
                      {ct.networkLoginSub}
                    </p>
                  </div>
                  <Link
                    href="/account"
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-ark-950 px-4 py-2 text-[11px] font-extrabold text-white shadow-xs transition-colors hover:bg-sea-600"
                  >
                    <UserCheck className="h-3.5 w-3.5 text-sea-300" />
                    <span>{ct.networkLoginBtn}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="text-[11px] font-bold text-slate-600">
                      {ct.nameLabel}
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs text-ark-900 outline-none focus:border-sea-500"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-bold text-slate-600">
                      {ct.emailField}
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs text-ark-900 outline-none focus:border-sea-500"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="text-[11px] font-bold text-slate-600">
                      {ct.phoneField}
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+994 50 000 00 00"
                      className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs text-ark-900 outline-none focus:border-sea-500"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-bold text-slate-600">
                      {ct.serviceLabel}
                    </label>
                    <select
                      required
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs font-semibold text-ark-900 outline-none focus:border-sea-500"
                    >
                      <option value="">{ct.servicePlaceholder}</option>
                      {MEDICAL_SERVICES.map((s) => {
                        const loc = getLocalizedService(s, lang);
                        return (
                          <option key={s.slug} value={loc.title}>
                            {loc.title}
                          </option>
                        );
                      })}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="text-[11px] font-bold text-slate-600">
                    {ct.messageLabel}
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={ct.messagePh}
                    className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs text-ark-900 outline-none focus:border-sea-500"
                  />
                </div>

                {/* Secure Medical Document Upload */}
                <div className="rounded-2xl border border-dashed border-sea-300 bg-white p-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-start gap-2.5">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-sea-50 text-sea-700">
                        <FileUp className="h-4 w-4" />
                      </span>
                      <div>
                        <p className="text-xs font-extrabold text-ark-900">
                          {ct.uploadTitle}
                        </p>
                        <p className="text-[11px] text-slate-500">
                          {ct.uploadSub}
                        </p>
                      </div>
                    </div>
                    <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-sea-300 bg-sea-50 px-3.5 py-1.5 text-xs font-bold text-sea-800 hover:bg-sea-100">
                      <Lock className="h-3 w-3" />
                      <span>{ct.uploadBtn}</span>
                      <input
                        type="file"
                        multiple
                        accept=".pdf,.jpg,.jpeg,.png,.doc,.docx"
                        onChange={handleFiles}
                        className="hidden"
                      />
                    </label>
                  </div>

                  {files.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-2">
                      {files.map((f, idx) => (
                        <span
                          key={`${f.name}-${idx}`}
                          className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-[11px] font-semibold text-ark-900"
                        >
                          <span className="max-w-[180px] truncate">
                            {f.name}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              setFiles((prev) =>
                                prev.filter((_, i) => i !== idx)
                              )
                            }
                            className="cursor-pointer text-slate-400 hover:text-rose-600"
                          >
                            <X className="h-3.5 w-3.5" />
                          </button>
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {submitError && (
                  <p className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2 text-xs font-semibold text-rose-700">
                    {submitError}
                  </p>
                )}

                <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
                  <p className="flex items-center gap-1.5 text-[11px] text-slate-500">
                    <ShieldCheck className="h-4 w-4 shrink-0 text-sea-600" />
                    {ct.privacyNote}
                  </p>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full bg-ark-950 px-7 py-3 text-xs font-extrabold text-white shadow-lg shadow-ark-950/20 transition-all hover:bg-sea-600 disabled:opacity-60"
                  >
                    <Send className="h-3.5 w-3.5" />
                    {submitting ? ct.submittingBtn : ct.submitBtn}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

