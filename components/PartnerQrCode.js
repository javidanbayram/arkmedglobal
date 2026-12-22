"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import QRCode from "qrcode";
import {
  Check,
  Copy,
  Download,
  Maximize2,
  QrCode,
  ShieldCheck,
  X,
} from "lucide-react";

import logoMark from "../public/network-logo-mark.png";
import logoMarkLight from "../public/network-logo-mark-light.png";
import { useAppLang } from "../lib/langStore";
import { getPortalT } from "../lib/portalTranslations";

const EASE = [0.22, 1, 0.36, 1];

export function getPartnerProfileUrl(slug) {
  const cleanSlug = encodeURIComponent(String(slug || "").trim());
  if (typeof window === "undefined") {
    return `https://arkmed.az/concierge/${cleanSlug}`;
  }
  const { origin, pathname } = window.location;
  const basePrefix = pathname.startsWith("/arkmedglobal")
    ? "/arkmedglobal"
    : "";
  return `${origin}${basePrefix}/concierge/${cleanSlug}`;
}

function generateQrMatrix(value) {
  try {
    const qr = QRCode.create(value || "https://arkmed.az/network", {
      errorCorrectionLevel: "H",
    });
    return {
      size: qr.modules.size,
      data: qr.modules.data,
    };
  } catch {
    return { size: 0, data: [] };
  }
}

function isInCenterLogoZone(row, col, size) {
  // Keep center ~21% clear for the ArkMed logo medallion (safe under Level-H 30% ECC)
  const center = (size - 1) / 2;
  const halfSpan = size * 0.115;
  return (
    Math.abs(row - center) <= halfSpan && Math.abs(col - center) <= halfSpan
  );
}

/**
 * Pure vector Level-H QR Code with the ArkMed logo centered inside.
 * Always scannable by any iOS / Android camera.
 */
export function BrandedQrSvg({ url, size = 128, className = "" }) {
  const matrix = useMemo(() => generateQrMatrix(url), [url]);
  const n = matrix.size;
  const quiet = 2;
  const total = n + quiet * 2;

  const rects = useMemo(() => {
    if (!n) return [];
    const out = [];
    for (let r = 0; r < n; r++) {
      for (let c = 0; c < n; c++) {
        if (!matrix.data[r * n + c]) continue;
        if (isInCenterLogoZone(r, c, n)) continue;
        out.push({ x: c + quiet, y: r + quiet, key: `${r}-${c}` });
      }
    }
    return out;
  }, [matrix, n]);

  const logoBoxPx = Math.round(size * 0.25);

  return (
    <div
      style={{ width: size, height: size }}
      className={`relative inline-flex items-center justify-center overflow-hidden rounded-xl bg-white ${className}`}
    >
      {n > 0 && (
        <svg
          viewBox={`0 0 ${total} ${total}`}
          width={size}
          height={size}
          shapeRendering="crispEdges"
          aria-label="Partner Profile QR Code"
          className="h-full w-full"
        >
          <rect width={total} height={total} fill="#FFFFFF" />
          {rects.map((cell) => (
            <rect
              key={cell.key}
              x={cell.x}
              y={cell.y}
              width={1.04}
              height={1.04}
              rx={0.18}
              fill="#1B397E"
            />
          ))}
        </svg>
      )}

      {/* Centered ArkMed Logo Medallion */}
      <div
        style={{ width: logoBoxPx, height: logoBoxPx }}
        className="pointer-events-none absolute flex items-center justify-center rounded-lg border border-sea-200/90 bg-white p-1 shadow-xs"
      >
        <Image
          src={logoMark}
          alt="ArkMed"
          width={700}
          height={477}
          className="h-full w-full object-contain"
        />
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  High-Resolution Branded PNG Card Exporter (Partner Portal Download)       */
/* -------------------------------------------------------------------------- */

function drawRoundedRect(ctx, x, y, w, h, r) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + w - radius, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
  ctx.lineTo(x + w, y + h - radius);
  ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
  ctx.lineTo(x + radius, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
}

function loadImage(src) {
  return new Promise((resolve) => {
    const img = new window.Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

function wrapCanvasText(ctx, text, maxWidth) {
  const words = String(text || "")
    .trim()
    .split(/\s+/);
  const lines = [];
  let line = "";
  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = word;
    } else {
      line = test;
    }
  }
  if (line) lines.push(line);
  return lines;
}

export async function downloadBrandedQrCardPng(partner, url, footerText) {
  const W = 1200;
  const H = 1560;
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");

  // 1. Luxury Royal Navy & Electric Cyan Background (ArkMED Network Brand)
  const bgGrad = ctx.createLinearGradient(0, 0, W, H);
  bgGrad.addColorStop(0, "#0B193B");
  bgGrad.addColorStop(0.5, "#1B397E");
  bgGrad.addColorStop(1, "#0B83BE");
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, W, H);

  // Subtle ambient glow circles
  const glow1 = ctx.createRadialGradient(220, 200, 20, 220, 200, 420);
  glow1.addColorStop(0, "rgba(18, 163, 228, 0.34)");
  glow1.addColorStop(1, "rgba(18, 163, 228, 0)");
  ctx.fillStyle = glow1;
  ctx.fillRect(0, 0, W, H);

  const glow2 = ctx.createRadialGradient(W - 180, H - 220, 20, W - 180, H - 220, 460);
  glow2.addColorStop(0, "rgba(56, 184, 240, 0.28)");
  glow2.addColorStop(1, "rgba(56, 184, 240, 0)");
  ctx.fillStyle = glow2;
  ctx.fillRect(0, 0, W, H);

  // 2. Main Crisp White Card Sheet
  const cardX = 84;
  const cardY = 84;
  const cardW = W - 168;
  const cardH = H - 168;
  ctx.save();
  ctx.shadowColor = "rgba(0, 0, 0, 0.35)";
  ctx.shadowBlur = 48;
  ctx.shadowOffsetY = 20;
  drawRoundedRect(ctx, cardX, cardY, cardW, cardH, 56);
  ctx.fillStyle = "#FFFFFF";
  ctx.fill();
  ctx.restore();

  // Clip inside main white card
  ctx.save();
  drawRoundedRect(ctx, cardX, cardY, cardW, cardH, 56);
  ctx.clip();

  // 3. Top Executive Header Band inside card
  const headerH = 220;
  const headerGrad = ctx.createLinearGradient(cardX, cardY, cardX + cardW, cardY + headerH);
  headerGrad.addColorStop(0, "#0B193B");
  headerGrad.addColorStop(0.58, "#1B397E");
  headerGrad.addColorStop(1, "#0B83BE");
  ctx.fillStyle = headerGrad;
  ctx.fillRect(cardX, cardY, cardW, headerH);

  // Load ArkMed light + dark logos
  const [darkLogoImg, lightLogoImg] = await Promise.all([
    loadImage(logoMark.src),
    loadImage(logoMarkLight.src),
  ]);

  // Draw header brand lockup centered
  const hdrLogoH = 74;
  const hdrLogoW = lightLogoImg
    ? Math.round((lightLogoImg.width / lightLogoImg.height) * hdrLogoH)
    : 108;

  ctx.font = "800 50px -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif";
  const brandLeft = "Ark";
  const brandRight = "MED";
  const brandNet = " NETWORK";
  const wLeft = ctx.measureText(brandLeft).width;
  const wRight = ctx.measureText(brandRight).width;
  ctx.font = "700 28px -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif";
  const wNet = ctx.measureText(brandNet).width;

  const lockupW = hdrLogoW + 24 + wLeft + wRight + wNet;
  const lockupStartX = Math.round((W - lockupW) / 2);
  const lockupY = cardY + 72;

  if (lightLogoImg) {
    ctx.drawImage(lightLogoImg, lockupStartX, lockupY, hdrLogoW, hdrLogoH);
  }

  const textX = lockupStartX + hdrLogoW + 24;
  const textBaselineY = lockupY + 54;
  ctx.font = "800 50px -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif";
  ctx.fillStyle = "#FFFFFF";
  ctx.fillText(brandLeft, textX, textBaselineY);
  ctx.fillStyle = "#38C6FF";
  ctx.fillText(brandRight, textX + wLeft, textBaselineY);
  ctx.font = "700 28px -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif";
  ctx.fillStyle = "rgba(255,255,255,0.86)";
  ctx.fillText(brandNet, textX + wLeft + wRight + 6, textBaselineY - 2);

  // Verified Partner Pill under header brand
  const pillText = (partner.verifiedBadge || "VERIFIED PARTNER").toUpperCase();
  ctx.font = "700 20px -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif";
  const pillTextW = ctx.measureText(pillText).width;
  const pillW = pillTextW + 52;
  const pillH = 40;
  const pillX = Math.round((W - pillW) / 2);
  const pillY = cardY + 158;
  drawRoundedRect(ctx, pillX, pillY, pillW, pillH, 20);
  ctx.fillStyle = "rgba(56, 198, 255, 0.2)";
  ctx.fill();
  ctx.strokeStyle = "rgba(115, 206, 249, 0.55)";
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = "#D6F1FF";
  ctx.textAlign = "center";
  ctx.fillText(pillText, W / 2, pillY + 27);

  // 4. QR Container Frame
  const qrFrameSize = 710;
  const qrFrameX = Math.round((W - qrFrameSize) / 2);
  const qrFrameY = cardY + headerH + 64;

  ctx.save();
  ctx.shadowColor = "rgba(12, 38, 65, 0.12)";
  ctx.shadowBlur = 32;
  ctx.shadowOffsetY = 10;
  drawRoundedRect(ctx, qrFrameX, qrFrameY, qrFrameSize, qrFrameSize, 42);
  ctx.fillStyle = "#FFFFFF";
  ctx.fill();
  ctx.restore();

  drawRoundedRect(ctx, qrFrameX, qrFrameY, qrFrameSize, qrFrameSize, 42);
  ctx.strokeStyle = "#AEE3FF";
  ctx.lineWidth = 4;
  ctx.stroke();

  // Draw crisp Level-H QR Matrix
  const matrix = generateQrMatrix(url);
  const n = matrix.size;
  const pad = 48;
  const drawArea = qrFrameSize - pad * 2;
  const cellSize = drawArea / n;
  const qrOriginX = qrFrameX + pad;
  const qrOriginY = qrFrameY + pad;

  ctx.fillStyle = "#1B397E";
  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      if (!matrix.data[r * n + c]) continue;
      if (isInCenterLogoZone(r, c, n)) continue;
      const mx = qrOriginX + c * cellSize;
      const my = qrOriginY + r * cellSize;
      drawRoundedRect(ctx, mx, my, cellSize + 0.5, cellSize + 0.5, cellSize * 0.22);
      ctx.fill();
    }
  }

  // Draw Centered ArkMed Logo Medallion inside QR
  const medSize = Math.round(drawArea * 0.24);
  const medX = Math.round(qrFrameX + (qrFrameSize - medSize) / 2);
  const medY = Math.round(qrFrameY + (qrFrameSize - medSize) / 2);

  ctx.save();
  ctx.shadowColor = "rgba(12, 38, 65, 0.14)";
  ctx.shadowBlur = 16;
  drawRoundedRect(ctx, medX, medY, medSize, medSize, 28);
  ctx.fillStyle = "#FFFFFF";
  ctx.fill();
  ctx.restore();

  drawRoundedRect(ctx, medX, medY, medSize, medSize, 28);
  ctx.strokeStyle = "#73CEF9";
  ctx.lineWidth = 4;
  ctx.stroke();

  if (darkLogoImg) {
    const innerPad = 20;
    const avail = medSize - innerPad * 2;
    const ratio = darkLogoImg.width / darkLogoImg.height;
    let lw = avail;
    let lh = avail / ratio;
    if (lh > avail) {
      lh = avail;
      lw = avail * ratio;
    }
    ctx.drawImage(
      darkLogoImg,
      medX + (medSize - lw) / 2,
      medY + (medSize - lh) / 2,
      lw,
      lh
    );
  }

  // 5. Doctor / Partner Full Name + Title + Handle below QR
  ctx.textAlign = "center";
  ctx.fillStyle = "#1B397E";
  ctx.font = "800 46px -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif";
  const nameLines = wrapCanvasText(ctx, partner.name, cardW - 140).slice(0, 2);
  let curY = qrFrameY + qrFrameSize + 86;
  for (const line of nameLines) {
    ctx.fillText(line, W / 2, curY);
    curY += 56;
  }

  if (partner.title || partner.specialty) {
    ctx.fillStyle = "#0B83BE";
    ctx.font = "600 26px -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif";
    const subText = [partner.title, partner.city].filter(Boolean).join(" · ");
    ctx.fillText(subText.slice(0, 62), W / 2, curY + 6);
    curY += 46;
  }

  // Linktree URL handle pill
  const handleText = `arkmed.az/network/${partner.slug}`;
  ctx.font = "700 24px ui-monospace, SFMono-Regular, Menlo, monospace";
  const handleW = ctx.measureText(handleText).width + 64;
  const handleH = 52;
  const handleX = Math.round((W - handleW) / 2);
  const handleY = Math.min(curY + 14, cardY + cardH - 130);

  drawRoundedRect(ctx, handleX, handleY, handleW, handleH, 26);
  ctx.fillStyle = "#EDF9FF";
  ctx.fill();
  ctx.strokeStyle = "#AEE3FF";
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = "#1B397E";
  ctx.fillText(handleText, W / 2, handleY + 34);

  // Bottom Scan Hint
  ctx.fillStyle = "#64748B";
  ctx.font = "600 21px -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif";
  ctx.fillText(
    footerText || "Scan with any phone camera · ArkMed Network",
    W / 2,
    cardY + cardH - 36
  );

  ctx.restore();

  // Trigger Download
  const dataUrl = canvas.toDataURL("image/png", 1.0);
  const a = document.createElement("a");
  a.href = dataUrl;
  a.download = `arkmed-qr-${partner.slug || "partner"}.png`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
}

/* -------------------------------------------------------------------------- */
/*  1. Public Profile QR Badge (View & Scan ONLY — No Download for Guests)    */
/* -------------------------------------------------------------------------- */

export function ProfileQrBadge({ partner }) {
  const [lang] = useAppLang();
  const pt = getPortalT(lang);
  const qt = pt.qr;
  const [enlarged, setEnlarged] = useState(false);

  const profileUrl = getPartnerProfileUrl(partner.slug);

  return (
    <>
      <button
        type="button"
        onClick={() => setEnlarged(true)}
        title={qt.tapToEnlarge}
        className="group relative flex shrink-0 cursor-pointer flex-col items-center rounded-2xl border border-slate-200/90 bg-white p-2.5 shadow-sm transition-all hover:-translate-y-0.5 hover:border-sea-400 hover:shadow-md"
      >
        <BrandedQrSvg url={profileUrl} size={92} />
        <span className="mt-1.5 inline-flex items-center gap-1 text-[10px] font-bold text-slate-600 group-hover:text-sea-700">
          <QrCode className="h-3 w-3 text-sea-600" />
          {qt.scanToOpen}
        </span>
        <span className="absolute end-1.5 top-1.5 flex h-5 w-5 items-center justify-center rounded-md bg-ark-950/75 text-white opacity-0 transition-opacity group-hover:opacity-100">
          <Maximize2 className="h-2.5 w-2.5" />
        </span>
      </button>

      {/* Clean Enlarged Scan Modal (no download button for public visitors) */}
      <AnimatePresence>
        {enlarged && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setEnlarged(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-ark-950/80 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 10 }}
              transition={{ duration: 0.25, ease: EASE }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-sm overflow-hidden rounded-[2rem] border border-sea-200/40 bg-white shadow-2xl"
            >
              <div className="flex items-center justify-between bg-gradient-to-r from-ark-950 via-ark-900 to-sea-900 px-5 py-4 text-white">
                <div className="flex items-center gap-2">
                  <Image
                    src={logoMarkLight}
                    alt="ArkMed"
                    width={700}
                    height={477}
                    className="h-6 w-auto"
                  />
                  <span className="text-xs font-extrabold tracking-tight">
                    Ark<span className="text-sea-300">MED</span> Network
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setEnlarged(false)}
                  aria-label="Close QR"
                  className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="flex flex-col items-center px-6 py-7 text-center">
                <div className="rounded-3xl border-2 border-sea-200/80 bg-white p-3.5 shadow-lg shadow-ark-950/[0.06]">
                  <BrandedQrSvg url={profileUrl} size={230} />
                </div>

                <h3 className="mt-5 text-lg font-extrabold text-ark-900">
                  {partner.name}
                </h3>
                <p className="mt-0.5 text-xs font-semibold text-sea-700">
                  {partner.title}
                </p>

                <span className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-sea-200 bg-sea-50 px-3.5 py-1 font-mono text-[11px] font-bold text-ark-900">
                  /network/{partner.slug}
                </span>

                <p className="mt-3 text-[11px] leading-relaxed text-slate-500">
                  {qt.modalSub}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

/* -------------------------------------------------------------------------- */
/*  2. Partner Portal Branded QR Card + High-Res PNG Download                 */
/* -------------------------------------------------------------------------- */

export function PartnerPortalQrCard({ partner }) {
  const [lang] = useAppLang();
  const pt = getPortalT(lang);
  const qt = pt.qr;
  const [downloading, setDownloading] = useState(false);
  const [copied, setCopied] = useState(false);

  const profileUrl = getPartnerProfileUrl(partner.slug);

  const handleDownload = async () => {
    if (downloading) return;
    setDownloading(true);
    try {
      await downloadBrandedQrCardPng(partner, profileUrl, qt.verifiedFooter);
    } finally {
      setDownloading(false);
    }
  };

  const handleCopy = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(profileUrl).catch(() => {});
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  return (
    <div className="overflow-hidden rounded-[2rem] border border-sea-200/90 bg-white shadow-sm">
      <div className="grid items-center gap-6 p-6 sm:p-7 lg:grid-cols-[1fr_auto]">
        {/* Left: Description & Download Actions */}
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-sea-200 bg-sea-50 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-sea-800">
            <QrCode className="h-3.5 w-3.5 text-sea-600" />
            {qt.partnerCardEyebrow}
          </span>
          <h2 className="mt-3 text-xl font-extrabold text-ark-900 sm:text-2xl">
            {qt.partnerCardTitle}
          </h2>
          <p className="mt-2 max-w-xl text-xs leading-relaxed text-slate-600 sm:text-sm">
            {qt.partnerCardSub}
          </p>

          <div className="mt-4 inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 font-mono text-xs font-bold text-ark-900">
            <ShieldCheck className="h-4 w-4 text-sea-600" />
            <span className="truncate">arkmed.az/network/{partner.slug}</span>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              disabled={downloading}
              onClick={handleDownload}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-ark-950 px-6 py-3 text-xs font-extrabold text-white shadow-lg shadow-ark-950/20 transition-all hover:bg-sea-600 disabled:opacity-60"
            >
              <Download className="h-4 w-4 text-sea-300" />
              {downloading ? qt.downloading : qt.downloadPng}
            </button>

            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-slate-200 bg-white px-4 py-3 text-xs font-bold text-ark-900 transition-colors hover:border-sea-400 hover:bg-sea-50"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-600" />
                  <span className="text-emerald-700">{pt.common.copied}</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5 text-sea-600" />
                  {qt.copyProfileUrl}
                </>
              )}
            </button>
          </div>
        </div>

        {/* Right: Live Branded Card Graphic Preview */}
        <div className="mx-auto w-full max-w-[260px] overflow-hidden rounded-3xl border border-sea-200/90 bg-white shadow-xl shadow-ark-950/10">
          <div className="flex flex-col items-center bg-gradient-to-r from-ark-950 via-ark-900 to-sea-800 px-4 py-3 text-white">
            <div className="flex items-center gap-1.5">
              <Image
                src={logoMarkLight}
                alt="ArkMed"
                width={700}
                height={477}
                className="h-5 w-auto"
              />
              <span className="text-xs font-extrabold tracking-tight">
                Ark<span className="text-sea-300">MED</span>{" "}
                <span className="text-[9px] font-bold uppercase tracking-widest text-white/80">
                  Network
                </span>
              </span>
            </div>
          </div>

          <div className="flex flex-col items-center px-5 pb-5 pt-4 text-center">
            <div className="rounded-2xl border border-sea-200/90 bg-white p-2 shadow-xs">
              <BrandedQrSvg url={profileUrl} size={172} />
            </div>

            <p className="mt-3 text-sm font-extrabold leading-snug text-ark-900">
              {partner.name}
            </p>
            {partner.title && (
              <p className="mt-0.5 line-clamp-1 text-[11px] font-semibold text-sea-700">
                {partner.title}
              </p>
            )}
            <span className="mt-2 rounded-full bg-sea-50 px-2.5 py-0.5 font-mono text-[10px] font-bold text-ark-900">
              /network/{partner.slug}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

