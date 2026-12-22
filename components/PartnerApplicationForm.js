"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Building2,
  CheckCircle2,
  ExternalLink,
  Eye,
  EyeOff,
  FileText,
  Hospital,
  ImagePlus,
  KeyRound,
  Link2,
  Lock,
  LogIn,
  Package,
  PenTool,
  Plus,
  Send,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Upload,
  X,
} from "lucide-react";

import { useAppLang } from "../lib/langStore";
import { NETWORK_TRANSLATIONS } from "../app/network/networkTranslations";
import { getPortalT } from "../lib/portalTranslations";
import { getSupplyCompanyT } from "../lib/supplyCompanyConfig";
import SupplyCompanyApplicationFields from "./SupplyCompanyApplicationFields";
import {
  COUNTRIES,
  SPECIALTIES,
  slugifyHandle,
  submitPartnerApplication,
  uploadPartnerImage,
} from "../lib/networkStore";

const LANGUAGE_OPTIONS = [
  "English",
  "Azerbaijani",
  "Russian",
  "Turkish",
  "German",
  "Arabic",
  "French",
  "Spanish",
];

const INITIAL_SUPPLY = {
  establishmentYear: "",
  contactPerson: "",
  activityFields: [],
  activityOther: "",
  productCategories: [],
  productCategoryOther: "",
  businessRoles: [],
  representsInternationalBrands: false,
  internationalBrands: "",
  certifications: [],
  certificationsOther: "",
  registrationDocs: [],
  operatingCountries: "",
  hasExportExperience: false,
  exportExperienceDetails: "",
  internationalDistribution: false,
  installationSupport: false,
  maintenanceTraining: false,
  hasProductCatalog: false,
  targetCooperationCountries: "",
  companyPresentation: null,
  productCatalogDoc: null,
  certificateDocs: [],
  expectations: "",
  socialLinks: "",
};

/**
 * Reusable Partner Registration Form used inside:
 * - /network (ArkMed Network main partner hub)
 * - /network/doctors, /network/clinics, /network/hospitals, /network/suppliers
 * Submits directly to Supabase -> Super Admin (/admin). Once approved, partner goes live on ArkMed Concierge (/concierge).
 */
export default function PartnerApplicationForm({
  defaultType = "doctor",
  id = "partner-application-form",
}) {
  const [lang] = useAppLang();
  const nt = NETWORK_TRANSLATIONS[lang] || NETWORK_TRANSLATIONS.en;
  const pt = getPortalT(lang);
  const sc = getSupplyCompanyT(lang);

  const [type, setType] = useState(defaultType);
  const [name, setName] = useState("");
  const [customSlug, setCustomSlug] = useState("");
  const [title, setTitle] = useState("");
  const [specialty, setSpecialty] = useState(SPECIALTIES[0]);
  const [expertiseInput, setExpertiseInput] = useState("");
  const [expertise, setExpertise] = useState([]);
  const [experienceYears, setExperienceYears] = useState("10");
  const [bedsCount, setBedsCount] = useState("");
  const [specialistsCount, setSpecialistsCount] = useState("");
  const [country, setCountry] = useState("Azerbaijan");
  const [city, setCity] = useState("Baku");
  const [address, setAddress] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [phone, setPhone] = useState("");
  const [website, setWebsite] = useState("");
  const [accreditation, setAccreditation] = useState("");
  const [licenseNumber, setLicenseNumber] = useState("");
  const [consultationFee, setConsultationFee] = useState("Free 1st Review");
  const [languages, setLanguages] = useState(["English", "Azerbaijani"]);
  const [bio, setBio] = useState("");
  const [avatar, setAvatar] = useState("");
  const [coverImage, setCoverImage] = useState("");
  const [gallery, setGallery] = useState([]);
  const [supply, setSupply] = useState(INITIAL_SUPPLY);
  const [privacyAccepted, setPrivacyAccepted] = useState(false);
  const [agreementSignature, setAgreementSignature] = useState("");
  const [uploading, setUploading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [uploadError, setUploadError] = useState("");
  const [submittedApp, setSubmittedApp] = useState(null);

  const avatarInputRef = useRef(null);
  const coverInputRef = useRef(null);
  const galleryInputRef = useRef(null);

  const effectiveSlug = customSlug || (name ? slugifyHandle(name) : "draft");

  const toggleLanguage = (item) => {
    setLanguages((prev) =>
      prev.includes(item) ? prev.filter((l) => l !== item) : [...prev, item]
    );
  };

  const addExpertiseTag = () => {
    const clean = expertiseInput.trim();
    if (!clean) return;
    if (!expertise.includes(clean)) {
      setExpertise((prev) => [...prev, clean]);
    }
    setExpertiseInput("");
  };

  const handleSinglePhoto = async (e, setter, kind) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setUploadError("");
    try {
      const savedUrl = await uploadPartnerImage(file, effectiveSlug, kind);
      setter(savedUrl);
    } catch (err) {
      setUploadError(err.message || "Could not upload image.");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  const handleGalleryPhotos = async (e) => {
    const files = Array.from(e.target.files || []).slice(0, 4 - gallery.length);
    if (files.length === 0) return;
    setUploading(true);
    setUploadError("");
    try {
      const uploadedUrls = await Promise.all(
        files.map((f, idx) =>
          uploadPartnerImage(f, effectiveSlug, `gallery-${gallery.length + idx + 1}`)
        )
      );
      setGallery((prev) => [...prev, ...uploadedUrls].slice(0, 4));
    } catch (err) {
      setUploadError(err.message || "Could not upload gallery image.");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  const resetForm = () => {
    setSubmittedApp(null);
    setName("");
    setCustomSlug("");
    setTitle("");
    setExpertise([]);
    setEmail("");
    setPassword("");
    setConfirmPassword("");
    setPhone("");
    setWebsite("");
    setBio("");
    setAvatar("");
    setCoverImage("");
    setGallery([]);
    setSupply(INITIAL_SUPPLY);
    setPrivacyAccepted(false);
    setAgreementSignature("");
    setUploadError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !phone.trim() || submitting) return;
    if (password.length < 6) {
      setUploadError(pt.applyExtra.errPwdShort);
      return;
    }
    if (password !== confirmPassword) {
      setUploadError(pt.applyExtra.errPwdMismatch);
      return;
    }
    if (!privacyAccepted) {
      setUploadError(pt.applyExtra.errPrivacy);
      return;
    }
    if (!agreementSignature.trim()) {
      setUploadError(pt.applyExtra.errSignature);
      return;
    }

    setSubmitting(true);
    setUploadError("");
    try {
      const isSupply = type === "supply_company";
      const allActivities = isSupply
        ? [
            ...(supply.activityFields || []).filter((x) => x !== "Other"),
            ...(supply.activityFields?.includes("Other") &&
            supply.activityOther?.trim()
              ? [supply.activityOther.trim()]
              : []),
          ]
        : [];
      const allCategories = isSupply
        ? [
            ...(supply.productCategories || []).filter((x) => x !== "Other"),
            ...(supply.productCategories?.includes("Other") &&
            supply.productCategoryOther?.trim()
              ? [supply.productCategoryOther.trim()]
              : []),
          ]
        : [];
      const allCerts = isSupply
        ? [
            ...(supply.certifications || []),
            ...(supply.certificationsOther?.trim()
              ? [supply.certificationsOther.trim()]
              : []),
          ]
        : [];
      const estYearNum = Number(supply.establishmentYear);
      const computedSupplyYears =
        isSupply && estYearNum >= 1900 && estYearNum <= 2026
          ? Math.max(1, 2026 - estYearNum)
          : Number(experienceYears) || 5;

      const created = await submitPartnerApplication({
        type,
        name,
        slug: customSlug || slugifyHandle(name),
        title: isSupply
          ? allActivities.slice(0, 2).join(" · ") || sc.categoryShort
          : title,
        specialty: isSupply
          ? allCategories[0] || sc.categoryShort
          : specialty,
        expertise: isSupply
          ? allCategories.length > 0
            ? allCategories
            : [sc.categoryShort]
          : expertise.length > 0
          ? expertise
          : [specialty],
        experienceYears: isSupply ? computedSupplyYears : experienceYears,
        bedsCount: type === "hospital" ? bedsCount : undefined,
        specialistsCount:
          type === "clinic" || type === "hospital"
            ? specialistsCount
            : undefined,
        country,
        city,
        address,
        email,
        password,
        phone,
        website,
        accreditation: isSupply
          ? allCerts.join(", ") || "Medical Supply Partner Applicant"
          : accreditation,
        licenseNumber,
        consultationFee: isSupply ? "B2B Partnership" : consultationFee,
        languages,
        bio:
          bio.trim() ||
          (isSupply
            ? `${name.trim()} — ${
                allActivities.join(", ") || sc.categoryFullName
              } based in ${city}, ${country}.`
            : ""),
        avatar,
        coverImage,
        gallery,
        supplyProfile: isSupply
          ? {
              ...supply,
              activityFields: allActivities,
              productCategories: allCategories,
              certifications: allCerts,
            }
          : {},
        privacyAccepted,
        agreementSignature: agreementSignature.trim(),
      });
      setSubmittedApp(created);
    } catch (err) {
      setUploadError(err.message || "Could not submit application.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id={id}
      className="scroll-mt-24 overflow-hidden rounded-[2.25rem] border border-sea-200/80 bg-white shadow-2xl shadow-ark-950/10"
    >
      {/* Header Banner */}
      <div className="border-b border-slate-200 bg-gradient-to-r from-ark-950 via-ark-900 to-sea-900 px-6 py-6 text-white sm:px-8">
        <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-sea-300">
          <Sparkles className="h-3.5 w-3.5" />
          {type === "supply_company" ? sc.categoryFullName : nt.apply.eyebrow}
        </span>
        <h2 className="mt-1 text-xl font-extrabold sm:text-2xl">
          {type === "supply_company" ? sc.formTitle : nt.apply.title}
        </h2>
      </div>

      {/* Form Body */}
      <div className="p-6 sm:p-8">
        {submittedApp ? (
          <div className="py-8 text-center">
            <motion.span
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 320, damping: 20 }}
              className="mx-auto flex h-16 w-16 items-center justify-center rounded-3xl bg-sea-100 text-sea-600"
            >
              <CheckCircle2 className="h-9 w-9" />
            </motion.span>
            <h3 className="mt-5 text-2xl font-extrabold text-ark-900">
              {nt.apply.submittedTitle}
            </h3>
            <p className="mx-auto mt-2 max-w-md text-sm text-slate-600">
              {nt.apply.submittedThank}{" "}
              <span className="font-bold text-ark-900">
                {submittedApp.name}
              </span>
              . {nt.apply.submittedBody1}{" "}
              <span className="rounded bg-slate-100 px-2 py-0.5 font-mono text-xs font-bold text-ark-900">
                {submittedApp.id}
              </span>{" "}
              {nt.apply.submittedBody2}
            </p>

            <div className="mx-auto mt-4 inline-flex items-center gap-2 rounded-full border border-sea-200 bg-sea-50 px-4 py-2 font-mono text-xs font-bold text-sea-800">
              <Link2 className="h-3.5 w-3.5" />
              arkmed.az/concierge/{submittedApp.slug}
            </div>

            <div className="mx-auto mt-4 max-w-md rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4 text-start text-xs text-emerald-950">
              <p className="flex items-center gap-1.5 font-extrabold text-emerald-900">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                {sc.receiptTitle}
              </p>
              <p className="mt-1 leading-relaxed text-emerald-800">
                {sc.receiptAdminLine}
              </p>
              <p className="mt-1 leading-relaxed text-emerald-800">
                {sc.receiptEmailLine}{" "}
                <span className="font-mono font-bold text-emerald-950">
                  {submittedApp.email}
                </span>
              </p>
            </div>

            <div className="mx-auto mt-3 max-w-md rounded-2xl border border-slate-200 bg-slate-50 p-4 text-start text-xs text-slate-600">
              <p className="flex items-center gap-1.5 font-extrabold text-ark-900">
                <KeyRound className="h-3.5 w-3.5 text-sea-600" />
                {pt.applyExtra.submittedPortalTitle}
              </p>
              <p className="mt-1 leading-relaxed">
                {pt.applyExtra.submittedPortalPre}{" "}
                <Link
                  href="/partner"
                  className="font-bold text-sea-700 underline"
                >
                  /partner
                </Link>{" "}
                {pt.applyExtra.submittedPortalMid}{" "}
                <span className="font-mono font-bold text-ark-900">
                  {submittedApp.email}
                </span>{" "}
                {pt.applyExtra.submittedPortalPost}
              </p>
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/partner"
                className="inline-flex items-center gap-1.5 rounded-full border border-sea-300 bg-sea-50 px-5 py-3 text-xs font-bold text-sea-800 transition-colors hover:bg-sea-100"
              >
                <LogIn className="h-3.5 w-3.5" />
                {pt.common.partnerPortal}
              </Link>
              <Link
                href="/concierge"
                className="inline-flex items-center gap-1.5 rounded-full bg-ark-950 px-6 py-3 text-xs font-bold text-white shadow-lg shadow-ark-950/20 transition-colors hover:bg-sea-600"
              >
                ArkMed Concierge
              </Link>
              <button
                type="button"
                onClick={resetForm}
                className="cursor-pointer rounded-full border border-slate-200 bg-white px-5 py-3 text-xs font-bold text-slate-600 hover:border-sea-400 hover:text-ark-900"
              >
                <Plus className="me-1 inline h-3.5 w-3.5" />
                {nt.apply.submitApp}
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Step 1: Partner Category */}
            <div>
              <label className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                {nt.apply.step1}
              </label>
              <div className="mt-2.5 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                {[
                  {
                    id: "doctor",
                    label: nt.apply.catDoctor,
                    sub: nt.apply.catDoctorSub,
                    icon: Stethoscope,
                  },
                  {
                    id: "clinic",
                    label: nt.apply.catClinic,
                    sub: nt.apply.catClinicSub,
                    icon: Building2,
                  },
                  {
                    id: "hospital",
                    label: nt.apply.catHospital,
                    sub: nt.apply.catHospitalSub,
                    icon: Hospital,
                  },
                  {
                    id: "supply_company",
                    label: sc.categoryShort,
                    sub: sc.categorySub,
                    icon: Package,
                  },
                ].map((opt) => {
                  const Icon = opt.icon;
                  const active = type === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setType(opt.id)}
                      className={`flex cursor-pointer flex-col items-start rounded-2xl border p-3.5 text-start transition-all ${
                        active
                          ? "border-sea-500 bg-sea-50/80 ring-1 ring-sea-500"
                          : "border-slate-200 bg-white hover:border-sea-300"
                      }`}
                    >
                      <span
                        className={`flex h-9 w-9 items-center justify-center rounded-xl ${
                          active
                            ? "bg-ark-950 text-sea-300"
                            : "bg-slate-100 text-slate-500"
                        }`}
                      >
                        <Icon className="h-4 w-4" />
                      </span>
                      <span className="mt-2.5 text-xs font-extrabold text-ark-900">
                        {opt.label}
                      </span>
                      <span className="text-[10.5px] leading-snug text-slate-500">
                        {opt.sub}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {type === "supply_company" ? (
              <SupplyCompanyApplicationFields
                sc={sc}
                pt={pt}
                name={name}
                setName={setName}
                customSlug={customSlug}
                setCustomSlug={setCustomSlug}
                country={country}
                setCountry={setCountry}
                city={city}
                setCity={setCity}
                website={website}
                setWebsite={setWebsite}
                email={email}
                setEmail={setEmail}
                phone={phone}
                setPhone={setPhone}
                password={password}
                setPassword={setPassword}
                confirmPassword={confirmPassword}
                setConfirmPassword={setConfirmPassword}
                showPassword={showPassword}
                setShowPassword={setShowPassword}
                bio={bio}
                setBio={setBio}
                avatar={avatar}
                setAvatar={setAvatar}
                supply={supply}
                setSupply={setSupply}
                uploading={uploading}
                setUploading={setUploading}
                setUploadError={setUploadError}
              />
            ) : (
              <>
                {/* Step 2: Identity & Expertise */}
                <div className="space-y-4 rounded-3xl border border-slate-200/80 bg-slate-50/60 p-5">
                  <p className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                    {nt.apply.step2}
                  </p>

                  <div className="grid gap-3.5 sm:grid-cols-2">
                    <div>
                      <label className="text-[11px] font-bold text-slate-600">
                        {type === "doctor"
                          ? nt.apply.doctorName
                          : type === "hospital"
                          ? nt.apply.hospitalName
                          : nt.apply.clinicName}
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder={
                          type === "doctor"
                            ? "Dr. Kamran Hasanov, MD"
                            : "Baku Modern Medical Center"
                        }
                        className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs text-ark-900 outline-none focus:border-sea-500"
                      />
                    </div>
                    <div>
                      <label className="text-[11px] font-bold text-slate-600">
                        {type === "doctor"
                          ? nt.apply.roleTitle
                          : nt.apply.headlineTagline}
                      </label>
                      <input
                        type="text"
                        required
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder={
                          type === "doctor"
                            ? "Senior Cardiovascular Surgeon"
                            : "JCI-Accredited Multi-Specialty Hospital"
                        }
                        className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs text-ark-900 outline-none focus:border-sea-500"
                      />
                    </div>
                  </div>

                  {/* Custom Concierge URL handle */}
                  <div>
                    <label className="text-[11px] font-bold text-slate-600">
                      {pt.applyExtra.urlHandleLabel}
                    </label>
                    <div
                      dir="ltr"
                      className="mt-1 flex items-center overflow-hidden rounded-xl border border-slate-200 bg-white focus-within:border-sea-500"
                    >
                      <span className="border-r border-slate-200 bg-slate-50 px-3 py-2.5 font-mono text-[11px] font-semibold text-slate-500">
                        arkmed.az/concierge/
                      </span>
                      <input
                        type="text"
                        value={customSlug}
                        onChange={(e) =>
                          setCustomSlug(
                            e.target.value
                              .toLowerCase()
                              .replace(/[^a-z0-9-]/g, "")
                          )
                        }
                        placeholder={
                          name ? slugifyHandle(name) : "cavidanbayramli"
                        }
                        className="min-w-0 flex-1 px-3 py-2.5 font-mono text-xs font-bold text-ark-900 outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid gap-3.5 sm:grid-cols-3">
                    <div className="sm:col-span-2">
                      <label className="text-[11px] font-bold text-slate-600">
                        {nt.apply.primarySpecialty}
                      </label>
                      <select
                        value={specialty}
                        onChange={(e) => setSpecialty(e.target.value)}
                        className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs text-ark-900 outline-none focus:border-sea-500"
                      >
                        {SPECIALTIES.map((sp) => (
                          <option key={sp} value={sp}>
                            {sp}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="text-[11px] font-bold text-slate-600">
                        {nt.apply.yearsExp}
                      </label>
                      <input
                        type="number"
                        min="1"
                        max="100"
                        required
                        value={experienceYears}
                        onChange={(e) => setExperienceYears(e.target.value)}
                        className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs text-ark-900 outline-none focus:border-sea-500"
                      />
                    </div>
                  </div>

                  {type !== "doctor" && (
                    <div className="grid gap-3.5 sm:grid-cols-2">
                      <div>
                        <label className="text-[11px] font-bold text-slate-600">
                          {nt.apply.specialistsCount}
                        </label>
                        <input
                          type="number"
                          min="1"
                          value={specialistsCount}
                          onChange={(e) => setSpecialistsCount(e.target.value)}
                          placeholder="25"
                          className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs text-ark-900 outline-none focus:border-sea-500"
                        />
                      </div>
                      {type === "hospital" && (
                        <div>
                          <label className="text-[11px] font-bold text-slate-600">
                            {nt.apply.bedsCount}
                          </label>
                          <input
                            type="number"
                            min="1"
                            value={bedsCount}
                            onChange={(e) => setBedsCount(e.target.value)}
                            placeholder="180"
                            className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs text-ark-900 outline-none focus:border-sea-500"
                          />
                        </div>
                      )}
                    </div>
                  )}

                  {/* Specific procedures / expertise tags */}
                  <div>
                    <label className="text-[11px] font-bold text-slate-600">
                      {nt.apply.keyProcedures}
                    </label>
                    <div className="mt-1 flex gap-2">
                      <input
                        type="text"
                        value={expertiseInput}
                        onChange={(e) => setExpertiseInput(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter") {
                            e.preventDefault();
                            addExpertiseTag();
                          }
                        }}
                        placeholder="Robotic Knee Replacement, All-on-4 Implants"
                        className="flex-1 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs text-ark-900 outline-none focus:border-sea-500"
                      />
                      <button
                        type="button"
                        onClick={addExpertiseTag}
                        className="inline-flex cursor-pointer items-center gap-1 rounded-xl bg-ark-950 px-3.5 py-2 text-xs font-bold text-white hover:bg-sea-600"
                      >
                        <Plus className="h-3.5 w-3.5" />
                        {nt.apply.addBtn}
                      </button>
                    </div>
                    {expertise.length > 0 && (
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {expertise.map((tag) => (
                          <span
                            key={tag}
                            className="inline-flex items-center gap-1 rounded-full border border-sea-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-ark-800"
                          >
                            {tag}
                            <button
                              type="button"
                              onClick={() =>
                                setExpertise((prev) =>
                                  prev.filter((item) => item !== tag)
                                )
                              }
                              className="cursor-pointer text-slate-400 hover:text-rose-500"
                            >
                              <X className="h-3 w-3" />
                            </button>
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="grid gap-3.5 sm:grid-cols-3">
                    <div>
                      <label className="text-[11px] font-bold text-slate-600">
                        {nt.apply.accreditations}
                      </label>
                      <input
                        type="text"
                        value={accreditation}
                        onChange={(e) => setAccreditation(e.target.value)}
                        placeholder="JCI, ISO 9001, ESC"
                        className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs outline-none focus:border-sea-500"
                      />
                    </div>
                    <div>
                      <label className="text-[11px] font-bold text-slate-600">
                        {nt.apply.licenseNum}
                      </label>
                      <input
                        type="text"
                        value={licenseNumber}
                        onChange={(e) => setLicenseNumber(e.target.value)}
                        placeholder="AZ-MED-20491"
                        className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs outline-none focus:border-sea-500"
                      />
                    </div>
                    <div>
                      <label className="text-[11px] font-bold text-slate-600">
                        {nt.apply.firstConsult}
                      </label>
                      <input
                        type="text"
                        value={consultationFee}
                        onChange={(e) => setConsultationFee(e.target.value)}
                        placeholder="Free 1st Review"
                        className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs outline-none focus:border-sea-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-[11px] font-bold text-slate-600">
                      {nt.apply.languagesSpoken}
                    </label>
                    <div className="mt-1.5 flex flex-wrap gap-1.5">
                      {LANGUAGE_OPTIONS.map((item) => {
                        const on = languages.includes(item);
                        return (
                          <button
                            key={item}
                            type="button"
                            onClick={() => toggleLanguage(item)}
                            className={`cursor-pointer rounded-full border px-3 py-1 text-[11px] font-semibold transition-all ${
                              on
                                ? "border-ark-950 bg-ark-950 text-white"
                                : "border-slate-200 bg-white text-slate-600 hover:border-sea-300"
                            }`}
                          >
                            {item}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label className="text-[11px] font-bold text-slate-600">
                      {nt.apply.bioLabel}
                    </label>
                    <textarea
                      rows={3}
                      required
                      value={bio}
                      onChange={(e) => setBio(e.target.value)}
                      placeholder={nt.apply.bioPlaceholder}
                      className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs text-ark-900 outline-none focus:border-sea-500"
                    />
                  </div>
                </div>

                {/* Step 3: Contact, Portal Login & Location */}
                <div className="space-y-4 rounded-3xl border border-slate-200/80 bg-slate-50/60 p-5">
                  <p className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                    {nt.apply.step3}
                  </p>

                  <div className="grid gap-3.5 sm:grid-cols-2">
                    <div>
                      <label className="text-[11px] font-bold text-slate-600">
                        {nt.apply.emailLabel}{" "}
                        <span className="font-semibold text-sea-600">
                          {pt.applyExtra.portalLoginTag}
                        </span>
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="doctor@clinic.az"
                        className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs outline-none focus:border-sea-500"
                      />
                    </div>
                    <div>
                      <label className="text-[11px] font-bold text-slate-600">
                        {nt.apply.phoneLabel}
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
                  </div>

                  {/* Partner Portal Account Password */}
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

                  <div className="grid gap-3.5 sm:grid-cols-3">
                    <div>
                      <label className="text-[11px] font-bold text-slate-600">
                        {nt.apply.countryLabel}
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
                        {nt.apply.cityLabel}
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
                        {nt.apply.websiteLabel}
                      </label>
                      <input
                        type="url"
                        value={website}
                        onChange={(e) => setWebsite(e.target.value)}
                        placeholder="https://clinic.az"
                        className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs outline-none focus:border-sea-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-[11px] font-bold text-slate-600">
                      {nt.apply.addressLabel}
                    </label>
                    <input
                      type="text"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder={nt.apply.addressLabel}
                      className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs outline-none focus:border-sea-500"
                    />
                  </div>
                </div>

                {/* Step 4: Photos Upload */}
                <div className="space-y-4 rounded-3xl border border-slate-200/80 bg-slate-50/60 p-5">
                  <p className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                    {nt.apply.step4}
                  </p>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-4">
                      <p className="text-xs font-bold text-ark-900">
                        {type === "doctor"
                          ? nt.apply.portraitPhoto
                          : nt.apply.logoPhoto}
                      </p>
                      <p className="mt-0.5 text-[11px] text-slate-400">
                        {nt.apply.autoOptimized}
                      </p>
                      <input
                        ref={avatarInputRef}
                        type="file"
                        accept="image/*"
                        onChange={(e) =>
                          handleSinglePhoto(e, setAvatar, "avatar")
                        }
                        className="hidden"
                      />
                      <div className="mt-3 flex items-center gap-3">
                        {avatar ? (
                          <div className="relative">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={avatar}
                              alt="Avatar preview"
                              className="h-14 w-14 rounded-2xl object-cover"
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
                          onClick={() => avatarInputRef.current?.click()}
                          className="cursor-pointer rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-bold text-ark-900 hover:border-sea-400 hover:bg-sea-50"
                        >
                          {avatar ? nt.apply.changePhoto : nt.apply.uploadPhoto}
                        </button>
                      </div>
                    </div>

                    <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-4">
                      <p className="text-xs font-bold text-ark-900">
                        {nt.apply.coverPhoto}
                      </p>
                      <p className="mt-0.5 text-[11px] text-slate-400">
                        {nt.apply.coverSub}
                      </p>
                      <input
                        ref={coverInputRef}
                        type="file"
                        accept="image/*"
                        onChange={(e) =>
                          handleSinglePhoto(e, setCoverImage, "cover")
                        }
                        className="hidden"
                      />
                      <div className="mt-3 flex items-center gap-3">
                        {coverImage ? (
                          <div className="relative">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={coverImage}
                              alt="Cover preview"
                              className="h-14 w-24 rounded-xl object-cover"
                            />
                            <button
                              type="button"
                              onClick={() => setCoverImage("")}
                              className="absolute -right-1.5 -top-1.5 flex h-5 w-5 cursor-pointer items-center justify-center rounded-full bg-rose-500 text-white"
                            >
                              <X className="h-3 w-3" />
                            </button>
                          </div>
                        ) : (
                          <span className="flex h-14 w-24 items-center justify-center rounded-xl bg-gradient-to-br from-ark-900 to-sea-600 text-sea-200">
                            <ImagePlus className="h-5 w-5" />
                          </span>
                        )}
                        <button
                          type="button"
                          disabled={uploading}
                          onClick={() => coverInputRef.current?.click()}
                          className="cursor-pointer rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-bold text-ark-900 hover:border-sea-400 hover:bg-sea-50"
                        >
                          {coverImage
                            ? nt.apply.changeCover
                            : nt.apply.uploadCover}
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <p className="text-xs font-bold text-ark-900">
                          {nt.apply.galleryTitle}
                        </p>
                        <p className="text-[11px] text-slate-400">
                          {nt.apply.gallerySub}
                        </p>
                      </div>
                      <input
                        ref={galleryInputRef}
                        type="file"
                        accept="image/*"
                        multiple
                        onChange={handleGalleryPhotos}
                        className="hidden"
                      />
                      <button
                        type="button"
                        disabled={uploading || gallery.length >= 4}
                        onClick={() => galleryInputRef.current?.click()}
                        className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-sea-300 bg-sea-50 px-3.5 py-2 text-xs font-bold text-sea-800 hover:bg-sea-100 disabled:opacity-50"
                      >
                        <ImagePlus className="h-3.5 w-3.5" />
                        {nt.apply.addGallery} ({gallery.length}/4)
                      </button>
                    </div>

                    {gallery.length > 0 && (
                      <div className="mt-3 flex flex-wrap gap-2.5">
                        {gallery.map((src, i) => (
                          <div key={i} className="relative">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={src}
                              alt={`Gallery ${i + 1}`}
                              className="h-16 w-20 rounded-xl border border-slate-200 object-cover"
                            />
                            <button
                              type="button"
                              onClick={() =>
                                setGallery((prev) =>
                                  prev.filter((_, idx) => idx !== i)
                                )
                              }
                              className="absolute -right-1.5 -top-1.5 flex h-5 w-5 cursor-pointer items-center justify-center rounded-full bg-rose-500 text-white"
                            >
                              <X className="h-3 w-3" />
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </>
            )}

            {/* Step 5: Privacy Policy, Partner Agreement & Digital Signature */}
            <div className="space-y-4 rounded-3xl border border-sea-200/90 bg-gradient-to-br from-sea-50/60 via-white to-slate-50 p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-ark-900">
                  <FileText className="h-3.5 w-3.5 text-sea-600" />
                  {pt.applyExtra.step5Title}
                </p>
                <Link
                  href="/network/agreement"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-sea-300 bg-white px-3.5 py-1.5 text-[11px] font-bold text-sea-800 shadow-2xs transition-colors hover:border-sea-500 hover:bg-sea-50"
                >
                  <FileText className="h-3.5 w-3.5 text-sea-600" />
                  {pt.applyExtra.openSampleDoc}
                  <ExternalLink className="h-3 w-3" />
                </Link>
              </div>

              <p className="text-xs leading-relaxed text-slate-600">
                {pt.applyExtra.step5Sub}
              </p>

              <label className="flex cursor-pointer items-start gap-3 rounded-2xl border border-slate-200 bg-white p-3.5 transition-colors hover:border-sea-400">
                <input
                  type="checkbox"
                  required
                  checked={privacyAccepted}
                  onChange={(e) => setPrivacyAccepted(e.target.checked)}
                  className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer accent-sea-600"
                />
                <span className="text-xs leading-relaxed text-slate-700">
                  {pt.applyExtra.checkboxPre}{" "}
                  <Link
                    href="/network/agreement"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold text-sea-700 underline hover:text-ark-900"
                  >
                    {pt.applyExtra.checkboxLink}
                  </Link>{" "}
                  {pt.applyExtra.checkboxPost}
                </span>
              </label>

              <div className="rounded-2xl border border-slate-200 bg-white p-4">
                <label className="flex items-center gap-1.5 text-[11px] font-bold text-slate-600">
                  <PenTool className="h-3.5 w-3.5 text-sea-600" />
                  {pt.applyExtra.signatureLabel}
                </label>
                <input
                  type="text"
                  required
                  value={agreementSignature}
                  onChange={(e) => setAgreementSignature(e.target.value)}
                  placeholder={name || "Dr. Leyla Mammadova"}
                  className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-xs font-semibold text-ark-900 outline-none focus:border-sea-500 focus:bg-white"
                />
                {agreementSignature.trim() && (
                  <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-dashed border-sea-300 bg-sea-50/40 px-3.5 py-2">
                    <span className="font-serif text-base italic font-semibold text-ark-900">
                      {agreementSignature.trim()}
                    </span>
                    <span className="font-mono text-[10px] font-semibold text-sea-700">
                      {pt.applyExtra.signedElectronically} ·{" "}
                      {new Date().toISOString().slice(0, 10)}
                    </span>
                  </div>
                )}
              </div>
            </div>

            {uploadError && (
              <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-semibold text-rose-700">
                {uploadError}
              </div>
            )}

            {/* Submit bar */}
            <div className="flex flex-col items-center justify-between gap-3 border-t border-slate-200 pt-5 sm:flex-row">
              <p className="flex items-center gap-1.5 text-xs text-slate-500">
                <ShieldCheck className="h-4 w-4 text-sea-600" />
                {nt.apply.boardNote}
              </p>
              <button
                type="submit"
                disabled={uploading || submitting}
                className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-ark-950 px-7 py-3 text-sm font-bold text-white shadow-xl shadow-ark-950/20 transition-all hover:bg-sea-600 disabled:opacity-60 sm:w-auto"
              >
                <Send className="h-4 w-4" />
                {type === "supply_company" ? sc.submitBtn : nt.apply.submitApp}
              </button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}

