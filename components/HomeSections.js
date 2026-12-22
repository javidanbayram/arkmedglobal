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
  Bone,
  Bot,
  Brain,
  Building2,
  CalendarCheck,
  Check,
  CheckCircle2,
  Clock,
  Cpu,
  Droplets,
  Ear,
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
  Scale,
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
  ShieldCheck,
  Bone,
  Brain,
  Scale,
  Ear,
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
/*  2A. HOMEPAGE 4-CATEGORY CTA HUB (Opens 4 Dedicated Pages)                 */
/* -------------------------------------------------------------------------- */

const SERVICES_HUB_T = {
  en: {
    eyebrow: "ArkMED Core Pillars",
    title: "Four Dedicated",
    titleHighlight: "Healthcare Divisions.",
    subtitle:
      "Select a division to open its dedicated page with full service details, partner pathways, and tailored coordination.",
    cards: [
      {
        id: "medical-tourism",
        num: "01",
        tag: "18 Clinical Specialties",
        title: "Medical Tourism",
        desc: "End-to-end international patient coordination across 18 specialties — IVF, Dentistry, Hair Transplant, Cardiology, Oncology, Orthopedics, Naftalan & more.",
        highlights: ["18 Specialties", "Azerbaijan & Global Hubs", "Full Travel Care"],
        cta: "Explore Medical Tourism",
        href: "/medical-tourism",
        icon: "Plane",
        theme: "from-ark-950 via-ark-900 to-sea-950 text-white border-ark-800",
        dark: true,
        badgeCls: "bg-sea-400/20 text-sea-200 border-sea-400/30",
        btnCls: "bg-sea-500 text-ark-950 hover:bg-sea-400 shadow-sea-500/25",
      },
      {
        id: "medical-consulting",
        num: "02",
        tag: "B2B Advisory",
        title: "Medical Consulting",
        desc: "Hospital & clinic management advisory, International Patient Department (IPD) design, global partnerships, and JCI / ISO accreditation readiness.",
        highlights: ["Hospital Operations", "IPD Architecture", "JCI / ISO Readiness"],
        cta: "Open Medical Consulting",
        href: "/medical-consulting",
        icon: "BarChart3",
        theme: "from-white via-slate-50 to-sky-50/70 text-ark-900 border-slate-200/90",
        dark: false,
        badgeCls: "bg-sky-100 text-sky-800 border-sky-200",
        btnCls: "bg-ark-950 text-white hover:bg-sea-600 shadow-ark-950/15",
      },
      {
        id: "healthcare-marketing",
        num: "03",
        tag: "Growth & SMM",
        title: "Healthcare Marketing",
        desc: "Compliant medical brand positioning, healthcare SMM studios, multilingual patient acquisition funnels, and physician reputation management.",
        highlights: ["Healthcare SMM", "Multilingual Funnels", "Doctor Branding"],
        cta: "Open Healthcare Marketing",
        href: "/healthcare-marketing",
        icon: "Megaphone",
        theme: "from-white via-sea-50/40 to-emerald-50/50 text-ark-900 border-sea-200/80",
        dark: false,
        badgeCls: "bg-sea-100 text-sea-800 border-sea-200",
        btnCls: "bg-ark-950 text-white hover:bg-sea-600 shadow-ark-950/15",
      },
      {
        id: "medical-procurement",
        num: "04",
        tag: "9 Equipment Categories",
        title: "Medical Procurement",
        desc: "Certified medical equipment, diagnostic imaging, laboratory systems, consumables, and direct RFQ access via verified ArkMed Network suppliers.",
        highlights: ["CE & ISO 13485", "9 Product Lines", "ArkMed Network RFQs"],
        cta: "Explore Medical Procurement",
        href: "/medical-procurement",
        icon: "Package",
        theme: "from-indigo-950 via-ark-950 to-slate-900 text-white border-indigo-900/70",
        dark: true,
        badgeCls: "bg-indigo-400/20 text-indigo-200 border-indigo-300/30",
        btnCls: "bg-white text-ark-950 hover:bg-sea-300 shadow-black/20",
      },
    ],
  },
  az: {
    eyebrow: "ArkMED Əsas İstiqamətlər",
    title: "Dörd İxtisaslaşmış",
    titleHighlight: "Səhiyyə Bölməsi.",
    subtitle:
      "Tam xidmət kataloqu, prosedurlar və fərdi əməkdaşlıq imkanları üçün istənilən istiqamətin öz səhifəsinə keçid edin.",
    cards: [
      {
        id: "medical-tourism",
        num: "01",
        tag: "18 Tibbi Sahə",
        title: "Tibbi Turizm",
        desc: "IVF, Stomatologiya, Saç Əkimi, Kardiologiya, Onkologiya, Ortopediya, Naftalan və daha çox — 18 ixtisaslaşmış tibbi sahə üzrə tam koordinasiya.",
        highlights: ["18 Tibbi Sahə", "Azərbaycan və Dünya", "Tam Səyahət Dəstəyi"],
        cta: "Tibbi Turizm Səhifəsinə Keç",
        href: "/medical-tourism",
        icon: "Plane",
        theme: "from-ark-950 via-ark-900 to-sea-950 text-white border-ark-800",
        dark: true,
        badgeCls: "bg-sea-400/20 text-sea-200 border-sea-400/30",
        btnCls: "bg-sea-500 text-ark-950 hover:bg-sea-400 shadow-sea-500/25",
      },
      {
        id: "medical-consulting",
        num: "02",
        tag: "B2B Məsləhət",
        title: "Tibbi Konsaltinq",
        desc: "Klinika və xəstəxanalar üçün idarəetmə konsaltinqi, beynəlxalq pasiyent şöbəsinin (IPD) qurulması və JCI / ISO akkreditasiyasına hazırlıq.",
        highlights: ["Klinika İdarəetməsi", "IPD Qurulması", "JCI / ISO Hazırlıq"],
        cta: "Tibbi Konsaltinq Səhifəsinə Keç",
        href: "/medical-consulting",
        icon: "BarChart3",
        theme: "from-white via-slate-50 to-sky-50/70 text-ark-900 border-slate-200/90",
        dark: false,
        badgeCls: "bg-sky-100 text-sky-800 border-sky-200",
        btnCls: "bg-ark-950 text-white hover:bg-sea-600 shadow-ark-950/15",
      },
      {
        id: "healthcare-marketing",
        num: "03",
        tag: "İnkişaf və SMM",
        title: "Səhiyyə Marketinqi",
        desc: "Tibbi brend strategiyası, səhiyyə SMM, çoxdilli rəqəmsal reklam kampaniyaları və həkim şəxsi brendinqi ilə beynəlxalq pasiyent cəlbi.",
        highlights: ["Səhiyyə SMM", "Çoxdilli Reklam", "Həkim Brendinqi"],
        cta: "Səhiyyə Marketinqi Səhifəsinə Keç",
        href: "/healthcare-marketing",
        icon: "Megaphone",
        theme: "from-white via-sea-50/40 to-emerald-50/50 text-ark-900 border-sea-200/80",
        dark: false,
        badgeCls: "bg-sea-100 text-sea-800 border-sea-200",
        btnCls: "bg-ark-950 text-white hover:bg-sea-600 shadow-ark-950/15",
      },
      {
        id: "medical-procurement",
        num: "04",
        tag: "9 Təchizat Kateqoriyası",
        title: "Tibbi Təchizat",
        desc: "Sertifikatlı tibbi avadanlıq, diaqnostika, laboratoriya sistemləri, sərf materialları və ArkMed Network təchizatçılarından birbaşa qiymət sorğusu.",
        highlights: ["CE və ISO 13485", "9 Kataloq Sahəsi", "ArkMed Network RFQ"],
        cta: "Tibbi Təchizat Səhifəsinə Keç",
        href: "/medical-procurement",
        icon: "Package",
        theme: "from-indigo-950 via-ark-950 to-slate-900 text-white border-indigo-900/70",
        dark: true,
        badgeCls: "bg-indigo-400/20 text-indigo-200 border-indigo-300/30",
        btnCls: "bg-white text-ark-950 hover:bg-sea-300 shadow-black/20",
      },
    ],
  },
  ru: {
    eyebrow: "Ключевые направления ArkMED",
    title: "Четыре профильных",
    titleHighlight: "направления медицины.",
    subtitle:
      "Выберите нужное направление, чтобы перейти на отдельную страницу с полным перечнем услуг и партнёрскими решениями.",
    cards: [
      {
        id: "medical-tourism",
        num: "01",
        tag: "18 специальностей",
        title: "Медицинский туризм",
        desc: "Полное сопровождение пациентов по 18 направлениям — ЭКО, стоматология, кардиология, онкология, ортопедия, нейрохирургия, нафталан и др.",
        highlights: ["18 направлений", "Азербайджан и мир", "Полный консьерж"],
        cta: "Открыть Медтуризм",
        href: "/medical-tourism",
        icon: "Plane",
        theme: "from-ark-950 via-ark-900 to-sea-950 text-white border-ark-800",
        dark: true,
        badgeCls: "bg-sea-400/20 text-sea-200 border-sea-400/30",
        btnCls: "bg-sea-500 text-ark-950 hover:bg-sea-400 shadow-sea-500/25",
      },
      {
        id: "medical-consulting",
        num: "02",
        tag: "B2B Консалтинг",
        title: "Медицинский консалтинг",
        desc: "Операционное управление клиниками, создание международных отделов (IPD), глобальные партнёрства и подготовка к аккредитации JCI / ISO.",
        highlights: ["Управление клиниками", "Отдел IPD", "Аккредитация JCI/ISO"],
        cta: "Открыть Медконсалтинг",
        href: "/medical-consulting",
        icon: "BarChart3",
        theme: "from-white via-slate-50 to-sky-50/70 text-ark-900 border-slate-200/90",
        dark: false,
        badgeCls: "bg-sky-100 text-sky-800 border-sky-200",
        btnCls: "bg-ark-950 text-white hover:bg-sea-600 shadow-ark-950/15",
      },
      {
        id: "healthcare-marketing",
        num: "03",
        tag: "Рост и SMM",
        title: "Медицинский маркетинг",
        desc: "Бренд-стратегия клиник, медицинский SMM, мультиязычные воронки привлечения иностранных пациентов и личный бренд врачей.",
        highlights: ["Медицинский SMM", "Международный трафик", "Бренд врача"],
        cta: "Открыть Медмаркетинг",
        href: "/healthcare-marketing",
        icon: "Megaphone",
        theme: "from-white via-sea-50/40 to-emerald-50/50 text-ark-900 border-sea-200/80",
        dark: false,
        badgeCls: "bg-sea-100 text-sea-800 border-sea-200",
        btnCls: "bg-ark-950 text-white hover:bg-sea-600 shadow-ark-950/15",
      },
      {
        id: "medical-procurement",
        num: "04",
        tag: "9 категорий каталога",
        title: "Медицинские закупки",
        desc: "Сертифицированное медоборудование, диагностика, лаборатории, расходные материалы и прямые запросы цен (RFQ) у поставщиков в ArkMed Network.",
        highlights: ["CE и ISO 13485", "9 категорий", "RFQ в ArkMed Network"],
        cta: "Открыть Медзакупки",
        href: "/medical-procurement",
        icon: "Package",
        theme: "from-indigo-950 via-ark-950 to-slate-900 text-white border-indigo-900/70",
        dark: true,
        badgeCls: "bg-indigo-400/20 text-indigo-200 border-indigo-300/30",
        btnCls: "bg-white text-ark-950 hover:bg-sea-300 shadow-black/20",
      },
    ],
  },
  ar: {
    eyebrow: "القطاعات الأساسية في ArkMED",
    title: "أربعة أقسام متخصصة",
    titleHighlight: "للرعاية الصحية.",
    subtitle:
      "اختر أي قسم لفتح صفحته المخصصة واستكشاف كامل الخدمات والشراكات وخيارات التنسيق.",
    cards: [
      {
        id: "medical-tourism",
        num: "01",
        tag: "18 تخصصاً طبياً",
        title: "السياحة العلاجية",
        desc: "تنسيق علاجي متكامل للمرضى الدوليين عبر 18 تخصصاً طبياً — الخصوبة، الأسنان، القلب، الأورام، العظام، الأعصاب، نفطلان والمزيد.",
        highlights: ["18 تخصصاً", "أذربيجان والعالم", "تنسيق السفر والإقامة"],
        cta: "افتح صفحة السياحة العلاجية",
        href: "/medical-tourism",
        icon: "Plane",
        theme: "from-ark-950 via-ark-900 to-sea-950 text-white border-ark-800",
        dark: true,
        badgeCls: "bg-sea-400/20 text-sea-200 border-sea-400/30",
        btnCls: "bg-sea-500 text-ark-950 hover:bg-sea-400 shadow-sea-500/25",
      },
      {
        id: "medical-consulting",
        num: "02",
        tag: "استشارات B2B",
        title: "الاستشارات الطبية",
        desc: "استشارات الإدارة والتشغيل للمستشفيات والعيادات، تأسيس أقسام المرضى الدوليين، والشراكات العالمية وتأهيل الاعتماد الدولي JCI / ISO.",
        highlights: ["إدارة المستشفيات", "قسم المرضى الدوليين", "اعتماد JCI / ISO"],
        cta: "افتح صفحة الاستشارات الطبية",
        href: "/medical-consulting",
        icon: "BarChart3",
        theme: "from-white via-slate-50 to-sky-50/70 text-ark-900 border-slate-200/90",
        dark: false,
        badgeCls: "bg-sky-100 text-sky-800 border-sky-200",
        btnCls: "bg-ark-950 text-white hover:bg-sea-600 shadow-ark-950/15",
      },
      {
        id: "healthcare-marketing",
        num: "03",
        tag: "النمو والتسويق",
        title: "التسويق الصحي",
        desc: "بناء العلامة الطبية، إدارة السوشيال ميديا الصحية، حملات استقطاب المرضى الدوليين بلغات متعددة، وبناء السمعة الرقمية للأطباء.",
        highlights: ["سوشيال ميديا صحية", "حملات متعددة اللغات", "هوية الأطباء"],
        cta: "افتح صفحة التسويق الصحي",
        href: "/healthcare-marketing",
        icon: "Megaphone",
        theme: "from-white via-sea-50/40 to-emerald-50/50 text-ark-900 border-sea-200/80",
        dark: false,
        badgeCls: "bg-sea-100 text-sea-800 border-sea-200",
        btnCls: "bg-ark-950 text-white hover:bg-sea-600 shadow-ark-950/15",
      },
      {
        id: "medical-procurement",
        num: "04",
        tag: "9 فئات توريد",
        title: "التوريد الطبي",
        desc: "أجهزة ومعدات ومستهلكات طبية ومخبرية معتمدة مع وصول مباشر إلى الموردين الموثقين وطلب عروض الأسعار (RFQ) عبر ArkMed Network.",
        highlights: ["CE و ISO 13485", "9 فئات منتجات", "عروض أسعار عبر الشبكة"],
        cta: "افتح صفحة التوريد الطبي",
        href: "/medical-procurement",
        icon: "Package",
        theme: "from-indigo-950 via-ark-950 to-slate-900 text-white border-indigo-900/70",
        dark: true,
        badgeCls: "bg-indigo-400/20 text-indigo-200 border-indigo-300/30",
        btnCls: "bg-white text-ark-950 hover:bg-sea-300 shadow-black/20",
      },
    ],
  },
};

const HUB_ICONS = { Plane, BarChart3, Megaphone, Package };

export function ServicesHubSection({ lang = "en" }) {
  const hub = SERVICES_HUB_T[lang] || SERVICES_HUB_T.en;

  return (
    <section
      id="medical-tourism"
      className="relative overflow-hidden bg-slate-50 py-24 sm:py-28"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-60 [background-image:radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:26px_26px] [mask-image:radial-gradient(ellipse_at_center,black_25%,transparent_80%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-32 top-10 h-96 w-96 rounded-full bg-sea-200/45 blur-[120px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -left-32 bottom-10 h-96 w-96 rounded-full bg-indigo-200/35 blur-[120px]"
      />

      <div className="relative mx-auto max-w-7xl px-6">
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewport}
            transition={{ duration: 0.7, ease: EASE }}
          >
            <SectionEyebrow>{hub.eyebrow}</SectionEyebrow>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-ark-900 sm:text-5xl">
              {hub.title}{" "}
              <span className="bg-gradient-to-r from-ark-800 to-sea-500 bg-clip-text text-transparent">
                {hub.titleHighlight}
              </span>
            </h2>
          </motion.div>
          <p className="max-w-md text-sm leading-relaxed text-slate-600">
            {hub.subtitle}
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {hub.cards.map((card, idx) => {
            const Icon = HUB_ICONS[card.icon] || Plane;
            return (
              <motion.article
                key={card.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={viewport}
                transition={{ duration: 0.6, delay: idx * 0.08, ease: EASE }}
                className={`group relative flex flex-col justify-between overflow-hidden rounded-[2.25rem] border bg-gradient-to-br p-7 shadow-lg transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl sm:p-9 ${card.theme}`}
              >
                {/* Ambient pattern & glow */}
                <div
                  aria-hidden
                  className={`pointer-events-none absolute inset-0 ${
                    card.dark
                      ? "opacity-[0.07] [background-image:linear-gradient(#fff_1px,transparent_1px),linear-gradient(90deg,#fff_1px,transparent_1px)] [background-size:38px_38px]"
                      : "opacity-[0.35] [background-image:radial-gradient(#94a3b8_0.75px,transparent_0.75px)] [background-size:20px_20px]"
                  }`}
                />
                <div
                  aria-hidden
                  className={`pointer-events-none absolute -right-16 -top-16 h-52 w-52 rounded-full blur-3xl transition-opacity duration-500 ${
                    card.dark
                      ? "bg-sea-400/20 opacity-70 group-hover:opacity-100"
                      : "bg-sea-200/60 opacity-50 group-hover:opacity-90"
                  }`}
                />

                <div className="relative">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span
                        className={`flex h-13 w-13 items-center justify-center rounded-2xl shadow-sm transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3 ${
                          card.dark
                            ? "bg-white/10 text-sea-300 ring-1 ring-white/15"
                            : "bg-ark-950 text-sea-300"
                        }`}
                      >
                        <Icon className="h-6 w-6" />
                      </span>
                      <span
                        className={`inline-flex items-center rounded-full border px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider ${card.badgeCls}`}
                      >
                        {card.tag}
                      </span>
                    </div>
                    <span
                      className={`font-mono text-2xl font-black tracking-tighter ${
                        card.dark ? "text-white/20" : "text-slate-300"
                      }`}
                    >
                      {card.num}
                    </span>
                  </div>

                  <h3 className="mt-6 text-2xl font-black tracking-tight sm:text-3xl">
                    {card.title}
                  </h3>
                  <p
                    className={`mt-3 text-sm leading-relaxed ${
                      card.dark ? "text-slate-300" : "text-slate-600"
                    }`}
                  >
                    {card.desc}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {card.highlights.map((h) => (
                      <span
                        key={h}
                        className={`rounded-full px-3 py-1 text-[11px] font-bold ${
                          card.dark
                            ? "border border-white/10 bg-white/[0.06] text-slate-200"
                            : "border border-slate-200 bg-white/90 text-ark-900"
                        }`}
                      >
                        {h}
                      </span>
                    ))}
                  </div>
                </div>

                <div
                  className={`relative mt-8 flex items-center justify-between border-t pt-6 ${
                    card.dark ? "border-white/10" : "border-slate-200/80"
                  }`}
                >
                  <Link
                    href={card.href}
                    className={`inline-flex items-center gap-2 rounded-full px-6 py-3 text-xs font-extrabold shadow-lg transition-all duration-300 group-hover:gap-3 sm:text-sm ${card.btnCls}`}
                  >
                    <span>{card.cta}</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>

                  <Link
                    href={card.href}
                    aria-label={card.title}
                    className={`flex h-10 w-10 items-center justify-center rounded-full border transition-all duration-300 group-hover:rotate-45 ${
                      card.dark
                        ? "border-white/15 bg-white/10 text-sea-300 hover:bg-white/20"
                        : "border-slate-200 bg-white text-ark-900 hover:border-sea-400"
                    }`}
                  >
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  2B. MEDICAL TOURISM (11 Services in Exact Order -> /services/<slug>)      */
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

export function ConsultingMarketingSection({ lang = "en", mode = "both" }) {
  const cm = getHomeSectionsT(lang).consultingMarketing;
  const f = cm.form;
  const initialTrack =
    mode === "marketing" ? "marketing" : mode === "consulting" ? "consulting" : "consulting";
  const [track, setTrack] = useState(initialTrack);
  const [org, setOrg] = useState("");
  const [contact, setContact] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [err, setErr] = useState("");
  const [refId, setRefId] = useState(null);

  const showConsulting = mode === "both" || mode === "consulting";
  const showMarketing = mode === "both" || mode === "marketing";
  const headerTitle =
    mode === "consulting"
      ? cm.consulting.title
      : mode === "marketing"
      ? cm.marketing.title
      : cm.title;
  const headerHighlight =
    mode === "both" ? cm.titleHighlight : "";
  const headerSubtitle =
    mode === "consulting"
      ? cm.consulting.desc
      : mode === "marketing"
      ? cm.marketing.desc
      : cm.subtitle;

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
            {headerTitle}{" "}
            {headerHighlight && (
              <span className="bg-gradient-to-r from-ark-800 to-sea-500 bg-clip-text text-transparent">
                {headerHighlight}
              </span>
            )}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
            {headerSubtitle}
          </p>
        </div>

        <div className={`mt-14 grid gap-6 ${mode === "both" ? "lg:grid-cols-2" : "mx-auto max-w-4xl"}`}>
          {/* Pillar 1: Medical Consulting */}
          {showConsulting && (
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
          )}

          {/* Pillar 2: Healthcare Marketing */}
          {showMarketing && (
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
          )}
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
/*  8. MEDICAL PROCUREMENT (9 Categories Catalog + ArkMed Network CTA)        */
/* -------------------------------------------------------------------------- */

const PROCUREMENT_NETWORK_CTA = {
  en: {
    badge: "ArkMed Network · Verified Medical Supply Companies",
    title: "Request Quotes Directly from Verified Suppliers on ArkMed Network",
    desc: "Compare certified manufacturers, distributors, and medical supply companies on ArkMed Network. Open any supplier profile to inspect their CE/ISO certifications, downloadable catalogs, and submit a Request a Quote (RFQ) directly.",
    primaryBtn: "Browse Medical Supply Companies",
    secondaryBtn: "Explore Full ArkMed Network",
    selectedPrefix: "Selected category:",
    highlights: [
      "Direct RFQ form on every supplier profile",
      "Verified CE / ISO 13485 certificates & PDF catalogs",
      "All quotes vetted by ArkMED Super Admin",
    ],
  },
  az: {
    badge: "ArkMed Network · Təsdiqlənmiş Tibbi Təchizat Şirkətləri",
    title: "ArkMed Network Təchizatçılarından Birbaşa Qiymət Sorğusu (RFQ) Göndərin",
    desc: "ArkMed Network platformasında sertifikatlı istehsalçılar, distribyutorlar və tibbi təchizat şirkətləri ilə tanış olun. İstənilən təchizatçının profilinə daxil olaraq kataloqları yükləyin və birbaşa Qiymət Sorğusu (RFQ) göndərin.",
    primaryBtn: "Təchizat Şirkətlərinə Bax",
    secondaryBtn: "ArkMed Network-ü Kəşf Et",
    selectedPrefix: "Seçilmiş kateqoriya:",
    highlights: [
      "Hər təchizatçının profilində birbaşa Qiymət Sorğusu (RFQ) formu",
      "Təsdiqlənmiş CE / ISO 13485 sertifikatları və PDF kataloqlar",
      "Bütün sorğular ArkMED Super Admin nəzarəti ilə yönləndirilir",
    ],
  },
  ru: {
    badge: "ArkMed Network · Проверенные поставщики медоборудования",
    title: "Запрашивайте цены (RFQ) напрямую у поставщиков в ArkMed Network",
    desc: "Изучайте профили сертифицированных производителей, дистрибьюторов и компаний медтехники в ArkMed Network. Открывайте профили, скачивайте каталоги и отправляйте запрос цены (RFQ) напрямую.",
    primaryBtn: "Открыть компании медснабжения",
    secondaryBtn: "Перейти в ArkMed Network",
    selectedPrefix: "Выбранная категория:",
    highlights: [
      "Форма запроса цены (RFQ) в профиле каждого поставщика",
      "Проверенные сертификаты CE / ISO 13485 и PDF-каталоги",
      "Модерация и контроль со стороны ArkMED Super Admin",
    ],
  },
  ar: {
    badge: "ArkMed Network · شركات التوريد الطبي المعتمدة",
    title: "اطلب عروض الأسعار (RFQ) مباشرة من الموردين الموثقين في ArkMed Network",
    desc: "تصفح الشركات المصنّعة والموزعين وشركات المستلزمات الطبية المعتمدة في ArkMed Network. افتح ملف أي شركة للاطلاع على الشهادات والكتالوجات وتقديم طلب عرض سعر (RFQ) مباشرة.",
    primaryBtn: "تصفح شركات التوريد الطبي",
    secondaryBtn: "استكشف ArkMed Network",
    selectedPrefix: "الفئة المختارة:",
    highlights: [
      "نموذج طلب عرض سعر (RFQ) مباشر في ملف كل مورد",
      "شهادات CE / ISO 13485 وكتالوجات PDF معتمدة",
      "توجيه ومراجعة الطلبات عبر إدارة ArkMED",
    ],
  },
};

export function ProcurementSection({ lang = "en" }) {
  const pr = getHomeSectionsT(lang).procurement;
  const cta = PROCUREMENT_NETWORK_CTA[lang] || PROCUREMENT_NETWORK_CTA.en;
  const [selectedCat, setSelectedCat] = useState(PROCUREMENT_CATEGORIES[0].id);

  const currentCatObj =
    PROCUREMENT_CATEGORIES.find((c) => c.id === selectedCat) ||
    PROCUREMENT_CATEGORIES[0];
  const currentCatT = pr.categories[selectedCat] || pr.categories.equipment;

  return (
    <section
      id="procurement"
      className="relative overflow-hidden bg-slate-50 py-20 sm:py-24"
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
            <span className="inline-flex items-center gap-1.5 rounded-full border border-sea-200 bg-sea-50 px-3 py-1 text-[11px] font-bold text-sea-800">
              <BadgeCheck className="h-3.5 w-3.5" />
              {cta.selectedPrefix} {currentCatT.title} · {currentCatObj.leadTime}
            </span>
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
                  onClick={() => setSelectedCat(cat.id)}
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

        {/* ArkMed Network Medical Supply Companies CTA Card (RFQ moved to Supplier Profiles) */}
        <div className="relative mt-12 overflow-hidden rounded-[2.5rem] border border-indigo-400/30 bg-gradient-to-br from-ark-950 via-ark-900 to-indigo-950 p-8 text-white shadow-2xl shadow-ark-950/20 sm:p-12">
          <div
            aria-hidden
            className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-sea-400/20 blur-[110px]"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-[0.06] [background-image:linear-gradient(#fff_1px,transparent_1px),linear-gradient(90deg,#fff_1px,transparent_1px)] [background-size:40px_40px]"
          />

          <div className="relative grid gap-8 lg:grid-cols-[1.35fr_1fr] lg:items-center">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-indigo-300/35 bg-indigo-400/15 px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-indigo-200">
                <Package className="h-3.5 w-3.5 text-sea-300" />
                {cta.badge}
              </span>
              <h3 className="mt-4 text-2xl font-black tracking-tight sm:text-4xl">
                {cta.title}
              </h3>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-300">
                {cta.desc}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link
                  href="/network?type=supply_company"
                  className="inline-flex items-center gap-2 rounded-full bg-sea-500 px-7 py-3.5 text-xs font-extrabold text-ark-950 shadow-xl shadow-sea-500/25 transition-all hover:-translate-y-0.5 hover:bg-sea-400 sm:text-sm"
                >
                  <Globe2 className="h-4 w-4" />
                  <span>{cta.primaryBtn}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/network"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-6 py-3.5 text-xs font-bold text-white backdrop-blur transition-colors hover:bg-white/20 sm:text-sm"
                >
                  <span>{cta.secondaryBtn}</span>
                  <ArrowUpRight className="h-4 w-4 text-sea-300" />
                </Link>
              </div>
            </div>

            <div className="space-y-3 rounded-3xl border border-white/10 bg-white/[0.05] p-6 backdrop-blur">
              {cta.highlights.map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-xs font-semibold text-slate-200"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sea-300" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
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

