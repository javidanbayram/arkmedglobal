"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Accessibility,
  Activity,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Baby,
  BadgeCheck,
  Bone,
  Brain,
  Building2,
  CalendarCheck,
  Check,
  CheckCircle2,
  Clock,
  Droplets,
  Ear,
  Eye,
  FileUp,
  Globe2,
  HeartHandshake,
  HeartPulse,
  MapPin,
  MessageCircle,
  Scale,
  Scissors,
  Send,
  ShieldCheck,
  Smile,
  Sparkles,
  Stethoscope,
  X,
} from "lucide-react";

import logoMark from "../../../public/logo-mark.png";
import { LanguageSwitcher, useAppLang } from "../../../lib/langStore";
import {
  MEDICAL_SERVICES,
  getLocalizedService,
  getMedicalServiceBySlug,
} from "../../../lib/medicalServicesData";
import { submitGeneralPatientInquiry } from "../../../lib/networkStore";

const ICONS = {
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

const PAGE_LABELS = {
  en: {
    backHome: "Back to ArkMED Home",
    eyebrow: "ArkMED Medical Tourism",
    typicalStay: "Typical Stay",
    destinations: "Key Destinations",
    bookNow: "Request Free Consultation",
    proceduresEyebrow: "Clinical Scope",
    proceduresTitle: "Included Procedures & Treatments",
    processEyebrow: "Step-by-Step Care",
    processTitle: "Your Treatment Process",
    clinicsEyebrow: "Accredited Providers",
    clinicsTitle: "Partner Clinics & Specialists",
    exploreNetwork: "Explore Full ArkMED Network",
    viewProfile: "View Partner Profile",
    inquiryTitle: "Book or Inquire About",
    inquirySub:
      "Send your case details securely. Our medical coordinators reply within 24 hours with a personalized treatment plan and transparent cost estimate.",
    nameLabel: "Full Name *",
    emailLabel: "Email Address *",
    phoneLabel: "Phone / WhatsApp *",
    countryLabel: "Your Country",
    notesLabel: "Medical Notes / Preferred Dates *",
    notesPh: "Describe your symptoms, questions, or preferred travel dates...",
    uploadLabel: "Attach Medical Documents (Optional · PDF, JPG, PNG)",
    uploadHint: "Encrypted upload · Max 10 MB per file",
    submitBtn: "Submit Free Medical Inquiry",
    sentTitle: "Consultation Inquiry Received!",
    sentDesc:
      "has been logged with our medical coordination desk. A coordinator will contact you shortly.",
    whatsappQuick: "Chat on WhatsApp",
    otherServices: "Explore All Medical Specialties",
  },
  az: {
    backHome: "ArkMED Ana Səhifəyə Qayıt",
    eyebrow: "ArkMED Tibbi Turizm",
    typicalStay: "Orta Müddət",
    destinations: "Əsas İstiqamətlər",
    bookNow: "Pulsuz Konsultasiya Al",
    proceduresEyebrow: "Klinik Əhatə",
    proceduresTitle: "Daxil Olan Prosedurlar və Müalicələr",
    processEyebrow: "Mərhələli Müalicə",
    processTitle: "Müalicə Prosesi",
    clinicsEyebrow: "Akkreditasiyalı Mərkəzlər",
    clinicsTitle: "Tərəfdaş Klinikalar və Mütəxəssislər",
    exploreNetwork: "ArkMED Network-ü Kəşf Et",
    viewProfile: "Profilə Bax",
    inquiryTitle: "Sorğu və ya Rezervasiya:",
    inquirySub:
      "Məlumatlarınızı təhlükəsiz göndərin. Tibbi koordinatorlarımız 24 saat ərzində fərdi plan və şəffaf qiymət təqdim edəcək.",
    nameLabel: "Ad və Soyad *",
    emailLabel: "E-poçt Ünvanı *",
    phoneLabel: "Telefon / WhatsApp *",
    countryLabel: "Ölkəniz",
    notesLabel: "Tibbi Qeydlər / İstənilən Tarixlər *",
    notesPh: "Şikayətlərinizi, suallarınızı və ya səyahət tarixinizi qeyd edin...",
    uploadLabel: "Tibbi Sənədləri Yüklə (İstəyə bağlı · PDF, JPG, PNG)",
    uploadHint: "Məxfi yükləmə · Fayl başına maks. 10 MB",
    submitBtn: "Pulsuz Tibbi Sorğu Göndər",
    sentTitle: "Konsultasiya Sorğunuz Qəbul Edildi!",
    sentDesc:
      "nömrəli sorğunuz tibbi koordinasiya mərkəzinə yönləndirildi. Tezliklə sizinlə əlaqə saxlanılacaq.",
    whatsappQuick: "WhatsApp ilə Yaz",
    otherServices: "Bütün Tibbi Sahələrə Bax",
  },
  ru: {
    backHome: "На главную ArkMED",
    eyebrow: "Медицинский туризм ArkMED",
    typicalStay: "Срок пребывания",
    destinations: "Направления",
    bookNow: "Бесплатная консультация",
    proceduresEyebrow: "Клинические направления",
    proceduresTitle: "Процедуры и методы лечения",
    processEyebrow: "Пошаговый маршрут",
    processTitle: "Этапы лечения",
    clinicsEyebrow: "Проверенные клиники",
    clinicsTitle: "Клиники-партнёры и специалисты",
    exploreNetwork: "Открыть ArkMED Network",
    viewProfile: "Профиль партнёра",
    inquiryTitle: "Запрос или запись:",
    inquirySub:
      "Отправьте медицинские данные конфиденциально. Наши координаторы ответят в течение 24 часов с планом лечения и сметой.",
    nameLabel: "Имя и фамилия *",
    emailLabel: "Email *",
    phoneLabel: "Телефон / WhatsApp *",
    countryLabel: "Ваша страна",
    notesLabel: "Описание случая / Желаемые даты *",
    notesPh: "Опишите симптомы, вопросы или удобные даты поездки...",
    uploadLabel: "Прикрепить медицинские документы (PDF, JPG, PNG)",
    uploadHint: "Защищённая передача · до 10 МБ на файл",
    submitBtn: "Отправить бесплатный запрос",
    sentTitle: "Запрос на консультацию принят!",
    sentDesc:
      "передан в службу медицинской координации. Специалист свяжется с вами в ближайшее время.",
    whatsappQuick: "Написать в WhatsApp",
    otherServices: "Все медицинские направления",
  },
  ar: {
    backHome: "العودة إلى الرئيسية ArkMED",
    eyebrow: "السياحة العلاجية ArkMED",
    typicalStay: "مدة الإقامة المتوقعة",
    destinations: "الوجهات الرئيسية",
    bookNow: "احصل على استشارة مجانية",
    proceduresEyebrow: "النطاق السريري",
    proceduresTitle: "الإجراءات والعلاجات المشمولة",
    processEyebrow: "رحلة العلاج",
    processTitle: "مراحل العلاج خطوة بخطوة",
    clinicsEyebrow: "مراكز معتمدة",
    clinicsTitle: "العيادات والمستشفيات الشريكة",
    exploreNetwork: "استكشف شبكة ArkMED",
    viewProfile: "عرض ملف الشريك",
    inquiryTitle: "احجز أو استفسر حول:",
    inquirySub:
      "أرسل تفاصيل حالتك بأمان وسرية. يرد منسقونا الطبيون خلال 24 ساعة بخطة علاج مخصصة وتكلفة شفافة.",
    nameLabel: "الاسم الكامل *",
    emailLabel: "البريد الإلكتروني *",
    phoneLabel: "الهاتف / واتساب *",
    countryLabel: "بلدك",
    notesLabel: "ملاحظات طبية / التواريخ المفضلة *",
    notesPh: "اشرح حالتك أو أسئلتك أو تواريخ السفر المفضلة...",
    uploadLabel: "إرفاق تقارير طبية (اختياري · PDF, JPG, PNG)",
    uploadHint: "رفع آمن ومشفر · حتى 10 ميغابايت لكل ملف",
    submitBtn: "إرسال طلب استشارة مجاني",
    sentTitle: "تم استلام طلب الاستشارة!",
    sentDesc:
      "تم تسجيله لدى فريق التنسيق الطبي وسنتواصل معك قريباً.",
    whatsappQuick: "تواصل عبر واتساب",
    otherServices: "استكشف جميع التخصصات الطبية",
  },
};

export default function ServiceDetailClient({ slug }) {
  const [lang, setLang] = useAppLang();
  const baseService = getMedicalServiceBySlug(slug);
  const service = baseService ? getLocalizedService(baseService, lang) : null;
  const L = PAGE_LABELS[lang] || PAGE_LABELS.en;

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [country, setCountry] = useState("");
  const [notes, setNotes] = useState("");
  const [files, setFiles] = useState([]);
  const [submitting, setSubmitting] = useState(false);
  const [submitErr, setSubmitErr] = useState("");
  const [refId, setRefId] = useState(null);

  if (!service) return null;
  const Icon = ICONS[service.icon] || Stethoscope;

  const handleFileChange = (e) => {
    const picked = Array.from(e.target.files || []).slice(0, 4);
    setFiles((prev) => [...prev, ...picked.map((f) => f.name)].slice(0, 4));
    e.target.value = "";
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (
      !name.trim() ||
      !email.trim() ||
      !phone.trim() ||
      !notes.trim() ||
      submitting
    )
      return;
    setSubmitting(true);
    setSubmitErr("");
    try {
      const created = await submitGeneralPatientInquiry({
        patientName: name.trim(),
        email: email.trim(),
        phone: phone.trim(),
        serviceName: service.title,
        message: country.trim()
          ? `[Country: ${country.trim()}] ${notes.trim()}`
          : notes.trim(),
        attachments: files.map((fn) => ({ name: fn })),
        source: `service:${service.slug}`,
      });
      setRefId(created?.id || "PAT-SUBMITTED");
      setName("");
      setEmail("");
      setPhone("");
      setCountry("");
      setNotes("");
      setFiles([]);
    } catch (err) {
      setSubmitErr(err.message || "Could not submit inquiry.");
    } finally {
      setSubmitting(false);
    }
  };

  const waText = encodeURIComponent(
    `Hello ArkMED, I would like a free consultation regarding ${service.title}.`
  );

  return (
    <div className="min-h-screen bg-slate-50 font-sans antialiased">
      {/* Sticky Header */}
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/85 backdrop-blur-2xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3.5 sm:px-6">
          <div className="flex items-center gap-3">
            <Link
              href="/medical-tourism"
              className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1.5 text-xs font-bold text-ark-900 transition-colors hover:border-sea-400 hover:bg-sea-50"
            >
              <ArrowLeft className="h-3.5 w-3.5 text-sea-600" />
              <span>{L.backHome}</span>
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

          <div className="flex items-center gap-2">
            <a
              href="#service-inquiry"
              className="hidden rounded-full bg-ark-950 px-4 py-1.5 text-xs font-bold text-white transition-colors hover:bg-sea-600 sm:inline-flex"
            >
              {L.bookNow}
            </a>
            <LanguageSwitcher lang={lang} setLang={setLang} />
          </div>
        </div>
      </header>

      {/* Hero Banner */}
      <section className="relative overflow-hidden bg-gradient-to-br from-ark-950 via-ark-900 to-sea-950 py-16 text-white sm:py-20">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-sea-400/20 blur-[120px]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-[0.07] [background-image:linear-gradient(#fff_1px,transparent_1px),linear-gradient(90deg,#fff_1px,transparent_1px)] [background-size:48px_48px]"
        />

        <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-sea-400/35 bg-sea-500/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-sea-200">
              <Icon className="h-3.5 w-3.5" />
              {L.eyebrow} · {String(service.order).padStart(2, "0")}
            </span>
            <span className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-semibold text-slate-200">
              <Clock className="h-3.5 w-3.5 text-sea-300" />
              {L.typicalStay}: {service.duration}
            </span>
          </div>

          <h1 className="mt-5 max-w-3xl text-3xl font-black tracking-tight sm:text-5xl">
            {service.title}
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
            {service.overview}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href="#service-inquiry"
              className="inline-flex items-center gap-2 rounded-full bg-sea-500 px-6 py-3 text-xs font-extrabold text-ark-950 shadow-lg shadow-sea-500/25 transition-all hover:bg-sea-400 sm:text-sm"
            >
              <CalendarCheck className="h-4 w-4" />
              {L.bookNow}
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href={`https://wa.me/994502124890?text=${waText}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-5 py-3 text-xs font-bold text-white backdrop-blur transition-colors hover:bg-white/20 sm:text-sm"
            >
              <MessageCircle className="h-4 w-4 text-emerald-300" />
              {L.whatsappQuick}
            </a>
            <div className="flex flex-wrap items-center gap-1.5 text-xs text-slate-300 sm:ms-auto">
              <MapPin className="h-3.5 w-3.5 text-sea-300" />
              <span>{L.destinations}:</span>
              {service.destinations.map((d) => (
                <span
                  key={d}
                  className="rounded-full border border-white/15 bg-white/10 px-2.5 py-0.5 text-[11px] font-semibold text-white"
                >
                  {d}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-8 lg:grid-cols-[1.35fr_1fr] lg:items-start">
          {/* Left: Procedures, Process, Partner Clinics */}
          <div className="space-y-8">
            {/* Procedures */}
            <section className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
              <p className="text-xs font-extrabold uppercase tracking-wider text-sea-600">
                {L.proceduresEyebrow}
              </p>
              <h2 className="mt-1.5 text-2xl font-extrabold text-ark-900">
                {L.proceduresTitle}
              </h2>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {service.procedures.map((proc) => (
                  <li
                    key={proc}
                    className="flex items-start gap-2.5 rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4 text-xs font-semibold text-ark-900 sm:text-sm"
                  >
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-sea-100 text-sea-700">
                      <Check className="h-3.5 w-3.5" />
                    </span>
                    <span>{proc}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Treatment Process */}
            <section className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
              <p className="text-xs font-extrabold uppercase tracking-wider text-sea-600">
                {L.processEyebrow}
              </p>
              <h2 className="mt-1.5 text-2xl font-extrabold text-ark-900">
                {L.processTitle}
              </h2>
              <div className="mt-6 space-y-4">
                {service.process.map((item) => (
                  <motion.div
                    key={item.step}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="flex items-start gap-4 rounded-2xl border border-slate-200/80 bg-slate-50/60 p-4"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-ark-950 font-mono text-xs font-black text-sea-300">
                      {item.step}
                    </span>
                    <div>
                      <h3 className="text-sm font-extrabold text-ark-900">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-slate-600">
                        {item.desc}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </section>

            {/* Partner Clinics */}
            <section className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-extrabold uppercase tracking-wider text-sea-600">
                    {L.clinicsEyebrow}
                  </p>
                  <h2 className="mt-1.5 text-2xl font-extrabold text-ark-900">
                    {L.clinicsTitle}
                  </h2>
                </div>
                <Link
                  href="/network"
                  className="inline-flex items-center gap-1.5 rounded-full border border-sea-300 bg-sea-50 px-4 py-2 text-xs font-bold text-sea-800 hover:bg-sea-100"
                >
                  <Globe2 className="h-3.5 w-3.5" />
                  {L.exploreNetwork}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>

              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                {service.partnerClinics.map((c) => (
                  <div
                    key={c.name}
                    className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/70 p-5"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-ark-950 text-sea-300">
                          <Building2 className="h-4 w-4" />
                        </span>
                        <span className="inline-flex items-center gap-1 rounded-full bg-sea-100 px-2.5 py-0.5 text-[10px] font-bold text-sea-800">
                          <BadgeCheck className="h-3 w-3" />
                          {c.accreditation}
                        </span>
                      </div>
                      <h3 className="mt-3 text-sm font-extrabold text-ark-900">
                        {c.name}
                      </h3>
                      <p className="mt-1 flex items-center gap-1 text-xs text-slate-500">
                        <MapPin className="h-3.5 w-3.5 text-sea-600" />
                        {c.city}, {c.country}
                      </p>
                    </div>
                    <Link
                      href={`/network/${c.networkSlug}`}
                      className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-sea-700 hover:text-ark-900 hover:underline"
                    >
                      {L.viewProfile}
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Right: Sticky Booking & Inquiry Card */}
          <aside
            id="service-inquiry"
            className="scroll-mt-24 rounded-[2rem] border border-sea-200/80 bg-gradient-to-br from-ark-950 via-ark-900 to-sea-950 p-6 text-white shadow-2xl shadow-ark-950/20 lg:sticky lg:top-20 sm:p-7"
          >
            {refId ? (
              <div className="py-8 text-center">
                <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-sea-500 text-ark-950">
                  <CheckCircle2 className="h-6 w-6" />
                </span>
                <h3 className="mt-4 text-lg font-extrabold">{L.sentTitle}</h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-300">
                  <span className="font-mono font-bold text-sea-300">
                    {refId}
                  </span>{" "}
                  {L.sentDesc}
                </p>
                <button
                  type="button"
                  onClick={() => setRefId(null)}
                  className="mt-5 cursor-pointer rounded-full bg-white px-5 py-2 text-xs font-bold text-ark-950"
                >
                  {L.bookNow}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-3.5">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-sea-400/15 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-sea-300">
                    <ShieldCheck className="h-3 w-3" />
                    ArkMED Coordination
                  </span>
                  <h2 className="mt-2.5 text-lg font-extrabold">
                    {L.inquiryTitle} {service.title}
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed text-slate-300">
                    {L.inquirySub}
                  </p>
                </div>

                <div>
                  <label className="text-[11px] font-bold text-slate-300">
                    {L.nameLabel}
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-white/15 bg-white/10 px-3.5 py-2.5 text-xs text-white outline-none focus:border-sea-400"
                  />
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label className="text-[11px] font-bold text-slate-300">
                      {L.emailLabel}
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="mt-1 w-full rounded-xl border border-white/15 bg-white/10 px-3.5 py-2.5 text-xs text-white outline-none focus:border-sea-400"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-bold text-slate-300">
                      {L.phoneLabel}
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+994 50 000 00 00"
                      className="mt-1 w-full rounded-xl border border-white/15 bg-white/10 px-3.5 py-2.5 text-xs text-white placeholder:text-slate-400 outline-none focus:border-sea-400"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-[11px] font-bold text-slate-300">
                    {L.countryLabel}
                  </label>
                  <input
                    type="text"
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    placeholder="Azerbaijan / UK / UAE / Germany"
                    className="mt-1 w-full rounded-xl border border-white/15 bg-white/10 px-3.5 py-2.5 text-xs text-white placeholder:text-slate-400 outline-none focus:border-sea-400"
                  />
                </div>

                <div>
                  <label className="text-[11px] font-bold text-slate-300">
                    {L.notesLabel}
                  </label>
                  <textarea
                    rows={3}
                    required
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder={L.notesPh}
                    className="mt-1 w-full rounded-xl border border-white/15 bg-white/10 px-3.5 py-2.5 text-xs text-white placeholder:text-slate-400 outline-none focus:border-sea-400"
                  />
                </div>

                <div className="rounded-2xl border border-dashed border-white/20 bg-white/5 p-3">
                  <label className="flex cursor-pointer items-center gap-2.5 text-xs font-semibold text-sea-200">
                    <FileUp className="h-4 w-4 shrink-0 text-sea-300" />
                    <span className="flex-1">{L.uploadLabel}</span>
                    <input
                      type="file"
                      multiple
                      accept=".pdf,.jpg,.jpeg,.png,.doc,.docx"
                      onChange={handleFileChange}
                      className="hidden"
                    />
                  </label>
                  <p className="mt-1 text-[10px] text-slate-400">
                    {L.uploadHint}
                  </p>
                  {files.length > 0 && (
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {files.map((fn, idx) => (
                        <span
                          key={`${fn}-${idx}`}
                          className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2.5 py-0.5 text-[10px] text-white"
                        >
                          <span className="max-w-[140px] truncate">{fn}</span>
                          <button
                            type="button"
                            onClick={() =>
                              setFiles((prev) =>
                                prev.filter((_, i) => i !== idx)
                              )
                            }
                            className="cursor-pointer text-slate-300 hover:text-rose-300"
                          >
                            <X className="h-3 w-3" />
                          </button>
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {submitErr && (
                  <p className="rounded-xl border border-rose-400/40 bg-rose-500/15 px-3 py-2 text-xs font-semibold text-rose-200">
                    {submitErr}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-sea-500 py-3 text-xs font-extrabold text-ark-950 shadow-lg shadow-sea-500/25 transition-colors hover:bg-sea-400 disabled:opacity-60"
                >
                  <Send className="h-3.5 w-3.5" />
                  {L.submitBtn}
                </button>
              </form>
            )}
          </aside>
        </div>

        {/* Browse Other Services */}
        <section className="mt-14 border-t border-slate-200 pt-10">
          <h3 className="text-lg font-extrabold text-ark-900">
            {L.otherServices}
          </h3>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {MEDICAL_SERVICES.filter((s) => s.slug !== slug)
              .slice(0, 4)
              .map((s) => {
                const loc = getLocalizedService(s, lang);
                const SIcon = ICONS[s.icon] || Stethoscope;
                return (
                  <Link
                    key={s.slug}
                    href={`/services/${s.slug}`}
                    className="group flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 transition-all hover:-translate-y-0.5 hover:border-sea-400 hover:shadow-md"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sea-50 text-sea-700 group-hover:bg-ark-950 group-hover:text-sea-300">
                      <SIcon className="h-4 w-4" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-xs font-extrabold text-ark-900">
                        {loc.title}
                      </p>
                      <p className="text-[11px] text-slate-400">{s.duration}</p>
                    </div>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-400 group-hover:text-sea-600" />
                  </Link>
                );
              })}
          </div>
        </section>
      </main>
    </div>
  );
}

