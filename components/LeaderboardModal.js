"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Award,
  Bookmark,
  CalendarCheck,
  Crown,
  Heart,
  Sparkles,
  Trophy,
  UserPlus,
  X,
} from "lucide-react";
import { useAppLang } from "../lib/langStore";
import { getPortalT } from "../lib/portalTranslations";
import { getCountryFlag, getInitials } from "../lib/networkStore";
import { POINT_RULES, getCustomerTier } from "../lib/gamification";

const EASE = [0.22, 1, 0.36, 1];

export function LeaderboardTable({
  leaderboard = [],
  currentCustomerId = null,
  compact = false,
}) {
  const [lang] = useAppLang();
  const pt = getPortalT(lang);
  const rows = compact ? leaderboard.slice(0, 8) : leaderboard;

  return (
    <div className="space-y-2.5">
      {rows.map((entry) => {
        const isMe = currentCustomerId && entry.id === currentCustomerId;
        const tier = getCustomerTier(entry.points);
        const tierLabel = pt.tiers[tier.id] || tier.name;
        const flag = getCountryFlag(entry.country);

        const rankBadge =
          entry.rank === 1
            ? "bg-amber-400 text-ark-950 shadow-sm shadow-amber-400/40"
            : entry.rank === 2
            ? "bg-slate-300 text-ark-950"
            : entry.rank === 3
            ? "bg-orange-300 text-ark-950"
            : "bg-slate-100 text-slate-600";

        return (
          <div
            key={entry.id}
            className={`flex flex-wrap items-center justify-between gap-3 rounded-2xl border px-4 py-3 transition-all ${
              isMe
                ? "border-sea-400 bg-sea-50/80 ring-1 ring-sea-400/50"
                : entry.rank <= 3
                ? "border-amber-200/80 bg-gradient-to-r from-amber-50/40 via-white to-white"
                : "border-slate-200/80 bg-white"
            }`}
          >
            <div className="flex items-center gap-3">
              <span
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl font-mono text-xs font-black ${rankBadge}`}
              >
                {entry.rank === 1 ? (
                  <Crown className="h-4 w-4" />
                ) : (
                  `#${entry.rank}`
                )}
              </span>

              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-ark-900 to-sea-600 text-xs font-extrabold text-white">
                {getInitials(entry.name)}
              </div>

              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="truncate text-xs font-extrabold text-ark-900 sm:text-sm">
                    {entry.name}
                  </span>
                  {isMe && (
                    <span className="rounded-full bg-ark-950 px-2 py-0.5 text-[9px] font-extrabold uppercase tracking-wider text-sea-300">
                      {pt.common.you}
                    </span>
                  )}
                  <span
                    className={`hidden rounded-full border px-2 py-0.5 text-[10px] font-bold sm:inline-flex ${tier.badgeCls}`}
                  >
                    {tierLabel}
                  </span>
                </div>
                <div className="mt-0.5 flex flex-wrap items-center gap-x-3 gap-y-0.5 text-[11px] text-slate-500">
                  <span>
                    {flag} {entry.city}, {entry.country}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <UserPlus className="h-3 w-3 text-sea-600" />
                    {entry.followsCount}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <CalendarCheck className="h-3 w-3 text-emerald-600" />
                    {entry.consultsCount}
                  </span>
                  <span className="hidden items-center gap-1 sm:inline-flex">
                    <Bookmark className="h-3 w-3 text-amber-600" />
                    {entry.savesCount}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-1.5 rounded-full border border-amber-200 bg-amber-50 px-3 py-1">
              <Sparkles className="h-3.5 w-3.5 text-amber-500" />
              <span className="font-mono text-xs font-black text-ark-900">
                {entry.points}
              </span>
              <span className="text-[10px] font-bold text-slate-500">
                {pt.common.pts}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default function LeaderboardModal({
  leaderboard = [],
  customer = null,
  onClose,
  onOpenAuth,
}) {
  const [lang] = useAppLang();
  const pt = getPortalT(lang);
  const lb = pt.leaderboard;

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
        className="flex max-h-[88vh] w-full max-w-2xl flex-col overflow-hidden rounded-[2rem] border border-sea-200/40 bg-white shadow-2xl"
      >
        <div className="flex items-center justify-between bg-gradient-to-r from-ark-950 via-ark-900 to-sea-900 px-6 py-5 text-white">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-amber-400/20 text-amber-300">
              <Trophy className="h-6 w-6" />
            </span>
            <div>
              <p className="text-[11px] font-bold uppercase tracking-widest text-sea-300">
                {lb.eyebrow}
              </p>
              <h2 className="text-lg font-extrabold sm:text-xl">{lb.title}</h2>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/10 text-white hover:bg-white/20"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {/* How to Earn Points Grid */}
          <div className="mb-5 grid grid-cols-2 gap-2 sm:grid-cols-5">
            {[
              {
                icon: UserPlus,
                label: lb.followDoctor,
                pts: POINT_RULES.follow.points,
                cls: "text-sea-600",
              },
              {
                icon: CalendarCheck,
                label: lb.consultation,
                pts: POINT_RULES.consult.points,
                cls: "text-emerald-600",
              },
              {
                icon: Bookmark,
                label: lb.savePartner,
                pts: POINT_RULES.save.points,
                cls: "text-amber-600",
              },
              {
                icon: Heart,
                label: lb.likePartner,
                pts: POINT_RULES.like.points,
                cls: "text-rose-500",
              },
              {
                icon: Award,
                label: lb.writeReview,
                pts: POINT_RULES.review.points,
                cls: "text-indigo-600",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="rounded-2xl border border-slate-200 bg-slate-50/70 p-3 text-center"
                >
                  <Icon className={`mx-auto h-4 w-4 ${item.cls}`} />
                  <p className="mt-1 text-[10px] font-bold text-slate-600">
                    {item.label}
                  </p>
                  <p className="font-mono text-xs font-black text-ark-900">
                    +{item.pts} {pt.common.pts}
                  </p>
                </div>
              );
            })}
          </div>

          <LeaderboardTable
            leaderboard={leaderboard}
            currentCustomerId={customer?.id || null}
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 bg-slate-50 px-6 py-4">
          {customer ? (
            <>
              <span className="text-xs font-bold text-ark-900">
                {lb.yourRank}{" "}
                <span className="text-sea-700">#{customer.rank || "—"}</span> ·{" "}
                <span className="font-mono">
                  {customer.points} {pt.common.pts}
                </span>
              </span>
              <Link
                href="/account"
                className="rounded-full bg-ark-950 px-5 py-2 text-xs font-bold text-white hover:bg-sea-600"
              >
                {lb.openMyProfile}
              </Link>
            </>
          ) : (
            <>
              <span className="text-xs text-slate-600">{lb.joinPrompt}</span>
              <button
                type="button"
                onClick={() => {
                  onClose?.();
                  onOpenAuth?.();
                }}
                className="cursor-pointer rounded-full bg-ark-950 px-5 py-2 text-xs font-bold text-white hover:bg-sea-600"
              >
                {lb.joinClaim}
              </button>
            </>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}
