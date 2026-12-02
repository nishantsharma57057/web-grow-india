import Image from "next/image";
import Link from "next/link";
import type { Industry, Tier } from "@/lib/industries/types";

function splitAccent(title: string, accent: string): [string, string] {
  const index = title.lastIndexOf(accent);
  if (index < 0) return [title, ""];
  return [title.slice(0, index), accent];
}

function Kicker({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <span
      className="inline-flex items-center gap-2 text-[9.5px] font-semibold uppercase tracking-[0.26em]"
      style={{ color: light ? "rgba(255,255,255,0.75)" : "var(--d-accent)" }}
    >
      <span className="h-[1px] w-6" style={{ background: light ? "rgba(255,255,255,0.5)" : "var(--d-accent)" }} />
      {children}
    </span>
  );
}

function Cta({
  href,
  children,
  solid = true,
  light = false,
}: {
  href: string;
  children: React.ReactNode;
  solid?: boolean;
  light?: boolean;
}) {
  return (
    <Link
      href={href}
      className="inline-flex items-center gap-2 px-5 py-3 text-[11px] font-semibold transition-transform duration-300 hover:-translate-y-0.5"
      style={{
        background: solid ? (light ? "#ffffff" : "var(--d-accent)") : "transparent",
        color: solid ? (light ? "var(--d-ink)" : "var(--d-accent-ink)") : light ? "#ffffff" : "var(--d-ink)",
        border: solid ? "1px solid transparent" : `1px solid ${light ? "rgba(255,255,255,0.4)" : "var(--d-line)"}`,
        borderRadius: "var(--d-radius)",
        letterSpacing: "0.04em",
      }}
    >
      {children}
      <svg viewBox="0 0 16 16" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <path d="M3 8h9M8.5 4.5 12 8l-3.5 3.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </Link>
  );
}

function Stats({
  items,
  light = false,
  bordered = true,
}: {
  items: { value: string; label: string }[];
  light?: boolean;
  bordered?: boolean;
}) {
  return (
    <div className={`flex flex-wrap gap-x-8 gap-y-4 ${bordered ? "mt-9 border-t pt-6" : ""}`} style={{ borderColor: "var(--d-line)" }}>
      {items.map((item) => (
        <div key={item.label}>
          <p
            className="text-[22px] leading-none"
            style={{ fontFamily: "var(--d-display)", color: light ? "#fff" : "var(--d-ink)" }}
          >
            {item.value}
          </p>
          <p
            className="mt-1.5 text-[9px] font-semibold uppercase tracking-[0.14em]"
            style={{ color: light ? "rgba(255,255,255,0.55)" : "var(--d-muted)" }}
          >
            {item.label}
          </p>
        </div>
      ))}
    </div>
  );
}

export default function DemoHero({
  industry,
  tier,
}: {
  industry: Industry;
  tier: Tier;
}) {
  const base = `/demos/${industry.slug}/${tier}`;
  const { hero, heroVariant: variant } = industry;
  const [before, accent] = splitAccent(hero.title, hero.accent);

  switch (variant) {
    case "editorial":
      return (
        <section className="relative pb-16 pt-10 md:pb-24 md:pt-14">
          <div className="container-d grid gap-10 md:grid-cols-[1.06fr_0.94fr] md:items-end">
            <div>
              <Kicker>{hero.eyebrow}</Kicker>
              <h1
                className="mt-5 text-[clamp(2.3rem,5.6vw,4.5rem)] font-normal leading-[0.98]"
                style={{ fontFamily: "var(--d-display)" }}
              >
                {before}
                <em style={{ color: "var(--d-accent)" }}>{accent}</em>
              </h1>
              <p className="mt-5 max-w-md text-[13px] leading-[1.75]" style={{ color: "var(--d-muted)" }}>
                {hero.sub}
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Cta href={`${base}/work`}>{hero.cta}</Cta>
                <Cta href={`${base}/contact`} solid={false}>
                  {hero.ctaAlt}
                </Cta>
              </div>
              <Stats items={hero.stats} />
            </div>
            <div className="relative">
              <div className="demo-photo aspect-[4/5] w-full" style={{ borderRadius: "var(--d-radius)" }}>
                <Image
                  src={hero.image}
                  alt={hero.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 44vw"
                  priority
                  className="object-cover"
                />
              </div>
              <div
                className="absolute -bottom-4 -left-4 hidden max-w-[190px] p-4 sm:block"
                style={{ background: "var(--d-bg)", borderRadius: "var(--d-radius)", boxShadow: "0 20px 40px -30px rgba(0,0,0,0.4)" }}
              >
                <p className="text-[9px] font-bold uppercase tracking-[0.16em]" style={{ color: "var(--d-accent)" }}>
                  Featured project
                </p>
                <p className="mt-1.5 text-[12px] leading-snug" style={{ fontFamily: "var(--d-display)", color: "var(--d-ink)" }}>
                  {industry.gallery[0]?.title}
                </p>
                <p className="mt-1 text-[9.5px]" style={{ color: "var(--d-muted)" }}>
                  {industry.gallery[0]?.meta}
                </p>
              </div>
              <span
                className="absolute -top-3 right-5 hidden h-16 w-[1px] sm:block"
                style={{ background: "var(--d-accent)" }}
              />
            </div>
          </div>
        </section>
      );

    case "beauty":
      return (
        <section className="relative overflow-hidden pb-14 pt-12">
          <div className="pointer-events-none absolute inset-x-0 top-0 h-[58%]" style={{ background: "var(--d-surface)" }} />
          <div className="container-d relative">
            <div className="mx-auto max-w-[640px] text-center">
              <Kicker>{hero.eyebrow}</Kicker>
              <h1
                className="mt-5 text-[clamp(2.4rem,5.4vw,4.2rem)] leading-[1]"
                style={{ fontFamily: "var(--d-display)", color: "var(--d-ink)" }}
              >
                {before}
                <em style={{ color: "var(--d-accent)" }}>{accent}</em>
              </h1>
              <p className="mx-auto mt-4 max-w-md text-[12.5px] leading-relaxed" style={{ color: "var(--d-muted)" }}>
                {hero.sub}
              </p>
              <div className="mt-6 flex justify-center gap-3">
                <Cta href={`${base}/contact`}>{hero.cta}</Cta>
                <Cta href={`${base}/work`} solid={false}>
                  {hero.ctaAlt}
                </Cta>
              </div>
            </div>

            <div className="relative mx-auto mt-10 max-w-[760px]">
              <div
                className="demo-photo aspect-[16/9] w-full overflow-hidden"
                style={{ borderTopLeftRadius: "999px", borderTopRightRadius: "999px", borderRadius: 0 }}
              >
                <Image
                  src={hero.image}
                  alt={hero.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 760px"
                  priority
                  className="object-cover"
                />
              </div>
              <div
                className="absolute -bottom-5 left-4 flex items-center gap-3 px-4 py-3 shadow-lg sm:left-8"
                style={{ background: "var(--d-bg)", borderRadius: "var(--d-radius)" }}
              >
                <span className="grid h-8 w-8 place-items-center rounded-full text-[11px] font-bold" style={{ background: "var(--d-accent)", color: "var(--d-accent-ink)" }}>
                  {hero.stats[0]?.value ?? ""}
                </span>
                <div>
                  <p className="text-[9px] font-bold uppercase tracking-[0.14em]" style={{ color: "var(--d-muted)" }}>
                    Bridal bookings
                  </p>
                  <p className="text-[11px]" style={{ color: "var(--d-ink)" }}>
                    Now open for 2027 dates
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="container-d mt-12">
            <Stats items={hero.stats} bordered={false} />
          </div>
        </section>
      );

    case "corporate":
      return (
        <section className="relative overflow-hidden" style={{ background: "var(--d-ink)" }}>
          <div className="absolute inset-0 md:left-auto md:w-[58%]">
            <Image
              src={hero.image}
              alt={hero.imageAlt}
              fill
              sizes="(max-width: 768px) 100vw, 58vw"
              priority
              className="object-cover"
              style={{ opacity: 0.85 }}
            />
            <div
              className="absolute inset-0"
              style={{ background: "linear-gradient(to right, var(--d-ink) 0%, rgba(18,32,25,0.75) 45%, rgba(18,32,25,0.15) 100%)" }}
            />
          </div>

          <div className="container-d relative grid gap-10 py-14 md:grid-cols-[1.05fr_0.95fr] md:items-end md:py-24">
            <div className="max-w-[520px]">
              <Kicker light>{hero.eyebrow}</Kicker>
              <h1
                className="mt-5 text-[clamp(2.2rem,4.8vw,3.9rem)] font-semibold leading-[1.02] text-white"
                style={{ fontFamily: "var(--d-display)" }}
              >
                {before}
                <span style={{ color: "var(--d-accent)" }}>{accent}</span>
              </h1>
              <p className="mt-5 max-w-md text-[12.5px] leading-[1.8] text-white/70">
                {hero.sub}
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Cta href={`${base}/listings`}>{hero.cta}</Cta>
                <Cta href={`${base}/contact`} solid={false} light>
                  {hero.ctaAlt}
                </Cta>
              </div>
              <Stats items={hero.stats} light />
            </div>

            <div
              className="mb-2 hidden p-4 md:block"
              style={{ background: "var(--d-bg)", borderRadius: "var(--d-radius)", boxShadow: "0 30px 60px -30px rgba(0,0,0,0.6)" }}
            >
              <p className="text-[9px] font-bold uppercase tracking-[0.16em]" style={{ color: "var(--d-muted)" }}>
                Find a property
              </p>
              <div className="mt-3 grid grid-cols-2 gap-2">
                {[
                  ["Location", "Pune / Bengaluru"],
                  ["Budget", "₹75L – ₹2Cr"],
                  ["Type", "Apartment"],
                  ["Status", "Ready to move"],
                ].map(([label, value]) => (
                  <div key={label} className="border px-2.5 py-2" style={{ borderColor: "var(--d-line)", borderRadius: "2px" }}>
                    <p className="text-[8px] uppercase tracking-[0.1em]" style={{ color: "var(--d-muted)" }}>
                      {label}
                    </p>
                    <p className="mt-0.5 text-[10.5px] font-medium" style={{ color: "var(--d-ink)" }}>
                      {value}
                    </p>
                  </div>
                ))}
              </div>
              <Link
                href={`${base}/listings`}
                className="mt-3 flex w-full items-center justify-center gap-2 py-2.5 text-[10.5px] font-semibold"
                style={{ background: "var(--d-accent)", color: "var(--d-accent-ink)", borderRadius: "var(--d-radius)" }}
              >
                View 18 listings
                <svg viewBox="0 0 16 16" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                  <path d="M3 8h9M8.5 4.5 12 8l-3.5 3.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
            </div>
          </div>
        </section>
      );

    case "clinical":
      return (
        <section className="relative overflow-hidden pb-16 pt-10 md:pb-24 md:pt-14">
          <div
            className="pointer-events-none absolute right-0 top-0 h-[420px] w-[420px] rounded-full"
            style={{ background: "radial-gradient(circle, color-mix(in srgb, var(--d-accent) 12%, transparent), transparent 70%)" }}
          />
          <div className="container-d relative grid gap-10 md:grid-cols-[1.02fr_0.98fr] md:items-center">
            <div>
              <div className="flex flex-wrap gap-2">
                {["Mon – Sat", "9 AM – 8 PM", "Indiranagar"].map((chip) => (
                  <span
                    key={chip}
                    className="border px-2.5 py-1 text-[9.5px] font-medium"
                    style={{ borderColor: "var(--d-line)", color: "var(--d-muted)", borderRadius: "999px", background: "var(--d-bg)" }}
                  >
                    {chip}
                  </span>
                ))}
              </div>
              <h1
                className="mt-5 text-[clamp(2.2rem,4.8vw,3.8rem)] font-bold leading-[1.02]"
                style={{ fontFamily: "var(--d-display)", color: "var(--d-ink)", letterSpacing: "-0.035em" }}
              >
                {before}
                <span style={{ color: "var(--d-accent)" }}>{accent}</span>
              </h1>
              <p className="mt-4 max-w-md text-[12.5px] leading-[1.8]" style={{ color: "var(--d-muted)" }}>
                {hero.sub}
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Cta href={`${base}/contact`}>{hero.cta}</Cta>
                <Cta href={`${base}/doctors`} solid={false}>
                  {hero.ctaAlt}
                </Cta>
              </div>
              <Stats items={hero.stats} />
            </div>
            <div className="relative">
              <div className="demo-photo aspect-[4/3] w-full" style={{ borderRadius: "var(--d-radius)" }}>
                <Image
                  src={hero.image}
                  alt={hero.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 46vw"
                  priority
                  className="object-cover"
                />
              </div>
              <div
                className="absolute -bottom-5 left-5 flex items-center gap-3 px-4 py-3"
                style={{ background: "var(--d-bg)", borderRadius: "var(--d-radius)", boxShadow: "0 16px 40px -24px rgba(15,42,61,0.4)" }}
              >
                <span className="grid h-8 w-8 place-items-center rounded-full text-[10px] font-bold" style={{ background: "var(--d-surface)", color: "var(--d-accent)" }}>
                  4.9
                </span>
                <div>
                  <p className="text-[10.5px] font-semibold" style={{ color: "var(--d-ink)" }}>
                    Next appointment
                  </p>
                  <p className="text-[9.5px]" style={{ color: "var(--d-muted)" }}>
                    Today, 4:30 PM · 2 slots left
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      );

    case "romantic":
      return (
        <section className="relative flex min-h-[520px] items-center justify-center overflow-hidden md:min-h-[620px]">
          <Image
            src={hero.image}
            alt={hero.imageAlt}
            fill
            sizes="100vw"
            priority
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/25 to-black/60" />
          <div className="relative mx-4 w-full max-w-[860px] border border-white/25 px-5 py-12 text-center text-white sm:mx-6 md:px-16 md:py-16" style={{ borderRadius: "var(--d-radius)" }}>
            <span className="text-[9px] font-medium uppercase tracking-[0.3em] text-white/70">
              {hero.eyebrow}
            </span>
            <h1
              className="mx-auto mt-5 max-w-[16ch] text-[clamp(2.2rem,5.2vw,3.9rem)] leading-[1.06]"
              style={{ fontFamily: "var(--d-display)" }}
            >
              {before}
              <em style={{ color: "#f2e6d2" }}>{accent}</em>
            </h1>
            <p className="mx-auto mt-4 max-w-sm text-[12px] leading-[1.8] text-white/75">
              {hero.sub}
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <Cta href={`${base}/contact`} light>
                {hero.cta}
              </Cta>
              <Cta href={`${base}/weddings`} solid={false} light>
                {hero.ctaAlt}
              </Cta>
            </div>
          </div>
        </section>
      );

    case "photo":
      return (
        <section className="pt-12 md:pt-16">
          <div className="container-d">
            <div className="mx-auto max-w-[720px] text-center">
              <span
                className="text-[9px] font-medium uppercase"
                style={{ color: "var(--d-muted)", letterSpacing: "0.36em" }}
              >
                {hero.eyebrow}
              </span>
              <h1
                className="mt-5 text-[clamp(2.1rem,4.6vw,3.7rem)] leading-[1.1]"
                style={{ fontFamily: "var(--d-display)", color: "var(--d-ink)" }}
              >
                {before}
                <em>{accent}</em>
              </h1>
              <div className="mx-auto mt-6 h-[1px] w-12" style={{ background: "var(--d-accent)" }} />
              <p className="mx-auto mt-5 max-w-sm text-[11.5px] leading-[1.9]" style={{ color: "var(--d-muted)" }}>
                {hero.sub}
              </p>
              <Link
                href={`${base}/contact`}
                className="mt-5 inline-block border-b pb-0.5 text-[10px] font-medium uppercase tracking-[0.2em]"
                style={{ color: "var(--d-ink)", borderColor: "var(--d-accent)" }}
              >
                {hero.cta} →
              </Link>
            </div>
          </div>

          <div className="relative mt-10 h-[300px] w-full overflow-hidden sm:h-[400px] md:h-[520px]">
            <Image
              src={hero.image}
              alt={hero.imageAlt}
              fill
              sizes="100vw"
              priority
              className="object-cover"
            />
          </div>
          <div className="container-d flex flex-wrap items-center justify-between gap-4 border-b py-4" style={{ borderColor: "var(--d-line)" }}>
            <p className="text-[9.5px] uppercase tracking-[0.2em]" style={{ color: "var(--d-muted)" }}>
              {industry.gallery[0]?.title} · {industry.gallery[0]?.meta}
            </p>
            <div className="flex gap-6 text-[9.5px] uppercase tracking-[0.16em]" style={{ color: "var(--d-muted)" }}>
              {hero.stats.map((stat) => (
                <span key={stat.label}>
                  {stat.value} {stat.label}
                </span>
              ))}
            </div>
          </div>
        </section>
      );

    case "campus":
      return (
        <section>
          <div
            className="px-4 py-2 text-center text-[9.5px] font-medium tracking-[0.06em]"
            style={{ background: "var(--d-accent)", color: "var(--d-accent-ink)" }}
          >
            Admissions open for 2027 · Scholarship test on 14 December ·{" "}
            <Link href={`${base}/contact`} className="underline underline-offset-2">
              Register
            </Link>
          </div>
          <div className="container-d grid gap-10 py-12 md:grid-cols-[1.08fr_0.92fr] md:items-center md:py-16">
            <div>
              <span
                className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-[9px] font-bold uppercase tracking-[0.14em]"
                style={{ background: "var(--d-surface)", color: "var(--d-accent)" }}
              >
                Indore · Since 2014
              </span>
              <h1
                className="mt-5 text-[clamp(2.2rem,4.8vw,3.7rem)] font-bold leading-[1.04]"
                style={{ fontFamily: "var(--d-display)", color: "var(--d-ink)" }}
              >
                {before}
                <span style={{ color: "var(--d-accent)" }}>{accent}</span>
              </h1>
              <p className="mt-4 max-w-md text-[12.5px] leading-[1.8]" style={{ color: "var(--d-muted)" }}>
                {hero.sub}
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Cta href={`${base}/contact`}>{hero.cta}</Cta>
                <Cta href={`${base}/courses`} solid={false}>
                  {hero.ctaAlt}
                </Cta>
              </div>
              <div className="mt-8 grid grid-cols-3 gap-3">
                {hero.stats.map((stat) => (
                  <div key={stat.label} className="border px-3 py-3" style={{ borderColor: "var(--d-line)", borderRadius: "var(--d-radius)", background: "var(--d-bg)" }}>
                    <p className="text-[17px] font-bold leading-none" style={{ fontFamily: "var(--d-display)", color: "var(--d-ink)" }}>
                      {stat.value}
                    </p>
                    <p className="mt-1.5 text-[8.5px] font-semibold uppercase tracking-[0.1em]" style={{ color: "var(--d-muted)" }}>
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="demo-photo aspect-[4/3] w-full" style={{ borderRadius: "var(--d-radius)" }}>
                <Image
                  src={hero.image}
                  alt={hero.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 44vw"
                  priority
                  className="object-cover"
                />
              </div>
              <div
                className="absolute -bottom-4 -right-2 px-4 py-3 sm:-right-4"
                style={{ background: "var(--d-bg)", borderRadius: "var(--d-radius)", boxShadow: "0 18px 40px -26px rgba(18,26,56,0.45)" }}
              >
                <p className="text-[9px] font-bold uppercase tracking-[0.12em]" style={{ color: "var(--d-muted)" }}>
                  Batch strength
                </p>
                <p className="mt-0.5 text-[13px] font-bold" style={{ color: "var(--d-ink)" }}>
                  18 students only
                </p>
              </div>
            </div>
          </div>
        </section>
      );

    case "resort":
      return (
        <section className="relative">
          <div className="relative min-h-[500px] overflow-hidden md:min-h-[640px]">
            <Image
              src={hero.image}
              alt={hero.imageAlt}
              fill
              sizes="100vw"
              priority
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-black/25" />
            <div className="container-d absolute inset-x-0 bottom-0 pb-24 text-white md:pb-28">
              <span className="text-[9px] uppercase tracking-[0.3em] text-white/75">
                {hero.eyebrow}
              </span>
              <h1
                className="mt-4 max-w-[15ch] text-[clamp(2.4rem,5.4vw,4.2rem)] leading-[1.02]"
                style={{ fontFamily: "var(--d-display)" }}
              >
                {before}
                <em style={{ color: "#f0e6d2" }}>{accent}</em>
              </h1>
              <p className="mt-4 max-w-md text-[12px] leading-[1.9] text-white/75">
                {hero.sub}
              </p>
            </div>
          </div>

          <div className="container-d relative -mt-14">
            <div
              className="grid gap-3 p-4 shadow-[0_24px_60px_-30px_rgba(0,0,0,0.35)] sm:grid-cols-2 md:grid-cols-[1fr_1fr_1fr_auto] md:items-end"
              style={{ background: "var(--d-bg)", borderRadius: "var(--d-radius)" }}
            >
              {[
                ["Arrive", "24 December"],
                ["Depart", "27 December"],
                ["Guests", "2 adults"],
              ].map(([label, value]) => (
                <div key={label}>
                  <p className="text-[8.5px] font-bold uppercase tracking-[0.14em]" style={{ color: "var(--d-muted)" }}>
                    {label}
                  </p>
                  <p className="mt-1 border-b pb-1.5 text-[12px]" style={{ borderColor: "var(--d-line)", color: "var(--d-ink)" }}>
                    {value}
                  </p>
                </div>
              ))}
              <Link
                href={`${base}/contact`}
                className="flex items-center justify-center px-5 py-3 text-[10.5px] font-semibold"
                style={{ background: "var(--d-accent)", color: "var(--d-accent-ink)", borderRadius: "var(--d-radius)" }}
              >
                Check availability
              </Link>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-8">
              {hero.stats.map((stat) => (
                <div key={stat.label} className="flex items-baseline gap-2">
                  <span className="text-[18px]" style={{ fontFamily: "var(--d-display)", color: "var(--d-ink)" }}>
                    {stat.value}
                  </span>
                  <span className="text-[9.5px] uppercase tracking-[0.12em]" style={{ color: "var(--d-muted)" }}>
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>
      );

    case "boutique":
    default:
      return (
        <section className="pb-14 pt-10 md:pb-20">
          <div className="container-d">
            <div className="flex flex-col items-center">
              <span
                className="grid h-10 w-10 place-items-center rounded-full border text-[12px]"
                style={{ borderColor: "var(--d-accent)", color: "var(--d-accent)" }}
              >
                R
              </span>
              <span className="mt-3 text-[9px] uppercase" style={{ color: "var(--d-muted)", letterSpacing: "0.34em" }}>
                {hero.eyebrow}
              </span>
            </div>

            <div className="mt-10 grid gap-8 md:grid-cols-2 md:items-center md:gap-14">
              <div className="relative order-2 md:order-1">
                <div className="demo-photo aspect-[4/5] w-full">
                  <Image
                    src={hero.image}
                    alt={hero.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 44vw"
                    priority
                    className="object-cover"
                  />
                </div>
                <div
                  className="absolute bottom-4 left-4 max-w-[170px] px-3 py-2.5"
                  style={{ background: "var(--d-bg)", borderRadius: "var(--d-radius)" }}
                >
                  <p className="text-[8px] uppercase tracking-[0.16em]" style={{ color: "var(--d-muted)" }}>
                    {industry.gallery[0]?.title}
                  </p>
                  <p className="mt-0.5 text-[10.5px]" style={{ color: "var(--d-ink)" }}>
                    {industry.gallery[0]?.meta}
                  </p>
                </div>
              </div>

              <div className="order-1 md:order-2">
                <h1
                  className="text-[clamp(2.2rem,5vw,4rem)] font-light leading-[1.08]"
                  style={{ fontFamily: "var(--d-display)", color: "var(--d-ink)" }}
                >
                  {before}
                  <span style={{ color: "var(--d-accent)" }}>{accent}</span>
                </h1>
                <div className="mt-6 h-[1px] w-14" style={{ background: "var(--d-accent)" }} />
                <p className="mt-6 max-w-sm text-[12px] leading-[1.9]" style={{ color: "var(--d-muted)" }}>
                  {hero.sub}
                </p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <Cta href={`${base}/collections`}>{hero.cta}</Cta>
                  <Cta href={`${base}/contact`} solid={false}>
                    {hero.ctaAlt}
                  </Cta>
                </div>
                <div className="mt-8 grid grid-cols-3 gap-4 border-t pt-6" style={{ borderColor: "var(--d-line)" }}>
                  {hero.stats.map((stat) => (
                    <div key={stat.label}>
                      <p className="text-[10px] uppercase tracking-[0.1em]" style={{ color: "var(--d-ink)" }}>
                        {stat.value}
                      </p>
                      <p className="mt-1 text-[9px]" style={{ color: "var(--d-muted)" }}>
                        {stat.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      );
  }
}
