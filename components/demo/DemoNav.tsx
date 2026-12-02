"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import type { PageDef } from "@/lib/industries/types";

export default function DemoNav({
  slug,
  tier,
  pages,
  brand,
  navUpper = false,
  embed = false,
}: {
  slug: string;
  tier: "basic" | "pro";
  pages: PageDef[];
  brand: string;
  navUpper?: boolean;
  embed?: boolean;
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const base = `/demos/${slug}/${tier}`;

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const pageHref = (pageSlug: string) => (pageSlug ? `${base}/${pageSlug}` : base);
  const isActive = (pageSlug: string) =>
    pathname === pageHref(pageSlug) ||
    (pageSlug === "" && pathname === `${base}/`);

  const allPages: PageDef[] =
    tier === "pro" ? [...pages, { slug: "admin", label: "Admin" }] : pages;

  return (
    <header
      className={`sticky z-50 border-b ${embed ? "top-0" : "top-[46px]"}`}
      style={{
        background: "color-mix(in srgb, var(--d-bg) 93%, transparent)",
        borderColor: "var(--d-line)",
        backdropFilter: "blur(14px)",
      }}
    >
      <div className="container-d flex h-[62px] items-center justify-between gap-4">
        <Link
          href={base}
          className="flex min-w-0 items-center gap-2"
          style={{
            fontFamily: "var(--d-display)",
            color: "var(--d-ink)",
            letterSpacing: navUpper ? "0.16em" : "-0.02em",
            textTransform: navUpper ? "uppercase" : "none",
            fontSize: navUpper ? "13px" : "17px",
            fontWeight: navUpper ? 500 : 700,
          }}
        >
          <span className="truncate">{brand}</span>
          {tier === "pro" ? (
            <span
              className="hidden rounded-full px-1.5 py-[2px] text-[8px] font-bold uppercase tracking-[0.08em] sm:inline-block"
              style={{ background: "var(--d-accent)", color: "var(--d-accent-ink)" }}
            >
              Pro
            </span>
          ) : null}
        </Link>

        <nav aria-label="Demo navigation" className="hidden items-center gap-6 md:flex">
          {allPages.map((page) => (
            <Link
              key={page.slug || "home"}
              href={pageHref(page.slug)}
              aria-current={isActive(page.slug) ? "page" : undefined}
              className="relative text-[11.5px] font-medium transition-opacity hover:opacity-100"
              style={{
                color: "var(--d-ink)",
                opacity: isActive(page.slug) ? 1 : 0.55,
                letterSpacing: navUpper ? "0.1em" : "0",
                textTransform: navUpper ? "uppercase" : "none",
                fontFamily: "var(--d-body)",
              }}
            >
              {page.label}
              {isActive(page.slug) ? (
                <span
                  className="absolute -bottom-1.5 left-0 h-[1.5px] w-full"
                  style={{ background: "var(--d-accent)" }}
                />
              ) : null}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href={`${base}/contact`}
            className="hidden px-4 py-2 text-[11px] font-semibold sm:inline-flex"
            style={{
              background: "var(--d-accent)",
              color: "var(--d-accent-ink)",
              borderRadius: "var(--d-radius)",
              letterSpacing: navUpper ? "0.1em" : "0.01em",
              textTransform: navUpper ? "uppercase" : "none",
            }}
          >
            Enquire
          </Link>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="demo-mobile-menu"
            aria-label={open ? "Close demo menu" : "Open demo menu"}
            className="grid h-9 w-9 place-items-center md:hidden"
            style={{ color: "var(--d-ink)" }}
          >
            <span className="relative block h-3 w-4">
              <span
                className={`absolute left-0 h-[1.5px] w-4 transition-all ${open ? "top-1.5 rotate-45" : "top-0"}`}
                style={{ background: "currentColor" }}
              />
              <span
                className={`absolute left-0 top-1.5 h-[1.5px] w-4 transition-opacity ${open ? "opacity-0" : "opacity-100"}`}
                style={{ background: "currentColor" }}
              />
              <span
                className={`absolute left-0 h-[1.5px] w-4 transition-all ${open ? "top-1.5 -rotate-45" : "top-3"}`}
                style={{ background: "currentColor" }}
              />
            </span>
          </button>
        </div>
      </div>

      {open ? (
        <div
          id="demo-mobile-menu"
          className="border-t md:hidden"
          style={{ borderColor: "var(--d-line)", background: "var(--d-bg)" }}
        >
          <nav className="container-d flex flex-col py-2" aria-label="Demo mobile navigation">
            {allPages.map((page) => (
              <Link
                key={page.slug || "home"}
                href={pageHref(page.slug)}
                className="border-b py-3 text-[13px] font-medium"
                style={{
                  borderColor: "var(--d-line)",
                  color: "var(--d-ink)",
                  opacity: isActive(page.slug) ? 1 : 0.65,
                }}
              >
                {page.label}
              </Link>
            ))}
          </nav>
        </div>
      ) : null}
    </header>
  );
}
