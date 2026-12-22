"use client";

import { useRef } from "react";
import {
  Check,
  Eye,
  EyeOff,
  FileText,
  Lock,
  Upload,
  X,
} from "lucide-react";

import {
  COUNTRIES,
  slugifyHandle,
  uploadPartnerDocument,
  uploadPartnerImage,
} from "../lib/networkStore";
import {
  SUPPLY_ACTIVITY_FIELDS,
  SUPPLY_BUSINESS_ROLES,
  SUPPLY_CERTIFICATIONS,
  SUPPLY_PRODUCT_CATEGORIES,
} from "../lib/supplyCompanyConfig";

function YesNoToggle({ value, onChange, yesLabel, noLabel }) {
  return (
    <div className="mt-1.5 inline-flex rounded-xl border border-slate-200 bg-white p-0.5">
      {[
        { val: true, label: yesLabel },
        { val: false, label: noLabel },
      ].map((opt) => (
        <button
          key={String(opt.val)}
          type="button"
          onClick={() => onChange(opt.val)}
          className={`cursor-pointer rounded-lg px-4 py-1.5 text-xs font-bold transition-all ${
            value === opt.val
              ? "bg-ark-950 text-white shadow-xs"
              : "text-slate-600 hover:text-ark-900"
          }`}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}

export default function SupplyCompanyApplicationFields({
  sc,
  pt,
  name,
  setName,
  customSlug,
  setCustomSlug,
  country,
  setCountry,
  city,
  setCity,
  website,
  setWebsite,
  email,
  setEmail,
  phone,
  setPhone,
  password,
  setPassword,
  confirmPassword,
  setConfirmPassword,
  showPassword,
  setShowPassword,
  bio,
  setBio,
  avatar,
  setAvatar,
  supply,
  setSupply,
  uploading,
  setUploading,
  setUploadError,
}) {
  const regDocsRef = useRef(null);
  const presRef = useRef(null);
  const catalogRef = useRef(null);
  const certsRef = useRef(null);
  const logoRef = useRef(null);

  const effectiveSlug = customSlug || (name ? slugifyHandle(name) : "draft");

  const updateField = (key, val) => {
    setSupply((prev) => ({ ...prev, [key]: val }));
  };

  const toggleMulti = (key, item) => {
    setSupply((prev) => {
      const cur = Array.isArray(prev[key]) ? prev[key] : [];
      const next = cur.includes(item)
        ? cur.filter((x) => x !== item)
        : [...cur, item];
      return { ...prev, [key]: next };
    });
  };

  const handleSingleDoc = async (e, key, kind) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setUploadError("");
    try {
      const saved = await uploadPartnerDocument(file, effectiveSlug, kind);
      updateField(key, saved);
    } catch (err) {
      setUploadError(err.message || "Could not upload document.");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  const handleMultiDocs = async (e, key, kind, maxCount = 6) => {
    const cur = Array.isArray(supply[key]) ? supply[key] : [];
    const files = Array.from(e.target.files || []).slice(
      0,
      Math.max(0, maxCount - cur.length)
    );
    if (files.length === 0) return;
    setUploading(true);
    setUploadError("");
    try {
      const uploaded = await Promise.all(
        files.map((f, idx) =>
          uploadPartnerDocument(f, effectiveSlug, `${kind}-${cur.length + idx + 1}`)
        )
      );
      updateField(key, [...cur, ...uploaded].slice(0, maxCount));
    } catch (err) {
      setUploadError(err.message || "Could not upload document.");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  const handleLogoUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setUploadError("");
    try {
      const savedUrl = await uploadPartnerImage(file, effectiveSlug, "avatar");
      setAvatar(savedUrl);
    } catch (err) {
      setUploadError(err.message || "Could not upload logo.");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  const removeMultiDoc = (key, idx) => {
    setSupply((prev) => ({
      ...prev,
      [key]: (prev[key] || []).filter((_, i) => i !== idx),
    }));
  };

  return (
    <div className="space-y-6">
      {/* Intro Note */}
      <div className="rounded-2xl border border-indigo-200/80 bg-indigo-50/50 px-4 py-3 text-xs leading-relaxed text-indigo-950">
        <p className="font-bold">{sc.categoryFullName}</p>
        <p className="mt-0.5 text-slate-600">{sc.formIntro}</p>
        <p className="mt-1 text-[11px] font-semibold text-indigo-700">
          {sc.mandatoryNote}
        </p>
      </div>

      {/* A. General Information About the Company */}
      <div className="space-y-4 rounded-3xl border border-slate-200/80 bg-slate-50/60 p-5">
        <p className="text-xs font-extrabold uppercase tracking-wider text-ark-900">
          {sc.secA}
        </p>

        <div className="grid gap-3.5 sm:grid-cols-2">
          <div>
            <label className="text-[11px] font-bold text-slate-600">
              {sc.companyName}
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={sc.companyNamePh}
              className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs text-ark-900 outline-none focus:border-sea-500"
            />
          </div>
          <div>
            <label className="text-[11px] font-bold text-slate-600">
              {sc.contactPerson}
            </label>
            <input
              type="text"
              required
              value={supply.contactPerson}
              onChange={(e) => updateField("contactPerson", e.target.value)}
              placeholder={sc.contactPersonPh}
              className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs text-ark-900 outline-none focus:border-sea-500"
            />
          </div>
        </div>

        {/* Custom Linktree URL handle */}
        <div>
          <label className="text-[11px] font-bold text-slate-600">
            {pt.applyExtra.urlHandleLabel}
          </label>
          <div
            dir="ltr"
            className="mt-1 flex items-center overflow-hidden rounded-xl border border-slate-200 bg-white focus-within:border-sea-500"
          >
            <span className="border-r border-slate-200 bg-slate-50 px-3 py-2.5 font-mono text-[11px] font-semibold text-slate-500">
              arkmed.az/network/
            </span>
            <input
              type="text"
              value={customSlug}
              onChange={(e) =>
                setCustomSlug(
                  e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, "")
                )
              }
              placeholder={name ? slugifyHandle(name) : "medtechglobal"}
              className="min-w-0 flex-1 px-3 py-2.5 font-mono text-xs font-bold text-ark-900 outline-none"
            />
          </div>
        </div>

        <div className="grid gap-3.5 sm:grid-cols-3">
          <div>
            <label className="text-[11px] font-bold text-slate-600">
              {sc.country}
            </label>
            <select
              value={country}
              onChange={(e) => setCountry(e.target.value)}
              className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs outline-none focus:border-sea-500"
            >
              {COUNTRIES.map((c) => (
                <option key={c.name} value={c.name}>
                  {c.flag} {c.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="text-[11px] font-bold text-slate-600">
              {sc.city}
            </label>
            <input
              type="text"
              required
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder="Baku"
              className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs outline-none focus:border-sea-500"
            />
          </div>
          <div>
            <label className="text-[11px] font-bold text-slate-600">
              {sc.estYear}
            </label>
            <input
              type="number"
              min="1900"
              max="2026"
              value={supply.establishmentYear}
              onChange={(e) => updateField("establishmentYear", e.target.value)}
              placeholder={sc.estYearPh}
              className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs outline-none focus:border-sea-500"
            />
          </div>
        </div>

        <div className="grid gap-3.5 sm:grid-cols-3">
          <div>
            <label className="text-[11px] font-bold text-slate-600">
              {sc.corporateEmail}
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={sc.corporateEmailPh}
              className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs outline-none focus:border-sea-500"
            />
          </div>
          <div>
            <label className="text-[11px] font-bold text-slate-600">
              {sc.phoneWhatsapp}
            </label>
            <input
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+994 50 000 00 00"
              className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs outline-none focus:border-sea-500"
            />
          </div>
          <div>
            <label className="text-[11px] font-bold text-slate-600">
              {sc.website}
            </label>
            <input
              type="url"
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
              placeholder={sc.websitePh}
              className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs outline-none focus:border-sea-500"
            />
          </div>
        </div>

        {/* Partner Portal Password */}
        <div className="rounded-2xl border border-sea-200/80 bg-white p-4">
          <div className="flex items-center justify-between gap-2">
            <p className="flex items-center gap-1.5 text-xs font-extrabold text-ark-900">
              <Lock className="h-3.5 w-3.5 text-sea-600" />
              {pt.applyExtra.portalCredsTitle}
            </p>
            <span className="rounded-full bg-sea-50 px-2.5 py-0.5 text-[10px] font-bold text-sea-700">
              {pt.applyExtra.portalCredsBadge}
            </span>
          </div>
          <p className="mt-1 text-[11px] text-slate-500">
            {pt.applyExtra.portalCredsSub}
          </p>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <div>
              <label className="text-[11px] font-bold text-slate-600">
                {pt.applyExtra.passwordLabel}
              </label>
              <div className="relative mt-1">
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  minLength={6}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder={pt.applyExtra.passwordPh}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50/70 py-2.5 pe-9 ps-3.5 text-xs text-ark-900 outline-none focus:border-sea-500 focus:bg-white"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label="Toggle password visibility"
                  className="absolute end-2.5 top-1/2 -translate-y-1/2 cursor-pointer text-slate-400 hover:text-ark-900"
                >
                  {showPassword ? (
                    <EyeOff className="h-3.5 w-3.5" />
                  ) : (
                    <Eye className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>
            </div>
            <div>
              <label className="text-[11px] font-bold text-slate-600">
                {pt.applyExtra.confirmPasswordLabel}
              </label>
              <input
                type={showPassword ? "text" : "password"}
                required
                minLength={6}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder={pt.applyExtra.confirmPasswordPh}
                className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-xs text-ark-900 outline-none focus:border-sea-500 focus:bg-white"
              />
            </div>
          </div>
        </div>
      </div>

      {/* B. Company's Field of Activity (Multi-Select) */}
      <div className="space-y-3 rounded-3xl border border-slate-200/80 bg-slate-50/60 p-5">
        <div>
          <p className="text-xs font-extrabold uppercase tracking-wider text-ark-900">
            {sc.secB}
          </p>
          <p className="mt-0.5 text-[11px] text-slate-500">{sc.secBSub}</p>
        </div>

        <div className="grid gap-2 sm:grid-cols-2">
          {SUPPLY_ACTIVITY_FIELDS.map((field) => {
            const on = (supply.activityFields || []).includes(field);
            return (
              <button
                key={field}
                type="button"
                onClick={() => toggleMulti("activityFields", field)}
                className={`flex cursor-pointer items-center gap-2.5 rounded-xl border px-3.5 py-2.5 text-start text-xs font-semibold transition-all ${
                  on
                    ? "border-sea-500 bg-ark-950 text-white shadow-xs"
                    : "border-slate-200 bg-white text-slate-700 hover:border-sea-300"
                }`}
              >
                <span
                  className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                    on
                      ? "border-sea-400 bg-sea-500 text-ark-950"
                      : "border-slate-300 bg-slate-50"
                  }`}
                >
                  {on && <Check className="h-3 w-3 stroke-[3]" />}
                </span>
                <span>{field}</span>
              </button>
            );
          })}
        </div>

        {(supply.activityFields || []).includes("Other") && (
          <input
            type="text"
            value={supply.activityOther}
            onChange={(e) => updateField("activityOther", e.target.value)}
            placeholder={sc.otherSpecifyPh}
            className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs outline-none focus:border-sea-500"
          />
        )}
      </div>

      {/* C. Product and Service Categories (Multi-Select) */}
      <div className="space-y-3 rounded-3xl border border-slate-200/80 bg-slate-50/60 p-5">
        <div>
          <p className="text-xs font-extrabold uppercase tracking-wider text-ark-900">
            {sc.secC}
          </p>
          <p className="mt-0.5 text-[11px] text-slate-500">{sc.secCSub}</p>
        </div>

        <div className="flex flex-wrap gap-2">
          {SUPPLY_PRODUCT_CATEGORIES.map((cat) => {
            const on = (supply.productCategories || []).includes(cat);
            return (
              <button
                key={cat}
                type="button"
                onClick={() => toggleMulti("productCategories", cat)}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all ${
                  on
                    ? "border-sea-500 bg-sea-600 text-white shadow-xs"
                    : "border-slate-200 bg-white text-slate-700 hover:border-sea-300"
                }`}
              >
                {on && <Check className="h-3 w-3 stroke-[3]" />}
                <span>{cat}</span>
              </button>
            );
          })}
        </div>

        {(supply.productCategories || []).includes("Other") && (
          <input
            type="text"
            value={supply.productCategoryOther}
            onChange={(e) => updateField("productCategoryOther", e.target.value)}
            placeholder={sc.otherSpecifyPh}
            className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs outline-none focus:border-sea-500"
          />
        )}
      </div>

      {/* D. Official Company Documents and Operational Indicators */}
      <div className="space-y-4 rounded-3xl border border-slate-200/80 bg-slate-50/60 p-5">
        <p className="text-xs font-extrabold uppercase tracking-wider text-ark-900">
          {sc.secD}
        </p>

        {/* 1. Manufacturer / Distributor / Supplier */}
        <div>
          <label className="text-[11px] font-bold text-slate-700">
            {sc.businessRoleQ}
          </label>
          <div className="mt-2 flex flex-wrap gap-2">
            {SUPPLY_BUSINESS_ROLES.map((role) => {
              const on = (supply.businessRoles || []).includes(role);
              return (
                <button
                  key={role}
                  type="button"
                  onClick={() => toggleMulti("businessRoles", role)}
                  className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-4 py-1.5 text-xs font-bold transition-all ${
                    on
                      ? "border-ark-950 bg-ark-950 text-white"
                      : "border-slate-200 bg-white text-slate-600 hover:border-sea-300"
                  }`}
                >
                  {on && <Check className="h-3 w-3" />}
                  {role}
                </button>
              );
            })}
          </div>
        </div>

        {/* 2. International brands */}
        <div>
          <label className="block text-[11px] font-bold text-slate-700">
            {sc.intlBrandsQ}
          </label>
          <YesNoToggle
            value={supply.representsInternationalBrands}
            onChange={(v) => updateField("representsInternationalBrands", v)}
            yesLabel={sc.yes}
            noLabel={sc.no}
          />
          {supply.representsInternationalBrands && (
            <input
              type="text"
              value={supply.internationalBrands}
              onChange={(e) =>
                updateField("internationalBrands", e.target.value)
              }
              placeholder={sc.intlBrandsPh}
              className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs outline-none focus:border-sea-500"
            />
          )}
        </div>

        {/* 3. Certifications */}
        <div>
          <label className="text-[11px] font-bold text-slate-700">
            {sc.certsQ}
          </label>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {SUPPLY_CERTIFICATIONS.map((cert) => {
              const on = (supply.certifications || []).includes(cert);
              return (
                <button
                  key={cert}
                  type="button"
                  onClick={() => toggleMulti("certifications", cert)}
                  className={`cursor-pointer rounded-full border px-3 py-1 text-xs font-bold transition-all ${
                    on
                      ? "border-emerald-600 bg-emerald-600 text-white"
                      : "border-slate-200 bg-white text-slate-700 hover:border-emerald-300"
                  }`}
                >
                  {cert}
                </button>
              );
            })}
          </div>
          <input
            type="text"
            value={supply.certificationsOther}
            onChange={(e) => updateField("certificationsOther", e.target.value)}
            placeholder={sc.certsOtherPh}
            className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs outline-none focus:border-sea-500"
          />
        </div>

        {/* 4. Company registration & operational documents */}
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="text-xs font-bold text-ark-900">{sc.regDocsQ}</p>
              <p className="text-[11px] text-slate-400">{sc.uploadHint}</p>
            </div>
            <input
              ref={regDocsRef}
              type="file"
              accept=".pdf,image/jpeg,image/png,image/webp"
              multiple
              onChange={(e) => handleMultiDocs(e, "registrationDocs", "regdoc", 4)}
              className="hidden"
            />
            <button
              type="button"
              disabled={uploading}
              onClick={() => regDocsRef.current?.click()}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-sea-300 bg-sea-50 px-3.5 py-2 text-xs font-bold text-sea-800 hover:bg-sea-100 disabled:opacity-50"
            >
              <Upload className="h-3.5 w-3.5" />
              {uploading ? sc.uploading : sc.regDocsBtn}
            </button>
          </div>
          {(supply.registrationDocs || []).length > 0 && (
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {supply.registrationDocs.map((doc, i) => (
                <span
                  key={`${doc.name}-${i}`}
                  className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-[11px] font-semibold text-ark-900"
                >
                  <FileText className="h-3 w-3 text-sea-600" />
                  <span className="max-w-[180px] truncate">{doc.name}</span>
                  <button
                    type="button"
                    onClick={() => removeMultiDoc("registrationDocs", i)}
                    className="cursor-pointer text-slate-400 hover:text-rose-500"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </span>
              ))}
            </div>
          )}
        </div>

        {/* 5. Operating countries + 6. Export experience */}
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="text-[11px] font-bold text-slate-700">
              {sc.operatingCountriesQ}
            </label>
            <input
              type="text"
              value={supply.operatingCountries}
              onChange={(e) =>
                updateField("operatingCountries", e.target.value)
              }
              placeholder={sc.operatingCountriesPh}
              className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs outline-none focus:border-sea-500"
            />
          </div>
          <div>
            <label className="block text-[11px] font-bold text-slate-700">
              {sc.exportExpQ}
            </label>
            <YesNoToggle
              value={supply.hasExportExperience}
              onChange={(v) => updateField("hasExportExperience", v)}
              yesLabel={sc.yes}
              noLabel={sc.no}
            />
          </div>
        </div>
        {supply.hasExportExperience && (
          <input
            type="text"
            value={supply.exportExperienceDetails}
            onChange={(e) =>
              updateField("exportExperienceDetails", e.target.value)
            }
            placeholder={sc.exportExpPh}
            className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs outline-none focus:border-sea-500"
          />
        )}
      </div>

      {/* E. Cooperation Opportunities */}
      <div className="space-y-4 rounded-3xl border border-slate-200/80 bg-slate-50/60 p-5">
        <p className="text-xs font-extrabold uppercase tracking-wider text-ark-900">
          {sc.secE}
        </p>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-[11px] font-bold text-slate-700">
              {sc.intlDistQ}
            </label>
            <YesNoToggle
              value={supply.internationalDistribution}
              onChange={(v) => updateField("internationalDistribution", v)}
              yesLabel={sc.yes}
              noLabel={sc.no}
            />
          </div>
          <div>
            <label className="block text-[11px] font-bold text-slate-700">
              {sc.installSupportQ}
            </label>
            <YesNoToggle
              value={supply.installationSupport}
              onChange={(v) => updateField("installationSupport", v)}
              yesLabel={sc.yes}
              noLabel={sc.no}
            />
          </div>
          <div>
            <label className="block text-[11px] font-bold text-slate-700">
              {sc.maintTrainQ}
            </label>
            <YesNoToggle
              value={supply.maintenanceTraining}
              onChange={(v) => updateField("maintenanceTraining", v)}
              yesLabel={sc.yes}
              noLabel={sc.no}
            />
          </div>
          <div>
            <label className="block text-[11px] font-bold text-slate-700">
              {sc.hasCatalogQ}
            </label>
            <YesNoToggle
              value={supply.hasProductCatalog}
              onChange={(v) => updateField("hasProductCatalog", v)}
              yesLabel={sc.yes}
              noLabel={sc.no}
            />
          </div>
        </div>

        <div>
          <label className="text-[11px] font-bold text-slate-700">
            {sc.targetMarketsQ}
          </label>
          <input
            type="text"
            value={supply.targetCooperationCountries}
            onChange={(e) =>
              updateField("targetCooperationCountries", e.target.value)
            }
            placeholder={sc.targetMarketsPh}
            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs outline-none focus:border-sea-500"
          />
        </div>
      </div>

      {/* F. Additional Documents */}
      <div className="space-y-4 rounded-3xl border border-slate-200/80 bg-slate-50/60 p-5">
        <div>
          <p className="text-xs font-extrabold uppercase tracking-wider text-ark-900">
            {sc.secF}
          </p>
          <p className="mt-0.5 text-[11px] text-slate-500">{sc.secFSub}</p>
        </div>

        <div className="grid gap-3.5 sm:grid-cols-2">
          {/* Company Presentation */}
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-4">
            <p className="text-xs font-bold text-ark-900">
              {sc.presentationLabel}
            </p>
            <p className="mt-0.5 text-[11px] text-slate-400">{sc.uploadHint}</p>
            <input
              ref={presRef}
              type="file"
              accept=".pdf,image/jpeg,image/png,image/webp"
              onChange={(e) =>
                handleSingleDoc(e, "companyPresentation", "presentation")
              }
              className="hidden"
            />
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <button
                type="button"
                disabled={uploading}
                onClick={() => presRef.current?.click()}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-bold text-ark-900 hover:border-sea-400"
              >
                <Upload className="h-3.5 w-3.5 text-sea-600" />
                {sc.presentationBtn}
              </button>
              {supply.companyPresentation && (
                <span className="inline-flex items-center gap-1 rounded-full bg-sea-50 px-2.5 py-1 text-[11px] font-semibold text-sea-800">
                  <FileText className="h-3 w-3" />
                  <span className="max-w-[130px] truncate">
                    {supply.companyPresentation.name}
                  </span>
                  <button
                    type="button"
                    onClick={() => updateField("companyPresentation", null)}
                    className="cursor-pointer text-slate-400 hover:text-rose-500"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </span>
              )}
            </div>
          </div>

          {/* Product Catalog */}
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-4">
            <p className="text-xs font-bold text-ark-900">{sc.catalogLabel}</p>
            <p className="mt-0.5 text-[11px] text-slate-400">{sc.uploadHint}</p>
            <input
              ref={catalogRef}
              type="file"
              accept=".pdf,image/jpeg,image/png,image/webp"
              onChange={(e) =>
                handleSingleDoc(e, "productCatalogDoc", "catalog")
              }
              className="hidden"
            />
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <button
                type="button"
                disabled={uploading}
                onClick={() => catalogRef.current?.click()}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-bold text-ark-900 hover:border-sea-400"
              >
                <Upload className="h-3.5 w-3.5 text-sea-600" />
                {sc.catalogBtn}
              </button>
              {supply.productCatalogDoc && (
                <span className="inline-flex items-center gap-1 rounded-full bg-sea-50 px-2.5 py-1 text-[11px] font-semibold text-sea-800">
                  <FileText className="h-3 w-3" />
                  <span className="max-w-[130px] truncate">
                    {supply.productCatalogDoc.name}
                  </span>
                  <button
                    type="button"
                    onClick={() => updateField("productCatalogDoc", null)}
                    className="cursor-pointer text-slate-400 hover:text-rose-500"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </span>
              )}
            </div>
          </div>

          {/* Certificates & Relevant Docs */}
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-4">
            <p className="text-xs font-bold text-ark-900">
              {sc.certificatesLabel}
            </p>
            <p className="mt-0.5 text-[11px] text-slate-400">{sc.uploadHint}</p>
            <input
              ref={certsRef}
              type="file"
              accept=".pdf,image/jpeg,image/png,image/webp"
              multiple
              onChange={(e) => handleMultiDocs(e, "certificateDocs", "cert", 6)}
              className="hidden"
            />
            <button
              type="button"
              disabled={uploading || (supply.certificateDocs || []).length >= 6}
              onClick={() => certsRef.current?.click()}
              className="mt-3 inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-sea-300 bg-sea-50 px-3 py-2 text-xs font-bold text-sea-800 hover:bg-sea-100 disabled:opacity-50"
            >
              <Upload className="h-3.5 w-3.5" />
              {sc.certificatesBtn} ({(supply.certificateDocs || []).length}/6)
            </button>
            {(supply.certificateDocs || []).length > 0 && (
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {supply.certificateDocs.map((doc, i) => (
                  <span
                    key={`${doc.name}-${i}`}
                    className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-[10px] font-semibold text-ark-900"
                  >
                    <FileText className="h-3 w-3 text-emerald-600" />
                    <span className="max-w-[120px] truncate">{doc.name}</span>
                    <button
                      type="button"
                      onClick={() => removeMultiDoc("certificateDocs", i)}
                      className="cursor-pointer text-slate-400 hover:text-rose-500"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Company Logo */}
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-4">
            <p className="text-xs font-bold text-ark-900">{sc.logoLabel}</p>
            <p className="mt-0.5 text-[11px] text-slate-400">JPG or PNG</p>
            <input
              ref={logoRef}
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={handleLogoUpload}
              className="hidden"
            />
            <div className="mt-3 flex items-center gap-3">
              {avatar ? (
                <div className="relative">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={avatar}
                    alt="Company logo"
                    className="h-14 w-14 rounded-2xl border border-slate-200 object-cover"
                  />
                  <button
                    type="button"
                    onClick={() => setAvatar("")}
                    className="absolute -right-1.5 -top-1.5 flex h-5 w-5 cursor-pointer items-center justify-center rounded-full bg-rose-500 text-white"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </div>
              ) : (
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
                  <Upload className="h-5 w-5" />
                </span>
              )}
              <button
                type="button"
                disabled={uploading}
                onClick={() => logoRef.current?.click()}
                className="cursor-pointer rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-bold text-ark-900 hover:border-sea-400"
              >
                {sc.logoBtn}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* G. Additional Information */}
      <div className="space-y-4 rounded-3xl border border-slate-200/80 bg-slate-50/60 p-5">
        <p className="text-xs font-extrabold uppercase tracking-wider text-ark-900">
          {sc.secG}
        </p>

        <div>
          <label className="text-[11px] font-bold text-slate-700">
            {sc.expectationsLabel}
          </label>
          <textarea
            rows={2}
            value={supply.expectations}
            onChange={(e) => updateField("expectations", e.target.value)}
            placeholder={sc.expectationsPh}
            className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs outline-none focus:border-sea-500"
          />
        </div>

        <div>
          <label className="text-[11px] font-bold text-slate-700">
            {sc.additionalInfoLabel}
          </label>
          <textarea
            rows={3}
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            placeholder={sc.additionalInfoPh}
            className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs outline-none focus:border-sea-500"
          />
        </div>

        <div>
          <label className="text-[11px] font-bold text-slate-700">
            {sc.socialLinksLabel}
          </label>
          <input
            type="text"
            value={supply.socialLinks}
            onChange={(e) => updateField("socialLinks", e.target.value)}
            placeholder={sc.socialLinksPh}
            className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs outline-none focus:border-sea-500"
          />
        </div>
      </div>
    </div>
  );
}

