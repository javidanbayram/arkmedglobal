"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  AlertTriangle,
  Eye,
  EyeOff,
  KeyRound,
  Mail,
  Phone,
  Sparkles,
  Trophy,
  User,
  UserPlus,
  X,
} from "lucide-react";
import {
  AUTH_REQUIRED_MESSAGE,
  COUNTRIES,
  POINT_RULES,
  loginCustomer,
  registerCustomer,
} from "../lib/networkStore";

const EASE = [0.22, 1, 0.36, 1];

export default function CustomerAuthModal({
  warningMessage = AUTH_REQUIRED_MESSAGE,
  initialTab = "register",
  onClose,
  onSuccess,
}) {
  const [tab, setTab] = useState(initialTab);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [phone, setPhone] = useState("");
  const [country, setCountry] = useState("Azerbaijan");
  const [city, setCity] = useState("Baku");
  const [showPwd, setShowPwd] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (busy) return;
    setBusy(true);
    setError("");
    try {
      let res;
      if (tab === "register") {
        res = await registerCustomer({
          name,
          email,
          password,
          phone,
          country,
          city,
        });
      } else {
        res = await loginCustomer(email, password);
      }
      onSuccess?.(res, tab);
      onClose?.();
    } catch (err) {
      setError(err.message || "Authentication failed.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-ark-950/75 p-4 backdrop-blur-md"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 12 }}
        transition={{ duration: 0.28, ease: EASE }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-lg overflow-hidden rounded-[2rem] border border-sea-200/40 bg-white shadow-2xl"
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-ark-950 via-ark-900 to-sea-900 px-6 py-5 text-white">
          <div className="flex items-start justify-between gap-3">
            <div>
              <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-sea-300">
                <Trophy className="h-3.5 w-3.5 text-amber-300" />
                ArkMed Customer Account &amp; Rewards
              </span>
              <h2 className="mt-1 text-lg font-extrabold sm:text-xl">
                {tab === "register"
                  ? "Create Your Free ArkMed Account"
                  : "Sign In to Your ArkMed Account"}
              </h2>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/10 text-white hover:bg-white/20"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {warningMessage && (
            <div className="mt-3.5 flex items-center gap-2.5 rounded-2xl border border-amber-400/45 bg-amber-400/15 px-3.5 py-2.5 text-xs font-bold text-amber-100">
              <AlertTriangle className="h-4 w-4 shrink-0 text-amber-300" />
              <span>{warningMessage}</span>
            </div>
          )}
        </div>

        <div className="max-h-[75vh] overflow-y-auto p-6">
          {/* Switch Tabs */}
          <div className="grid grid-cols-2 gap-2 rounded-2xl bg-slate-100 p-1">
            <button
              type="button"
              onClick={() => {
                setTab("register");
                setError("");
              }}
              className={`cursor-pointer rounded-xl py-2 text-xs font-extrabold transition-all ${
                tab === "register"
                  ? "bg-ark-950 text-white shadow-xs"
                  : "text-slate-600 hover:text-ark-900"
              }`}
            >
              Create Account (+{POINT_RULES.signup.points} pts)
            </button>
            <button
              type="button"
              onClick={() => {
                setTab("login");
                setError("");
              }}
              className={`cursor-pointer rounded-xl py-2 text-xs font-extrabold transition-all ${
                tab === "login"
                  ? "bg-ark-950 text-white shadow-xs"
                  : "text-slate-600 hover:text-ark-900"
              }`}
            >
              Sign In
            </button>
          </div>

          {/* Points Incentive Strip */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-sea-200/80 bg-sea-50/60 px-3.5 py-2.5 text-[11px] font-semibold text-ark-900">
            <span className="inline-flex items-center gap-1 font-extrabold text-sea-800">
              <Sparkles className="h-3.5 w-3.5 text-amber-500" />
              Earn Points:
            </span>
            <span>Follow +{POINT_RULES.follow.points}</span>
            <span>Save +{POINT_RULES.save.points}</span>
            <span>Like +{POINT_RULES.like.points}</span>
            <span className="font-extrabold text-emerald-700">
              Consult +{POINT_RULES.consult.points}
            </span>
          </div>

          <form onSubmit={handleSubmit} className="mt-5 space-y-3.5">
            {tab === "register" && (
              <div>
                <label className="text-[11px] font-bold text-slate-600">
                  Full Name *
                </label>
                <div className="relative mt-1">
                  <User className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g., Leyla Aliyeva"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50/70 py-2.5 pl-9 pr-3.5 text-xs text-ark-900 outline-none focus:border-sea-500 focus:bg-white"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="text-[11px] font-bold text-slate-600">
                Email Address *
              </label>
              <div className="relative mt-1">
                <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@email.com"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50/70 py-2.5 pl-9 pr-3.5 text-xs text-ark-900 outline-none focus:border-sea-500 focus:bg-white"
                />
              </div>
            </div>

            <div>
              <label className="text-[11px] font-bold text-slate-600">
                Password *
              </label>
              <div className="relative mt-1">
                <KeyRound className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type={showPwd ? "text" : "password"}
                  required
                  minLength={6}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder={
                    tab === "register"
                      ? "Create password (min 6 characters)"
                      : "Enter your password"
                  }
                  className="w-full rounded-xl border border-slate-200 bg-slate-50/70 py-2.5 pl-9 pr-9 text-xs text-ark-900 outline-none focus:border-sea-500 focus:bg-white"
                />
                <button
                  type="button"
                  onClick={() => setShowPwd((v) => !v)}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 cursor-pointer text-slate-400 hover:text-ark-900"
                >
                  {showPwd ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            {tab === "register" && (
              <div className="grid gap-3 sm:grid-cols-3">
                <div>
                  <label className="text-[11px] font-bold text-slate-600">
                    Phone (optional)
                  </label>
                  <div className="relative mt-1">
                    <Phone className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+994 50..."
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/70 py-2 pl-8 pr-2.5 text-xs outline-none focus:border-sea-500 focus:bg-white"
                    />
                  </div>
                </div>
                <div>
                  <label className="text-[11px] font-bold text-slate-600">
                    Country
                  </label>
                  <select
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-2.5 py-2 text-xs outline-none focus:border-sea-500 focus:bg-white"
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
                    City
                  </label>
                  <input
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="Baku"
                    className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3 py-2 text-xs outline-none focus:border-sea-500 focus:bg-white"
                  />
                </div>
              </div>
            )}

            {error && (
              <p className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2 text-xs font-semibold text-rose-700">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={busy}
              className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-ark-950 py-3 text-xs font-extrabold text-white shadow-lg shadow-ark-950/20 transition-all hover:bg-sea-600 disabled:opacity-60"
            >
              <UserPlus className="h-4 w-4 text-sea-300" />
              {busy
                ? "Please wait..."
                : tab === "register"
                ? "Create Customer Account & Claim +10 pts"
                : "Sign In to My Account"}
            </button>
          </form>
        </div>
      </motion.div>
    </motion.div>
  );
}

