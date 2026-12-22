"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  motion,
  animate,
  AnimatePresence,
  useInView,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  BadgeCheck,
  Building2,
  CalendarCheck,
  Check,
  ChevronDown,
  Globe2,
  HeartPulse,
  Hospital,
  LogIn,
  Mail,
  MapPin,
  Menu,
  Package,
  Phone,
  Plane,
  QrCode,
  ShieldCheck,
  Sparkles,
  Star,
  Stethoscope,
  Trophy,
  Users,
  X,
} from "lucide-react";

import logoMark from "../public/logo-mark.png";
import logoFullLight from "../public/logo-full-light.png";
import { LANGUAGES, TRANSLATIONS } from "./translations";
import { LanguageSwitcher, useAppLang } from "../lib/langStore";
import { ARKMED_CONTACT, getHomeSectionsT } from "../lib/homeSectionsData";
import { getPlatformCopy } from "../lib/networkHubTranslations";

const EASE = [0.22, 1, 0.36, 1];

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } },
};

const wordIn = {
  hidden: { opacity: 0, y: 40, filter: "blur(12px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.9, ease: EASE },
  },
};

const JOURNEY_ICONS = [CalendarCheck, Plane, HeartPulse];
const CONCIERGE_ICONS = [BadgeCheck, Trophy, CalendarCheck, QrCode];
const NETWORK_CAT_ICONS = {
  doctors: Stethoscope,
  clinics: Building2,
  hospitals: Hospital,
  suppliers: Package,
};

function HeroButton({ children, href = "#", variant = "primary", icon = true }) {
  const styles = {
    primary:
      "bg-ark-900 text-white shadow-lg shadow-ark-900/25 hover:bg-ark-800 hover:shadow-sea-500/40",
    secondary:
      "bg-white text-ark-900 ring-1 ring-slate-200 hover:ring-sea-600 hover:text-sea-700",
  };
  return (
    <Link
      href={href}
      className={`group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full px-6 py-3 text-sm font-semibold transition-all duration-300 hover:scale-105 active:scale-95 ${styles[variant]}`}
    >
      {variant !== "secondary" && (
        <span
          aria-hidden
          className="absolute inset-y-0 left-0 w-1/3 -translate-x-full -skew-x-12 bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-[320%]"
        />
      )}
      <span className="relative">{children}</span>
      {icon && (
        <ArrowRight className="relative h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
      )}
    </Link>
  );
}

function CountUp({ to, suffix = "" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, to, {
      duration: 2,
      delay: 0.6,
      ease: EASE,
      onUpdate: (v) => setN(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, to]);
  return (
    <span ref={ref}>
      {n}
      {suffix}
    </span>
  );
}

function RotatingWord({ words }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    const timer = setInterval(() => setI((p) => (p + 1) % words.length), 2600);
    return () => clearInterval(timer);
  }, [words.length]);
  const word = words[i % words.length];
  return (
    <span className="relative inline-flex overflow-hidden pb-2 align-bottom">
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={word}
          initial={{ y: "100%", opacity: 0, filter: "blur(8px)" }}
          animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
          exit={{ y: "-100%", opacity: 0, filter: "blur(8px)" }}
          transition={{ duration: 0.55, ease: EASE }}
          className="bg-gradient-to-r from-ark-800 via-sea-600 to-sea-400 bg-clip-text text-transparent"
        >
          {word}
        </motion.span>
      </AnimatePresence>
      <span className="bg-gradient-to-r from-sea-400 to-sea-300 bg-clip-text text-transparent">
        .
      </span>
    </span>
  );
}

function FloatingChip({ icon: Icon, title, sub, className, delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.6 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 1.4 + delay, type: "spring", stiffness: 200, damping: 16 }}
      className={`absolute z-20 hidden lg:block ${className}`}
    >
      <motion.div
        animate={{ y: [0, -14, 0] }}
        transition={{ duration: 5 + delay * 2, repeat: Infinity, ease: "easeInOut" }}
        className="flex items-center gap-3 rounded-2xl border border-white/70 bg-white/70 px-4 py-3 shadow-xl shadow-sea-900/10 backdrop-blur-xl"
      >
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-sea-600 text-white">
          <Icon className="h-4 w-4" />
        </span>
        <span className="text-left">
          <span className="block text-xs font-bold text-ark-900">{title}</span>
          <span className="block text-[11px] text-slate-500">{sub}</span>
        </span>
      </motion.div>
    </motion.div>
  );
}

function HeroDashboard({ t }) {
  const d = t.hero.dashboard;
  const chips = t.hero.chips;

  const [step, setStep] = useState(0);
  useEffect(() => {
    const timer = setInterval(() => setStep((s) => (s + 1) % 4), 2400);
    return () => clearInterval(timer);
  }, []);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [7, -7]), {
    stiffness: 120,
    damping: 18,
  });
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-9, 9]), {
    stiffness: 120,
    damping: 18,
  });

  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onLeave = () => {
    mx.set(0);
    my.set(0);
  };

  const progress = Math.round((step / 3) * 100);

  return (
    <div
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className="relative mx-auto mt-16 max-w-5xl px-6 [perspective:1400px]"
    >
      <FloatingChip
        icon={BadgeCheck}
        title={chips[0].title}
        sub={chips[0].sub}
        className="-left-2 top-16 xl:-left-10"
      />
      <FloatingChip
        icon={Star}
        title={chips[1].title}
        sub={chips[1].sub}
        className="-right-2 top-40 xl:-right-10"
        delay={0.4}
      />
      <FloatingChip
        icon={Plane}
        title={chips[2].title}
        sub={chips[2].sub}
        className="bottom-24 left-4 xl:-left-4"
        delay={0.8}
      />

      <motion.div
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        initial={{ opacity: 0, y: 90, rotateX: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, ease: EASE, delay: 0.7 }}
        className="relative"
      >
        <div
          aria-hidden
          className="absolute -inset-x-10 -bottom-10 top-20 -z-10 rounded-[3rem] bg-gradient-to-b from-sea-400/30 to-sea-300/0 blur-3xl"
        />

        <div className="overflow-hidden rounded-t-3xl border border-slate-700/60 bg-ark-900 p-2 shadow-2xl shadow-sea-900/30 sm:p-3">
          <div className="flex items-center gap-1.5 px-3 py-2">
            <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
            <span className="h-2.5 w-2.5 rounded-full bg-sea-400" />
            <span className="ml-3 text-[11px] text-slate-400">
              {d.windowTitle}
            </span>
            <span className="ml-auto flex items-center gap-1.5 text-[11px] text-sea-400">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sea-400/70" />
                <span className="relative h-2 w-2 rounded-full bg-sea-400" />
              </span>
              {d.live}
            </span>
          </div>

          <div className="grid gap-4 rounded-2xl bg-slate-50 p-4 sm:p-6 md:grid-cols-[1.6fr_1fr]">
            <div>
              <h3 className="text-lg font-bold text-ark-900">{d.heading}</h3>
              <p className="mt-1 text-sm text-slate-500">{d.sub}</p>
              <div className="mt-5 grid gap-3 sm:grid-cols-3">
                {d.steps.map((label, i) => {
                  const n = `0${i + 1}`;
                  const done = step > i;
                  const active = step === i;
                  const Icon = JOURNEY_ICONS[i] || CalendarCheck;
                  return (
                    <motion.div
                      key={n}
                      animate={{ y: active ? -6 : 0, scale: active ? 1.03 : 1 }}
                      transition={{ type: "spring", stiffness: 300, damping: 20 }}
                      className={`relative overflow-hidden rounded-xl border p-4 transition-colors duration-500 ${
                        active
                          ? "border-sea-500 bg-sea-50 shadow-lg shadow-sea-500/20"
                          : done
                          ? "border-sea-200 bg-white"
                          : "border-slate-200 bg-white"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-sea-700">{n}</span>
                        <span
                          className={`flex h-6 w-6 items-center justify-center rounded-full transition-colors duration-500 ${
                            done
                              ? "bg-sea-600 text-white"
                              : active
                              ? "bg-sea-100 text-sea-700"
                              : "bg-slate-100 text-slate-400"
                          }`}
                        >
                          {done ? (
                            <Check className="h-3.5 w-3.5" />
                          ) : (
                            <Icon className="h-3.5 w-3.5" />
                          )}
                        </span>
                      </div>
                      <p className="mt-2 text-sm font-semibold text-ark-900">
                        {label}
                      </p>
                      <p
                        className={`text-xs ${
                          active ? "font-medium text-sea-700" : "text-slate-500"
                        }`}
                      >
                        {done
                          ? d.statusDone
                          : active
                          ? d.statusActive
                          : d.statusUpcoming}
                      </p>
                      {active && (
                        <motion.span
                          layoutId="hero-step-bar"
                          className="absolute inset-x-0 bottom-0 h-0.5 bg-sea-500"
                        />
                      )}
                    </motion.div>
                  );
                })}
              </div>
            </div>

            <div className="relative overflow-hidden rounded-xl bg-gradient-to-br from-ark-800 to-sea-600 p-5 text-white">
              <motion.div
                aria-hidden
                animate={{ rotate: 360 }}
                transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                className="absolute -right-10 -top-10 h-40 w-40 rounded-full border border-dashed border-white/25"
              />
              <Globe2 className="relative h-6 w-6 text-sea-100" />
              <p className="relative mt-3 text-sm font-semibold">{d.cardTitle}</p>
              <p className="relative mt-1 text-xs text-sea-50/80">{d.cardSub}</p>
              <div className="relative mt-4 flex items-center justify-between text-[11px] text-sea-50">
                <span>{d.progressLabel}</span>
                <span className="font-bold tabular-nums">{progress}%</span>
              </div>
              <div className="relative mt-1.5 h-1.5 overflow-hidden rounded-full bg-white/20">
                <motion.div
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.9, ease: EASE }}
                  className="h-full rounded-full bg-white shadow-[0_0_12px_#fff]"
                />
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

function Hero({ lang }) {
  const t = TRANSLATIONS[lang] || TRANSLATIONS.en;
  const h = getHomeSectionsT(lang).hero;
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const blobY = useTransform(scrollYProgress, [0, 1], [0, 160]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, -40]);

  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  return (
    <section
      ref={ref}
      onMouseMove={onMove}
      className="relative overflow-hidden bg-white pt-32 [--mx:50%] [--my:30%]"
    >
      {/* Aurora background */}
      <motion.div
        style={{ y: blobY }}
        aria-hidden
        className="pointer-events-none absolute inset-0"
      >
        <motion.div
          animate={{
            x: [0, 60, -30, 0],
            y: [0, 30, -20, 0],
            scale: [1, 1.15, 0.95, 1],
          }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -left-20 top-0 h-[460px] w-[460px] rounded-full bg-sea-300/40 blur-[110px]"
        />
        <motion.div
          animate={{
            x: [0, -70, 30, 0],
            y: [0, 40, -10, 0],
            scale: [1, 0.9, 1.2, 1],
          }}
          transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -right-24 top-10 h-[500px] w-[500px] rounded-full bg-sea-300/40 blur-[120px]"
        />
        <motion.div
          animate={{ x: [0, 40, -40, 0], scale: [1, 1.2, 1, 1] }}
          transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
          className="absolute left-1/3 top-48 h-[380px] w-[380px] rounded-full bg-sea-200/40 blur-[100px]"
        />
      </motion.div>

      {/* Grid + cursor spotlight */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.35] [background-image:linear-gradient(#0f172a14_1px,transparent_1px),linear-gradient(90deg,#0f172a14_1px,transparent_1px)] [background-size:48px_48px] [mask-image:radial-gradient(ellipse_70%_55%_at_50%_30%,black,transparent)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 hidden sm:block [background:radial-gradient(420px_circle_at_var(--mx)_var(--my),rgba(86,139,141,0.14),transparent_70%)]"
      />

      <motion.div
        key={lang}
        style={{ y: textY }}
        variants={stagger}
        initial="hidden"
        animate="show"
        className="relative mx-auto flex max-w-4xl flex-col items-center px-6 text-center"
      >
        <motion.span
          variants={fadeUp}
          className="relative mb-6 inline-flex items-center gap-2 overflow-hidden rounded-full border border-sea-200 bg-white/70 px-4 py-1.5 text-xs font-semibold text-sea-800 shadow-sm backdrop-blur"
        >
          <motion.span
            aria-hidden
            animate={{ x: ["-120%", "320%"] }}
            transition={{
              duration: 3,
              repeat: Infinity,
              repeatDelay: 2,
              ease: "easeInOut",
            }}
            className="absolute inset-y-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-sea-300/50 to-transparent"
          />
          <Sparkles className="relative h-3.5 w-3.5" />
          <span className="relative">{h.badge}</span>
        </motion.span>

        <h1 className="text-4xl font-extrabold leading-[1.05] tracking-tight text-ark-900 sm:text-6xl lg:text-7xl">
          <motion.span
            variants={stagger}
            className="flex flex-wrap justify-center gap-x-3 sm:gap-x-4"
          >
            {h.titleTop.map((w) => (
              <motion.span key={w} variants={wordIn} className="inline-block">
                {w}
              </motion.span>
            ))}
          </motion.span>
          <motion.span
            variants={wordIn}
            className="mt-1 flex flex-wrap justify-center gap-x-3 sm:gap-x-4"
          >
            <span>{h.titlePrefix}</span>
            <RotatingWord words={h.rotatingWords} />
          </motion.span>
        </h1>

        <motion.p
          variants={fadeUp}
          className="mt-6 max-w-2xl text-base text-slate-600 sm:text-lg"
        >
          {h.subtitle}
        </motion.p>

        {/* Hero Action Buttons wired to ArkMed Concierge & ArkMed Network */}
        <motion.div
          variants={fadeUp}
          className="mt-9 flex flex-wrap items-center justify-center gap-3"
        >
          <span className="relative">
            <motion.span
              aria-hidden
              animate={{ scale: [1, 1.22, 1.22], opacity: [0.45, 0, 0] }}
              transition={{ duration: 2.4, repeat: Infinity }}
              className="absolute inset-0 rounded-full bg-sea-500"
            />
            <HeroButton href="/concierge">{h.btnExplore}</HeroButton>
          </span>
          <HeroButton href="/concierge" variant="secondary">
            {h.btnConsult}
          </HeroButton>
          <HeroButton href="/network" variant="secondary" icon={false}>
            {h.btnPartner}
          </HeroButton>
        </motion.div>

        {/* Count-up stats */}
        <motion.dl
          variants={fadeUp}
          className="mt-12 grid w-full max-w-lg grid-cols-3 divide-x divide-slate-200"
        >
          {t.hero.stats.map((s) => (
            <div key={s.label} className="flex flex-col px-2">
              <dt className="order-2 text-[11px] text-slate-500 sm:text-xs">
                {s.label}
              </dt>
              <dd className="text-2xl font-extrabold tabular-nums text-ark-900 sm:text-3xl">
                <CountUp to={s.to} suffix={s.suffix} />
              </dd>
            </div>
          ))}
        </motion.dl>
      </motion.div>

      <HeroDashboard t={t} />
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  Navbar (Only: ArkMed Network, ArkMed Concierge, FAQ)                      */
/* -------------------------------------------------------------------------- */

function Navbar({ lang, setLang }) {
  const pc = getPlatformCopy(lang);
  const t = TRANSLATIONS[lang] || TRANSLATIONS.en;
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 28,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { label: pc.nav.network, href: "/network", isRoute: true },
    { label: pc.nav.concierge, href: "/concierge", isRoute: true, highlight: true },
    { label: pc.nav.faq, href: "#faq", isRoute: false },
  ];

  return (
    <motion.header
      initial={{ y: -32, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.65, ease: EASE }}
      className="pointer-events-none fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4"
    >
      <div
        className={`pointer-events-auto relative mx-auto w-full max-w-6xl rounded-3xl transition-all duration-500 ${
          scrolled
            ? "border border-sea-200/70 bg-white/85 shadow-[0_16px_48px_-12px_rgba(12,38,65,0.18)] backdrop-blur-2xl"
            : "border border-slate-200/70 bg-white/75 shadow-[0_8px_30px_rgba(12,38,65,0.06)] backdrop-blur-xl"
        }`}
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-sea-400/60 to-transparent"
        />

        <nav
          aria-label="Primary"
          className="relative flex items-center justify-between gap-3 px-4 py-3 sm:px-6"
        >
          {/* Logo */}
          <a
            href="#"
            aria-label="ArkMED home"
            className="group flex shrink-0 items-center gap-2.5 whitespace-nowrap"
          >
            <Image
              src={logoMark}
              alt=""
              width={700}
              height={477}
              priority
              className="h-8 w-auto transition-transform duration-300 group-hover:scale-105 sm:h-9"
            />
            <div className="flex flex-col">
              <span className="text-xl font-extrabold leading-none tracking-tight text-ark-900">
                Ark<span className="text-sea-500">MED</span>
              </span>
              <span className="mt-0.5 text-[8.5px] font-semibold uppercase tracking-[0.14em] text-slate-400">
                {t.nav.brandSub}
              </span>
            </div>
          </a>

          {/* Center desktop navigation — ONLY ArkMed Network, ArkMed Concierge, FAQ */}
          <ul className="hidden items-center gap-1 rounded-full border border-slate-200/80 bg-slate-100/75 p-1 shadow-inner shadow-slate-900/5 backdrop-blur-md md:flex">
            {navLinks.map((item) => (
              <li key={item.href}>
                {item.isRoute ? (
                  <Link
                    href={item.href}
                    className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-4 py-2 text-xs font-bold tracking-wide transition-all duration-200 sm:text-[13px] ${
                      item.highlight
                        ? "bg-ark-950 text-white shadow-sm hover:bg-sea-600"
                        : "text-slate-700 hover:bg-white hover:text-ark-950 hover:shadow-xs"
                    }`}
                  >
                    {item.highlight && (
                      <span className="h-1.5 w-1.5 rounded-full bg-sea-400 shadow-[0_0_8px_#568b8d]" />
                    )}
                    <span>{item.label}</span>
                  </Link>
                ) : (
                  <a
                    href={item.href}
                    className="inline-flex items-center whitespace-nowrap rounded-full px-4 py-2 text-xs font-bold tracking-wide text-slate-700 transition-all duration-200 hover:bg-white hover:text-ark-950 hover:shadow-xs sm:text-[13px]"
                  >
                    {item.label}
                  </a>
                )}
              </li>
            ))}
          </ul>

          {/* Right actions: Language switcher + Client Account + mobile menu */}
          <div className="flex shrink-0 items-center gap-2">
            <LanguageSwitcher lang={lang} setLang={setLang} />

            <Link
              href="/account"
              className="hidden items-center gap-1.5 whitespace-nowrap rounded-full border border-slate-200/90 bg-white px-3.5 py-2 text-xs font-bold text-ark-900 transition-colors hover:border-sea-400 hover:bg-sea-50 sm:inline-flex"
            >
              <Users className="h-3.5 w-3.5 text-sea-600" />
              <span>{pc.nav.clientAccount}</span>
            </Link>

            <button
              type="button"
              aria-label="Toggle menu"
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-ark-900 md:hidden"
            >
              {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </nav>

        {/* Scroll progress indicator */}
        <motion.div
          aria-hidden
          style={{ scaleX }}
          className={`pointer-events-none absolute inset-x-6 bottom-0 h-[2px] origin-left rounded-full bg-gradient-to-r from-sea-600 via-sea-400 to-ark-700 transition-opacity duration-300 ${
            scrolled ? "opacity-100" : "opacity-0"
          }`}
        />

        {/* Mobile menu */}
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25, ease: EASE }}
              className="overflow-hidden border-t border-slate-200/70 md:hidden"
            >
              <div className="space-y-3 px-4 pb-5 pt-4">
                <div className="grid grid-cols-4 gap-1.5 rounded-2xl bg-slate-100 p-1.5">
                  {LANGUAGES.map((item) => (
                    <button
                      key={item.code}
                      type="button"
                      onClick={() => setLang(item.code)}
                      className={`flex cursor-pointer items-center justify-center gap-1 rounded-xl py-1.5 text-xs font-bold ${
                        item.code === lang
                          ? "bg-ark-950 text-white"
                          : "text-slate-600"
                      }`}
                    >
                      <span>{item.flag}</span>
                      <span>{item.label}</span>
                    </button>
                  ))}
                </div>

                <div className="flex flex-col gap-1.5">
                  {navLinks.map((item) =>
                    item.isRoute ? (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setOpen(false)}
                        className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-bold text-ark-900"
                      >
                        <span>{item.label}</span>
                        <ArrowUpRight className="h-4 w-4 text-sea-600" />
                      </Link>
                    ) : (
                      <a
                        key={item.href}
                        href={item.href}
                        onClick={() => setOpen(false)}
                        className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-bold text-ark-900"
                      >
                        <span>{item.label}</span>
                        <ArrowUpRight className="h-4 w-4 text-sea-600" />
                      </a>
                    )
                  )}

                  <Link
                    href="/account"
                    onClick={() => setOpen(false)}
                    className="flex items-center justify-between rounded-2xl bg-ark-950 px-4 py-3 text-sm font-bold text-white"
                  >
                    <span>{pc.nav.clientAccount}</span>
                    <Users className="h-4 w-4 text-sea-300" />
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
}

/* -------------------------------------------------------------------------- */
/*  Section 1: ArkMed Concierge (Exclusively for Clients)                     */
/* -------------------------------------------------------------------------- */

function ConciergeHomeSection({ lang }) {
  const c = getPlatformCopy(lang).home.concierge;

  return (
    <section
      id="concierge"
      className="relative overflow-hidden bg-gradient-to-b from-slate-50 via-white to-slate-50 py-24 sm:py-28"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-60 [background-image:radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:26px_26px] [mask-image:radial-gradient(ellipse_at_top,black_25%,transparent_75%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 top-16 h-[28rem] w-[28rem] rounded-full bg-sea-200/45 blur-[130px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -left-24 bottom-0 h-96 w-96 rounded-full bg-sky-200/35 blur-[120px]"
      />

      <div className="relative mx-auto max-w-7xl px-6">
        <div className="grid gap-12 lg:grid-cols-[1.08fr_1fr] lg:items-center">
          {/* Left Copy + CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: EASE }}
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-sea-200 bg-sea-50/90 px-4 py-1.5 text-xs font-bold text-sea-800 shadow-2xs">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sea-500 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-sea-600" />
              </span>
              {c.badge}
            </span>

            <h2 className="mt-6 text-4xl font-black tracking-tight text-ark-950 sm:text-5xl">
              {c.title}{" "}
              <span className="bg-gradient-to-r from-ark-800 via-sea-600 to-sea-400 bg-clip-text text-transparent">
                {c.titleHighlight}
              </span>
            </h2>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
              {c.subtitle}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                href="/concierge"
                className="group inline-flex items-center gap-2 rounded-full bg-ark-950 px-7 py-3.5 text-sm font-extrabold text-white shadow-xl shadow-ark-950/20 transition-all hover:-translate-y-0.5 hover:bg-sea-600"
              >
                <Sparkles className="h-4 w-4 text-sea-300" />
                <span>{c.primaryCta}</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>

              <Link
                href="/account"
                className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-6 py-3.5 text-sm font-bold text-ark-900 shadow-xs transition-all hover:border-sea-400 hover:bg-sea-50"
              >
                <Users className="h-4 w-4 text-sea-600" />
                <span>{c.secondaryCta}</span>
              </Link>
            </div>

            {/* Trust Stats */}
            <div className="mt-10 grid max-w-md grid-cols-3 gap-4 border-t border-slate-200/80 pt-6">
              {c.stats.map((s) => (
                <div key={s.label}>
                  <p className="text-xl font-black text-ark-900 sm:text-2xl">
                    {s.value}
                  </p>
                  <p className="mt-0.5 text-[11px] font-medium text-slate-500">
                    {s.label}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Feature Cards */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.1, ease: EASE }}
            className="grid gap-4 sm:grid-cols-2"
          >
            {c.highlights.map((item, idx) => {
              const Icon = CONCIERGE_ICONS[idx] || BadgeCheck;
              return (
                <div
                  key={item.title}
                  className="group rounded-3xl border border-slate-200/90 bg-white/90 p-6 shadow-sm backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-sea-300 hover:shadow-xl hover:shadow-sea-900/10"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-ark-950 text-sea-300 shadow-sm transition-transform duration-300 group-hover:scale-110 group-hover:bg-sea-600 group-hover:text-white">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h2 className="mt-4 text-base font-extrabold text-ark-900">
                    {item.title}
                  </h2>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  Section 2: ArkMed Network (Exclusively for Corporate & Medical Partners)  */
/* -------------------------------------------------------------------------- */

function NetworkHomeSection({ lang }) {
  const n = getPlatformCopy(lang).home.network;

  return (
    <section
      id="network"
      className="relative overflow-hidden bg-ark-950 py-24 text-white sm:py-28"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -left-32 top-0 h-96 w-96 rounded-full bg-sea-500/20 blur-[130px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-sky-500/15 blur-[130px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.06] [background-image:linear-gradient(#fff_1px,transparent_1px),linear-gradient(90deg,#fff_1px,transparent_1px)] [background-size:46px_46px]"
      />

      <div className="relative mx-auto max-w-7xl px-6">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-sea-400/30 bg-sea-400/15 px-4 py-1.5 text-xs font-bold text-sea-200">
              <ShieldCheck className="h-3.5 w-3.5 text-sea-300" />
              {n.badge}
            </span>

            <h2 className="mt-5 text-3xl font-black tracking-tight sm:text-5xl">
              {n.title}{" "}
              <span className="bg-gradient-to-r from-sea-300 via-sky-200 to-white bg-clip-text text-transparent">
                {n.titleHighlight}
              </span>
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
              {n.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/network"
              className="group inline-flex items-center gap-2 rounded-full bg-sea-500 px-7 py-3.5 text-sm font-extrabold text-ark-950 shadow-xl shadow-sea-500/25 transition-all hover:-translate-y-0.5 hover:bg-sea-400"
            >
              <span>{n.primaryCta}</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href="/partner"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-6 py-3.5 text-sm font-bold text-white backdrop-blur transition-colors hover:bg-white/20"
            >
              <LogIn className="h-4 w-4 text-sea-300" />
              <span>{n.secondaryCta}</span>
            </Link>
          </div>
        </div>

        {/* Partner Category Preview Cards -> Sub-Landing Pages */}
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {n.categories.map((cat, idx) => {
            const Icon = NETWORK_CAT_ICONS[cat.id] || Stethoscope;
            return (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.07, ease: EASE }}
              >
                <Link
                  href={cat.href}
                  className="group flex h-full flex-col justify-between rounded-3xl border border-white/10 bg-white/[0.05] p-6 backdrop-blur-md transition-all duration-300 hover:-translate-y-1.5 hover:border-sea-400/50 hover:bg-white/[0.09]"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-sea-500/20 text-sea-300 transition-transform duration-300 group-hover:scale-110">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="font-mono text-xs font-bold text-white/30">
                        0{idx + 1}
                      </span>
                    </div>
                    <p className="mt-4 text-[10px] font-extrabold uppercase tracking-wider text-sea-300">
                      {cat.tag}
                    </p>
                    <h3 className="mt-1 text-lg font-extrabold text-white">
                      {cat.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-slate-300">
                      {cat.desc}
                    </p>
                  </div>

                  <span className="mt-5 inline-flex items-center gap-1.5 border-t border-white/10 pt-4 text-xs font-bold text-sea-300 transition-transform group-hover:translate-x-0.5">
                    <span>{n.learnMore}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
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
/*  Section 3: Frequently Asked Questions (#faq)                              */
/* -------------------------------------------------------------------------- */

function FaqHomeSection({ lang }) {
  const faq = getPlatformCopy(lang).home.faq;
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <section
      id="faq"
      className="relative overflow-hidden bg-slate-50 py-24 sm:py-28"
    >
      <div className="mx-auto max-w-4xl px-6">
        <div className="text-center">
          <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-sea-700">
            <span className="h-px w-6 bg-current" />
            {faq.eyebrow}
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-ark-900 sm:text-5xl">
            {faq.title}{" "}
            <span className="bg-gradient-to-r from-ark-800 to-sea-500 bg-clip-text text-transparent">
              {faq.titleHighlight}
            </span>
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-slate-600">
            {faq.subtitle}
          </p>
        </div>

        <div className="mt-12 space-y-3">
          {faq.items.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={item.q}
                className={`overflow-hidden rounded-3xl border bg-white transition-all duration-300 ${
                  isOpen
                    ? "border-sea-300 shadow-lg shadow-sea-900/5"
                    : "border-slate-200/90 hover:border-sea-200"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 px-6 py-5 text-start"
                >
                  <div className="min-w-0">
                    <span className="inline-block rounded-full bg-sea-50 px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-sea-700">
                      {item.cat}
                    </span>
                    <h3 className="mt-1.5 text-sm font-extrabold text-ark-900 sm:text-base">
                      {item.q}
                    </h3>
                  </div>
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                      isOpen
                        ? "rotate-180 border-ark-950 bg-ark-950 text-white"
                        : "border-slate-200 bg-slate-50 text-slate-500"
                    }`}
                  >
                    <ChevronDown className="h-4 w-4" />
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: EASE }}
                      className="overflow-hidden"
                    >
                      <p className="border-t border-slate-100 px-6 pb-6 pt-4 text-sm leading-relaxed text-slate-600">
                        {item.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  Footer                                                                    */
/* -------------------------------------------------------------------------- */

function Footer({ lang }) {
  const t = TRANSLATIONS[lang] || TRANSLATIONS.en;
  const pc = getPlatformCopy(lang);
  const nh = pc.networkHub;

  return (
    <footer className="relative overflow-hidden bg-ark-950 text-slate-400">
      <div
        aria-hidden
        className="absolute left-1/2 top-0 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-sea-400/60 to-transparent"
      />

      <div className="relative mx-auto grid max-w-7xl gap-12 px-6 pb-12 pt-16 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr]">
        <div>
          <Image
            src={logoFullLight}
            alt="ArkMED Global Health"
            width={900}
            height={812}
            className="h-28 w-auto"
          />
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
              <Link href="/concierge" className="transition-colors hover:text-sea-300">
                {pc.nav.concierge}
              </Link>
            </li>
            <li>
              <Link href="/account" className="transition-colors hover:text-sea-300">
                {pc.nav.clientAccount}
              </Link>
            </li>
            <li>
              <a href="#faq" className="transition-colors hover:text-sea-300">
                {pc.nav.faq}
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-bold text-white">{pc.nav.network}</h4>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li>
              <Link href="/network" className="transition-colors hover:text-sea-300">
                {pc.nav.network}
              </Link>
            </li>
            <li>
              <Link href="/network/doctors" className="transition-colors hover:text-sea-300">
                {nh.categories.doctors.title}
              </Link>
            </li>
            <li>
              <Link href="/network/clinics" className="transition-colors hover:text-sea-300">
                {nh.categories.clinics.title}
              </Link>
            </li>
            <li>
              <Link href="/network/hospitals" className="transition-colors hover:text-sea-300">
                {nh.categories.hospitals.title}
              </Link>
            </li>
            <li>
              <Link href="/network/suppliers" className="transition-colors hover:text-sea-300">
                {nh.categories.suppliers.title}
              </Link>
            </li>
            <li>
              <Link href="/partner" className="transition-colors hover:text-sea-300">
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

/* -------------------------------------------------------------------------- */
/*  Main Page (arkmed.az — Strictly 3 Sections: Concierge, Network, FAQ)      */
/* -------------------------------------------------------------------------- */

export default function HomePage() {
  const [lang, setLang] = useAppLang();

  return (
    <main className="overflow-x-clip bg-white font-sans antialiased">
      <Navbar lang={lang} setLang={setLang} />
      <Hero lang={lang} />
      <ConciergeHomeSection lang={lang} />
      <NetworkHomeSection lang={lang} />
      <FaqHomeSection lang={lang} />
      <Footer lang={lang} />
    </main>
  );
}
