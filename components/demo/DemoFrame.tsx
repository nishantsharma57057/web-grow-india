"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, type ReactNode } from "react";
import type { Tier } from "@/lib/industries/types";

export default function DemoFrame({
  slug,
  industryName,
  brand,
  tier,
  children,
}: {
  slug: string;
  industryName: string;
  brand: string;
  tier: Tier;
  children: ReactNode;
}) {
  const pathname = usePathname();
  const [device, setDevice] = useState<"desktop" | "mobile">("desktop");

  const packageName =
    tier === "pro"
      ? "Business Pro Website — ₹12,000"
      : "Basic Website — ₹5,999";
  const projectUrl = `/start-project?package=${encodeURIComponent(packageName)}`;

  return (
    <div className="min-h-screen bg-[#080d1a]">
      <div className="sticky top-0 z-[70] border-b border-white/10 bg-[#080d1a]/95 backdrop-blur-xl">
        <div className="mx-auto flex h-[46px] max-w-[1500px] items-center gap-3 px-3 sm:px-5">
          <Link
            href="/portfolio"
            className="flex shrink-0 items-center gap-1.5 text-[11px] font-semibold text-white/60 transition-colors hover:text-lime"
          >
            <svg viewBox="0 0 16 16" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <path d="M12.5 8h-9M7 4.5 3.5 8 7 11.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span className="hidden sm:inline">Grow Online India</span>
            <span className="sm:hidden">Back</span>
          </Link>

          <span className="h-4 w-px bg-white/15" />

          <div className="flex min-w-0 items-center gap-2">
            <span className="rounded-full bg-lime px-2 py-[3px] text-[9px] font-extrabold uppercase tracking-[0.1em] text-ink">
              Design
            </span>
            <span className="truncate text-[11px] font-medium text-white/45">
              {industryName}
            </span>
            <span className="hidden truncate text-[11px] text-white/25 md:inline">
              · {brand}
            </span>
          </div>

          <div className="ml-auto flex items-center gap-2">
            <div className="hidden items-center rounded-full border border-white/12 p-[2px] sm:flex">
              <Link
                href={`/demos/${slug}/basic`}
                aria-current={tier === "basic" ? "page" : undefined}
                className={`rounded-full px-2.5 py-1 text-[10px] font-bold transition-colors ${
                  tier === "basic"
                    ? "bg-white/90 text-ink"
                    : "text-white/50 hover:text-white"
                }`}
              >
                Basic
              </Link>
              <Link
                href={`/demos/${slug}/pro`}
                aria-current={tier === "pro" ? "page" : undefined}
                className={`rounded-full px-2.5 py-1 text-[10px] font-bold transition-colors ${
                  tier === "pro"
                    ? "bg-lime text-ink"
                    : "text-white/50 hover:text-white"
                }`}
              >
                Business Pro
              </Link>
            </div>

            <div className="hidden items-center rounded-full border border-white/12 p-[2px] md:flex">
              {(["desktop", "mobile"] as const).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setDevice(mode)}
                  aria-pressed={device === mode}
                  className={`rounded-full px-2 py-1 text-[10px] font-bold capitalize transition-colors ${
                    device === mode
                      ? "bg-white/15 text-white"
                      : "text-white/40 hover:text-white"
                  }`}
                >
                  {mode}
                </button>
              ))}
            </div>

            <Link
              href={projectUrl}
              className="rounded-full bg-lime px-3 py-1.5 text-[10.5px] font-extrabold text-ink transition-transform hover:-translate-y-0.5"
            >
              Get this website
            </Link>
          </div>
        </div>
      </div>

      {device === "mobile" ? (
        <div className="flex min-h-[calc(100vh-46px)] justify-center bg-[#080d1a] px-4 py-8">
          <div className="w-full max-w-[430px]">
            <div className="device-phone">
              <iframe
                key={pathname}
                src={`${pathname}?embed=1`}
                title={`${brand} — mobile preview`}
                className="h-[760px] w-full border-0"
              />
            </div>
            <p className="mt-4 text-center text-[10.5px] text-white/35">
              Mobile preview · {tier === "pro" ? "Business Pro" : "Basic"} ·
              Sample content
            </p>
          </div>
        </div>
      ) : (
        children
      )}

      <div className="border-t border-white/10 bg-[#080d1a] px-4 py-4 text-center">
        <p className="mx-auto max-w-3xl text-[10.5px] leading-relaxed text-white/35">
          A website design by Grow Online India, built as a working sample for this
          industry. The business, content, photographs and dashboard data are
          written examples, not a real company. Want a website like this for
          your business?{" "}
          <Link href={projectUrl} className="text-lime underline underline-offset-2">
            Start your project
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
