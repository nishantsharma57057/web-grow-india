"use client";

import { useMemo, useState } from "react";
import type { Inquiry, InquiryStatus } from "@/lib/db";

const statusStyles: Record<InquiryStatus, string> = {
  new: "bg-lime/25 text-[#3d5a05] ring-lime/50",
  contacted: "bg-blue-50 text-blue-700 ring-blue-200",
  closed: "bg-paper text-slate ring-line",
};

const filters: { key: "all" | InquiryStatus; label: string }[] = [
  { key: "all", label: "All" },
  { key: "new", label: "New" },
  { key: "contacted", label: "Contacted" },
  { key: "closed", label: "Closed" },
];

function formatDate(value: string) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

export default function InquiryManager({
  initialInquiries,
  notificationConfigured,
}: {
  initialInquiries: Inquiry[];
  notificationConfigured: boolean;
}) {
  const [inquiries, setInquiries] = useState<Inquiry[]>(initialInquiries);
  const [filter, setFilter] = useState<"all" | InquiryStatus>("all");
  const [query, setQuery] = useState("");
  const [expanded, setExpanded] = useState<string | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [toast, setToast] = useState("");
  const [error, setError] = useState("");

  const counts = useMemo(() => {
    return {
      all: inquiries.length,
      new: inquiries.filter((inquiry) => inquiry.status === "new").length,
      contacted: inquiries.filter((inquiry) => inquiry.status === "contacted").length,
      closed: inquiries.filter((inquiry) => inquiry.status === "closed").length,
    };
  }, [inquiries]);

  const visible = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return inquiries.filter((inquiry) => {
      if (filter !== "all" && inquiry.status !== filter) return false;
      if (!needle) return true;
      return [
        inquiry.id,
        inquiry.name,
        inquiry.businessName,
        inquiry.phone,
        inquiry.email,
        inquiry.category,
        inquiry.packageInterest,
        inquiry.message,
      ]
        .join(" ")
        .toLowerCase()
        .includes(needle);
    });
  }, [inquiries, filter, query]);

  const flash = (message: string) => {
    setToast(message);
    setError("");
    window.setTimeout(() => setToast(""), 3200);
  };

  const changeStatus = async (inquiry: Inquiry, status: InquiryStatus) => {
    setBusyId(inquiry.id);
    setError("");
    try {
      const response = await fetch(`/api/admin/inquiries/${inquiry.id}`, {
        method: "PATCH",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ status }),
      });
      const data = await response.json().catch(() => null);
      if (!response.ok || !data?.ok) {
        setError(data?.message || "Could not update the inquiry.");
        return;
      }
      setInquiries((current) =>
        current.map((item) =>
          item.id === inquiry.id ? { ...item, status } : item,
        ),
      );
      flash(`${inquiry.id} marked as ${status}.`);
    } catch {
      setError("Could not reach the server. Please try again.");
    } finally {
      setBusyId(null);
    }
  };

  const remove = async (inquiry: Inquiry) => {
    const confirmed = window.confirm(
      `Delete inquiry ${inquiry.id} from ${inquiry.name}? This cannot be undone.`,
    );
    if (!confirmed) return;

    setBusyId(inquiry.id);
    setError("");
    try {
      const response = await fetch(`/api/admin/inquiries/${inquiry.id}`, {
        method: "DELETE",
      });
      const data = await response.json().catch(() => null);
      if (!response.ok || !data?.ok) {
        setError(data?.message || "Could not delete the inquiry.");
        return;
      }
      setInquiries((current) => current.filter((item) => item.id !== inquiry.id));
      flash(`Inquiry ${inquiry.id} deleted.`);
    } catch {
      setError("Could not reach the server. Please try again.");
    } finally {
      setBusyId(null);
    }
  };

  const exportCsv = () => {
    const escape = (value: string) => `"${value.replace(/"/g, '""')}"`;
    const header = [
      "ID",
      "Created",
      "Name",
      "Business",
      "Phone",
      "Email",
      "Category",
      "Website type",
      "Package",
      "Features",
      "Message",
      "Status",
    ];
    const lines = visible.map((inquiry) =>
      [
        inquiry.id,
        inquiry.createdAt,
        inquiry.name,
        inquiry.businessName,
        inquiry.phone,
        inquiry.email,
        inquiry.category,
        inquiry.websiteType,
        inquiry.packageInterest,
        inquiry.features,
        inquiry.message,
        inquiry.status,
      ]
        .map(escape)
        .join(","),
    );
    const blob = new Blob([[header.map(escape).join(","), ...lines].join("\n")], {
      type: "text/csv;charset=utf-8;",
    });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `web-grow-india-inquiries-${new Date().toISOString().slice(0, 10)}.csv`;
    anchor.click();
    URL.revokeObjectURL(url);
    flash("CSV exported.");
  };

  return (
    <div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: "Total inquiries", value: counts.all, note: "All time" },
          { label: "New", value: counts.new, note: "Need a reply" },
          { label: "Contacted", value: counts.contacted, note: "In conversation" },
          { label: "Closed", value: counts.closed, note: "Completed or declined" },
        ].map((card) => (
          <div key={card.label} className="rounded-2xl border border-line bg-cream p-4">
            <p className="text-[9.5px] font-bold uppercase tracking-[0.12em] text-slate">
              {card.label}
            </p>
            <p className="mt-2 font-display text-[26px] font-extrabold leading-none text-ink tabular">
              {card.value}
            </p>
            <p className="mt-1.5 text-[10px] text-slate/80">{card.note}</p>
          </div>
        ))}
      </div>

      {!notificationConfigured ? (
        <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-[11.5px] leading-relaxed text-amber-800">
          <span className="font-bold">Inquiry notifications are not configured.</span>{" "}
          New inquiries are being saved to this dashboard, but no external
          notification is being sent. Set <code className="font-mono">ADMIN_NOTIFY_WEBHOOK</code>{" "}
          in the environment to receive an instant message for every inquiry.
        </div>
      ) : null}

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <div className="flex flex-wrap gap-1 rounded-full border border-line bg-cream p-1">
          {filters.map((item) => (
            <button
              key={item.key}
              type="button"
              onClick={() => setFilter(item.key)}
              aria-pressed={filter === item.key}
              className={`rounded-full px-3 py-1.5 text-[11px] font-semibold transition-colors ${
                filter === item.key
                  ? "bg-ink text-white"
                  : "text-slate hover:text-ink"
              }`}
            >
              {item.label}
              <span className="ml-1.5 text-[9.5px] opacity-60">{counts[item.key]}</span>
            </button>
          ))}
        </div>
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search name, business, phone…"
          aria-label="Search inquiries"
          className="field h-[34px] w-full max-w-[260px] rounded-full border-line bg-cream py-1.5 text-[12px]"
        />
        <button
          type="button"
          onClick={exportCsv}
          className="ml-auto rounded-full border border-ink/15 px-3.5 py-1.5 text-[11px] font-semibold text-ink transition-colors hover:border-ink/40"
        >
          Export CSV
        </button>
      </div>

      {toast ? (
        <p role="status" aria-live="polite" className="mt-3 rounded-lg bg-lime/20 px-3 py-2 text-[11.5px] font-medium text-[#3d5a05]">
          {toast}
        </p>
      ) : null}
      {error ? (
        <p role="alert" className="mt-3 rounded-lg bg-red-50 px-3 py-2 text-[11.5px] font-medium text-red-700">
          {error}
        </p>
      ) : null}

      <div className="mt-4 space-y-2.5">
        {visible.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-ink/15 bg-cream px-6 py-12 text-center">
            <p className="font-display text-[16px] font-bold text-ink">No inquiries here yet.</p>
            <p className="mx-auto mt-1.5 max-w-sm text-[12px] leading-relaxed text-slate">
              {query || filter !== "all"
                ? "Try a different filter or search term."
                : "When someone submits the website inquiry form, it will appear here immediately."}
            </p>
          </div>
        ) : null}

        {visible.map((inquiry) => {
          const isOpen = expanded === inquiry.id;
          const isBusy = busyId === inquiry.id;
          return (
            <article
              key={inquiry.id}
              className="overflow-hidden rounded-2xl border border-line bg-cream"
            >
              <button
                type="button"
                onClick={() => setExpanded(isOpen ? null : inquiry.id)}
                aria-expanded={isOpen}
                className="flex w-full flex-wrap items-center gap-x-4 gap-y-2 px-4 py-3.5 text-left transition-colors hover:bg-paper/60 md:px-5"
              >
                <span className="w-full shrink-0 font-mono text-[10px] text-slate sm:w-auto">
                  {inquiry.id}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[13px] font-semibold text-ink">
                    {inquiry.name}
                    {inquiry.businessName ? (
                      <span className="font-normal text-slate"> · {inquiry.businessName}</span>
                    ) : null}
                  </span>
                  <span className="mt-0.5 block truncate text-[10.5px] text-slate">
                    {inquiry.packageInterest} · {inquiry.websiteType}
                  </span>
                </span>
                <span className="hidden text-[10.5px] text-slate md:block">
                  {formatDate(inquiry.createdAt)}
                </span>
                <span
                  className={`rounded-full px-2.5 py-1 text-[9.5px] font-bold uppercase tracking-[0.08em] ring-1 ${statusStyles[inquiry.status]}`}
                >
                  {inquiry.status}
                </span>
                <svg
                  viewBox="0 0 16 16"
                  className={`h-3.5 w-3.5 shrink-0 text-slate/50 transition-transform ${isOpen ? "rotate-180" : ""}`}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  aria-hidden="true"
                >
                  <path d="m4 6 4 4 4-4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>

              {isOpen ? (
                <div className="border-t border-line bg-paper/40 px-4 py-4 md:px-5">
                  <dl className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {[
                      ["Received", formatDate(inquiry.createdAt)],
                      ["Mobile", inquiry.phone],
                      ["Email", inquiry.email],
                      ["Business category", inquiry.category],
                      ["Website type", inquiry.websiteType],
                      ["Preferred package", inquiry.packageInterest],
                    ].map(([label, value]) => (
                      <div key={label}>
                        <dt className="text-[9px] font-bold uppercase tracking-[0.1em] text-slate">
                          {label}
                        </dt>
                        <dd className="mt-0.5 break-words text-[11.5px] text-charcoal">{value}</dd>
                      </div>
                    ))}
                  </dl>

                  {inquiry.features ? (
                    <div className="mt-4">
                      <p className="text-[9px] font-bold uppercase tracking-[0.1em] text-slate">
                        Required features
                      </p>
                      <div className="mt-1.5 flex flex-wrap gap-1.5">
                        {inquiry.features.split(",").map((feature) => (
                          <span
                            key={feature}
                            className="rounded-full bg-cream px-2 py-1 text-[10px] text-charcoal/75 ring-1 ring-line"
                          >
                            {feature.trim()}
                          </span>
                        ))}
                      </div>
                    </div>
                  ) : null}

                  {inquiry.message ? (
                    <div className="mt-4">
                      <p className="text-[9px] font-bold uppercase tracking-[0.1em] text-slate">
                        Message
                      </p>
                      <p className="mt-1 whitespace-pre-line text-[12px] leading-relaxed text-charcoal/80">
                        {inquiry.message}
                      </p>
                    </div>
                  ) : null}

                  <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-line pt-4">
                    <label
                      htmlFor={`status-${inquiry.id}`}
                      className="text-[9.5px] font-bold uppercase tracking-[0.1em] text-slate"
                    >
                      Status
                    </label>
                    <select
                      id={`status-${inquiry.id}`}
                      value={inquiry.status}
                      disabled={isBusy}
                      onChange={(event) =>
                        changeStatus(inquiry, event.target.value as InquiryStatus)
                      }
                      className="field w-auto rounded-full border-line bg-cream py-1.5 text-[11px]"
                    >
                      <option value="new">New</option>
                      <option value="contacted">Contacted</option>
                      <option value="closed">Closed</option>
                    </select>

                    <a
                      href={`https://wa.me/91${inquiry.phone.replace(/[^\d]/g, "").slice(-10)}?text=${encodeURIComponent(
                        `Hi ${inquiry.name}, this is Grow Online India. Thank you for your website inquiry ${inquiry.id}.`,
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-full bg-[#1faa54] px-3 py-1.5 text-[10.5px] font-semibold text-white"
                    >
                      WhatsApp reply
                    </a>
                    {inquiry.email && <a
                      href={`mailto:${inquiry.email}?subject=${encodeURIComponent(
                        `Your website inquiry ${inquiry.id}`,
                      )}`}
                      className="rounded-full border border-ink/15 px-3 py-1.5 text-[10.5px] font-semibold text-ink"
                    >
                      Email reply
                    </a>}
                    <a
                      href={`tel:${inquiry.phone}`}
                      className="rounded-full border border-ink/15 px-3 py-1.5 text-[10.5px] font-semibold text-ink"
                    >
                      Call
                    </a>

                    <button
                      type="button"
                      onClick={() => remove(inquiry)}
                      disabled={isBusy}
                      className="ml-auto rounded-full px-3 py-1.5 text-[10.5px] font-semibold text-red-600 transition-colors hover:bg-red-50 disabled:opacity-50"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ) : null}
            </article>
          );
        })}
      </div>
    </div>
  );
}
