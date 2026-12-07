import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import DemoNav from "./DemoNav";
import type { Industry, Tier } from "@/lib/industries/types";

export function demoThemeVars(industry: Industry): CSSProperties {
  const { theme } = industry;
  return {
    "--d-bg": theme.bg,
    "--d-surface": theme.surface,
    "--d-surface-alt": theme.surfaceAlt,
    "--d-ink": theme.ink,
    "--d-muted": theme.muted,
    "--d-line": theme.line,
    "--d-accent": theme.accent,
    "--d-accent-ink": theme.accentInk,
    "--d-display": theme.display,
    "--d-body": theme.body,
    "--d-radius": theme.radius,
  } as CSSProperties;
}

export default function DemoSite({
  industry,
  tier,
  embed = false,
  children,
}: {
  industry: Industry;
  tier: Tier;
  embed?: boolean;
  children: ReactNode;
}) {
  const { theme } = industry;
  const base = `/demos/${industry.slug}/${tier}`;
  const style = demoThemeVars(industry);

  return (
    <div className="demo" style={style}>
      {!embed ? (
        <div
          className="px-4 py-1.5 text-center text-[9px] font-medium tracking-[0.14em] uppercase"
          style={{ background: "var(--d-ink)", color: "var(--d-bg)" }}
        >
          Website design · {tier === "pro" ? "Business Pro with admin dashboard" : "Basic website"} ·
          Sample content
        </div>
      ) : null}

      <DemoNav
        slug={industry.slug}
        tier={tier}
        pages={industry.pages}
        brand={industry.brand}
        navUpper={theme.navUpper}
        embed={embed}
      />

      <main>{children}</main>

      <footer className="mt-20 border-t" style={{ borderColor: "var(--d-line)" }}>
        <div className="container-d py-12">
          <div className="grid gap-9 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
            <div>
              <p
                className="text-[18px]"
                style={{
                  fontFamily: "var(--d-display)",
                  color: "var(--d-ink)",
                  letterSpacing: theme.navUpper ? "0.14em" : "-0.02em",
                  textTransform: theme.navUpper ? "uppercase" : "none",
                }}
              >
                {industry.brand}
              </p>
              <p className="mt-2 max-w-[260px] text-[11.5px] leading-relaxed" style={{ color: "var(--d-muted)" }}>
                {industry.brandNote}
              </p>
              <p className="mt-5 max-w-[280px] text-[10.5px] leading-relaxed" style={{ color: "var(--d-muted)", opacity: 0.7 }}>
                A sample website designed by Grow Online India for the{" "}
                {tier === "pro" ? "Business Pro" : "Basic"} package. All business
                details here are written examples.
              </p>
            </div>

            <div>
              <p className="text-[9.5px] font-bold uppercase tracking-[0.18em]" style={{ color: "var(--d-muted)" }}>
                Pages
              </p>
              <ul className="mt-3 space-y-2">
                {industry.pages.map((page) => (
                  <li key={page.slug || "home"}>
                    <Link
                      href={page.slug ? `${base}/${page.slug}` : base}
                      className="text-[11.5px] hover:opacity-70"
                      style={{ color: "var(--d-ink)" }}
                    >
                      {page.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="text-[9.5px] font-bold uppercase tracking-[0.18em]" style={{ color: "var(--d-muted)" }}>
                Services
              </p>
              <ul className="mt-3 space-y-2">
                {industry.services.slice(0, 4).map((service) => (
                  <li key={service.name} className="text-[11.5px]" style={{ color: "var(--d-ink)" }}>
                    {service.name}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="text-[9.5px] font-bold uppercase tracking-[0.18em]" style={{ color: "var(--d-muted)" }}>
                Contact
              </p>
              <ul className="mt-3 space-y-2 text-[11.5px]" style={{ color: "var(--d-ink)" }}>
                <li>{industry.contact.phone}</li>
                <li>{industry.contact.email}</li>
                <li className="max-w-[220px] leading-relaxed">{industry.contact.address}</li>
                <li style={{ color: "var(--d-muted)" }}>{industry.contact.hours}</li>
              </ul>
              <Link
                href={`${base}/contact`}
                className="mt-4 inline-flex px-3.5 py-2 text-[10px] font-semibold uppercase tracking-[0.08em]"
                style={{
                  background: "var(--d-accent)",
                  color: "var(--d-accent-ink)",
                  borderRadius: "var(--d-radius)",
                }}
              >
                Get in touch
              </Link>
            </div>
          </div>

          <div
            className="mt-10 flex flex-col gap-2 border-t pt-5 text-[10px] sm:flex-row sm:items-center sm:justify-between"
            style={{ borderColor: "var(--d-line)", color: "var(--d-muted)" }}
          >
            <p>© {new Date().getFullYear()} {industry.brand} · sample content.</p>
            <Link href="/portfolio" className="font-semibold hover:opacity-70">
              Designed by Grow Online India →
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
