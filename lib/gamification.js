export const AUTH_REQUIRED_MESSAGE =
  "Please create a customer account to access these services.";

export const POINT_RULES = {
  signup: {
    points: 10,
    label: "Create Customer Account",
    shortLabel: "Welcome Bonus",
  },
  follow: {
    points: 5,
    label: "Follow a Doctor, Clinic, or Hospital",
    shortLabel: "Followed Partner",
  },
  like: {
    points: 3,
    label: "Like / Endorse a Partner",
    shortLabel: "Liked Partner",
  },
  save: {
    points: 5,
    label: "Save / Bookmark a Partner",
    shortLabel: "Saved Partner",
  },
  consult: {
    points: 10,
    label: "Request a Consultation",
    shortLabel: "Consultation Request",
  },
  review: {
    points: 15,
    label: "Write a Patient Review",
    shortLabel: "Verified Review",
  },
};

export const CUSTOMER_TIERS = [
  {
    id: "explorer",
    name: "Health Explorer",
    min: 0,
    badgeCls: "bg-slate-100 text-slate-700 border-slate-200",
    barCls: "from-slate-400 to-slate-600",
  },
  {
    id: "seeker",
    name: "Care Seeker",
    min: 25,
    badgeCls: "bg-sky-50 text-sky-800 border-sky-200",
    barCls: "from-sky-400 to-sea-500",
  },
  {
    id: "advocate",
    name: "Wellness Advocate",
    min: 60,
    badgeCls: "bg-sea-50 text-sea-800 border-sea-200",
    barCls: "from-sea-500 to-emerald-500",
  },
  {
    id: "gold",
    name: "Gold Health Member",
    min: 120,
    badgeCls: "bg-amber-50 text-amber-800 border-amber-300",
    barCls: "from-amber-400 to-orange-500",
  },
  {
    id: "vip",
    name: "ArkMed VIP Ambassador",
    min: 250,
    badgeCls: "bg-indigo-50 text-indigo-800 border-indigo-300",
    barCls: "from-indigo-500 via-purple-500 to-sea-500",
  },
];

export function getCustomerTier(points = 0) {
  const pts = Math.max(0, Number(points) || 0);
  let currentIdx = 0;
  for (let i = 0; i < CUSTOMER_TIERS.length; i++) {
    if (pts >= CUSTOMER_TIERS[i].min) currentIdx = i;
  }
  const current = CUSTOMER_TIERS[currentIdx];
  const next = CUSTOMER_TIERS[currentIdx + 1] || null;
  const progress = next
    ? Math.min(
        100,
        Math.max(
          0,
          Math.round(((pts - current.min) / (next.min - current.min)) * 100)
        )
      )
    : 100;
  return {
    ...current,
    points: pts,
    nextTier: next,
    pointsToNext: next ? Math.max(0, next.min - pts) : 0,
    progress,
  };
}

export const SEED_CUSTOMERS = [
  {
    id: "cust-101",
    name: "Rashad Hasanov",
    email: "rashad.h@arkmed-member.az",
    phone: "+994 50 321 44 10",
    country: "Azerbaijan",
    city: "Baku",
    bio: "Tracking top cardiac and preventive care specialists across Baku and Munich.",
    points: 145,
    followsCount: 5,
    likesCount: 4,
    savesCount: 4,
    consultsCount: 6,
    reviewsCount: 2,
    createdAt: "2026-09-15T10:00:00.000Z",
    followedIds: ["ptr-101", "ptr-102", "ptr-103", "ptr-104", "ptr-105"],
    likedIds: ["ptr-101", "ptr-102", "ptr-103", "ptr-104"],
    savedIds: ["ptr-101", "ptr-102", "ptr-103", "ptr-106"],
  },
  {
    id: "cust-102",
    name: "Elena Kuznetsova",
    email: "elena.k@arkmed-member.com",
    phone: "+7 916 555 20 11",
    country: "Germany",
    city: "Berlin",
    bio: "Comparing JCI hospitals for family checkups and dental care.",
    points: 112,
    followsCount: 4,
    likesCount: 4,
    savesCount: 3,
    consultsCount: 4,
    reviewsCount: 1,
    createdAt: "2026-09-22T14:20:00.000Z",
    followedIds: ["ptr-101", "ptr-102", "ptr-105", "ptr-106"],
    likedIds: ["ptr-101", "ptr-102", "ptr-105", "ptr-106"],
    savedIds: ["ptr-101", "ptr-105", "ptr-106"],
  },
  {
    id: "cust-103",
    name: "David Miller",
    email: "david.m@arkmed-member.co.uk",
    phone: "+44 7700 900123",
    country: "United Kingdom",
    city: "London",
    bio: "International patient who completed robotic orthopedic care in Baku.",
    points: 88,
    followsCount: 3,
    likesCount: 3,
    savesCount: 2,
    consultsCount: 3,
    reviewsCount: 1,
    createdAt: "2026-10-03T09:10:00.000Z",
    followedIds: ["ptr-102", "ptr-104", "ptr-105"],
    likedIds: ["ptr-102", "ptr-104", "ptr-105"],
    savedIds: ["ptr-102", "ptr-104"],
  },
  {
    id: "cust-104",
    name: "Aynur Safarova",
    email: "aynur.s@arkmed-member.az",
    phone: "+994 55 810 90 12",
    country: "Azerbaijan",
    city: "Baku",
    bio: "Exploring executive diagnostics and aesthetic dentistry clinics.",
    points: 63,
    followsCount: 3,
    likesCount: 1,
    savesCount: 2,
    consultsCount: 2,
    reviewsCount: 0,
    createdAt: "2026-10-18T11:45:00.000Z",
    followedIds: ["ptr-101", "ptr-102", "ptr-103"],
    likedIds: ["ptr-102"],
    savedIds: ["ptr-102", "ptr-103"],
  },
  {
    id: "cust-105",
    name: "Tariq Al-Mansoor",
    email: "tariq.m@arkmed-member.ae",
    phone: "+971 50 441 88 00",
    country: "UAE",
    city: "Dubai",
    bio: "Researching leading specialists in Istanbul, Baku, and Dubai.",
    points: 45,
    followsCount: 2,
    likesCount: 2,
    savesCount: 1,
    consultsCount: 1,
    reviewsCount: 0,
    createdAt: "2026-11-02T16:30:00.000Z",
    followedIds: ["ptr-103", "ptr-106"],
    likedIds: ["ptr-103", "ptr-106"],
    savedIds: ["ptr-106"],
  },
];

