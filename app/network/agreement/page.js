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
import logoMark from "../../../public/logo-mark.png";

const AGREEMENT_SECTIONS = [
  {
    num: "1",
    title: "Scope of ArkMed Network Partnership",
    body: [
      "This Partner Agreement & Privacy Policy ('Agreement') governs participation in the ArkMed Global Healthcare Network ('ArkMed Network') by licensed individual physicians, medical clinics, and accredited hospitals ('Partner').",
      "By completing the ArkMed Network registration form and digitally signing this Agreement, Partner applies for publication on the ArkMed Network directory, dedicated Linktree-style partner profile (/network/<handle>), and partner showcase on the main ArkMed platform.",
    ],
  },
  {
    num: "2",
    title: "Super Admin Verification & Ongoing Profile Governance",
    body: [
      "Initial publication requires verification of medical credentials, institutional accreditation, and commercial terms by the ArkMed Super Admin medical board.",
      "Once approved, Partner receives private access to the ArkMed Partner Portal (/partner) using the registered email address and password. Any subsequent modification to Partner's profile information—including credentials, specialties, pricing notes, bio, contact details, or photos—generates an automated approval request sent to the ArkMed Super Admin. Changes take effect publicly only after Super Admin approval.",
    ],
  },
  {
    num: "3",
    title: "Referral Commission & ArkMed Client Discount Policy",
    body: [
      "Prior to final approval, ArkMed's partnerships team contacts Partner directly to confirm the agreed referral commission percentage payable by Partner to ArkMed for patients referred through ArkMed.",
      "ArkMed may elect to allocate a portion of its earned commission share as a dedicated client discount (for example, offering a 5%–10% discount out of a 20% agreed commission) to international patients booking via ArkMed. Commercial commission percentages are confidential and accessible solely to ArkMed Super Admin and authorized Partner administration.",
    ],
  },
  {
    num: "4",
    title: "Data Privacy, Patient Confidentiality & Security",
    body: [
      "ArkMed processes Partner registration data, credentials, uploaded visual assets, and patient consultation inquiries strictly for network operations, medical tourism coordination, and regulatory compliance.",
      "Partner agrees to safeguard all patient consultation inquiries received through ArkMed in accordance with applicable healthcare confidentiality and international data protection standards (GDPR and local medical privacy regulations). Partner must keep Partner Portal login credentials confidential and notify ArkMed immediately of any unauthorized access.",
    ],
  },
  {
    num: "5",
    title: "Electronic Consent, Term & Termination",
    body: [
      "By checking the consent box and entering an authorized full legal name as an electronic signature on the ArkMed registration form, Partner confirms that all submitted information is truthful, accurate, and legally binding.",
      "Either party may request suspension or removal from the ArkMed Network upon written notice, subject to honoring ongoing patient care commitments and previously confirmed referral settlements.",
    ],
  },
];

export default function PartnerAgreementPage() {
  const handleDownloadFile = () => {
    const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8" />
<title>ArkMed Global — Partner Agreement & Privacy Policy (v2.1)</title>
<style>
  body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; max-width: 820px; margin: 40px auto; padding: 0 24px; color: #0f172a; line-height: 1.65; }
  h1 { color: #0c2641; margin-bottom: 4px; }
  .meta { color: #475569; font-size: 13px; margin-bottom: 28px; border-bottom: 1px solid #e2e8f0; padding-bottom: 16px; }
  h2 { color: #0c2641; margin-top: 26px; font-size: 17px; }
  p { font-size: 14px; color: #334155; }
  .footer { margin-top: 40px; padding-top: 16px; border-top: 1px solid #e2e8f0; font-size: 12px; color: #64748b; }
</style>
</head>
<body>
  <h1>ArkMed Global — Partner Agreement &amp; Privacy Policy</h1>
  <div class="meta">Document Reference: ARK-LEGAL-2026-V2.1 · Effective Date: 2026 · Headquarters: Baku, Azerbaijan</div>
  ${AGREEMENT_SECTIONS.map(
    (s) =>
      `<h2>${s.num}. ${s.title}</h2>${s.body.map((p) => `<p>${p}</p>`).join("")}`
  ).join("\n  ")}
  <div class="footer">ArkMed Global Healthcare Coordination · Electronic Acceptance &amp; Digital Signature Sample Copy</div>
</body>
</html>`;
    const blob = new Blob([html], { type: "text/html;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "ArkMed-Partner-Agreement-and-Privacy-Policy.html";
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
          Back to ArkMed Network
        </Link>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleDownloadFile}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-sea-300 bg-sea-50 px-4 py-2 text-xs font-bold text-sea-800 transition-colors hover:bg-sea-100"
          >
            <Download className="h-3.5 w-3.5" />
            Download Copy (.html)
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-ark-950 px-4 py-2 text-xs font-bold text-white shadow-sm transition-colors hover:bg-sea-600"
          >
            <Printer className="h-3.5 w-3.5" />
            Print / Save PDF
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
                  ArkMed Global · Official Sample Document
                </p>
                <h1 className="mt-0.5 text-xl font-extrabold sm:text-2xl">
                  Partner Agreement &amp; Privacy Policy
                </h1>
              </div>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 font-mono text-[11px] font-bold text-sea-200 print:border-slate-300 print:text-slate-700">
              <FileText className="h-3.5 w-3.5" />
              ARK-LEGAL-2026-V2.1
            </span>
          </div>
          <p className="mt-4 max-w-2xl text-xs leading-relaxed text-slate-300 print:text-slate-600">
            Applies to all Doctors, Clinics, and Hospitals registering on the
            ArkMed Network. Please review carefully before signing electronically
            in the registration form.
          </p>
        </div>

        <div className="space-y-7 px-8 py-8 sm:px-10 sm:py-10">
          {AGREEMENT_SECTIONS.map((sec) => (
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
                <p className="font-extrabold text-ark-900">
                  Electronic Acceptance &amp; Audit Trail
                </p>
                <p className="mt-1">
                  Your digital acceptance checkbox, typed legal signature, and
                  submission timestamp are recorded alongside your ArkMed Partner
                  application in our secure database. You may close this tab and
                  return to the registration form to sign and submit.
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 pt-5 text-[11px] text-slate-400">
            <span>ArkMed Global Healthcare Coordination · Baku, Azerbaijan</span>
            <span>Version 2.1 · Sample Partner Legal Agreement</span>
          </div>
        </div>
      </article>
    </div>
  );
}

