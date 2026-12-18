"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  Download,
  FileText,
  Printer,
  ShieldCheck,
} from "lucide-react";
import logoMark from "../../../public/network-logo-mark.png";
import { LanguageSwitcher, useAppLang } from "../../../lib/langStore";
import { getPortalT } from "../../../lib/portalTranslations";

export default function PartnerAgreementPage() {
  const [lang, setLang] = useAppLang();
  const pt = getPortalT(lang);
  const ag = pt.agreement;

  const handleDownloadFile = () => {
    const dir = lang === "ar" ? "rtl" : "ltr";
    const html = `<!DOCTYPE html>
<html lang="${lang}" dir="${dir}">
<head>
<meta charset="utf-8" />
<title>ArkMed Global — ${ag.title}</title>
<style>
  body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; max-width: 820px; margin: 40px auto; padding: 0 24px; color: #0f172a; line-height: 1.65; }
  h1 { color: #1b397e; margin-bottom: 4px; }
  .meta { color: #0b83be; font-size: 13px; margin-bottom: 28px; border-bottom: 1px solid #d6f1ff; padding-bottom: 16px; }
  h2 { color: #1b397e; margin-top: 26px; font-size: 17px; }
  p { font-size: 14px; color: #334155; }
  .footer { margin-top: 40px; padding-top: 16px; border-top: 1px solid #e2e8f0; font-size: 12px; color: #64748b; }
</style>
</head>
<body>
  <h1>ArkMed Global — ${ag.title}</h1>
  <div class="meta">ARK-LEGAL-2026-V2.1 · ${ag.footerLeft}</div>
  ${ag.sections
    .map(
      (s) =>
        `<h2>${s.num}. ${s.title}</h2>${s.body.map((p) => `<p>${p}</p>`).join("")}`
    )
    .join("\n  ")}
  <div class="footer">${ag.footerLeft} · ${ag.footerRight}</div>
</body>
</html>`;
    const blob = new Blob([html], { type: "text/html;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `ArkMed-Partner-Agreement-${lang.toUpperCase()}.html`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  return (
    <div className="min-h-screen bg-slate-100 px-4 py-8 font-sans text-slate-800 antialiased print:bg-white print:p-0">
      {/* Toolbar (hidden when printing) */}
      <div className="mx-auto mb-5 flex max-w-4xl flex-wrap items-center justify-between gap-3 print:hidden">
        <Link
          href="/network"
          className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-bold text-ark-900 shadow-xs transition-colors hover:border-sea-400 hover:bg-sea-50"
        >
          <ArrowLeft className="h-3.5 w-3.5 text-sea-600" />
          {ag.backToNetwork}
        </Link>

        <div className="flex flex-wrap items-center gap-2">
          <LanguageSwitcher lang={lang} setLang={setLang} />
          <button
            type="button"
            onClick={handleDownloadFile}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-sea-300 bg-sea-50 px-4 py-2 text-xs font-bold text-sea-800 transition-colors hover:bg-sea-100"
          >
            <Download className="h-3.5 w-3.5" />
            {ag.downloadCopy}
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-ark-950 px-4 py-2 text-xs font-bold text-white shadow-sm transition-colors hover:bg-sea-600"
          >
            <Printer className="h-3.5 w-3.5" />
            {ag.printPdf}
          </button>
        </div>
      </div>

      {/* Formal Document Sheet */}
      <article className="mx-auto max-w-4xl overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl shadow-ark-950/[0.06] print:rounded-none print:border-0 print:shadow-none">
        <div className="border-b border-slate-200 bg-gradient-to-r from-ark-950 via-ark-900 to-sea-900 px-8 py-8 text-white print:bg-white print:text-ark-950">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white p-1.5 shadow-sm">
                <Image
                  src={logoMark}
                  alt="ArkMED"
                  width={700}
                  height={477}
                  className="h-8 w-auto"
                />
              </div>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-sea-300 print:text-sea-700">
                  {ag.eyebrow}
                </p>
                <h1 className="mt-0.5 text-xl font-extrabold sm:text-2xl">
                  {ag.title}
                </h1>
              </div>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 font-mono text-[11px] font-bold text-sea-200 print:border-slate-300 print:text-slate-700">
              <FileText className="h-3.5 w-3.5" />
              ARK-LEGAL-2026-V2.1
            </span>
          </div>
          <p className="mt-4 max-w-2xl text-xs leading-relaxed text-slate-300 print:text-slate-600">
            {ag.intro}
          </p>
        </div>

        <div className="space-y-7 px-8 py-8 sm:px-10 sm:py-10">
          {ag.sections.map((sec) => (
            <section key={sec.num} className="space-y-2.5">
              <h2 className="flex items-center gap-2.5 text-base font-extrabold text-ark-900">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-sea-100 font-mono text-xs font-black text-sea-800">
                  {sec.num}
                </span>
                {sec.title}
              </h2>
              <div className="space-y-2 ps-8 text-sm leading-relaxed text-slate-600">
                {sec.body.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
            </section>
          ))}

          {/* Signature Block Preview */}
          <div className="mt-8 rounded-2xl border border-sea-200 bg-sea-50/50 p-5">
            <div className="flex items-start gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-ark-950 text-sea-300">
                <ShieldCheck className="h-5 w-5" />
              </span>
              <div className="text-xs leading-relaxed text-slate-600">
                <p className="font-extrabold text-ark-900">{ag.auditTitle}</p>
                <p className="mt-1">{ag.auditBody}</p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 pt-5 text-[11px] text-slate-400">
            <span>{ag.footerLeft}</span>
            <span>{ag.footerRight}</span>
          </div>
        </div>
      </article>
    </div>
  );
}
