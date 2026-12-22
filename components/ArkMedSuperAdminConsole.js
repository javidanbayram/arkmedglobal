"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  BarChart3,
  Briefcase,
  Check,
  CheckCircle2,
  Clock,
  Database,
  Download,
  Eye,
  EyeOff,
  FileCheck2,
  FileSpreadsheet,
  FileText,
  Filter,
  Globe2,
  Handshake,
  HardDriveDownload,
  HelpCircle,
  History,
  Hospital,
  Inbox,
  KeyRound,
  LayoutDashboard,
  Link2,
  Lock,
  LogOut,
  Mail,
  MessageSquare,
  Package,
  Phone,
  RotateCcw,
  Search,
  ShieldCheck,
  Sparkles,
  Star,
  Stethoscope,
  Trash2,
  Users,
  XCircle,
} from "lucide-react";

import logoMarkLight from "../public/logo-mark-light.png";
import networkLogoMarkLight from "../public/network-logo-mark-light.png";
import { LanguageSwitcher, useAppLang } from "../lib/langStore";
import { getPortalT } from "../lib/portalTranslations";
import { getSuperAdminT } from "../lib/superAdminTranslations";
import { NETWORK_TRANSLATIONS } from "../app/network/networkTranslations";
import { exportToCsv, exportToExcelXlsx } from "../lib/excelExport";
import {
  approveApplication,
  approveConsultationInquiry,
  approveProfileUpdateRequest,
  approveReviewDeletionRequest,
  deletePartner,
  deletePartnerReview,
  downloadDatabaseBackup,
  getCountryFlag,
  getInitials,
  getPartnerRating,
  loginSuperAdmin,
  logoutSuperAdmin,
  rejectApplication,
  rejectConsultationInquiry,
  rejectProfileUpdateRequest,
  rejectReviewDeletionRequest,
  requestMoreInfoApplication,
  resetNetworkStore,
  restoreApplication,
  saveApplicationCommercialTerms,
  slugifyHandle,
  togglePartnerActive,
  togglePartnerFeatured,
  updatePartnerCommercialTerms,
  useNetworkStore,
} from "../lib/networkStore";
import SiteSubmissionsDesk from "./SiteSubmissionsDesk";
import {
  ApplicationReviewCard,
  PartnerCommercialEditor,
  ProfileUpdateRequestCard,
  TYPE_STYLES,
  formatDate,
  formatDateTime,
} from "./NetworkAdminCards";

const EASE = [0.22, 1, 0.36, 1];

const AUTH_EVENT_STYLES = {
  customer_signup: "bg-emerald-50 text-emerald-700 border-emerald-200",
  partner_signup: "bg-sky-50 text-sky-700 border-sky-200",
  partner_approved: "bg-indigo-50 text-indigo-700 border-indigo-200",
  login_success: "bg-sea-50 text-sea-700 border-sea-200",
  login_failed: "bg-rose-50 text-rose-700 border-rose-200",
  login_pending: "bg-amber-50 text-amber-700 border-amber-200",
  login_rejected: "bg-rose-50 text-rose-700 border-rose-200",
  logout: "bg-slate-100 text-slate-600 border-slate-200",
  partner_archived: "bg-amber-50 text-amber-800 border-amber-200",
  database_backup_downloaded: "bg-emerald-50 text-emerald-800 border-emerald-200",
  admin_reset_demo: "bg-purple-50 text-purple-700 border-purple-200",
};

export default function ArkMedSuperAdminConsole({
  initialSection = "overview",
}) {
  const store = useNetworkStore();
  const [lang, setLang] = useAppLang();
  const pt = getPortalT(lang);
  const sa = getSuperAdminT(lang);
  const ad = pt.admin;
  const ntTypes = (NETWORK_TRANSLATIONS[lang] || NETWORK_TRANSLATIONS.en)
    .typeLabels;

  const [localUnlocked, setLocalUnlocked] = useState(false);
  const [adminEmail, setAdminEmail] = useState("");
  const [adminPassword, setAdminPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [authError, setAuthError] = useState("");
  const [authBusy, setAuthBusy] = useState(false);

  const unlocked = Boolean(store.auth?.isSuperAdmin || localUnlocked);

  const [section, setSection] = useState(initialSection);
  const [appStatusFilter, setAppStatusFilter] = useState("pending");
  const [updateStatusFilter, setUpdateStatusFilter] = useState("pending");
  const [sitePatientStatusFilter, setSitePatientStatusFilter] = useState("all");
  const [sitePatientSourceFilter, setSitePatientSourceFilter] = useState("all");
  const [netInquiryStatusFilter, setNetInquiryStatusFilter] = useState("all");
  const [inquiryNotes, setInquiryNotes] = useState({});
  const [inquiryBusyId, setInquiryBusyId] = useState(null);
  const [deletionStatusFilter, setDeletionStatusFilter] = useState("pending");
  const [deletionNotes, setDeletionNotes] = useState({});
  const [deletionBusyId, setDeletionBusyId] = useState(null);
  const [partnerSearch, setPartnerSearch] = useState("");
  const [exportTypeFilter, setExportTypeFilter] = useState("all");
  const [exportSpecialtyFilter, setExportSpecialtyFilter] = useState("all");
  const [exportCountryFilter, setExportCountryFilter] = useState("all");
  const [exportTierFilter, setExportTierFilter] = useState("all");
  const [authLogFilter, setAuthLogFilter] = useState("all");
  const [backupBusy, setBackupBusy] = useState(false);
  const [toast, setToast] = useState("");

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 3200);
  };

  /* -------------------- Derived Queues -------------------- */
  const siteSubmissions = useMemo(
    () => store.siteSubmissions || [],
    [store.siteSubmissions]
  );

  const rfqSubs = useMemo(
    () => siteSubmissions.filter((s) => s.category === "procurement_rfq"),
    [siteSubmissions]
  );
  const supplierSubs = useMemo(
    () => siteSubmissions.filter((s) => s.category === "procurement_supplier"),
    [siteSubmissions]
  );
  const consultingSubs = useMemo(
    () => siteSubmissions.filter((s) => s.category === "consulting_marketing"),
    [siteSubmissions]
  );
  const faqSubs = useMemo(
    () => siteSubmissions.filter((s) => s.category === "faq_question"),
    [siteSubmissions]
  );

  const newRfqCount = useMemo(
    () => rfqSubs.filter((s) => (s.status || "new") === "new").length,
    [rfqSubs]
  );
  const newSupplierCount = useMemo(
    () => supplierSubs.filter((s) => (s.status || "new") === "new").length,
    [supplierSubs]
  );
  const newConsultingCount = useMemo(
    () => consultingSubs.filter((s) => (s.status || "new") === "new").length,
    [consultingSubs]
  );
  const newFaqCount = useMemo(
    () => faqSubs.filter((s) => (s.status || "new") === "new").length,
    [faqSubs]
  );

  // Split inquiries cleanly into Website Patient Inquiries vs ArkMed Network Consultations
  const sitePatientInquiries = useMemo(
    () =>
      (store.inquiries || []).filter(
        (i) => i.source && i.source !== "network"
      ),
    [store.inquiries]
  );
  const networkInquiries = useMemo(
    () =>
      (store.inquiries || []).filter(
        (i) => !i.source || i.source === "network"
      ),
    [store.inquiries]
  );

  const pendingSitePatients = useMemo(
    () =>
      sitePatientInquiries.filter(
        (i) => (i.status || "pending_admin") === "pending_admin"
      ),
    [sitePatientInquiries]
  );
  const visibleSitePatients = useMemo(() => {
    return sitePatientInquiries.filter((i) => {
      const st = i.status || "pending_admin";
      if (sitePatientStatusFilter !== "all" && st !== sitePatientStatusFilter)
        return false;
      if (sitePatientSourceFilter === "main_site" && i.source !== "main_site")
        return false;
      if (
        sitePatientSourceFilter === "services" &&
        !String(i.source || "").startsWith("service:")
      )
        return false;
      return true;
    });
  }, [
    sitePatientInquiries,
    sitePatientStatusFilter,
    sitePatientSourceFilter,
  ]);

  const pendingNetInquiries = useMemo(
    () =>
      networkInquiries.filter(
        (i) => (i.status || "pending_admin") === "pending_admin"
      ),
    [networkInquiries]
  );
  const approvedNetInquiries = useMemo(
    () => networkInquiries.filter((i) => i.status === "approved"),
    [networkInquiries]
  );
  const rejectedNetInquiries = useMemo(
    () => networkInquiries.filter((i) => i.status === "rejected"),
    [networkInquiries]
  );
  const visibleNetInquiries = useMemo(() => {
    if (netInquiryStatusFilter === "all") return networkInquiries;
    return networkInquiries.filter(
      (i) => (i.status || "pending_admin") === netInquiryStatusFilter
    );
  }, [networkInquiries, netInquiryStatusFilter]);

  const pendingApps = useMemo(
    () => (store.applications || []).filter((a) => a.status === "pending"),
    [store.applications]
  );
  const infoRequestedApps = useMemo(
    () =>
      (store.applications || []).filter((a) => a.status === "info_requested"),
    [store.applications]
  );
  const approvedApps = useMemo(
    () => (store.applications || []).filter((a) => a.status === "approved"),
    [store.applications]
  );
  const rejectedApps = useMemo(
    () => (store.applications || []).filter((a) => a.status === "rejected"),
    [store.applications]
  );
  const visibleApps = useMemo(() => {
    if (appStatusFilter === "all") return store.applications || [];
    return (store.applications || []).filter(
      (a) => a.status === appStatusFilter
    );
  }, [store.applications, appStatusFilter]);

  const pendingUpdates = useMemo(
    () => (store.updateRequests || []).filter((r) => r.status === "pending"),
    [store.updateRequests]
  );
  const approvedUpdates = useMemo(
    () => (store.updateRequests || []).filter((r) => r.status === "approved"),
    [store.updateRequests]
  );
  const rejectedUpdates = useMemo(
    () => (store.updateRequests || []).filter((r) => r.status === "rejected"),
    [store.updateRequests]
  );
  const visibleUpdates = useMemo(() => {
    if (updateStatusFilter === "all") return store.updateRequests || [];
    return (store.updateRequests || []).filter(
      (r) => r.status === updateStatusFilter
    );
  }, [store.updateRequests, updateStatusFilter]);

  const filteredPartners = useMemo(() => {
    const q = partnerSearch.trim().toLowerCase();
    if (!q) return store.partners || [];
    return (store.partners || []).filter((p) =>
      [p.name, p.specialty, p.city, p.country, p.type]
        .join(" ")
        .toLowerCase()
        .includes(q)
    );
  }, [store.partners, partnerSearch]);

  const allReviews = useMemo(() => {
    const out = [];
    for (const p of store.partners || []) {
      for (const r of p.reviews || []) {
        out.push({ ...r, partnerId: p.id, partnerName: p.name });
      }
    }
    return out;
  }, [store.partners]);

  const pendingReviewDeletions = useMemo(
    () =>
      (store.reviewDeletionRequests || []).filter((r) => r.status === "pending"),
    [store.reviewDeletionRequests]
  );
  const approvedReviewDeletions = useMemo(
    () =>
      (store.reviewDeletionRequests || []).filter(
        (r) => r.status === "approved"
      ),
    [store.reviewDeletionRequests]
  );
  const rejectedReviewDeletions = useMemo(
    () =>
      (store.reviewDeletionRequests || []).filter(
        (r) => r.status === "rejected"
      ),
    [store.reviewDeletionRequests]
  );
  const visibleReviewDeletions = useMemo(() => {
    const list = store.reviewDeletionRequests || [];
    if (deletionStatusFilter === "all") return list;
    return list.filter((r) => r.status === deletionStatusFilter);
  }, [store.reviewDeletionRequests, deletionStatusFilter]);

  const pendingDeletionReviewIds = useMemo(
    () => new Set(pendingReviewDeletions.map((r) => r.reviewId)),
    [pendingReviewDeletions]
  );

  const exportSpecialties = useMemo(
    () =>
      Array.from(
        new Set((store.partners || []).map((p) => p.specialty).filter(Boolean))
      ).sort(),
    [store.partners]
  );
  const exportCountries = useMemo(
    () =>
      Array.from(
        new Set((store.partners || []).map((p) => p.country).filter(Boolean))
      ).sort(),
    [store.partners]
  );
  const categorizedExportPartners = useMemo(() => {
    return (store.partners || []).filter((p) => {
      if (exportTypeFilter !== "all" && p.type !== exportTypeFilter)
        return false;
      if (
        exportSpecialtyFilter !== "all" &&
        p.specialty !== exportSpecialtyFilter
      )
        return false;
      if (exportCountryFilter !== "all" && p.country !== exportCountryFilter)
        return false;
      if (exportTierFilter === "featured" && !p.featured) return false;
      if (exportTierFilter === "active" && p.active === false) return false;
      return true;
    });
  }, [
    store.partners,
    exportTypeFilter,
    exportSpecialtyFilter,
    exportCountryFilter,
    exportTierFilter,
  ]);

  const filteredAuthLogs = useMemo(() => {
    const logs = store.authLogs || [];
    if (authLogFilter === "all") return logs;
    return logs.filter((l) => l.actorType === authLogFilter);
  }, [store.authLogs, authLogFilter]);

  const totalWebsiteForms = sitePatientInquiries.length + siteSubmissions.length;
  const totalPendingAll =
    pendingSitePatients.length +
    newRfqCount +
    newSupplierCount +
    newConsultingCount +
    newFaqCount +
    pendingApps.length +
    pendingUpdates.length +
    pendingNetInquiries.length +
    pendingReviewDeletions.length;

  /* -------------------- Export Helpers -------------------- */
  const PARTNER_EXPORT_HEADERS = [
    "Partner ID",
    "Category",
    "Full Name",
    "Title / Role",
    "Profile URL",
    "Specialty",
    "Areas of Expertise",
    "Experience (Yrs)",
    "Beds",
    "Specialists",
    "Country",
    "City",
    "Address",
    "Email",
    "Phone / WhatsApp",
    "Website",
    "Languages",
    "Accreditation",
    "License #",
    "Verification Badge",
    "Featured",
    "Status",
    "Rating",
    "Reviews",
    "Endorsements",
    "Followers",
    "Partner Commission (%)",
    "ArkMed Client Discount (%)",
    "ArkMed Net Share (%)",
    "Privacy Accepted",
    "Agreement Signature",
    "Approved Date",
    "Assets Folder",
  ];

  const toPartnerRow = (p) => {
    const { avg, count } = getPartnerRating(p);
    const netShare =
      p.commissionRate != null && p.clientDiscountRate != null
        ? Number((p.commissionRate - p.clientDiscountRate).toFixed(2))
        : p.commissionRate ?? "";
    return [
      p.id,
      TYPE_STYLES[p.type]?.label || p.type,
      p.name,
      p.title || "",
      `arkmed.az/concierge/${p.slug}`,
      p.specialty || "",
      (p.expertise || []).join("; "),
      Number(p.experienceYears || 0),
      p.bedsCount ? Number(p.bedsCount) : "",
      p.specialistsCount ? Number(p.specialistsCount) : "",
      p.country || "",
      p.city || "",
      p.address || "",
      p.email || "",
      p.phone || "",
      p.website || "",
      (p.languages || []).join(", "),
      p.accreditation || "",
      p.licenseNumber || "",
      p.verifiedBadge || "ArkMed Verified",
      p.featured ? "Yes" : "No",
      p.active === false ? "Paused" : "Active",
      avg,
      count,
      Number(p.likes || 0),
      Number(p.followers || 0),
      p.commissionRate != null ? p.commissionRate : "",
      p.clientDiscountRate != null ? p.clientDiscountRate : "",
      netShare,
      p.privacyAccepted === false ? "No" : "Yes",
      p.agreementSignature || "",
      formatDate(p.approvedAt),
      p.uploadFolder || `partner-media/${p.slug}`,
    ];
  };

  const todayTag = new Date().toISOString().slice(0, 10);

  const handleExportMasterAllForms = () => {
    const siteSubHeaders = [
      "ID",
      "Status",
      "Organization",
      "Contact",
      "Email",
      "Phone",
      "Category / Track",
      "Message",
      "Admin Note",
      "Submitted At",
    ];
    const toSubRow = (s) => [
      s.id,
      s.status || "new",
      s.organization || "",
      s.contactName || "",
      s.email || "",
      s.phone || "",
      s.roleOrTopic || "",
      s.message || "",
      s.adminNote || "",
      formatDateTime(s.createdAt),
    ];

    exportToExcelXlsx(`arkmed-super-admin-master-${todayTag}.xlsx`, [
      {
        name: "Website Patient Inquiries",
        headers: [
          "ID",
          "Status",
          "Source",
          "Service",
          "Patient Name",
          "Email",
          "Phone",
          "Message",
          "Medical Files",
          "Admin Note",
          "Submitted At",
        ],
        rows: sitePatientInquiries.map((i) => [
          i.id,
          i.status || "pending_admin",
          i.source || "main_site",
          i.serviceName || i.partnerName || "",
          i.patientName || "",
          i.email || "",
          i.phone || "",
          i.message || "",
          (i.attachments || [])
            .map((a) => (typeof a === "string" ? a : a.name))
            .join(", "),
          i.adminNote || "",
          formatDateTime(i.createdAt),
        ]),
      },
      {
        name: "Procurement RFQs",
        headers: siteSubHeaders,
        rows: rfqSubs.map(toSubRow),
      },
      {
        name: "Supplier Desk",
        headers: siteSubHeaders,
        rows: supplierSubs.map(toSubRow),
      },
      {
        name: "Consulting & Marketing",
        headers: siteSubHeaders,
        rows: consultingSubs.map(toSubRow),
      },
      {
        name: "FAQ Questions",
        headers: siteSubHeaders,
        rows: faqSubs.map(toSubRow),
      },
      {
        name: "Network Consultations",
        headers: [
          "ID",
          "Status",
          "Patient Name",
          "Target Partner",
          "Email",
          "Phone",
          "Message",
          "Admin Note",
          "Submitted At",
        ],
        rows: networkInquiries.map((i) => [
          i.id,
          i.status || "pending_admin",
          i.patientName || "",
          i.partnerName || "",
          i.email || "",
          i.phone || "",
          i.message || "",
          i.adminNote || "",
          formatDateTime(i.createdAt),
        ]),
      },
      {
        name: "Network Partners",
        headers: PARTNER_EXPORT_HEADERS,
        rows: (store.partners || []).map(toPartnerRow),
      },
    ]);
    showToast("Exported master all-forms & network workbook (.xlsx).");
  };

  const handleExportSitePatients = () => {
    exportToExcelXlsx(`arkmed-website-patient-inquiries-${todayTag}.xlsx`, [
      {
        name: "Patient Inquiries",
        headers: [
          "ID",
          "Status",
          "Source",
          "Service",
          "Patient Name",
          "Email",
          "Phone",
          "Message",
          "Medical Files",
          "Admin Note",
          "Submitted At",
        ],
        rows: visibleSitePatients.map((i) => [
          i.id,
          i.status || "pending_admin",
          i.source || "main_site",
          i.serviceName || i.partnerName || "",
          i.patientName || "",
          i.email || "",
          i.phone || "",
          i.message || "",
          (i.attachments || [])
            .map((a) => (typeof a === "string" ? a : a.name))
            .join(", "),
          i.adminNote || "",
          formatDateTime(i.createdAt),
        ]),
      },
    ]);
    showToast(`Exported ${visibleSitePatients.length} patient inquiries to Excel.`);
  };

  const buildSummarySheet = (list) => {
    const byType = [
      ["Category", "Doctor", list.filter((p) => p.type === "doctor").length],
      ["Category", "Clinic", list.filter((p) => p.type === "clinic").length],
      ["Category", "Hospital", list.filter((p) => p.type === "hospital").length],
      [
        "Category",
        "Medical Supply Company",
        list.filter((p) => p.type === "supply_company").length,
      ],
    ];
    const specMap = {};
    const countryMap = {};
    for (const p of list) {
      specMap[p.specialty] = (specMap[p.specialty] || 0) + 1;
      countryMap[p.country] = (countryMap[p.country] || 0) + 1;
    }
    return {
      name: "Summary Breakdown",
      headers: ["Group", "Category / Label", "Approved Count"],
      rows: [
        ...byType,
        ...Object.entries(specMap)
          .sort((a, b) => b[1] - a[1])
          .map(([k, v]) => ["Specialty", k, v]),
        ...Object.entries(countryMap)
          .sort((a, b) => b[1] - a[1])
          .map(([k, v]) => ["Country", k, v]),
      ],
    };
  };

  const handleExportWorkbookXlsx = () => {
    const all = store.partners || [];
    exportToExcelXlsx(`arkmed-network-categorized-${todayTag}.xlsx`, [
      {
        name: "Filtered Selection",
        headers: PARTNER_EXPORT_HEADERS,
        rows: categorizedExportPartners.map(toPartnerRow),
      },
      {
        name: "Doctors",
        headers: PARTNER_EXPORT_HEADERS,
        rows: all.filter((p) => p.type === "doctor").map(toPartnerRow),
      },
      {
        name: "Clinics",
        headers: PARTNER_EXPORT_HEADERS,
        rows: all.filter((p) => p.type === "clinic").map(toPartnerRow),
      },
      {
        name: "Hospitals",
        headers: PARTNER_EXPORT_HEADERS,
        rows: all.filter((p) => p.type === "hospital").map(toPartnerRow),
      },
      {
        name: "Medical Supply Companies",
        headers: PARTNER_EXPORT_HEADERS,
        rows: all.filter((p) => p.type === "supply_company").map(toPartnerRow),
      },
      buildSummarySheet(all),
    ]);
    showToast(`Exported multi-sheet Excel workbook (${all.length} partners).`);
  };

  const handleExportDoctorsXlsx = () => {
    const doctors = (store.partners || []).filter((p) => p.type === "doctor");
    exportToExcelXlsx(`arkmed-doctors-${todayTag}.xlsx`, [
      {
        name: "All Approved Doctors",
        headers: PARTNER_EXPORT_HEADERS,
        rows: doctors.map(toPartnerRow),
      },
    ]);
    showToast(`Exported ${doctors.length} approved doctors to Excel (.xlsx).`);
  };

  const handleExportFacilitiesXlsx = () => {
    const facilities = (store.partners || []).filter(
      (p) => p.type === "clinic" || p.type === "hospital"
    );
    exportToExcelXlsx(`arkmed-clinics-hospitals-${todayTag}.xlsx`, [
      {
        name: "Clinics & Hospitals",
        headers: PARTNER_EXPORT_HEADERS,
        rows: facilities.map(toPartnerRow),
      },
    ]);
    showToast(
      `Exported ${facilities.length} clinics & hospitals to Excel (.xlsx).`
    );
  };

  const handleExportFilteredCsv = () => {
    exportToCsv(
      `arkmed-partners-${exportTypeFilter}-${todayTag}.csv`,
      PARTNER_EXPORT_HEADERS,
      categorizedExportPartners.map(toPartnerRow)
    );
    showToast(
      `Exported ${categorizedExportPartners.length} categorized records to CSV.`
    );
  };

  const handleExportApplicationsXlsx = () => {
    const apps = store.applications || [];
    exportToExcelXlsx(`arkmed-applications-${todayTag}.xlsx`, [
      {
        name: "Partner Applications",
        headers: [
          "Application ID",
          "Status",
          "Category",
          "Name",
          "Requested Handle",
          "Specialty",
          "Experience (Yrs)",
          "Country",
          "City",
          "Email",
          "Phone",
          "License #",
          "Accreditation",
          "Submitted Date",
          "Admin Note",
        ],
        rows: apps.map((a) => [
          a.id,
          a.status,
          TYPE_STYLES[a.type]?.label || a.type,
          a.name,
          `arkmed.az/concierge/${a.slug || slugifyHandle(a.name)}`,
          a.specialty || "",
          Number(a.experienceYears || 0),
          a.country || "",
          a.city || "",
          a.email || "",
          a.phone || "",
          a.licenseNumber || "",
          a.accreditation || "",
          formatDate(a.submittedAt),
          a.adminNote || "",
        ]),
      },
    ]);
    showToast(`Exported ${apps.length} applications to Excel (.xlsx).`);
  };

  const handleExportCustomersXlsx = () => {
    const list = store.customers || [];
    exportToExcelXlsx(`arkmed-customers-${todayTag}.xlsx`, [
      {
        name: "Registered Customers",
        headers: [
          "Customer ID",
          "Full Name",
          "Email",
          "Phone",
          "Country",
          "City",
          "Reward Points",
          "Login Count",
          "Registered At",
          "Last Login At",
          "Last Login IP",
        ],
        rows: list.map((c) => [
          c.id,
          c.name,
          c.email,
          c.phone || "",
          c.country || "",
          c.city || "",
          Number(c.points || 0),
          Number(c.loginCount || 0),
          formatDateTime(c.createdAt),
          formatDateTime(c.lastLoginAt),
          c.lastLoginIp || "",
        ]),
      },
      {
        name: "Partner Login Accounts",
        headers: [
          "Account ID",
          "Partner ID",
          "Partner Name",
          "Type",
          "Slug",
          "Login Email",
          "Status",
          "Login Count",
          "Created At",
          "Last Login At",
          "Last Login IP",
        ],
        rows: (store.partnerAccounts || []).map((a) => [
          a.id,
          a.partnerId,
          a.partnerName,
          a.partnerType,
          a.partnerSlug ? `/network/${a.partnerSlug}` : "",
          a.email,
          a.archivedAt
            ? "Archived (Preserved)"
            : a.partnerActive
            ? "Active"
            : "Paused",
          Number(a.loginCount || 0),
          formatDateTime(a.createdAt),
          formatDateTime(a.lastLoginAt),
          a.lastLoginIp || "",
        ]),
      },
    ]);
    showToast(
      `Exported ${list.length} customer & partner accounts to Excel (.xlsx).`
    );
  };

  const handleExportAuthLogsXlsx = () => {
    const logs = filteredAuthLogs;
    exportToExcelXlsx(`arkmed-auth-audit-logs-${todayTag}.xlsx`, [
      {
        name: "Auth Audit Trail",
        headers: [
          "Log ID",
          "Timestamp",
          "Role",
          "Event",
          "Name",
          "Email",
          "Actor ID",
          "IP / Source",
          "User Agent",
          "Details",
        ],
        rows: logs.map((l) => [
          l.id,
          formatDateTime(l.createdAt),
          l.actorType,
          l.eventType,
          l.fullName || "",
          l.email || "",
          l.actorId || "",
          l.ipAddress || "",
          l.userAgent || "",
          JSON.stringify(l.metadata || {}),
        ]),
      },
    ]);
    showToast(`Exported ${logs.length} audit logs to Excel (.xlsx).`);
  };

  /* -------------------- Auth & Action Handlers -------------------- */
  const handleDownloadBackup = async () => {
    if (backupBusy) return;
    setBackupBusy(true);
    try {
      await downloadDatabaseBackup();
      showToast(ad.backupReadyToast);
    } catch (err) {
      showToast(err.message || "Backup failed.");
    } finally {
      setBackupBusy(false);
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    if (authBusy) return;
    setAuthBusy(true);
    setAuthError("");
    try {
      await loginSuperAdmin(adminEmail, adminPassword);
      setLocalUnlocked(true);
      setAdminPassword("");
    } catch (err) {
      setAuthError(err.message || "Invalid Super Admin email or password.");
    } finally {
      setAuthBusy(false);
    }
  };

  const handleLock = async () => {
    await logoutSuperAdmin();
    setLocalUnlocked(false);
    setAdminPassword("");
  };

  const handleSaveAppCommercial = async (id, terms) => {
    await saveApplicationCommercialTerms(id, terms);
    showToast("Commercial terms saved.");
  };

  const handleUpdatePartnerCommercial = async (partnerId, terms) => {
    await updatePartnerCommercialTerms(partnerId, terms);
    showToast("Partner commercial terms updated.");
  };

  const handleApproveProfileUpdate = async (reqId, note) => {
    await approveProfileUpdateRequest(reqId, note);
    showToast("Profile update approved & published live!");
  };

  const handleRejectProfileUpdate = async (reqId, note) => {
    await rejectProfileUpdateRequest(reqId, note);
    showToast("Profile update request rejected.");
  };

  const handleApprove = async (id, options) => {
    const created = await approveApplication(id, options);
    if (created) {
      showToast(
        `${created.name} approved! Live on ArkMed Concierge at /concierge/${created.slug}.`
      );
    }
  };

  const handleRequestInfo = async (id, note) => {
    await requestMoreInfoApplication(id, note);
    showToast("Additional information requested from applicant.");
  };

  const handleReject = async (id, note) => {
    await rejectApplication(id, note);
    showToast("Application marked as rejected.");
  };

  const handleRestore = async (id) => {
    await restoreApplication(id);
    showToast("Application moved back to Pending queue.");
  };

  const handleApproveInquiry = async (inquiryId) => {
    if (inquiryBusyId) return;
    setInquiryBusyId(inquiryId);
    try {
      await approveConsultationInquiry(inquiryId, inquiryNotes[inquiryId] || "");
      showToast(ad.inquiryApprovedToast);
    } catch (err) {
      showToast(err.message || "Failed to approve inquiry.");
    } finally {
      setInquiryBusyId(null);
    }
  };

  const handleRejectInquiry = async (inquiryId) => {
    if (inquiryBusyId) return;
    setInquiryBusyId(inquiryId);
    try {
      await rejectConsultationInquiry(inquiryId, inquiryNotes[inquiryId] || "");
      showToast(ad.inquiryRejectedToast);
    } catch (err) {
      showToast(err.message || "Failed to reject inquiry.");
    } finally {
      setInquiryBusyId(null);
    }
  };

  const handleApproveReviewDeletion = async (requestId) => {
    if (deletionBusyId) return;
    setDeletionBusyId(requestId);
    try {
      await approveReviewDeletionRequest(
        requestId,
        deletionNotes[requestId] || ""
      );
      showToast(ad.reviewDeletionApprovedToast);
    } catch (err) {
      showToast(err.message || "Failed to approve review deletion.");
    } finally {
      setDeletionBusyId(null);
    }
  };

  const handleRejectReviewDeletion = async (requestId) => {
    if (deletionBusyId) return;
    setDeletionBusyId(requestId);
    try {
      await rejectReviewDeletionRequest(
        requestId,
        deletionNotes[requestId] || ""
      );
      showToast(ad.reviewDeletionRejectedToast);
    } catch (err) {
      showToast(err.message || "Failed to reject review deletion.");
    } finally {
      setDeletionBusyId(null);
    }
  };

  /* -------------------- Sidebar Navigation Definition -------------------- */
  const NAV_GROUPS = [
    {
      id: "command",
      label: sa.groupCommand,
      items: [
        {
          id: "overview",
          label: sa.nav.overview,
          icon: LayoutDashboard,
          badge: totalPendingAll > 0 ? totalPendingAll : null,
          alert: totalPendingAll > 0,
        },
      ],
    },
    {
      id: "website",
      label: sa.groupWebsite,
      items: [
        {
          id: "site_patients",
          label: sa.nav.site_patients,
          icon: Stethoscope,
          unavailable: true,
        },
        {
          id: "site_rfq",
          label: sa.nav.site_rfq,
          icon: Package,
          unavailable: true,
        },
        {
          id: "site_suppliers",
          label: sa.nav.site_suppliers,
          icon: Handshake,
          unavailable: true,
        },
        {
          id: "site_consulting",
          label: sa.nav.site_consulting,
          icon: Briefcase,
          unavailable: true,
        },
        {
          id: "site_faq",
          label: sa.nav.site_faq,
          icon: HelpCircle,
          badge: newFaqCount > 0 ? newFaqCount : faqSubs.length,
          alert: newFaqCount > 0,
        },
      ],
    },
    {
      id: "network",
      label: "ArkMed Network & Concierge",
      isNetwork: true,
      items: [
        {
          id: "network_applications",
          label: sa.nav.network_applications,
          icon: BadgeCheck,
          badge: pendingApps.length,
          alert: pendingApps.length > 0,
        },
        {
          id: "network_updates",
          label: sa.nav.network_updates,
          icon: FileCheck2,
          badge: pendingUpdates.length,
          alert: pendingUpdates.length > 0,
        },
        {
          id: "network_consultations",
          label: sa.nav.network_consultations,
          icon: Inbox,
          badge:
            pendingNetInquiries.length > 0
              ? pendingNetInquiries.length
              : networkInquiries.length,
          alert: pendingNetInquiries.length > 0,
        },
        {
          id: "network_partners",
          label: sa.nav.network_partners,
          icon: Globe2,
          badge: (store.partners || []).length,
        },
        {
          id: "network_reviews",
          label: sa.nav.network_reviews,
          icon: MessageSquare,
          badge:
            pendingReviewDeletions.length > 0
              ? pendingReviewDeletions.length
              : allReviews.length,
          alert: pendingReviewDeletions.length > 0,
        },
        {
          id: "network_export",
          label: sa.nav.network_export,
          icon: FileSpreadsheet,
          badge: (store.partners || []).length,
        },
      ],
    },
    {
      id: "system",
      label: sa.groupSystem,
      items: [
        {
          id: "system_users",
          label: sa.nav.system_users,
          icon: Users,
          badge:
            (store.customers || []).length +
            (store.partnerAccounts || []).length,
        },
      ],
    },
  ];

  const isNetworkSection = section.startsWith("network_");

  /* -------------------- Passcode Gate -------------------- */
  if (!unlocked) {
    return (
      <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-ark-950 p-6 font-sans text-white antialiased">
        <div
          aria-hidden
          className="pointer-events-none absolute -left-24 -top-24 h-96 w-96 rounded-full bg-sea-500/20 blur-[120px]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-24 -right-24 h-96 w-96 rounded-full bg-sea-400/15 blur-[120px]"
        />

        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.45, ease: EASE }}
          className="relative w-full max-w-md overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.06] p-8 shadow-2xl backdrop-blur-2xl"
        >
          <div className="flex items-center justify-between">
            <Link href="/" className="inline-flex items-center gap-2">
              <Image
                src={logoMarkLight}
                alt="ArkMED"
                width={700}
                height={477}
                className="h-8 w-auto"
              />
              <span className="text-lg font-extrabold tracking-tight">
                Ark<span className="text-sea-300">MED</span>{" "}
                <span className="text-xs font-semibold uppercase tracking-widest text-slate-400">
                  {sa.brandRole}
                </span>
              </span>
            </Link>
            <LanguageSwitcher lang={lang} setLang={setLang} dark />
          </div>

          <h1 className="mt-6 text-2xl font-extrabold">{sa.gateTitle}</h1>
          <p className="mt-2 text-xs leading-relaxed text-slate-300">
            {sa.gateSub}
          </p>

          <form onSubmit={handleLogin} className="mt-6 space-y-3.5">
            <div>
              <label className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                {sa.loginEmailLabel}
              </label>
              <div className="relative mt-1.5">
                <Mail className="pointer-events-none absolute start-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="email"
                  required
                  autoComplete="username"
                  value={adminEmail}
                  onChange={(e) => setAdminEmail(e.target.value)}
                  placeholder={sa.loginEmailPh}
                  className="w-full rounded-xl border border-white/15 bg-white/10 py-3 pe-4 ps-10 text-sm text-white placeholder:text-slate-400 outline-none focus:border-sea-400"
                />
              </div>
            </div>

            <div>
              <label className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                {sa.loginPasswordLabel}
              </label>
              <div className="relative mt-1.5">
                <KeyRound className="pointer-events-none absolute start-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  autoComplete="current-password"
                  value={adminPassword}
                  onChange={(e) => setAdminPassword(e.target.value)}
                  placeholder={sa.loginPasswordPh}
                  className="w-full rounded-xl border border-white/15 bg-white/10 py-3 pe-11 ps-10 text-sm text-white placeholder:text-slate-400 outline-none focus:border-sea-400"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label="Toggle password visibility"
                  className="absolute end-3 top-1/2 -translate-y-1/2 cursor-pointer text-slate-400 hover:text-white"
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            {authError && (
              <p className="rounded-xl border border-rose-400/30 bg-rose-500/15 px-3 py-2 text-xs font-semibold text-rose-200">
                {authError}
              </p>
            )}

            <button
              type="submit"
              disabled={authBusy}
              className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-sea-500 py-3 text-sm font-extrabold text-ark-950 shadow-lg shadow-sea-500/25 transition-colors hover:bg-sea-400 disabled:opacity-50"
            >
              <ShieldCheck className="h-4 w-4" />
              {authBusy ? sa.loginSigningInBtn : sa.loginSignInBtn}
            </button>
          </form>

          <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4 text-xs">
            <span className="inline-flex items-center gap-1.5 text-[11px] text-slate-400">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
              {sa.loginSecuredNote}
            </span>
            <Link
              href="/"
              className="inline-flex items-center gap-1 text-slate-300 hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              {pt.common.mainWebsite}
            </Link>
          </div>
        </motion.div>
      </div>
    );
  }

  /* -------------------- Main Unified Super Admin Shell -------------------- */
  return (
    <div className="min-h-screen bg-slate-50 font-sans antialiased">
      {/* Top Executive Header */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-ark-950 text-white shadow-lg">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSection("overview")}
              className="flex cursor-pointer items-center gap-2.5 text-start"
            >
              <Image
                src={logoMarkLight}
                alt="ArkMED"
                width={700}
                height={477}
                className="h-8 w-auto"
              />
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-base font-extrabold tracking-tight">
                    Ark<span className="text-sea-300">MED</span>
                  </span>
                  <span className="rounded-full bg-sea-500/20 px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-sea-300">
                    {sa.brandRole}
                  </span>
                </div>
                <p className="hidden text-[10px] text-slate-400 sm:block">
                  {sa.brandSub}
                </p>
              </div>
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <LanguageSwitcher lang={lang} setLang={setLang} dark />

            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-slate-200 hover:border-sea-400/50 hover:text-white"
            >
              {pt.common.mainWebsite}
              <ArrowUpRight className="h-3 w-3" />
            </Link>

            <Link
              href="/concierge"
              className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/35 bg-emerald-500/15 px-3 py-1.5 text-xs font-bold text-emerald-200 transition-colors hover:bg-emerald-500/25"
            >
              <Sparkles className="h-3.5 w-3.5 text-emerald-300" />
              ArkMed Concierge
              <ArrowUpRight className="h-3 w-3" />
            </Link>

            <Link
              href="/network"
              className="inline-flex items-center gap-1.5 rounded-full border border-sky-400/30 bg-sky-500/15 px-3 py-1.5 text-xs font-bold text-sky-200 transition-colors hover:bg-sky-500/25"
            >
              <Globe2 className="h-3.5 w-3.5 text-sky-300" />
              ArkMed Network
              <ArrowUpRight className="h-3 w-3" />
            </Link>

            <button
              type="button"
              disabled={backupBusy}
              onClick={handleDownloadBackup}
              className="hidden cursor-pointer items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-500/15 px-3 py-1.5 text-xs font-bold text-emerald-200 hover:bg-emerald-500/25 disabled:opacity-50 md:inline-flex"
            >
              <HardDriveDownload className="h-3.5 w-3.5" />
              {backupBusy ? ad.downloadingBackup : ad.downloadBackup}
            </button>

            <button
              type="button"
              onClick={() => {
                if (
                  typeof window !== "undefined" &&
                  !window.confirm(ad.resetConfirmMsg)
                ) {
                  return;
                }
                resetNetworkStore();
                showToast("Pre-reset backup saved & demo data restored.");
              }}
              title={ad.resetDemo}
              className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-white/10 px-3 py-1.5 text-xs font-semibold text-slate-400 hover:border-white/25 hover:text-white"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span className="hidden xl:inline">{ad.resetDemo}</span>
            </button>

            <button
              type="button"
              onClick={handleLock}
              className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-white/10 px-3 py-1.5 text-xs font-semibold text-slate-300 hover:bg-white/10"
            >
              <LogOut className="h-3.5 w-3.5" />
              {ad.lock}
            </button>
          </div>
        </div>
      </header>

      {/* Main Layout: Persistent Left Sidebar + Active Workspace */}
      <div className="mx-auto grid max-w-[1440px] gap-6 px-4 py-6 sm:px-6 lg:grid-cols-[268px_1fr] lg:items-start">
        {/* Sidebar Navigation */}
        <aside className="space-y-4 lg:sticky lg:top-20">
          {/* Mobile horizontal nav */}
          <div className="flex flex-col gap-3 rounded-3xl border border-slate-200 bg-white p-4 shadow-xs">
            {NAV_GROUPS.map((group) => (
              <div key={group.id} className="space-y-1">
                <div className="flex items-center justify-between px-2.5 pb-1 pt-1">
                  <p
                    className={`flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-[0.14em] ${
                      group.isNetwork ? "text-sky-700" : "text-slate-400"
                    }`}
                  >
                    {group.isNetwork && (
                      <span className="h-2 w-2 rounded-full bg-sky-500" />
                    )}
                    {group.label}
                  </p>
                  {group.isNetwork && (
                    <span className="rounded-full bg-sky-50 px-2 py-0.5 text-[9px] font-extrabold uppercase text-sky-700">
                      Module
                    </span>
                  )}
                </div>

                <div className="flex flex-wrap gap-1 lg:flex-col">
                  {group.items.map((item) => {
                    const Icon = item.icon;
                    const active = section === item.id;
                    if (item.unavailable) {
                      return (
                        <button
                          key={item.id}
                          type="button"
                          disabled
                          aria-disabled="true"
                          title="Currently unavailable — not active on arkmed.az"
                          className="flex cursor-not-allowed items-center justify-between gap-2 rounded-2xl border border-dashed border-slate-200/80 bg-slate-50/80 px-3 py-2 text-xs font-semibold text-slate-400 opacity-75 lg:w-full"
                        >
                          <span className="flex items-center gap-2.5 truncate">
                            <Icon className="h-4 w-4 shrink-0 text-slate-300" />
                            <span className="truncate line-through decoration-slate-300">
                              {item.label}
                            </span>
                          </span>
                          <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-slate-200/70 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-slate-500">
                            <Lock className="h-2.5 w-2.5" />
                            Off
                          </span>
                        </button>
                      );
                    }
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setSection(item.id)}
                        className={`flex cursor-pointer items-center justify-between gap-2 rounded-2xl px-3 py-2 text-xs font-bold transition-all lg:w-full ${
                          active
                            ? group.isNetwork
                              ? "bg-[#0d2c7a] text-white shadow-sm"
                              : "bg-ark-950 text-white shadow-sm"
                            : "text-slate-600 hover:bg-slate-100 hover:text-ark-900"
                        }`}
                      >
                        <span className="flex items-center gap-2.5 truncate">
                          <Icon
                            className={`h-4 w-4 shrink-0 ${
                              active
                                ? group.isNetwork
                                  ? "text-sky-300"
                                  : "text-sea-300"
                                : group.isNetwork
                                ? "text-sky-600"
                                : "text-slate-400"
                            }`}
                          />
                          <span className="truncate">{item.label}</span>
                        </span>

                        {item.badge !== null && item.badge !== undefined && (
                          <span
                            className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-extrabold ${
                              item.alert
                                ? "bg-amber-500 text-white"
                                : active
                                ? "bg-white/15 text-white"
                                : "bg-slate-100 text-slate-600"
                            }`}
                          >
                            {item.badge}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          {/* Storage Status Pill */}
          <div className="hidden rounded-3xl border border-sea-200/80 bg-white p-4 text-[11px] shadow-xs lg:block">
            <div className="flex items-center gap-2 font-extrabold text-ark-900">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              <span>{ad.persistenceBadge}</span>
            </div>
            <p className="mt-1.5 font-mono text-[10px] leading-relaxed text-slate-500">
              {store.storageMeta?.databaseFile || "Supabase PostgreSQL"}
            </p>
            <button
              type="button"
              disabled={backupBusy}
              onClick={handleDownloadBackup}
              className="mt-3 inline-flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-ark-950 px-3 py-2 text-[11px] font-extrabold text-white hover:bg-sea-600 disabled:opacity-50"
            >
              <HardDriveDownload className="h-3.5 w-3.5" />
              {backupBusy ? ad.downloadingBackup : ad.downloadBackup}
            </button>
          </div>
        </aside>

        {/* Active Section Workspace */}
        <main className="min-w-0 space-y-6">
          {/* Context Banner when inside the ArkMed Network Module */}
          {isNetworkSection && (
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-3xl border border-sky-200 bg-gradient-to-r from-[#0a1d54] via-[#123387] to-[#007eb5] px-5 py-4 text-white shadow-md">
              <div className="flex items-center gap-3">
                <Image
                  src={networkLogoMarkLight}
                  alt="ArkMed Network"
                  width={700}
                  height={477}
                  className="h-8 w-auto"
                />
                <div>
                  <p className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-sky-200">
                    ArkMED Super Admin · Network &amp; Concierge Module
                  </p>
                  <p className="text-sm font-extrabold">
                    {sa.nav[section] || "ArkMed Network & Concierge"}
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <Link
                  href="/concierge"
                  className="inline-flex items-center gap-1.5 rounded-full border border-emerald-300/35 bg-emerald-400/20 px-3.5 py-1.5 text-xs font-bold text-white hover:bg-emerald-400/30"
                >
                  Open /concierge
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  href="/network"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-bold text-white hover:bg-white/20"
                >
                  Open /network
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          )}

          {/* ============================================================== */}
          {/*  0. EXECUTIVE OVERVIEW (ALL WEBSITES + ARKMED NETWORK)          */}
          {/* ============================================================== */}
          {section === "overview" && (
            <div className="space-y-6">
              {/* Hero Command Header */}
              <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-ark-950 via-ark-900 to-sea-950 p-6 text-white shadow-xl sm:p-8">
                <div
                  aria-hidden
                  className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-sea-400/20 blur-[90px]"
                />
                <div className="relative flex flex-col justify-between gap-5 md:flex-row md:items-end">
                  <div className="max-w-2xl">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-sea-400/15 px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-sea-300">
                      <ShieldCheck className="h-3.5 w-3.5" />
                      {sa.overview.eyebrow}
                    </span>
                    <h1 className="mt-3 text-2xl font-extrabold tracking-tight sm:text-3xl">
                      {sa.overview.title}
                    </h1>
                    <p className="mt-2 text-xs leading-relaxed text-slate-300 sm:text-sm">
                      {sa.overview.sub}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleExportMasterAllForms}
                    className="inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-full bg-sea-500 px-5 py-3 text-xs font-extrabold text-ark-950 shadow-lg shadow-sea-500/25 transition-colors hover:bg-sea-400"
                  >
                    <FileSpreadsheet className="h-4 w-4" />
                    {sa.overview.exportMasterBtn}
                  </button>
                </div>
              </div>

              {/* Unified Top KPIs */}
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <div className="rounded-3xl border border-amber-200 bg-gradient-to-br from-amber-50 to-white p-5 shadow-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-amber-700">
                      {sa.overview.kpiPendingActions}
                    </span>
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
                      <Clock className="h-4 w-4" />
                    </span>
                  </div>
                  <p className="mt-3 text-3xl font-black text-ark-900">
                    {totalPendingAll}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    Website Forms + ArkMed Network
                  </p>
                </div>

                <div className="rounded-3xl border border-sea-200 bg-gradient-to-br from-sea-50/70 to-white p-5 shadow-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-sea-700">
                      {sa.overview.kpiTotalForms}
                    </span>
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-sea-100 text-sea-700">
                      <Inbox className="h-4 w-4" />
                    </span>
                  </div>
                  <p className="mt-3 text-3xl font-black text-ark-900">
                    {totalWebsiteForms}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    Patients · RFQ · Suppliers · B2B · FAQ
                  </p>
                </div>

                <div className="rounded-3xl border border-sky-200 bg-gradient-to-br from-sky-50/70 to-white p-5 shadow-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-sky-700">
                      {sa.overview.kpiLivePartners}
                    </span>
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-sky-100 text-sky-700">
                      <BadgeCheck className="h-4 w-4" />
                    </span>
                  </div>
                  <p className="mt-3 text-3xl font-black text-ark-900">
                    {(store.partners || []).length}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    {(store.partners || []).filter((p) => p.type === "doctor")
                      .length}{" "}
                    {ntTypes.doctor} ·{" "}
                    {(store.partners || []).filter((p) => p.type !== "doctor")
                      .length}{" "}
                    {ntTypes.clinic} / {ntTypes.hospital}
                  </p>
                </div>

                <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                      {sa.overview.kpiAccounts}
                    </span>
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-100 text-ark-900">
                      <Users className="h-4 w-4" />
                    </span>
                  </div>
                  <p className="mt-3 text-3xl font-black text-ark-900">
                    {(store.customers || []).length +
                      (store.partnerAccounts || []).length}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    {(store.customers || []).length} Customers ·{" "}
                    {(store.partnerAccounts || []).length} Partners
                  </p>
                </div>
              </div>

              {/* Group 1: ArkMED Website Forms Administrative Sections */}
              <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4">
                  <div>
                    <h2 className="text-base font-extrabold text-ark-900">
                      {sa.overview.websiteGroupTitle}
                    </h2>
                    <p className="text-xs text-slate-500">
                      {sa.overview.websiteGroupSub}
                    </p>
                  </div>
                  <span className="rounded-full bg-sea-50 px-3 py-1 text-[11px] font-extrabold text-sea-800">
                    1 Active (FAQ) · 4 Unavailable
                  </span>
                </div>

                <div className="mt-4 grid gap-3.5 sm:grid-cols-2 xl:grid-cols-3">
                  {[
                    {
                      id: "site_patients",
                      title: sa.nav.site_patients,
                      sub: "Currently inactive — disabled for Super Admin",
                      icon: Stethoscope,
                      total: sitePatientInquiries.length,
                      unread: 0,
                      word: sa.overview.pendingWord,
                      unavailable: true,
                    },
                    {
                      id: "site_rfq",
                      title: sa.nav.site_rfq,
                      sub: "Currently inactive — supplier RFQs live on ArkMed Concierge",
                      icon: Package,
                      total: rfqSubs.length,
                      unread: 0,
                      word: sa.overview.newWord,
                      unavailable: true,
                    },
                    {
                      id: "site_suppliers",
                      title: sa.nav.site_suppliers,
                      sub: "Currently inactive — partner applications live on ArkMed Network",
                      icon: Handshake,
                      total: supplierSubs.length,
                      unread: 0,
                      word: sa.overview.newWord,
                      unavailable: true,
                    },
                    {
                      id: "site_consulting",
                      title: sa.nav.site_consulting,
                      sub: "Currently inactive — disabled for Super Admin",
                      icon: Briefcase,
                      total: consultingSubs.length,
                      unread: 0,
                      word: sa.overview.newWord,
                      unavailable: true,
                    },
                    {
                      id: "site_faq",
                      title: sa.nav.site_faq,
                      sub: "arkmed.az/#faq (Active FAQ Questions Desk)",
                      icon: HelpCircle,
                      total: faqSubs.length,
                      unread: newFaqCount,
                      word: sa.overview.newWord,
                      unavailable: false,
                    },
                  ].map((card) => {
                    const Icon = card.icon;
                    if (card.unavailable) {
                      return (
                        <div
                          key={card.id}
                          aria-disabled="true"
                          className="flex cursor-not-allowed flex-col justify-between rounded-2xl border border-dashed border-slate-200 bg-slate-50/70 p-4 text-start opacity-65"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-200 text-slate-400">
                              <Icon className="h-5 w-5" />
                            </span>
                            <span className="inline-flex items-center gap-1 rounded-full bg-slate-200 px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-slate-600">
                              <Lock className="h-3 w-3" />
                              Unavailable
                            </span>
                          </div>
                          <div className="mt-3.5">
                            <p className="text-sm font-extrabold text-slate-500">
                              {card.title}
                            </p>
                            <p className="mt-0.5 text-[11px] text-slate-400">
                              {card.sub}
                            </p>
                          </div>
                          <div className="mt-3 flex items-center justify-between border-t border-slate-200/70 pt-2.5 text-[11px] font-semibold text-slate-400">
                            <span>Paused / Not in use</span>
                            <Lock className="h-3 w-3" />
                          </div>
                        </div>
                      );
                    }
                    return (
                      <button
                        key={card.id}
                        type="button"
                        onClick={() => setSection(card.id)}
                        className="group flex cursor-pointer flex-col justify-between rounded-2xl border border-sea-300 bg-sea-50/40 p-4 text-start transition-all hover:-translate-y-0.5 hover:border-sea-500 hover:bg-white hover:shadow-md"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-ark-950 text-sea-300 transition-colors group-hover:bg-sea-600 group-hover:text-white">
                            <Icon className="h-5 w-5" />
                          </span>
                          {card.unread > 0 ? (
                            <span className="rounded-full bg-amber-500 px-2.5 py-0.5 text-[10px] font-extrabold text-white">
                              {card.unread} {card.word}
                            </span>
                          ) : (
                            <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[10px] font-bold text-emerald-800">
                              Active · {card.total} {sa.overview.totalWord}
                            </span>
                          )}
                        </div>
                        <div className="mt-3.5">
                          <p className="text-sm font-extrabold text-ark-900">
                            {card.title}
                          </p>
                          <p className="mt-0.5 text-[11px] text-slate-500">
                            {card.sub}
                          </p>
                        </div>
                        <div className="mt-3 flex items-center justify-between border-t border-slate-200/70 pt-2.5 text-[11px] font-bold text-sea-700">
                          <span>
                            {card.total} {sa.overview.totalWord}
                          </span>
                          <span className="inline-flex items-center gap-1 transition-transform group-hover:translate-x-0.5">
                            {sa.overview.openSection}
                            <ArrowRight className="h-3 w-3" />
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Group 2: ArkMed Network Module Card Grid */}
              <div className="rounded-3xl border border-sky-200/90 bg-gradient-to-br from-sky-50/40 via-white to-white p-6 shadow-xs">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-sky-100 pb-4">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#0d2c7a] p-2">
                      <Image
                        src={networkLogoMarkLight}
                        alt="ArkMed Network"
                        width={700}
                        height={477}
                        className="h-full w-auto"
                      />
                    </span>
                    <div>
                      <h2 className="text-base font-extrabold text-[#0d2c7a]">
                        ArkMed Network &amp; Concierge Module
                      </h2>
                      <p className="text-xs text-slate-500">
                        Approve partner applications from ArkMed Network (/network) to publish them live on ArkMed Concierge (/concierge).
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSection("network_applications")}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#0d2c7a] px-4 py-2 text-xs font-extrabold text-white hover:bg-[#007eb5]"
                  >
                    Open Network Module
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>

                <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {[
                    {
                      id: "network_applications",
                      label: sa.nav.network_applications,
                      count: pendingApps.length,
                      total: (store.applications || []).length,
                      icon: BadgeCheck,
                      alert: pendingApps.length > 0,
                    },
                    {
                      id: "network_updates",
                      label: sa.nav.network_updates,
                      count: pendingUpdates.length,
                      total: (store.updateRequests || []).length,
                      icon: FileCheck2,
                      alert: pendingUpdates.length > 0,
                    },
                    {
                      id: "network_consultations",
                      label: sa.nav.network_consultations,
                      count: pendingNetInquiries.length,
                      total: networkInquiries.length,
                      icon: Inbox,
                      alert: pendingNetInquiries.length > 0,
                    },
                    {
                      id: "network_partners",
                      label: sa.nav.network_partners,
                      count: (store.partners || []).length,
                      total: (store.partners || []).length,
                      icon: Globe2,
                      alert: false,
                    },
                    {
                      id: "network_reviews",
                      label: sa.nav.network_reviews,
                      count: pendingReviewDeletions.length,
                      total: allReviews.length,
                      icon: MessageSquare,
                      alert: pendingReviewDeletions.length > 0,
                    },
                    {
                      id: "network_export",
                      label: sa.nav.network_export,
                      count: (store.partners || []).length,
                      total: (store.partners || []).length,
                      icon: FileSpreadsheet,
                      alert: false,
                    },
                  ].map((item) => {
                    const Icon = item.icon;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setSection(item.id)}
                        className="group flex cursor-pointer items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 text-start transition-all hover:border-sky-400 hover:shadow-sm"
                      >
                        <div className="flex items-center gap-3">
                          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-sky-50 text-[#0d2c7a] group-hover:bg-[#0d2c7a] group-hover:text-white">
                            <Icon className="h-4 w-4" />
                          </span>
                          <div>
                            <p className="text-xs font-extrabold text-ark-900">
                              {item.label}
                            </p>
                            <p className="text-[11px] text-slate-400">
                              {item.total} {sa.overview.totalWord}
                            </p>
                          </div>
                        </div>
                        {item.alert ? (
                          <span className="rounded-full bg-amber-500 px-2 py-0.5 text-[10px] font-extrabold text-white">
                            {item.count}
                          </span>
                        ) : (
                          <ArrowRight className="h-4 w-4 text-slate-300 group-hover:text-[#0d2c7a]" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* ============================================================== */}
          {/*  1. WEBSITE FORMS: PATIENT MEDICAL INQUIRIES                    */}
          {/* ============================================================== */}
          {section === "site_patients" && (
            <div className="space-y-5">
              <div className="flex flex-col justify-between gap-4 rounded-3xl border border-slate-200 bg-white p-5 shadow-xs sm:flex-row sm:items-center sm:p-6">
                <div>
                  <h2 className="text-lg font-extrabold text-ark-900 sm:text-xl">
                    {sa.sitePatients.title}
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed text-slate-500">
                    {sa.sitePatients.sub}
                  </p>
                </div>
                <button
                  type="button"
                  disabled={visibleSitePatients.length === 0}
                  onClick={handleExportSitePatients}
                  className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full bg-emerald-600 px-4 py-2.5 text-xs font-extrabold text-white shadow-sm hover:bg-emerald-500 disabled:opacity-45"
                >
                  <Download className="h-3.5 w-3.5" />
                  {sa.sitePatients.exportBtn}
                </button>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-1.5">
                  {[
                    {
                      id: "all",
                      label: `${pt.common.all} (${sitePatientInquiries.length})`,
                    },
                    {
                      id: "pending_admin",
                      label: `${pt.common.pending} (${pendingSitePatients.length})`,
                    },
                    {
                      id: "approved",
                      label: `${pt.common.approved} (${
                        sitePatientInquiries.filter((i) => i.status === "approved")
                          .length
                      })`,
                    },
                    {
                      id: "rejected",
                      label: `${pt.common.rejected} (${
                        sitePatientInquiries.filter((i) => i.status === "rejected")
                          .length
                      })`,
                    },
                  ].map((f) => (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => setSitePatientStatusFilter(f.id)}
                      className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-bold transition-all ${
                        sitePatientStatusFilter === f.id
                          ? "bg-ark-950 text-white"
                          : "border border-slate-200 bg-white text-slate-600 hover:border-sea-300"
                      }`}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {[
                    { id: "all", label: sa.sitePatients.filterAllSources },
                    { id: "main_site", label: sa.sitePatients.filterContact },
                    { id: "services", label: sa.sitePatients.filterServices },
                  ].map((src) => (
                    <button
                      key={src.id}
                      type="button"
                      onClick={() => setSitePatientSourceFilter(src.id)}
                      className={`cursor-pointer rounded-full px-3 py-1 text-[11px] font-bold transition-all ${
                        sitePatientSourceFilter === src.id
                          ? "bg-sea-600 text-white"
                          : "border border-slate-200 bg-white text-slate-600 hover:border-sea-300"
                      }`}
                    >
                      {src.label}
                    </button>
                  ))}
                </div>
              </div>

              {visibleSitePatients.length === 0 ? (
                <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-12 text-center">
                  <Stethoscope className="mx-auto h-9 w-9 text-slate-300" />
                  <p className="mt-3 text-sm font-extrabold text-ark-900">
                    {sa.sitePatients.emptyTitle}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    {sa.sitePatients.emptySub}
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {visibleSitePatients.map((inq) => {
                    const st = inq.status || "pending_admin";
                    return (
                      <div
                        key={inq.id}
                        className={`rounded-3xl border bg-white p-5 shadow-xs ${
                          st === "pending_admin"
                            ? "border-amber-200"
                            : "border-slate-200"
                        }`}
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-mono text-xs font-extrabold text-sea-700">
                              {inq.id}
                            </span>
                            <span
                              className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider ${
                                st === "approved"
                                  ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                                  : st === "rejected"
                                  ? "border-rose-200 bg-rose-50 text-rose-700"
                                  : "border-amber-200 bg-amber-50 text-amber-800"
                              }`}
                            >
                              {st === "approved"
                                ? pt.common.approved
                                : st === "rejected"
                                ? pt.common.rejected
                                : pt.common.pending}
                            </span>
                            <span className="text-sm font-extrabold text-ark-900">
                              {inq.patientName}
                            </span>
                            <span className="rounded-full bg-sea-50 px-2.5 py-0.5 text-[11px] font-bold text-sea-800">
                              {inq.serviceName || inq.partnerName}
                            </span>
                            <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-[10px] font-bold text-indigo-700">
                              {inq.source === "main_site"
                                ? "arkmed.az Contact Us"
                                : `arkmed.az (${inq.source})`}
                            </span>
                          </div>
                          <span className="text-xs text-slate-400">
                            {formatDateTime(inq.createdAt)}
                          </span>
                        </div>

                        <p className="mt-3 whitespace-pre-wrap rounded-2xl bg-slate-50 px-4 py-3 text-xs text-slate-700 sm:text-sm">
                          {inq.message}
                        </p>

                        {Array.isArray(inq.attachments) &&
                          inq.attachments.length > 0 && (
                            <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
                              <span className="text-[11px] font-bold text-slate-500">
                                Medical files:
                              </span>
                              {inq.attachments.map((att, idx) => (
                                <span
                                  key={idx}
                                  className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-[11px] font-semibold text-ark-900"
                                >
                                  <FileText className="h-3 w-3 text-sea-600" />
                                  {typeof att === "string" ? att : att.name}
                                </span>
                              ))}
                            </div>
                          )}

                        <div className="mt-3 flex flex-wrap gap-4 text-xs text-slate-500">
                          <a
                            href={`mailto:${inq.email}`}
                            className="inline-flex items-center gap-1 font-medium text-sea-700 hover:underline"
                          >
                            <Mail className="h-3.5 w-3.5" />
                            {inq.email}
                          </a>
                          {inq.phone && (
                            <a
                              href={`tel:${inq.phone.replace(/\s+/g, "")}`}
                              className="inline-flex items-center gap-1 font-medium text-slate-700"
                            >
                              <Phone className="h-3.5 w-3.5 text-sea-600" />
                              {inq.phone}
                            </a>
                          )}
                        </div>

                        {st === "pending_admin" ? (
                          <div className="mt-4 flex flex-col gap-2.5 border-t border-slate-100 pt-3.5 sm:flex-row sm:items-center sm:justify-between">
                            <input
                              type="text"
                              value={inquiryNotes[inq.id] || ""}
                              onChange={(e) =>
                                setInquiryNotes((prev) => ({
                                  ...prev,
                                  [inq.id]: e.target.value,
                                }))
                              }
                              placeholder={ad.adminNoteOptPh}
                              className="w-full flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs outline-none focus:border-sea-400 focus:bg-white"
                            />
                            <div className="flex flex-wrap items-center gap-2">
                              <button
                                type="button"
                                disabled={inquiryBusyId === inq.id}
                                onClick={() => handleApproveInquiry(inq.id)}
                                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-emerald-600 px-4 py-2 text-xs font-extrabold text-white shadow-sm hover:bg-emerald-500 disabled:opacity-50"
                              >
                                <CheckCircle2 className="h-3.5 w-3.5" />
                                {sa.sitePatients.approveBtn}
                              </button>
                              <button
                                type="button"
                                disabled={inquiryBusyId === inq.id}
                                onClick={() => handleRejectInquiry(inq.id)}
                                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-rose-200 bg-rose-50 px-4 py-2 text-xs font-bold text-rose-600 hover:bg-rose-100 disabled:opacity-50"
                              >
                                <XCircle className="h-3.5 w-3.5" />
                                {sa.sitePatients.rejectBtn}
                              </button>
                            </div>
                          </div>
                        ) : (
                          inq.adminNote && (
                            <p className="mt-3 rounded-xl bg-slate-50 px-3.5 py-2 text-xs text-slate-600">
                              <strong>Admin note:</strong> {inq.adminNote}
                            </p>
                          )
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* ============================================================== */}
          {/*  2-5. WEBSITE FORMS: RFQ / SUPPLIERS / CONSULTING / FAQ         */}
          {/* ============================================================== */}
          {section === "site_rfq" && (
            <SiteSubmissionsDesk
              category="procurement_rfq"
              title={sa.sections.procurement_rfq.title}
              subtitle={sa.sections.procurement_rfq.sub}
              emptySubtitle={sa.sections.procurement_rfq.emptySub}
              submissions={siteSubmissions}
              sa={sa}
              onToast={showToast}
            />
          )}

          {section === "site_suppliers" && (
            <SiteSubmissionsDesk
              category="procurement_supplier"
              title={sa.sections.procurement_supplier.title}
              subtitle={sa.sections.procurement_supplier.sub}
              emptySubtitle={sa.sections.procurement_supplier.emptySub}
              submissions={siteSubmissions}
              sa={sa}
              onToast={showToast}
            />
          )}

          {section === "site_consulting" && (
            <SiteSubmissionsDesk
              category="consulting_marketing"
              title={sa.sections.consulting_marketing.title}
              subtitle={sa.sections.consulting_marketing.sub}
              emptySubtitle={sa.sections.consulting_marketing.emptySub}
              submissions={siteSubmissions}
              sa={sa}
              onToast={showToast}
            />
          )}

          {section === "site_faq" && (
            <SiteSubmissionsDesk
              category="faq_question"
              title={sa.sections.faq_question.title}
              subtitle={sa.sections.faq_question.sub}
              emptySubtitle={sa.sections.faq_question.emptySub}
              submissions={siteSubmissions}
              sa={sa}
              onToast={showToast}
            />
          )}

          {/* ============================================================== */}
          {/*  ARKMED NETWORK MODULE: PARTNER APPLICATIONS                    */}
          {/* ============================================================== */}
          {section === "network_applications" && (
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-1.5">
                  {[
                    {
                      id: "pending",
                      label: `${pt.common.pending} (${pendingApps.length})`,
                    },
                    {
                      id: "info_requested",
                      label: `Info Requested (${infoRequestedApps.length})`,
                    },
                    {
                      id: "approved",
                      label: `${pt.common.approved} (${approvedApps.length})`,
                    },
                    {
                      id: "rejected",
                      label: `${pt.common.rejected} (${rejectedApps.length})`,
                    },
                    {
                      id: "all",
                      label: `${pt.common.all} (${(store.applications || []).length})`,
                    },
                  ].map((f) => (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => setAppStatusFilter(f.id)}
                      className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-bold transition-all ${
                        appStatusFilter === f.id
                          ? "bg-[#0d2c7a] text-white"
                          : "border border-slate-200 bg-white text-slate-600 hover:border-sky-300"
                      }`}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>

                <p className="text-xs text-slate-500">
                  Approving publishes instantly to{" "}
                  <Link
                    href="/concierge"
                    className="font-bold text-emerald-700 hover:underline"
                  >
                    /concierge
                  </Link>{" "}
                  (ArkMed Concierge) and activates the Partner Portal login.
                </p>
              </div>

              <div className="mt-5 space-y-4">
                {visibleApps.length === 0 ? (
                  <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-12 text-center">
                    <CheckCircle2 className="mx-auto h-10 w-10 text-sea-400" />
                    <h3 className="mt-3 text-base font-extrabold text-ark-900">
                      No applications in this queue
                    </h3>
                    <p className="mt-1 text-xs text-slate-500">
                      New applications from{" "}
                      <Link
                        href="/network"
                        className="font-bold text-sea-600 hover:underline"
                      >
                        ArkMed Network
                      </Link>{" "}
                      will appear here automatically.
                    </p>
                  </div>
                ) : (
                  <AnimatePresence mode="popLayout">
                    {visibleApps.map((app) => (
                      <ApplicationReviewCard
                        key={app.id}
                        app={app}
                        lang={lang}
                        pt={pt}
                        ntTypes={ntTypes}
                        onApproved={handleApprove}
                        onRequestInfo={handleRequestInfo}
                        onRejected={handleReject}
                        onRestored={handleRestore}
                        onSaveCommercial={handleSaveAppCommercial}
                      />
                    ))}
                  </AnimatePresence>
                )}
              </div>
            </div>
          )}

          {/* ============================================================== */}
          {/*  ARKMED NETWORK MODULE: PROFILE UPDATE REQUESTS                 */}
          {/* ============================================================== */}
          {section === "network_updates" && (
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-1.5">
                  {[
                    {
                      id: "pending",
                      label: `${pt.common.pending} (${pendingUpdates.length})`,
                    },
                    {
                      id: "approved",
                      label: `${pt.common.approved} (${approvedUpdates.length})`,
                    },
                    {
                      id: "rejected",
                      label: `${pt.common.rejected} (${rejectedUpdates.length})`,
                    },
                    {
                      id: "all",
                      label: `${pt.common.all} (${(store.updateRequests || []).length})`,
                    },
                  ].map((f) => (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => setUpdateStatusFilter(f.id)}
                      className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-bold transition-all ${
                        updateStatusFilter === f.id
                          ? "bg-[#0d2c7a] text-white"
                          : "border border-slate-200 bg-white text-slate-600 hover:border-sky-300"
                      }`}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>
                <p className="text-xs text-slate-500">
                  Every edit submitted by partners in{" "}
                  <Link
                    href="/partner"
                    className="font-bold text-sea-600 hover:underline"
                  >
                    /partner
                  </Link>{" "}
                  requires Super Admin approval before going live.
                </p>
              </div>

              <div className="mt-5 space-y-4">
                {visibleUpdates.length === 0 ? (
                  <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-12 text-center">
                    <FileCheck2 className="mx-auto h-10 w-10 text-sea-400" />
                    <h3 className="mt-3 text-base font-extrabold text-ark-900">
                      No profile update requests in this view
                    </h3>
                  </div>
                ) : (
                  <AnimatePresence mode="popLayout">
                    {visibleUpdates.map((req) => (
                      <ProfileUpdateRequestCard
                        key={req.id}
                        req={req}
                        pt={pt}
                        ntTypes={ntTypes}
                        onApprove={handleApproveProfileUpdate}
                        onReject={handleRejectProfileUpdate}
                      />
                    ))}
                  </AnimatePresence>
                )}
              </div>
            </div>
          )}

          {/* ============================================================== */}
          {/*  ARKMED NETWORK MODULE: NETWORK CONSULTATIONS GATE              */}
          {/* ============================================================== */}
          {section === "network_consultations" && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-1.5">
                  {[
                    {
                      id: "all",
                      label: `${pt.common.all} (${networkInquiries.length})`,
                    },
                    {
                      id: "pending_admin",
                      label: `${pt.common.pending} (${pendingNetInquiries.length})`,
                    },
                    {
                      id: "approved",
                      label: `${pt.common.approved} (${approvedNetInquiries.length})`,
                    },
                    {
                      id: "rejected",
                      label: `${pt.common.rejected} (${rejectedNetInquiries.length})`,
                    },
                  ].map((f) => (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => setNetInquiryStatusFilter(f.id)}
                      className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-bold transition-all ${
                        netInquiryStatusFilter === f.id
                          ? "bg-[#0d2c7a] text-white"
                          : "border border-slate-200 bg-white text-slate-600 hover:border-sky-300"
                      }`}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>
                <p className="text-xs text-slate-500">
                  {ad.inquiriesWorkflowHint}
                </p>
              </div>

              {visibleNetInquiries.length === 0 ? (
                <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-12 text-center">
                  <Inbox className="mx-auto h-9 w-9 text-slate-300" />
                  <p className="mt-3 text-sm font-bold text-ark-900">
                    {ad.noInquiriesInFilter}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    {ad.inquiriesWorkflowHint}
                  </p>
                </div>
              ) : (
                visibleNetInquiries.map((inq) => {
                  const st = inq.status || "pending_admin";
                  return (
                    <div
                      key={inq.id}
                      className={`rounded-3xl border bg-white p-5 shadow-xs ${
                        st === "pending_admin"
                          ? "border-amber-200"
                          : "border-slate-200"
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-mono text-xs font-bold text-sea-600">
                            {inq.id}
                          </span>
                          <span
                            className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider ${
                              st === "approved"
                                ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                                : st === "rejected"
                                ? "border-rose-200 bg-rose-50 text-rose-700"
                                : "border-amber-200 bg-amber-50 text-amber-800"
                            }`}
                          >
                            {st === "approved" && (
                              <CheckCircle2 className="h-3 w-3" />
                            )}
                            {st === "rejected" && (
                              <XCircle className="h-3 w-3" />
                            )}
                            {st === "pending_admin" && (
                              <Clock className="h-3 w-3" />
                            )}
                            {st === "approved"
                              ? ad.inquiryApproved
                              : st === "rejected"
                              ? ad.inquiryRejected
                              : ad.inquiryPendingAdmin}
                          </span>
                          <span className="text-sm font-extrabold text-ark-900">
                            {inq.patientName}
                          </span>
                          <span className="text-xs text-slate-400">→</span>
                          <span className="text-xs font-bold text-ark-800">
                            {inq.partnerName}
                          </span>
                        </div>
                        <span className="text-xs text-slate-400">
                          {formatDate(inq.createdAt)}
                        </span>
                      </div>

                      <p className="mt-2.5 rounded-2xl bg-slate-50 px-4 py-3 text-xs text-slate-700 sm:text-sm">
                        {inq.message}
                      </p>

                      <div className="mt-3 flex flex-wrap gap-4 text-xs text-slate-500">
                        <span className="inline-flex items-center gap-1">
                          <Mail className="h-3.5 w-3.5 text-sea-600" />
                          {inq.email}
                        </span>
                        {inq.phone && (
                          <span className="inline-flex items-center gap-1">
                            <Phone className="h-3.5 w-3.5 text-sea-600" />
                            {inq.phone}
                          </span>
                        )}
                      </div>

                      {st === "pending_admin" ? (
                        <div className="mt-4 flex flex-col gap-2.5 border-t border-slate-100 pt-3.5 sm:flex-row sm:items-center sm:justify-between">
                          <input
                            type="text"
                            value={inquiryNotes[inq.id] || ""}
                            onChange={(e) =>
                              setInquiryNotes((prev) => ({
                                ...prev,
                                [inq.id]: e.target.value,
                              }))
                            }
                            placeholder={ad.adminNoteOptPh}
                            className="w-full flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs outline-none focus:border-sea-400 focus:bg-white"
                          />
                          <div className="flex flex-wrap items-center gap-2">
                            <button
                              type="button"
                              disabled={inquiryBusyId === inq.id}
                              onClick={() => handleApproveInquiry(inq.id)}
                              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-emerald-600 px-4 py-2 text-xs font-extrabold text-white shadow-sm hover:bg-emerald-500 disabled:opacity-50"
                            >
                              <CheckCircle2 className="h-3.5 w-3.5" />
                              {ad.approveForwardBtn}
                            </button>
                            <button
                              type="button"
                              disabled={inquiryBusyId === inq.id}
                              onClick={() => handleRejectInquiry(inq.id)}
                              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-rose-200 bg-rose-50 px-4 py-2 text-xs font-bold text-rose-600 hover:bg-rose-100 disabled:opacity-50"
                            >
                              <XCircle className="h-3.5 w-3.5" />
                              {ad.rejectInquiryBtn}
                            </button>
                          </div>
                        </div>
                      ) : (
                        inq.adminNote && (
                          <p className="mt-3 rounded-xl bg-slate-50 px-3.5 py-2 text-xs text-slate-600">
                            <strong>Admin note:</strong> {inq.adminNote}
                          </p>
                        )
                      )}
                    </div>
                  );
                })
              )}
            </div>
          )}

          {/* ============================================================== */}
          {/*  ARKMED NETWORK MODULE: PUBLISHED PARTNERS                      */}
          {/* ============================================================== */}
          {section === "network_partners" && (
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="relative w-full max-w-md flex-1">
                  <Search className="pointer-events-none absolute start-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    value={partnerSearch}
                    onChange={(e) => setPartnerSearch(e.target.value)}
                    placeholder={ad.searchPartnersPh}
                    className="w-full rounded-full border border-slate-200 bg-white py-2.5 pe-4 ps-10 text-xs outline-none focus:border-sea-400"
                  />
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={handleExportDoctorsXlsx}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-sea-300 bg-sea-50 px-4 py-2 text-xs font-bold text-sea-800 hover:bg-sea-100"
                  >
                    <FileSpreadsheet className="h-3.5 w-3.5" />
                    {ad.exportDoctors}
                  </button>
                  <button
                    type="button"
                    onClick={handleExportWorkbookXlsx}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-emerald-600 px-4 py-2 text-xs font-extrabold text-white shadow-sm hover:bg-emerald-500"
                  >
                    <Download className="h-3.5 w-3.5" />
                    {ad.exportAll}
                  </button>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-indigo-200/80 bg-indigo-50/50 px-4 py-3 text-xs">
                <div className="flex flex-wrap items-center gap-2 text-indigo-950">
                  <KeyRound className="h-4 w-4 text-indigo-600" />
                  <span>
                    <strong>Partner Portal Access:</strong> Approved partners
                    sign in at{" "}
                    <Link
                      href="/partner"
                      className="font-bold text-indigo-700 underline"
                    >
                      /partner
                    </Link>{" "}
                    (demo password{" "}
                    <code className="rounded bg-white px-1.5 py-0.5 font-mono font-bold text-indigo-900">
                      partner2026
                    </code>
                    ).
                  </span>
                </div>
                <Link
                  href="/network/agreement"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-bold text-indigo-700 hover:underline"
                >
                  <FileText className="h-3.5 w-3.5" />
                  Sample Agreement
                </Link>
              </div>

              <div className="mt-5 grid gap-4 md:grid-cols-2">
                {filteredPartners.map((p) => {
                  const { avg, count } = getPartnerRating(p);
                  const meta = TYPE_STYLES[p.type] || TYPE_STYLES.doctor;
                  return (
                    <div
                      key={p.id}
                      className={`flex flex-col justify-between rounded-3xl border bg-white p-5 shadow-xs ${
                        p.active === false
                          ? "border-slate-200 opacity-65"
                          : "border-slate-200/90"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-center gap-3.5">
                          {p.avatar ? (
                            /* eslint-disable-next-line @next/next/no-img-element */
                            <img
                              src={p.avatar}
                              alt={p.name}
                              className="h-12 w-12 rounded-2xl border border-slate-200 object-cover"
                            />
                          ) : (
                            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-ark-900 text-sm font-extrabold text-white">
                              {getInitials(p.name)}
                            </div>
                          )}
                          <div>
                            <div className="flex flex-wrap items-center gap-1.5">
                              <span
                                className={`rounded-full border px-2 py-0.5 text-[10px] font-bold ${meta.cls}`}
                              >
                                {meta.label}
                              </span>
                              <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-600">
                                {p.verifiedBadge}
                              </span>
                            </div>
                            <h3 className="mt-1 text-sm font-extrabold text-ark-900">
                              {p.name}
                            </h3>
                            <p className="text-xs text-slate-500">
                              {getCountryFlag(p.country)} {p.city}, {p.country}{" "}
                              · {p.specialty}
                            </p>
                            <Link
                              href={`/concierge/${p.slug}`}
                              className="mt-1 inline-flex items-center gap-1 font-mono text-[10px] font-bold text-sea-600 hover:underline"
                            >
                              <Link2 className="h-3 w-3" />
                              /concierge/{p.slug}
                            </Link>
                          </div>
                        </div>

                        <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-1 text-xs font-bold text-amber-700">
                          <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                          {avg.toFixed(1)} ({count})
                        </span>
                      </div>

                      <PartnerCommercialEditor
                        partner={p}
                        pt={pt}
                        onSaved={handleUpdatePartnerCommercial}
                      />

                      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3.5">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => {
                              togglePartnerFeatured(p.id);
                              showToast(
                                p.featured
                                  ? `Removed ${p.name} from Featured.`
                                  : `${p.name} is now Featured!`
                              );
                            }}
                            className={`inline-flex cursor-pointer items-center gap-1 rounded-full border px-3 py-1.5 text-[11px] font-bold transition-colors ${
                              p.featured
                                ? "border-sea-300 bg-sea-50 text-sea-700"
                                : "border-slate-200 bg-white text-slate-500 hover:border-sea-300"
                            }`}
                          >
                            <Sparkles className="h-3 w-3" />
                            {p.featured ? ad.featuredOnMain : ad.featureBtn}
                          </button>

                          <button
                            type="button"
                            onClick={() => {
                              togglePartnerActive(p.id);
                              showToast(
                                p.active === false
                                  ? `${p.name} is now visible.`
                                  : `${p.name} paused from public view.`
                              );
                            }}
                            className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-[11px] font-bold text-slate-600 hover:border-ark-300"
                          >
                            {p.active === false ? (
                              <>
                                <Eye className="h-3 w-3" />
                                {ad.unhideBtn}
                              </>
                            ) : (
                              <>
                                <EyeOff className="h-3 w-3" />
                                {ad.pauseBtn}
                              </>
                            )}
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => {
                            deletePartner(p.id);
                            showToast(`Archived ${p.name} from public view.`);
                          }}
                          className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-rose-200 bg-rose-50 px-3 py-1.5 text-[11px] font-bold text-rose-600 hover:bg-rose-100"
                        >
                          <Trash2 className="h-3 w-3" />
                          {ad.removeBtn}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* ============================================================== */}
          {/*  ARKMED NETWORK MODULE: REVIEWS & DELETION QUEUE                */}
          {/* ============================================================== */}
          {section === "network_reviews" && (
            <div className="space-y-8">
              <div className="rounded-3xl border border-amber-200/90 bg-gradient-to-br from-amber-50/60 via-white to-white p-5 shadow-xs sm:p-6">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="flex items-center gap-2 text-sm font-extrabold text-ark-900">
                      <Trash2 className="h-4 w-4 text-amber-600" />
                      {ad.reviewDeletionQueueTitle}
                      {pendingReviewDeletions.length > 0 && (
                        <span className="rounded-full bg-amber-500 px-2 py-0.5 text-[10px] font-extrabold text-white">
                          {pendingReviewDeletions.length} {pt.common.pending}
                        </span>
                      )}
                    </h3>
                    <p className="mt-1 text-xs text-slate-500">
                      {ad.reviewDeletionQueueSub}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {[
                      {
                        id: "pending",
                        label: `${pt.common.pending} (${pendingReviewDeletions.length})`,
                      },
                      {
                        id: "approved",
                        label: `${pt.common.approved} (${approvedReviewDeletions.length})`,
                      },
                      {
                        id: "rejected",
                        label: `${pt.common.rejected} (${rejectedReviewDeletions.length})`,
                      },
                      {
                        id: "all",
                        label: `${pt.common.all} (${(store.reviewDeletionRequests || []).length})`,
                      },
                    ].map((f) => (
                      <button
                        key={f.id}
                        type="button"
                        onClick={() => setDeletionStatusFilter(f.id)}
                        className={`cursor-pointer rounded-full px-3 py-1 text-[11px] font-bold transition-all ${
                          deletionStatusFilter === f.id
                            ? "bg-ark-950 text-white"
                            : "border border-slate-200 bg-white text-slate-600 hover:border-sea-300"
                        }`}
                      >
                        {f.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mt-4 space-y-3">
                  {visibleReviewDeletions.length === 0 ? (
                    <p className="rounded-2xl border border-dashed border-slate-200 bg-white py-8 text-center text-xs text-slate-400">
                      {ad.noDeletionRequests}
                    </p>
                  ) : (
                    visibleReviewDeletions.map((req) => (
                      <div
                        key={req.id}
                        className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex flex-wrap items-center gap-2 text-xs">
                            <span className="font-mono font-bold text-slate-400">
                              {req.id}
                            </span>
                            <span
                              className={`rounded-full border px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider ${
                                req.status === "approved"
                                  ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                                  : req.status === "rejected"
                                  ? "border-rose-200 bg-rose-50 text-rose-700"
                                  : "border-amber-200 bg-amber-50 text-amber-800"
                              }`}
                            >
                              {pt.common[req.status] || req.status}
                            </span>
                            <span className="font-extrabold text-ark-900">
                              {req.partnerName}
                            </span>
                          </div>
                          <span className="text-[11px] text-slate-400">
                            {formatDate(req.submittedAt)}
                          </span>
                        </div>

                        <div className="mt-3 rounded-xl border border-slate-100 bg-slate-50/80 p-3.5 text-xs">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-bold text-ark-900">
                              {req.reviewAuthor}
                            </span>
                            <span className="rounded-full bg-amber-50 px-2 py-0.5 font-bold text-amber-700">
                              ★ {req.reviewRating}.0
                            </span>
                            {req.reviewProcedure && (
                              <span className="font-semibold text-sea-700">
                                {req.reviewProcedure}
                              </span>
                            )}
                          </div>
                          <p className="mt-1.5 text-slate-600">
                            “{req.reviewComment}”
                          </p>
                        </div>

                        {req.reason && (
                          <p className="mt-2.5 rounded-xl bg-amber-50/70 px-3 py-2 text-xs text-amber-950">
                            <strong>{ad.partnerReasonLabel}</strong>{" "}
                            {req.reason}
                          </p>
                        )}

                        {req.status === "pending" ? (
                          <div className="mt-3.5 flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
                            <input
                              type="text"
                              value={deletionNotes[req.id] || ""}
                              onChange={(e) =>
                                setDeletionNotes((prev) => ({
                                  ...prev,
                                  [req.id]: e.target.value,
                                }))
                              }
                              placeholder={ad.adminNoteOptPh}
                              className="w-full flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs outline-none focus:border-sea-400 focus:bg-white"
                            />
                            <div className="flex flex-wrap items-center gap-2">
                              <button
                                type="button"
                                disabled={deletionBusyId === req.id}
                                onClick={() =>
                                  handleApproveReviewDeletion(req.id)
                                }
                                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-rose-600 px-4 py-2 text-xs font-extrabold text-white shadow-sm hover:bg-rose-500 disabled:opacity-50"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                                {ad.approveDeleteReviewBtn}
                              </button>
                              <button
                                type="button"
                                disabled={deletionBusyId === req.id}
                                onClick={() =>
                                  handleRejectReviewDeletion(req.id)
                                }
                                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-bold text-slate-700 hover:bg-slate-100 disabled:opacity-50"
                              >
                                <XCircle className="h-3.5 w-3.5" />
                                {ad.rejectKeepReviewBtn}
                              </button>
                            </div>
                          </div>
                        ) : (
                          req.adminNote && (
                            <p className="mt-2.5 rounded-xl bg-slate-50 px-3 py-2 text-xs text-slate-600">
                              <strong>Admin note:</strong> {req.adminNote}
                            </p>
                          )
                        )}
                      </div>
                    ))
                  )}
                </div>
              </div>

              <div className="space-y-3">
                <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                  {ad.allPublishedReviewsTitle} ({allReviews.length})
                </h3>
                {allReviews.length === 0 ? (
                  <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-12 text-center text-xs text-slate-500">
                    No patient reviews submitted yet.
                  </div>
                ) : (
                  allReviews.map((r) => (
                    <div
                      key={r.id}
                      className="flex flex-col justify-between gap-4 rounded-3xl border border-slate-200 bg-white p-5 sm:flex-row sm:items-center"
                    >
                      <div>
                        <div className="flex flex-wrap items-center gap-2 text-xs">
                          <span className="font-extrabold text-ark-900">
                            {r.author}
                          </span>
                          <span className="text-slate-400">on</span>
                          <span className="font-bold text-sea-700">
                            {r.partnerName}
                          </span>
                          <span className="rounded-full bg-amber-50 px-2 py-0.5 font-bold text-amber-700">
                            ★ {r.rating}.0
                          </span>
                          <span className="text-slate-400">· {r.date}</span>
                          {pendingDeletionReviewIds.has(r.id) && (
                            <span className="rounded-full border border-amber-200 bg-amber-50 px-2 py-0.5 text-[10px] font-extrabold text-amber-800">
                              {ad.deletionRequestedTag}
                            </span>
                          )}
                        </div>
                        <p className="mt-1.5 text-xs text-slate-600 sm:text-sm">
                          “{r.comment}”
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => {
                          deletePartnerReview(r.partnerId, r.id);
                          showToast("Review removed.");
                        }}
                        className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-full border border-rose-200 bg-rose-50 px-3.5 py-1.5 text-xs font-bold text-rose-600 hover:bg-rose-100"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        Delete
                      </button>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {/* ============================================================== */}
          {/*  ARKMED NETWORK MODULE: CATEGORIZE & EXCEL EXPORT               */}
          {/* ============================================================== */}
          {section === "network_export" && (
            <div className="space-y-6">
              <div className="grid gap-4 md:grid-cols-3">
                <div className="flex flex-col justify-between rounded-3xl border border-emerald-200 bg-gradient-to-br from-emerald-50 via-white to-white p-6 shadow-xs">
                  <div>
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-emerald-600 text-white shadow-sm">
                      <FileSpreadsheet className="h-5 w-5" />
                    </span>
                    <h3 className="mt-3 text-base font-extrabold text-ark-900">
                      Categorized Network Workbook (.xlsx)
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">
                      Multi-sheet workbook separated into Doctors, Clinics,
                      Hospitals, Filtered Selection, and Summary Breakdown.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleExportWorkbookXlsx}
                    className="mt-5 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-extrabold text-white shadow-md hover:bg-emerald-500"
                  >
                    <Download className="h-4 w-4" />
                    Download Network .xlsx
                  </button>
                </div>

                <div className="flex flex-col justify-between rounded-3xl border border-sky-200 bg-gradient-to-br from-sky-50 via-white to-white p-6 shadow-xs">
                  <div>
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-[#0d2c7a] text-sky-200 shadow-sm">
                      <BarChart3 className="h-5 w-5" />
                    </span>
                    <h3 className="mt-3 text-base font-extrabold text-ark-900">
                      Master All-Forms Export (.xlsx)
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">
                      Exports all ArkMED website forms (Patients, RFQ,
                      Suppliers, Consulting, FAQ) plus Network Consultations &
                      Partners in one workbook.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleExportMasterAllForms}
                    className="mt-5 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#0d2c7a] px-4 py-2.5 text-xs font-extrabold text-white hover:bg-[#007eb5]"
                  >
                    <Download className="h-4 w-4" />
                    Export All Forms .xlsx
                  </button>
                </div>

                <div className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-6 shadow-xs">
                  <div>
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-sea-100 text-sea-700">
                      <Hospital className="h-5 w-5" />
                    </span>
                    <h3 className="mt-3 text-base font-extrabold text-ark-900">
                      Targeted Exports (Doctors / CSV)
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">
                      Export Doctors only, Clinics &amp; Hospitals, Filtered
                      CSV, or all incoming Partner Applications.
                    </p>
                  </div>
                  <div className="mt-5 flex flex-col gap-2">
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={handleExportDoctorsXlsx}
                        className="cursor-pointer rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-2 text-[11px] font-bold text-ark-900 hover:border-sea-300"
                      >
                        Doctors (.xlsx)
                      </button>
                      <button
                        type="button"
                        onClick={handleExportFacilitiesXlsx}
                        className="cursor-pointer rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-2 text-[11px] font-bold text-ark-900 hover:border-sea-300"
                      >
                        Facilities (.xlsx)
                      </button>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={handleExportFilteredCsv}
                        className="cursor-pointer rounded-xl border border-slate-200 bg-white px-2.5 py-2 text-[11px] font-bold text-slate-700 hover:border-sea-300"
                      >
                        Filtered (.csv)
                      </button>
                      <button
                        type="button"
                        onClick={handleExportApplicationsXlsx}
                        className="cursor-pointer rounded-xl border border-slate-200 bg-white px-2.5 py-2 text-[11px] font-bold text-slate-700 hover:border-sea-300"
                      >
                        Applications (.xlsx)
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-xs">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
                  <div className="flex items-center gap-2">
                    <Filter className="h-4 w-4 text-sea-600" />
                    <h3 className="text-sm font-extrabold text-ark-900">
                      Categorize &amp; Filter Approved Partners
                    </h3>
                    <span className="rounded-full bg-sea-50 px-2.5 py-0.5 text-xs font-extrabold text-sea-700">
                      {categorizedExportPartners.length} matching
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <select
                      value={exportTypeFilter}
                      onChange={(e) => setExportTypeFilter(e.target.value)}
                      className="cursor-pointer rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-bold text-ark-900 outline-none"
                    >
                      <option value="all">Category: All Types</option>
                      <option value="doctor">Doctors Only</option>
                      <option value="clinic">Clinics Only</option>
                      <option value="hospital">Hospitals Only</option>
                      <option value="supply_company">
                        Medical Supply Companies Only
                      </option>
                    </select>
                    <select
                      value={exportSpecialtyFilter}
                      onChange={(e) => setExportSpecialtyFilter(e.target.value)}
                      className="cursor-pointer rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-bold text-ark-900 outline-none"
                    >
                      <option value="all">All Specialties</option>
                      {exportSpecialties.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                    <select
                      value={exportCountryFilter}
                      onChange={(e) => setExportCountryFilter(e.target.value)}
                      className="cursor-pointer rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-bold text-ark-900 outline-none"
                    >
                      <option value="all">All Countries</option>
                      {exportCountries.map((c) => (
                        <option key={c} value={c}>
                          {getCountryFlag(c)} {c}
                        </option>
                      ))}
                    </select>
                    <select
                      value={exportTierFilter}
                      onChange={(e) => setExportTierFilter(e.target.value)}
                      className="cursor-pointer rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-bold text-ark-900 outline-none"
                    >
                      <option value="all">All Statuses</option>
                      <option value="active">Active Only</option>
                      <option value="featured">Featured Only</option>
                    </select>
                  </div>
                </div>

                <div className="mt-4 overflow-x-auto">
                  <table className="w-full min-w-[760px] text-left text-xs">
                    <thead>
                      <tr className="border-b border-slate-200 text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
                        <th className="py-2.5 pr-3">Category</th>
                        <th className="py-2.5 pr-3">Name &amp; Handle</th>
                        <th className="py-2.5 pr-3">Specialty</th>
                        <th className="py-2.5 pr-3">Location</th>
                        <th className="py-2.5 pr-3">Contact</th>
                        <th className="py-2.5 text-right">Rating</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {categorizedExportPartners.map((p) => {
                        const meta = TYPE_STYLES[p.type] || TYPE_STYLES.doctor;
                        const { avg, count } = getPartnerRating(p);
                        return (
                          <tr key={p.id} className="hover:bg-slate-50/80">
                            <td className="py-3 pr-3">
                              <span
                                className={`inline-block rounded-full border px-2.5 py-0.5 text-[10px] font-bold ${meta.cls}`}
                              >
                                {meta.label}
                              </span>
                            </td>
                            <td className="py-3 pr-3">
                              <p className="font-bold text-ark-900">{p.name}</p>
                              <Link
                                href={`/concierge/${p.slug}`}
                                className="font-mono text-[10px] font-semibold text-sea-600 hover:underline"
                              >
                                /concierge/{p.slug}
                              </Link>
                            </td>
                            <td className="py-3 pr-3 font-medium text-slate-700">
                              {p.specialty}
                            </td>
                            <td className="py-3 pr-3 text-slate-600">
                              {getCountryFlag(p.country)} {p.city}, {p.country}
                            </td>
                            <td className="py-3 pr-3 text-slate-600">
                              <p>{p.email}</p>
                              <p className="text-[11px] text-slate-400">
                                {p.phone}
                              </p>
                            </td>
                            <td className="py-3 text-right font-bold text-ark-900">
                              ★ {avg.toFixed(1)} ({count})
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* ============================================================== */}
          {/*  SYSTEM & ACCOUNTS: USERS, PARTNER LOGINS & AUDIT TRAIL         */}
          {/* ============================================================== */}
          {section === "system_users" && (
            <div className="space-y-6">
              <div className="flex flex-col justify-between gap-4 rounded-3xl border border-emerald-200 bg-gradient-to-br from-emerald-50/70 via-white to-sea-50/40 p-6 sm:flex-row sm:items-center">
                <div className="max-w-2xl">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-emerald-800">
                    <Database className="h-3.5 w-3.5" />
                    {ad.persistenceBadge}
                  </span>
                  <h2 className="mt-2.5 text-lg font-extrabold text-ark-900">
                    {ad.usersSectionTitle}
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">
                    {ad.usersSectionSub}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={handleExportCustomersXlsx}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-emerald-600 px-4 py-2 text-xs font-extrabold text-white shadow-sm hover:bg-emerald-500"
                  >
                    <FileSpreadsheet className="h-3.5 w-3.5" />
                    {ad.exportCustomersBtn}
                  </button>
                  <button
                    type="button"
                    onClick={handleExportAuthLogsXlsx}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-bold text-ark-900 hover:border-sea-300"
                  >
                    <Download className="h-3.5 w-3.5 text-sea-600" />
                    {ad.exportAuthLogsBtn}
                  </button>
                </div>
              </div>

              {/* Customers Table */}
              <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xs">
                <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
                  <h3 className="flex items-center gap-2 text-sm font-extrabold text-ark-900">
                    <Users className="h-4 w-4 text-sea-600" />
                    {ad.registeredCustomersTitle}
                    <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-bold text-slate-600">
                      {(store.customers || []).length}
                    </span>
                  </h3>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[700px] text-left text-xs">
                    <thead className="border-b border-slate-100 bg-slate-50/70 text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
                      <tr>
                        <th className="px-5 py-3">{ad.colUser}</th>
                        <th className="px-4 py-3">{ad.colEmail}</th>
                        <th className="px-4 py-3">{ad.colPhoneLocation}</th>
                        <th className="px-4 py-3">{ad.colPoints}</th>
                        <th className="px-4 py-3">{ad.colLogins}</th>
                        <th className="px-4 py-3">{ad.colRegistered}</th>
                        <th className="px-5 py-3">{ad.colLastLogin}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {(store.customers || []).map((c) => (
                        <tr key={c.id} className="hover:bg-slate-50/70">
                          <td className="px-5 py-3">
                            <p className="font-bold text-ark-900">{c.name}</p>
                            <p className="font-mono text-[10px] text-slate-400">
                              {c.id}
                            </p>
                          </td>
                          <td className="px-4 py-3 font-mono text-[11px] font-semibold text-sea-800">
                            {c.email}
                          </td>
                          <td className="px-4 py-3 text-slate-600">
                            <p>{c.phone || "—"}</p>
                            <p className="text-[11px] text-slate-400">
                              {getCountryFlag(c.country)} {c.city}, {c.country}
                            </p>
                          </td>
                          <td className="px-4 py-3 font-extrabold text-amber-700">
                            {c.points} pts
                          </td>
                          <td className="px-4 py-3 font-bold text-ark-900">
                            {c.loginCount || 0}
                          </td>
                          <td className="px-4 py-3 text-slate-500">
                            {formatDate(c.createdAt)}
                          </td>
                          <td className="px-5 py-3 text-slate-600">
                            {formatDateTime(c.lastLoginAt)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Partner Accounts Table */}
              <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xs">
                <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
                  <h3 className="flex items-center gap-2 text-sm font-extrabold text-ark-900">
                    <KeyRound className="h-4 w-4 text-indigo-600" />
                    {ad.partnerLoginsTitle}
                    <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-bold text-slate-600">
                      {(store.partnerAccounts || []).length}
                    </span>
                  </h3>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[680px] text-left text-xs">
                    <thead className="border-b border-slate-100 bg-slate-50/70 text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
                      <tr>
                        <th className="px-5 py-3">{ad.colUser}</th>
                        <th className="px-4 py-3">{ad.colEmail}</th>
                        <th className="px-4 py-3">{ad.colStatus}</th>
                        <th className="px-4 py-3">{ad.colLogins}</th>
                        <th className="px-4 py-3">{ad.colRegistered}</th>
                        <th className="px-5 py-3">{ad.colLastLogin}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {(store.partnerAccounts || []).map((acc) => (
                        <tr key={acc.id} className="hover:bg-slate-50/70">
                          <td className="px-5 py-3">
                            <p className="font-bold text-ark-900">
                              {acc.partnerName}
                            </p>
                            {acc.partnerSlug && (
                              <Link
                                href={`/concierge/${acc.partnerSlug}`}
                                className="font-mono text-[10px] font-semibold text-sea-600 hover:underline"
                              >
                                /concierge/{acc.partnerSlug}
                              </Link>
                            )}
                          </td>
                          <td className="px-4 py-3 font-mono text-[11px] font-semibold text-indigo-800">
                            {acc.email}
                          </td>
                          <td className="px-4 py-3">
                            <span
                              className={`inline-flex rounded-full border px-2.5 py-0.5 text-[10px] font-bold ${
                                acc.archivedAt
                                  ? "border-amber-200 bg-amber-50 text-amber-800"
                                  : acc.partnerActive
                                  ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                                  : "border-slate-200 bg-slate-100 text-slate-600"
                              }`}
                            >
                              {acc.archivedAt
                                ? ad.statusArchived
                                : ad.statusActive}
                            </span>
                          </td>
                          <td className="px-4 py-3 font-bold text-ark-900">
                            {acc.loginCount || 0}
                          </td>
                          <td className="px-4 py-3 text-slate-500">
                            {formatDate(acc.createdAt)}
                          </td>
                          <td className="px-5 py-3 text-slate-600">
                            {formatDateTime(acc.lastLoginAt)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Auth Audit Trail */}
              <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xs">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-6 py-4">
                  <h3 className="flex items-center gap-2 text-sm font-extrabold text-ark-900">
                    <History className="h-4 w-4 text-sea-600" />
                    {ad.authAuditTitle}
                    <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-bold text-slate-600">
                      {filteredAuthLogs.length}
                    </span>
                  </h3>
                  <div className="flex flex-wrap gap-1.5">
                    {[
                      { id: "all", label: ad.filterAllActors },
                      { id: "customer", label: ad.filterCustomers },
                      { id: "partner", label: ad.filterPartners },
                      { id: "super_admin", label: ad.filterAdmin },
                    ].map((f) => (
                      <button
                        key={f.id}
                        type="button"
                        onClick={() => setAuthLogFilter(f.id)}
                        className={`cursor-pointer rounded-full px-3 py-1 text-[11px] font-bold transition-colors ${
                          authLogFilter === f.id
                            ? "bg-ark-950 text-white"
                            : "border border-slate-200 bg-slate-50 text-slate-600 hover:border-sea-300"
                        }`}
                      >
                        {f.label}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[740px] text-left text-xs">
                    <thead className="border-b border-slate-100 bg-slate-50/70 text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
                      <tr>
                        <th className="px-5 py-3">{ad.colTimestamp}</th>
                        <th className="px-4 py-3">{ad.colActor}</th>
                        <th className="px-4 py-3">{ad.colEvent}</th>
                        <th className="px-4 py-3">{ad.colUser}</th>
                        <th className="px-4 py-3">{ad.colEmail}</th>
                        <th className="px-5 py-3">{ad.colIpDevice}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {filteredAuthLogs.map((log) => (
                        <tr key={log.id} className="hover:bg-slate-50/70">
                          <td className="whitespace-nowrap px-5 py-3 font-mono text-[11px] text-slate-500">
                            {formatDateTime(log.createdAt)}
                          </td>
                          <td className="px-4 py-3">
                            <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-bold uppercase text-ark-900">
                              {log.actorType}
                            </span>
                          </td>
                          <td className="px-4 py-3">
                            <span
                              className={`inline-flex rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-bold ${
                                AUTH_EVENT_STYLES[log.eventType] ||
                                "border-slate-200 bg-slate-50 text-slate-600"
                              }`}
                            >
                              {log.eventType}
                            </span>
                          </td>
                          <td className="px-4 py-3 font-semibold text-ark-900">
                            {log.fullName || "—"}
                          </td>
                          <td className="px-4 py-3 font-mono text-[11px] text-slate-700">
                            {log.email || "—"}
                          </td>
                          <td className="px-5 py-3 text-[11px] text-slate-500">
                            <p className="font-mono">{log.ipAddress || "—"}</p>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* Toast Notification */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            className="fixed bottom-6 end-6 z-50 flex items-center gap-2 rounded-2xl border border-sea-400/40 bg-ark-950 px-5 py-3 text-xs font-bold text-white shadow-2xl"
          >
            <Check className="h-4 w-4 text-sea-300" />
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

