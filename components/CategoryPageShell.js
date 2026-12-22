"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  BarChart3,
  Mail,
  MapPin,
  Megaphone,
  Package,
  Phone,
  Plane,
} from "lucide-react";

import logoMark from "../public/logo-mark.png";
import { LanguageSwitcher, useAppLang } from "../lib/langStore";
import { ARKMED_CONTACT } from "../lib/homeSectionsData";

const SHELL_T = {
  en: {
    backHome: "Back to Home",
    network: "ArkMed Network",
    contactBtn: "Contact Us",
    tabs: [
      { id: "medical-tourism", label: "Medical Tourism", href: "/medical-tourism", icon: Plane },
      { id: "medical-consulting", label: "Medical Consulting", href: "/medical-consulting", icon: BarChart3 },
      { id: "healthcare-marketing", label: "Healthcare Marketing", href: "/healthcare-marketing", icon: Megaphone },
      { id: "medical-procurement", label: "Medical Procurement", href: "/medical-procurement", icon: Package },
    ],
    footerRights: "© 2026 ArkMED Global Health. All rights reserved.",
  },
  az: {
    backHome: "Ana Səhifə",
    network: "ArkMed Network",
    contactBtn: "Əlaqə",
    tabs: [
      { id: "medical-tourism", label: "Tibbi Turizm", href: "/medical-tourism", icon: Plane },
      { id: "medical-consulting", label: "Tibbi Konsaltinq", href: "/medical-consulting", icon: BarChart3 },
      { id: "healthcare-marketing", label: "Səhiyyə Marketinqi", href: "/healthcare-marketing", icon: Megaphone },
      { id: "medical-procurement", label: "Tibbi Təchizat", href: "/medical-procurement", icon: Package },
    ],
    footerRights: "© 2026 ArkMED Qlobal Səhiyyə. Bütün hüquqlar qorunur.",
  },
  ru: {
    backHome: "На главную",
    network: "ArkMed Network",
    contactBtn: "Контакты",
    tabs: [
      { id: "medical-tourism", label: "Медтуризм", href: "/medical-tourism", icon: Plane },
      { id: "medical-consulting", label: "Медконсалтинг", href: "/medical-consulting", icon: BarChart3 },
      { id: "healthcare-marketing", label: "Медмаркетинг", href: "/healthcare-marketing", icon: Megaphone },
      { id: "medical-procurement", label: "Медзакупки", href: "/medical-procurement", icon: Package },
    ],
    footerRights: "© 2026 ArkMED Global Health. Все права защищены.",
  },
  ar: {
    backHome: "الرئيسية",
    network: "ArkMed Network",
    contactBtn: "تواصل معنا",
    tabs: [
      { id: "medical-tourism", label: "السياحة العلاجية", href: "/medical-tourism", icon: Plane },
      { id: "medical-consulting", label: "الاستشارات الطبية", href: "/medical-consulting", icon: BarChart3 },
      { id: "healthcare-marketing", label: "التسويق الصحي", href: "/healthcare-marketing", icon: Megaphone },
      { id: "medical-procurement", label: "التوريد الطبي", href: "/medical-procurement", icon: Package },
    ],
    footerRights: "© 2026 ArkMED Global Health. جميع الحقوق محفوظة.",
  },
};

export default function CategoryPageShell({ active, children }) {
  const [lang, setLang] = useAppLang();
  const st = SHELL_T[lang] || SHELL_T.en;

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 font-sans antialiased">
      {/* Sticky Header */}
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur-2xl">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <Link
              href="/#medical-tourism"
              className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1.5 text-xs font-bold text-ark-900 transition-colors hover:border-sea-400 hover:bg-sea-50"
            >
              <ArrowLeft className="h-3.5 w-3.5 text-sea-600" />
              <span>{st.backHome}</span>
            </Link>

            <Link href="/" className="hidden items-center gap-2 sm:inline-flex">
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

          {/* 4-Category Quick Switcher */}
          <nav
            aria-label="Service categories"
            className="order-3 flex w-full items-center gap-1 overflow-x-auto rounded-full border border-slate-200/80 bg-slate-100/80 p-1 lg:order-2 lg:w-auto"
          >
            {st.tabs.map((tab) => {
              const Icon = tab.icon;
              const isCurrent = tab.id === active;
              return (
                <Link
                  key={tab.id}
                  href={tab.href}
                  className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-bold transition-all ${
                    isCurrent
                      ? "bg-ark-950 text-white shadow-sm"
                      : "text-slate-600 hover:bg-white hover:text-ark-900"
                  }`}
                >
                  <Icon
                    className={`h-3.5 w-3.5 ${
                      isCurrent ? "text-sea-300" : "text-sea-600"
                    }`}
                  />
                  <span>{tab.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Right Actions */}
          <div className="order-2 flex items-center gap-2 lg:order-3">
            <Link
              href="/network"
              className="hidden items-center gap-1.5 rounded-full border border-sea-200 bg-sea-50 px-3.5 py-1.5 text-xs font-bold text-sea-800 transition-colors hover:bg-sea-100 sm:inline-flex"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-sea-500" />
              <span>{st.network}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
            <LanguageSwitcher lang={lang} setLang={setLang} />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">{typeof children === "function" ? children(lang) : children}</main>

      {/* Compact Footer */}
      <footer className="border-t border-slate-200/80 bg-ark-950 py-10 text-slate-400">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 sm:flex-row">
          <div className="flex flex-wrap items-center justify-center gap-5 text-xs sm:justify-start">
            <span className="inline-flex items-center gap-1.5">
              <Mail className="h-3.5 w-3.5 text-sea-400" />
              {ARKMED_CONTACT.email}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Phone className="h-3.5 w-3.5 text-sea-400" />
              {ARKMED_CONTACT.phonePrimary}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-sea-400" />
              {ARKMED_CONTACT.address}
            </span>
          </div>
          <p className="text-xs text-slate-500">{st.footerRights}</p>
        </div>
      </footer>
    </div>
  );
}

