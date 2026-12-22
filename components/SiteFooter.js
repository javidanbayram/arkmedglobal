"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUp, Mail, MapPin, Phone } from "lucide-react";

import logoFullLight from "../public/logo-full-light.png";
import { TRANSLATIONS } from "../app/translations";
import { ARKMED_CONTACT } from "../lib/homeSectionsData";
import { getPlatformCopy } from "../lib/networkHubTranslations";
import { useAppLang } from "../lib/langStore";

export default function SiteFooter({ lang: propLang }) {
  const [storedLang] = useAppLang();
  const lang = propLang || storedLang || "en";
  const t = TRANSLATIONS[lang] || TRANSLATIONS.en;
  const pc = getPlatformCopy(lang);
  const nh = pc.networkHub;

  return (
    <footer className="relative overflow-hidden bg-ark-950 text-slate-400">
      <div
        aria-hidden
        className="absolute left-1/2 top-0 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-sea-400/60 to-transparent"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-0 h-32 w-[520px] -translate-x-1/2 rounded-full bg-sea-500/10 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-7xl gap-12 px-6 pb-12 pt-16 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr]">
        <div>
          <Link href="/" className="inline-block">
            <Image
              src={logoFullLight}
              alt="ArkMED Global Health"
              width={900}
              height={812}
              className="h-28 w-auto"
            />
          </Link>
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
              <Link
                href="/concierge"
                className="transition-colors hover:text-sea-300"
              >
                {pc.nav.concierge}
              </Link>
            </li>
            <li>
              <Link
                href="/account"
                className="transition-colors hover:text-sea-300"
              >
                {pc.nav.clientAccount}
              </Link>
            </li>
            <li>
              <Link
                href="/#faq"
                className="transition-colors hover:text-sea-300"
              >
                {pc.nav.faq}
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-bold text-white">{pc.nav.network}</h4>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li>
              <Link
                href="/network"
                className="transition-colors hover:text-sea-300"
              >
                {pc.nav.network}
              </Link>
            </li>
            <li>
              <Link
                href="/network/doctors"
                className="transition-colors hover:text-sea-300"
              >
                {nh.categories.doctors.title}
              </Link>
            </li>
            <li>
              <Link
                href="/network/clinics"
                className="transition-colors hover:text-sea-300"
              >
                {nh.categories.clinics.title}
              </Link>
            </li>
            <li>
              <Link
                href="/network/hospitals"
                className="transition-colors hover:text-sea-300"
              >
                {nh.categories.hospitals.title}
              </Link>
            </li>
            <li>
              <Link
                href="/network/suppliers"
                className="transition-colors hover:text-sea-300"
              >
                {nh.categories.suppliers.title}
              </Link>
            </li>
            <li>
              <Link
                href="/partner"
                className="transition-colors hover:text-sea-300"
              >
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

