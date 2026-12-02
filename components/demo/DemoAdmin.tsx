"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { AdminModule, Industry } from "@/lib/industries/types";

const DEMO_EMAIL = "owner@studio.in";
const DEMO_PASSWORD = "demo1234";

function statusTone(value: string): "accent" | "warn" | "muted" | "plain" {
  const normalized = value.toLowerCase();
  if (["new", "available", "published", "live", "open", "active", "featured"].includes(normalized)) return "accent";
  if (["draft", "waitlist", "on leave", "2 drafts", "1 draft", "waiting"].includes(normalized)) return "warn";
  if (["closed", "sold", "archived", "inactive"].includes(normalized)) return "muted";
  return "plain";
}

export default function DemoAdmin({ industry }: { industry: Industry }) {
  const base = `/demos/${industry.slug}/pro`;
  const [signedIn, setSignedIn] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");

  const [modules, setModules] = useState<AdminModule[]>(() =>
    industry.admin.modules.map((module) => ({
      ...module,
      rows: module.rows.map((row) => [...row]),
    })),
  );
  const [activeKey, setActiveKey] = useState(modules[0]?.key ?? "");
  const activeModule = modules.find((module) => module.key === activeKey) ?? modules[0];

  const [query, setQuery] = useState("");
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [draft, setDraft] = useState<string[]>([]);
  const [formOpen, setFormOpen] = useState(false);
  const [toast, setToast] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  const filteredRows = useMemo(() => {
    if (!activeModule) return [];
    const needle = query.trim().toLowerCase();
    if (!needle) return activeModule.rows;
    return activeModule.rows.filter((row) =>
      row.some((cell) => cell.toLowerCase().includes(needle)),
    );
  }, [activeModule, query]);

  const flash = (message: string) => {
    setToast(message);
    window.setTimeout(() => setToast(""), 3200);
  };

  const signIn = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (email.trim().toLowerCase() !== DEMO_EMAIL || password !== DEMO_PASSWORD) {
      setLoginError("Use the demo credentials shown below the form.");
      return;
    }
    setLoginError("");
    setSignedIn(true);
  };

  const openAdd = () => {
    if (!activeModule) return;
    setEditingIndex(null);
    setDraft(activeModule.columns.map(() => ""));
    setFormOpen(true);
  };

  const openEdit = (index: number) => {
    if (!activeModule) return;
    setEditingIndex(index);
    setDraft([...activeModule.rows[index]]);
    setFormOpen(true);
  };

  const saveDraft = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!activeModule) return;
    const cleaned = draft.map((value, index) =>
      value.trim() || `${activeModule.columns[index]} ${activeModule.rows.length + 1}`,
    );

    setModules((current) =>
      current.map((module) => {
        if (module.key !== activeModule.key) return module;
        const rows = [...module.rows];
        if (editingIndex === null) rows.unshift(cleaned);
        else rows[editingIndex] = cleaned;
        return { ...module, rows };
      }),
    );
    setFormOpen(false);
    flash(
      editingIndex === null
        ? "Sample item added to this demo table."
        : "Sample item updated in this demo table.",
    );
  };

  const removeRow = (index: number) => {
    if (!activeModule) return;
    setModules((current) =>
      current.map((module) =>
        module.key === activeModule.key
          ? { ...module, rows: module.rows.filter((_, i) => i !== index) }
          : module,
      ),
    );
    flash("Sample item removed. Changes exist only in this browser session.");
  };

  const exportCsv = () => {
    if (!activeModule) return;
    const escape = (value: string) => `"${value.replace(/"/g, '""')}"`;
    const csv = [
      activeModule.columns.map(escape).join(","),
      ...activeModule.rows.map((row) => row.map(escape).join(",")),
    ].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `${industry.slug}-${activeModule.key}-sample.csv`;
    anchor.click();
    URL.revokeObjectURL(url);
    flash("Sample CSV downloaded.");
  };

  const handlePrimaryAction = () => {
    if (!activeModule) return;
    if (activeModule.primaryAction.toLowerCase().startsWith("export")) exportCsv();
    else openAdd();
  };

  const accentBg = "var(--d-accent)";

  if (!signedIn) {
    return (
      <div
        className="demo flex min-h-screen flex-col items-center justify-center px-4 py-16"
        style={{ background: "var(--d-surface)", color: "var(--d-ink)", fontFamily: "var(--d-body)" }}
      >
        <div
          className="w-full max-w-[380px] border p-7 shadow-xl"
          style={{ background: "var(--d-bg)", borderColor: "var(--d-line)", borderRadius: "var(--d-radius)" }}
        >
          <div className="flex items-center justify-between">
            <span className="text-[9px] font-bold uppercase tracking-[0.2em]" style={{ color: "var(--d-accent)" }}>
              {industry.brand}
            </span>
            <span className="rounded-full px-2 py-1 text-[8px] font-bold uppercase tracking-[0.1em]" style={{ background: "var(--d-surface)", color: "var(--d-muted)" }}>
              Demo login
            </span>
          </div>
          <h1 className="mt-4 text-[22px]" style={{ fontFamily: "var(--d-display)" }}>
            Admin sign in
          </h1>
          <p className="mt-1.5 text-[11px] leading-relaxed" style={{ color: "var(--d-muted)" }}>
            This is a demonstration of the admin panel included with the Business
            Pro package. No real business data is stored here.
          </p>

          <form onSubmit={signIn} className="mt-5 space-y-3">
            <div>
              <label htmlFor="admin-email" className="mb-1 block text-[10px] font-semibold">
                Email
              </label>
              <input
                id="admin-email"
                type="email"
                className="demo-field"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder={DEMO_EMAIL}
                autoComplete="username"
              />
            </div>
            <div>
              <label htmlFor="admin-password" className="mb-1 block text-[10px] font-semibold">
                Password
              </label>
              <input
                id="admin-password"
                type="password"
                className="demo-field"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="••••••••"
                autoComplete="current-password"
              />
            </div>
            {loginError ? (
              <p className="text-[10px]" style={{ color: "#b3402f" }} role="alert">
                {loginError}
              </p>
            ) : null}
            <button
              type="submit"
              className="w-full py-2.5 text-[10.5px] font-semibold"
              style={{ background: "var(--d-accent)", color: "var(--d-accent-ink)", borderRadius: "var(--d-radius)" }}
            >
              Sign in to dashboard
            </button>
          </form>

          <div
            className="mt-4 border p-3 text-[9.5px] leading-relaxed"
            style={{ borderColor: "var(--d-line)", background: "var(--d-surface)", color: "var(--d-muted)" }}
          >
            <p className="font-semibold" style={{ color: "var(--d-ink)" }}>
              Demo credentials
            </p>
            <p className="mt-1 font-mono">{DEMO_EMAIL}</p>
            <p className="font-mono">{DEMO_PASSWORD}</p>
          </div>

          <Link
            href={base}
            className="mt-4 block text-center text-[9.5px] underline underline-offset-2"
            style={{ color: "var(--d-muted)" }}
          >
            ← Back to the demo website
          </Link>
        </div>

        <p className="mt-5 max-w-[380px] text-center text-[9px] leading-relaxed" style={{ color: "var(--d-muted)" }}>
          In a live Business Pro website this screen uses a securely hashed
          password, rate limiting and protected routes. Nothing here is connected
          to a real business.
        </p>
      </div>
    );
  }

  return (
    <div className="demo min-h-screen" style={{ background: "#f4f5f2", color: "#151a24", fontFamily: "var(--d-body)" }}>
      <div className="flex min-h-screen">
        <aside
          className={`${menuOpen ? "fixed inset-y-0 left-0 z-40 flex" : "hidden"} w-[228px] shrink-0 flex-col lg:sticky lg:top-0 lg:flex lg:h-screen`}
          style={{ background: "#0f1626", color: "#fff" }}
        >
          <div className="border-b border-white/10 px-5 py-5">
            <p className="text-[13px] font-semibold" style={{ fontFamily: "var(--d-display)" }}>
              {industry.brand}
            </p>
            <p className="mt-0.5 text-[8.5px] uppercase tracking-[0.16em] text-white/35">
              Admin dashboard · demo
            </p>
          </div>

          <nav className="flex-1 overflow-y-auto px-3 py-4" aria-label="Dashboard sections">
            {modules.map((module) => {
              const active = module.key === activeModule?.key;
              return (
                <button
                  key={module.key}
                  type="button"
                  onClick={() => {
                    setActiveKey(module.key);
                    setQuery("");
                    setFormOpen(false);
                    setMenuOpen(false);
                  }}
                  className={`mb-1 flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-[11px] transition-colors ${
                    active ? "bg-white/10 text-white" : "text-white/55 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  <span>{module.label}</span>
                  <span className="rounded-full bg-white/10 px-1.5 py-0.5 text-[8.5px]">
                    {module.rows.length}
                  </span>
                </button>
              );
            })}
          </nav>

          <div className="border-t border-white/10 p-4">
            <Link
              href={base}
              className="flex items-center gap-2 rounded-lg px-2 py-2 text-[10.5px] text-white/60 transition-colors hover:bg-white/5 hover:text-white"
            >
              ← View website
            </Link>
            <button
              type="button"
              onClick={() => {
                setSignedIn(false);
                setEmail("");
                setPassword("");
              }}
              className="mt-1 flex w-full items-center gap-2 rounded-lg px-2 py-2 text-[10.5px] text-white/40 hover:bg-white/5 hover:text-white"
            >
              Sign out
            </button>
            <p className="mt-3 px-2 text-[8px] leading-relaxed text-white/25">
              Demo mode · changes are not saved
            </p>
          </div>
        </aside>

        {menuOpen ? (
          <button
            type="button"
            aria-label="Close dashboard menu"
            onClick={() => setMenuOpen(false)}
            className="fixed inset-0 z-30 bg-black/40 lg:hidden"
          />
        ) : null}

        <div className="min-w-0 flex-1">
          <header className="sticky top-0 z-20 border-b border-black/10 bg-white/90 backdrop-blur">
            <div className="flex items-center justify-between gap-3 px-4 py-3 md:px-6">
              <div className="flex min-w-0 items-center gap-3">
                <button
                  type="button"
                  onClick={() => setMenuOpen(true)}
                  aria-label="Open dashboard menu"
                  className="grid h-8 w-8 place-items-center rounded-md border border-black/10 lg:hidden"
                >
                  <span className="flex flex-col gap-[3px]">
                    <span className="h-[1.5px] w-3.5 bg-current" />
                    <span className="h-[1.5px] w-3.5 bg-current" />
                    <span className="h-[1.5px] w-3.5 bg-current" />
                  </span>
                </button>
                <div className="min-w-0">
                  <p className="truncate text-[13px] font-semibold text-[#151a24]">
                    {activeModule?.label}
                  </p>
                  <p className="text-[9.5px] text-[#5c6675]">
                    Business Pro demo dashboard · sample data only
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span className="hidden rounded-full bg-amber-100 px-2.5 py-1 text-[8.5px] font-bold uppercase tracking-[0.08em] text-amber-800 sm:block">
                  Demo mode
                </span>
                <span className="grid h-8 w-8 place-items-center rounded-full text-[10px] font-bold text-white" style={{ background: accentBg, color: "var(--d-accent-ink)" }}>
                  {industry.brand.slice(0, 1)}
                </span>
              </div>
            </div>
          </header>

          <div className="px-4 py-5 md:px-6 md:py-6">
            <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
              {industry.admin.metrics.map((metric) => (
                <div key={metric.label} className="rounded-xl border border-black/8 bg-white p-4">
                  <p className="text-[9.5px] font-semibold uppercase tracking-[0.08em] text-[#6b7484]">
                    {metric.label}
                  </p>
                  <p className="mt-2 text-[24px] font-bold leading-none text-[#151a24]">
                    {metric.value}
                  </p>
                  <p className="mt-1.5 text-[9.5px] text-[#6b7484]">{metric.note}</p>
                </div>
              ))}
            </div>

            <div className="mt-4 grid gap-4 xl:grid-cols-[1.6fr_1fr]">
              <div className="rounded-xl border border-black/8 bg-white p-4 md:p-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-[12px] font-semibold text-[#151a24]">
                      Website inquiries
                    </p>
                    <p className="text-[9.5px] text-[#6b7484]">
                      Sample weekly volume, last 8 weeks
                    </p>
                  </div>
                  <span className="rounded-full bg-[#eef1ea] px-2 py-1 text-[8.5px] font-semibold text-[#4b5563]">
                    Illustrative data
                  </span>
                </div>
                <div className="mt-5 flex h-[120px] items-end gap-2">
                  {[3, 5, 4, 7, 6, 9, 8, 11].map((value, index) => (
                    <div key={index} className="flex flex-1 flex-col items-center gap-1.5">
                      <div
                        className="w-full rounded-t-[3px] transition-all"
                        style={{
                          height: `${(value / 11) * 100}%`,
                          background: index === 7 ? accentBg : "#e3e7dc",
                        }}
                      />
                      <span className="text-[7.5px] text-[#9aa2ae]">W{index + 1}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-xl border border-black/8 bg-white p-4 md:p-5">
                <p className="text-[12px] font-semibold text-[#151a24]">Quick actions</p>
                <div className="mt-3 space-y-2">
                  <button
                    type="button"
                    onClick={handlePrimaryAction}
                    className="w-full rounded-lg px-3 py-2.5 text-left text-[10.5px] font-semibold"
                    style={{ background: accentBg, color: "var(--d-accent-ink)" }}
                  >
                    {activeModule?.primaryAction}
                  </button>
                  <button
                    type="button"
                    onClick={() => openAdd()}
                    className="w-full rounded-lg border border-black/10 px-3 py-2.5 text-left text-[10.5px] font-medium text-[#374151] hover:bg-[#f7f8f4]"
                  >
                    Add a new sample item
                  </button>
                  <Link
                    href={base}
                    className="block w-full rounded-lg border border-black/10 px-3 py-2.5 text-[10.5px] font-medium text-[#374151] hover:bg-[#f7f8f4]"
                  >
                    Preview the live website
                  </Link>
                </div>
                <p className="mt-3 text-[9px] leading-relaxed text-[#9aa2ae]">
                  Every control here is interactive but stays in this browser
                  tab. A production dashboard saves to your database.
                </p>
              </div>
            </div>

            <div className="mt-4 rounded-xl border border-black/8 bg-white">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-black/8 p-4">
                <div className="flex items-center gap-2">
                  <input
                    type="search"
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    placeholder={`Search ${activeModule?.label.toLowerCase() ?? ""}…`}
                    aria-label={`Search ${activeModule?.label ?? ""}`}
                    className="w-[190px] rounded-lg border border-black/10 px-3 py-2 text-[10.5px] outline-none focus:border-[#4b5563] sm:w-[240px]"
                  />
                  <span className="hidden text-[9.5px] text-[#9aa2ae] sm:block">
                    {filteredRows.length} of {activeModule?.rows.length ?? 0}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={exportCsv}
                    className="rounded-lg border border-black/10 px-3 py-2 text-[9.5px] font-medium text-[#374151] hover:bg-[#f7f8f4]"
                  >
                    Export CSV
                  </button>
                  <button
                    type="button"
                    onClick={openAdd}
                    className="rounded-lg px-3 py-2 text-[9.5px] font-semibold"
                    style={{ background: "#151a24", color: "#fff" }}
                  >
                    + Add new
                  </button>
                </div>
              </div>

              {formOpen ? (
                <form onSubmit={saveDraft} className="border-b border-black/8 bg-[#fafbf8] p-4">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.08em] text-[#6b7484]">
                    {editingIndex === null ? "Add sample item" : "Edit sample item"}
                  </p>
                  <div className="mt-2 grid gap-2 sm:grid-cols-2">
                    {activeModule.columns.map((column, index) => (
                      <div key={column}>
                        <label className="mb-1 block text-[9px] font-medium text-[#6b7484]" htmlFor={`field-${column}`}>
                          {column}
                        </label>
                        <input
                          id={`field-${column}`}
                          value={draft[index] ?? ""}
                          onChange={(event) =>
                            setDraft((current) =>
                              current.map((value, i) => (i === index ? event.target.value : value)),
                            )
                          }
                          className="w-full rounded-md border border-black/10 bg-white px-2.5 py-2 text-[10.5px] outline-none focus:border-[#4b5563]"
                          placeholder={`Sample ${column.toLowerCase()}`}
                        />
                      </div>
                    ))}
                  </div>
                  <div className="mt-3 flex gap-2">
                    <button
                      type="submit"
                      className="rounded-lg px-3.5 py-2 text-[9.5px] font-semibold"
                      style={{ background: accentBg, color: "var(--d-accent-ink)" }}
                    >
                      Save sample item
                    </button>
                    <button
                      type="button"
                      onClick={() => setFormOpen(false)}
                      className="rounded-lg border border-black/10 px-3.5 py-2 text-[9.5px] font-medium text-[#374151]"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              ) : null}

              <div className="thin-scroll overflow-x-auto">
                <table className="w-full min-w-[520px] border-collapse text-left">
                  <thead>
                    <tr className="bg-[#f7f8f4]">
                      {activeModule?.columns.map((column) => (
                        <th key={column} className="px-4 py-2.5 text-[8.5px] font-semibold uppercase tracking-[0.08em] text-[#6b7484]">
                          {column}
                        </th>
                      ))}
                      <th className="px-4 py-2.5 text-right text-[8.5px] font-semibold uppercase tracking-[0.08em] text-[#6b7484]">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredRows.map((row, index) => {
                      const realIndex = activeModule.rows.indexOf(row);
                      return (
                        <tr key={`${row[0]}-${index}`} className="border-t border-black/6 hover:bg-[#fafbf8]">
                          {row.map((cell, cellIndex) => {
                            const tone = statusTone(cell);
                            const isStatus = cellIndex === row.length - 1 || cellIndex === 3;
                            return (
                              <td key={`${cell}-${cellIndex}`} className="px-4 py-3 text-[10.5px] text-[#374151]">
                                {isStatus && tone !== "plain" ? (
                                  <span
                                    className="inline-block rounded-full px-2 py-0.5 text-[8.5px] font-semibold capitalize"
                                    style={
                                      tone === "accent"
                                        ? { background: "color-mix(in srgb, var(--d-accent) 14%, white)", color: "var(--d-accent)" }
                                        : tone === "warn"
                                          ? { background: "#fdf2d7", color: "#92640a" }
                                          : { background: "#eef0ee", color: "#6b7484" }
                                    }
                                  >
                                    {cell}
                                  </span>
                                ) : (
                                  <span className={cellIndex === 0 ? "font-medium text-[#151a24]" : ""}>
                                    {cell}
                                  </span>
                                )}
                              </td>
                            );
                          })}
                          <td className="px-4 py-3 text-right">
                            <button
                              type="button"
                              onClick={() => openEdit(realIndex)}
                              className="text-[9px] font-semibold text-[#2c5cff] hover:underline"
                            >
                              Edit
                            </button>
                            <button
                              type="button"
                              onClick={() => removeRow(realIndex)}
                              className="ml-3 text-[9px] font-semibold text-[#b3402f] hover:underline"
                            >
                              Delete
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                    {filteredRows.length === 0 ? (
                      <tr>
                        <td colSpan={(activeModule?.columns.length ?? 1) + 1} className="px-4 py-8 text-center text-[10.5px] text-[#9aa2ae]">
                          No sample rows match your search.
                        </td>
                      </tr>
                    ) : null}
                  </tbody>
                </table>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-black/8 px-4 py-3">
                <p className="text-[8.5px] leading-relaxed text-[#9aa2ae]">
                  Demo dashboard · sample content for {industry.brand} · no real
                  customer data
                </p>
                <span className="rounded-full bg-[#fdf2d7] px-2 py-0.5 text-[8px] font-bold uppercase tracking-[0.06em] text-[#92640a]">
                  Not connected
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {toast ? (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 left-1/2 z-50 -translate-x-1/2 rounded-full bg-[#151a24] px-4 py-2.5 text-[10.5px] font-medium text-white shadow-xl"
        >
          {toast}
        </div>
      ) : null}
    </div>
  );
}
