"use client";

import { useMemo, useState } from "react";
import {
  Archive,
  Building2,
  CheckCircle2,
  Clock,
  Download,
  Inbox,
  Mail,
  Phone,
  RotateCcw,
  Save,
  Search,
  Tag,
  Trash2,
  User,
} from "lucide-react";

import { exportToExcelXlsx } from "../lib/excelExport";
import {
  deleteSiteSubmission,
  updateSiteSubmissionStatus,
} from "../lib/networkStore";

const STATUS_BADGE = {
  new: "border-amber-200 bg-amber-50 text-amber-800",
  in_progress: "border-sky-200 bg-sky-50 text-sky-800",
  resolved: "border-emerald-200 bg-emerald-50 text-emerald-800",
  archived: "border-slate-200 bg-slate-100 text-slate-600",
};

function formatDateTime(iso) {
  if (!iso) return "—";
  try {
    return new Date(iso).toLocaleString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch {
    return String(iso).slice(0, 16);
  }
}

export default function SiteSubmissionsDesk({
  category,
  title,
  subtitle,
  emptySubtitle,
  submissions = [],
  sa,
  onToast,
}) {
  const d = sa.desk;
  const [statusFilter, setStatusFilter] = useState("all");
  const [query, setQuery] = useState("");
  const [notes, setNotes] = useState({});
  const [busyId, setBusyId] = useState(null);

  const scoped = useMemo(
    () => submissions.filter((s) => s.category === category),
    [submissions, category]
  );

  const counts = useMemo(
    () => ({
      all: scoped.length,
      new: scoped.filter((s) => (s.status || "new") === "new").length,
      in_progress: scoped.filter((s) => s.status === "in_progress").length,
      resolved: scoped.filter((s) => s.status === "resolved").length,
      archived: scoped.filter((s) => s.status === "archived").length,
    }),
    [scoped]
  );

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return scoped.filter((s) => {
      const st = s.status || "new";
      if (statusFilter !== "all" && st !== statusFilter) return false;
      if (!q) return true;
      return [
        s.id,
        s.organization,
        s.contactName,
        s.email,
        s.phone,
        s.roleOrTopic,
        s.message,
        s.adminNote,
      ]
        .join(" ")
        .toLowerCase()
        .includes(q);
    });
  }, [scoped, statusFilter, query]);

  const statusLabel = (st) => {
    if (st === "in_progress") return d.statusInProgress;
    if (st === "resolved") return d.statusResolved;
    if (st === "archived") return d.statusArchived;
    return d.statusNew;
  };

  const handleUpdate = async (item, nextStatus) => {
    if (busyId) return;
    setBusyId(item.id);
    try {
      const note =
        notes[item.id] !== undefined ? notes[item.id] : item.adminNote || "";
      await updateSiteSubmissionStatus(item.id, {
        status: nextStatus || item.status || "new",
        adminNote: note,
      });
      onToast?.(d.updatedToast);
    } catch (err) {
      onToast?.(err.message || "Update failed.");
    } finally {
      setBusyId(null);
    }
  };

  const handleDelete = async (id) => {
    if (busyId) return;
    if (typeof window !== "undefined" && !window.confirm(d.confirmDelete)) {
      return;
    }
    setBusyId(id);
    try {
      await deleteSiteSubmission(id);
      onToast?.(d.deletedToast);
    } catch (err) {
      onToast?.(err.message || "Delete failed.");
    } finally {
      setBusyId(null);
    }
  };

  const handleExport = () => {
    const stamp = new Date().toISOString().slice(0, 10);
    exportToExcelXlsx(`arkmed-${category}-${stamp}.xlsx`, [
      {
        name: category.slice(0, 31),
        headers: [
          "Reference ID",
          "Status",
          "Organization",
          "Contact Name",
          "Email",
          "Phone",
          "Category / Track",
          "Message / Details",
          "Admin Note",
          "Submitted At",
          "Reviewed At",
        ],
        rows: visible.map((s) => [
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
          formatDateTime(s.reviewedAt),
        ]),
      },
    ]);
    onToast?.(d.exportedToast);
  };

  return (
    <div className="space-y-5">
      {/* Header Banner */}
      <div className="flex flex-col justify-between gap-4 rounded-3xl border border-slate-200 bg-white p-5 shadow-xs sm:flex-row sm:items-center sm:p-6">
        <div>
          <h2 className="text-lg font-extrabold text-ark-900 sm:text-xl">
            {title}
          </h2>
          <p className="mt-1 text-xs leading-relaxed text-slate-500">
            {subtitle}
          </p>
        </div>
        <button
          type="button"
          disabled={visible.length === 0}
          onClick={handleExport}
          className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full bg-emerald-600 px-4 py-2.5 text-xs font-extrabold text-white shadow-sm transition-colors hover:bg-emerald-500 disabled:cursor-not-allowed disabled:opacity-45"
        >
          <Download className="h-3.5 w-3.5" />
          {d.exportXlsx}
        </button>
      </div>

      {/* Filters + Search */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {[
            { id: "all", label: `${d.all} (${counts.all})` },
            { id: "new", label: `${d.statusNew} (${counts.new})` },
            {
              id: "in_progress",
              label: `${d.statusInProgress} (${counts.in_progress})`,
            },
            {
              id: "resolved",
              label: `${d.statusResolved} (${counts.resolved})`,
            },
            {
              id: "archived",
              label: `${d.statusArchived} (${counts.archived})`,
            },
          ].map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setStatusFilter(f.id)}
              className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-bold transition-all ${
                statusFilter === f.id
                  ? "bg-ark-950 text-white shadow-xs"
                  : "border border-slate-200 bg-white text-slate-600 hover:border-sea-300"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="pointer-events-none absolute start-3.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={d.searchPh}
            className="w-full rounded-full border border-slate-200 bg-white py-2 pe-4 ps-9 text-xs outline-none focus:border-sea-400"
          />
        </div>
      </div>

      {/* Submission Cards */}
      {visible.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-12 text-center">
          <Inbox className="mx-auto h-9 w-9 text-slate-300" />
          <p className="mt-3 text-sm font-extrabold text-ark-900">
            {d.emptyTitle}
          </p>
          <p className="mt-1 text-xs text-slate-500">{emptySubtitle}</p>
        </div>
      ) : (
        <div className="space-y-4">
          {visible.map((item) => {
            const st = item.status || "new";
            const noteVal =
              notes[item.id] !== undefined
                ? notes[item.id]
                : item.adminNote || "";
            const meta = item.metadata || {};
            return (
              <div
                key={item.id}
                className={`rounded-3xl border bg-white p-5 shadow-xs transition-all ${
                  st === "new" ? "border-amber-200" : "border-slate-200"
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs font-extrabold text-sea-700">
                      {item.id}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider ${
                        STATUS_BADGE[st] || STATUS_BADGE.new
                      }`}
                    >
                      {st === "resolved" ? (
                        <CheckCircle2 className="h-3 w-3" />
                      ) : (
                        <Clock className="h-3 w-3" />
                      )}
                      {statusLabel(st)}
                    </span>
                    {item.roleOrTopic && (
                      <span className="inline-flex items-center gap-1 rounded-full border border-sea-200 bg-sea-50 px-2.5 py-0.5 text-[10px] font-bold text-sea-800">
                        <Tag className="h-3 w-3" />
                        {item.roleOrTopic}
                      </span>
                    )}
                    {meta.cert && (
                      <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-600">
                        {meta.cert}
                      </span>
                    )}
                    {meta.leadTime && (
                      <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-600">
                        {meta.leadTime}
                      </span>
                    )}
                    {meta.lang && (
                      <span className="rounded-full bg-indigo-50 px-2 py-0.5 font-mono text-[10px] font-bold uppercase text-indigo-700">
                        {meta.lang}
                      </span>
                    )}
                  </div>
                  <span className="text-[11px] font-medium text-slate-400">
                    {formatDateTime(item.createdAt)}
                  </span>
                </div>

                {/* Organization & Contact Details */}
                <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs text-slate-600">
                  {item.organization && (
                    <span className="inline-flex items-center gap-1.5 font-extrabold text-ark-900">
                      <Building2 className="h-3.5 w-3.5 text-sea-600" />
                      {item.organization}
                    </span>
                  )}
                  {item.contactName && (
                    <span className="inline-flex items-center gap-1.5 font-semibold text-ark-900">
                      <User className="h-3.5 w-3.5 text-sea-600" />
                      {item.contactName}
                    </span>
                  )}
                  {item.email && (
                    <a
                      href={`mailto:${item.email}`}
                      className="inline-flex items-center gap-1.5 font-medium text-sea-700 hover:underline"
                    >
                      <Mail className="h-3.5 w-3.5" />
                      {item.email}
                    </a>
                  )}
                  {item.phone && (
                    <a
                      href={`tel:${item.phone.replace(/\s+/g, "")}`}
                      className="inline-flex items-center gap-1.5 font-medium text-slate-700 hover:text-sea-700"
                    >
                      <Phone className="h-3.5 w-3.5 text-sea-600" />
                      {item.phone}
                    </a>
                  )}
                </div>

                {/* Message / Specs */}
                <p className="mt-3 whitespace-pre-wrap rounded-2xl bg-slate-50 px-4 py-3 text-xs leading-relaxed text-slate-700 sm:text-sm">
                  {item.message}
                </p>

                {/* Admin Note & Status Controls */}
                <div className="mt-4 flex flex-col gap-2.5 border-t border-slate-100 pt-3.5 lg:flex-row lg:items-center lg:justify-between">
                  <div className="flex flex-1 items-center gap-2">
                    <input
                      type="text"
                      value={noteVal}
                      onChange={(e) =>
                        setNotes((prev) => ({
                          ...prev,
                          [item.id]: e.target.value,
                        }))
                      }
                      placeholder={d.notePh}
                      className="min-w-0 flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs outline-none focus:border-sea-400 focus:bg-white"
                    />
                    <button
                      type="button"
                      disabled={busyId === item.id}
                      onClick={() => handleUpdate(item, st)}
                      className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-xl border border-slate-200 bg-white px-3 py-2 text-[11px] font-bold text-ark-900 hover:border-sea-300 hover:bg-sea-50 disabled:opacity-50"
                    >
                      <Save className="h-3.5 w-3.5 text-sea-600" />
                      {d.saveNote}
                    </button>
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5">
                    {st !== "in_progress" && st !== "resolved" && (
                      <button
                        type="button"
                        disabled={busyId === item.id}
                        onClick={() => handleUpdate(item, "in_progress")}
                        className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-sky-200 bg-sky-50 px-3 py-1.5 text-[11px] font-bold text-sky-800 hover:bg-sky-100 disabled:opacity-50"
                      >
                        <Clock className="h-3 w-3" />
                        {d.markInProgress}
                      </button>
                    )}
                    {st !== "resolved" ? (
                      <button
                        type="button"
                        disabled={busyId === item.id}
                        onClick={() => handleUpdate(item, "resolved")}
                        className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-emerald-600 px-3.5 py-1.5 text-[11px] font-extrabold text-white shadow-xs hover:bg-emerald-500 disabled:opacity-50"
                      >
                        <CheckCircle2 className="h-3 w-3" />
                        {d.markResolved}
                      </button>
                    ) : (
                      <button
                        type="button"
                        disabled={busyId === item.id}
                        onClick={() => handleUpdate(item, "new")}
                        className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-[11px] font-bold text-slate-600 hover:border-sea-300 disabled:opacity-50"
                      >
                        <RotateCcw className="h-3 w-3" />
                        {d.reopen}
                      </button>
                    )}
                    {st !== "archived" && (
                      <button
                        type="button"
                        disabled={busyId === item.id}
                        onClick={() => handleUpdate(item, "archived")}
                        className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-[11px] font-bold text-slate-600 hover:bg-slate-100 disabled:opacity-50"
                      >
                        <Archive className="h-3 w-3" />
                        {d.archive}
                      </button>
                    )}
                    <button
                      type="button"
                      disabled={busyId === item.id}
                      onClick={() => handleDelete(item.id)}
                      className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-rose-200 bg-rose-50 px-3 py-1.5 text-[11px] font-bold text-rose-600 hover:bg-rose-100 disabled:opacity-50"
                    >
                      <Trash2 className="h-3 w-3" />
                      {d.deleteBtn}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

