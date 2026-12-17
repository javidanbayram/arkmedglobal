"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Globe2 } from "lucide-react";
import { LANGUAGES } from "../app/translations";

const LANG_KEY = "arkmed_lang_v1";
const LANG_EVENT = "arkmed-lang-change";
const VALID_CODES = new Set(LANGUAGES.map((l) => l.code));
const EASE = [0.22, 1, 0.36, 1];

function getLangSnapshot() {
  if (typeof window === "undefined") return "en";
  try {
    const saved = window.localStorage.getItem(LANG_KEY);
    if (saved && VALID_CODES.has(saved)) return saved;
  } catch {}
  return "en";
}

function getLangServerSnapshot() {
  return "en";
}

function subscribeLang(cb) {
  if (typeof window === "undefined") return () => {};
  const onStorage = (e) => {
    if (!e.key || e.key === LANG_KEY) cb();
  };
  window.addEventListener("storage", onStorage);
  window.addEventListener(LANG_EVENT, cb);
  return () => {
    window.removeEventListener("storage", onStorage);
    window.removeEventListener(LANG_EVENT, cb);
  };
}

export function setAppLang(code) {
  if (!VALID_CODES.has(code) || typeof window === "undefined") return;
  try {
    window.localStorage.setItem(LANG_KEY, code);
  } catch {}
  window.dispatchEvent(new Event(LANG_EVENT));
}

export function useAppLang() {
  const lang = useSyncExternalStore(
    subscribeLang,
    getLangSnapshot,
    getLangServerSnapshot
  );

  useEffect(() => {
    if (typeof document === "undefined") return;
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  }, [lang]);

  return [lang, setAppLang];
}

export function LanguageSwitcher({ lang, setLang, dark = false }) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef(null);

  const current = LANGUAGES.find((l) => l.code === lang) || LANGUAGES[0];

  useEffect(() => {
    const onDocClick = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, []);

  return (
    <div
      ref={wrapRef}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      className="relative shrink-0"
    >
      <button
        type="button"
        aria-label="Select language"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className={`flex cursor-pointer items-center gap-1 whitespace-nowrap rounded-full border px-2.5 py-1.5 text-xs font-bold shadow-xs transition-all ${
          dark
            ? "border-white/15 bg-white/10 text-white hover:border-sea-400/60 hover:bg-white/15"
            : "border-slate-200/80 bg-white/85 text-ark-900 hover:border-sea-300 hover:bg-sea-50/80"
        }`}
      >
        <Globe2
          className={`h-3.5 w-3.5 shrink-0 ${
            dark ? "text-sea-300" : "text-sea-600"
          }`}
        />
        <span>{current.flag}</span>
        <span>{current.label}</span>
        <ChevronDown
          className={`h-3 w-3 shrink-0 transition-transform duration-200 ${
            dark ? "text-slate-300" : "text-slate-400"
          } ${open ? "rotate-180 text-sea-500" : ""}`}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.96 }}
            transition={{ duration: 0.18, ease: EASE }}
            className={`absolute top-full z-50 w-44 pt-2 ${
              lang === "ar" ? "left-0" : "right-0"
            }`}
          >
            <div className="overflow-hidden rounded-2xl border border-sea-200/80 bg-white/95 p-1.5 shadow-xl shadow-ark-950/15 backdrop-blur-2xl">
              {LANGUAGES.map((item) => {
                const active = item.code === lang;
                return (
                  <button
                    key={item.code}
                    type="button"
                    onClick={() => {
                      setLang(item.code);
                      setOpen(false);
                    }}
                    className={`flex w-full cursor-pointer items-center justify-between rounded-xl px-3 py-2 text-left text-xs font-semibold transition-colors ${
                      active
                        ? "bg-ark-950 text-white"
                        : "text-slate-700 hover:bg-sea-50 hover:text-ark-950"
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <span className="text-sm leading-none">{item.flag}</span>
                      <span>{item.name}</span>
                    </span>
                    <span
                      className={`text-[10px] font-extrabold uppercase ${
                        active ? "text-sea-300" : "text-slate-400"
                      }`}
                    >
                      {item.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

