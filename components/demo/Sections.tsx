import Image from "next/image";
import Link from "next/link";
import type { Industry, Tier } from "@/lib/industries/types";

type BaseProps = { industry: Industry; tier: Tier };

export function pageBase(industry: Industry, tier: Tier) {
  return `/demos/${industry.slug}/${tier}`;
}

export function SectionHead({
  kicker,
  title,
  text,
  align = "left",
}: {
  kicker: string;
  title: string;
  text?: string;
  align?: "left" | "center";
}) {
  return (
    <div className={align === "center" ? "mx-auto max-w-[600px] text-center" : "max-w-[560px]"}>
      <span
        className="inline-flex items-center gap-2 text-[9px] font-semibold uppercase tracking-[0.26em]"
        style={{ color: "var(--d-accent)" }}
      >
        <span className="h-[1px] w-5" style={{ background: "var(--d-accent)" }} />
        {kicker}
      </span>
      <h2
        className="mt-3 text-[clamp(1.6rem,3.2vw,2.5rem)] leading-[1.1]"
        style={{ fontFamily: "var(--d-display)", color: "var(--d-ink)" }}
      >
        {title}
      </h2>
      {text ? (
        <p className="mt-3 text-[12px] leading-[1.8]" style={{ color: "var(--d-muted)" }}>
          {text}
        </p>
      ) : null}
    </div>
  );
}

export function PageHeader({
  kicker,
  title,
  text,
}: {
  kicker: string;
  title: string;
  text?: string;
}) {
  return (
    <section className="pt-12 md:pt-16">
      <div className="container-d border-b pb-8" style={{ borderColor: "var(--d-line)" }}>
        <span className="text-[9px] font-semibold uppercase tracking-[0.28em]" style={{ color: "var(--d-accent)" }}>
          {kicker}
        </span>
        <h1
          className="mt-3 max-w-[18ch] text-[clamp(2rem,4.6vw,3.4rem)] leading-[1.05]"
          style={{ fontFamily: "var(--d-display)", color: "var(--d-ink)" }}
        >
          {title}
        </h1>
        {text ? (
          <p className="mt-4 max-w-lg text-[12.5px] leading-[1.8]" style={{ color: "var(--d-muted)" }}>
            {text}
          </p>
        ) : null}
      </div>
    </section>
  );
}

export function IntroSection({ industry, tier }: BaseProps) {
  const base = pageBase(industry, tier);
  return (
    <section className="py-14 md:py-20">
      <div className="container-d grid gap-10 md:grid-cols-[0.9fr_1.1fr]">
        <div>
          <SectionHead kicker="Welcome" title={industry.about.title} />
        </div>
        <div>
          {industry.about.paragraphs.map((paragraph) => (
            <p key={paragraph.slice(0, 24)} className="mb-3 text-[12.5px] leading-[1.9]" style={{ color: "var(--d-muted)" }}>
              {paragraph}
            </p>
          ))}
          <Link
            href={`${base}/about`}
            className="mt-3 inline-flex items-center gap-2 border-b pb-1 text-[10px] font-semibold uppercase tracking-[0.16em]"
            style={{ color: "var(--d-ink)", borderColor: "var(--d-accent)" }}
          >
            More about us
            <svg viewBox="0 0 16 16" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <path d="M3 8h9M8.5 4.5 12 8l-3.5 3.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}

export function GallerySection({
  industry,
  tier,
  title,
  kicker,
  text,
  limit,
}: BaseProps & { title: string; kicker: string; text?: string; limit?: number }) {
  const base = pageBase(industry, tier);
  const items = limit ? industry.gallery.slice(0, limit) : industry.gallery;
  const layout =
    industry.heroVariant === "editorial" ||
    industry.heroVariant === "photo" ||
    industry.heroVariant === "boutique"
      ? "masonry"
      : industry.heroVariant === "romantic" ||
          industry.heroVariant === "resort" ||
          industry.heroVariant === "beauty"
        ? "immersive"
        : "cards";

  return (
    <section className="py-14 md:py-20">
      <div className="container-d">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHead kicker={kicker} title={title} text={text} />
          {limit ? (
            <Link
              href={`${base}/${industry.pages[1]?.slug ?? "work"}`}
              className="border-b pb-1 text-[10px] font-semibold uppercase tracking-[0.16em]"
              style={{ color: "var(--d-ink)", borderColor: "var(--d-accent)" }}
            >
              View all
            </Link>
          ) : null}
        </div>

        {layout === "masonry" ? (
          <div className="mt-8 columns-2 gap-4 md:columns-3 [&>*]:mb-4">
            {items.map((item) => (
              <figure key={item.title} className="break-inside-avoid">
                <div
                  className={`demo-photo w-full ${item.tall ? "aspect-[3/4]" : "aspect-[4/3]"}`}
                  style={{ borderRadius: "var(--d-radius)" }}
                >
                  <Image
                    src={item.src}
                    alt={item.title}
                    fill
                    sizes="(max-width: 768px) 50vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="mt-2 flex items-start justify-between gap-3">
                  <span className="text-[10.5px]" style={{ color: "var(--d-ink)", fontFamily: "var(--d-display)" }}>
                    {item.title}
                  </span>
                  <span className="shrink-0 text-[9px] uppercase tracking-[0.08em]" style={{ color: "var(--d-muted)" }}>
                    {item.meta}
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        ) : layout === "immersive" ? (
          <div className="mt-8 space-y-4">
            {items.map((item, index) => (
              <figure
                key={`${item.title}-${index}`}
                className={`demo-photo relative w-full ${index === 0 ? "aspect-[16/9]" : "aspect-[16/7]"}`}
                style={{ borderRadius: "var(--d-radius)" }}
              >
                <Image
                  src={item.src}
                  alt={item.title}
                  fill
                  sizes="100vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent" />
                <figcaption className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-2 p-4 text-white">
                  <span className="text-[15px]" style={{ fontFamily: "var(--d-display)" }}>
                    {item.title}
                  </span>
                  <span className="text-[9px] uppercase tracking-[0.16em] text-white/70">
                    {item.meta}
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        ) : (
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((item) => (
              <article
                key={item.title}
                className="overflow-hidden border"
                style={{ borderColor: "var(--d-line)", borderRadius: "var(--d-radius)", background: "var(--d-bg)" }}
              >
                <div className="demo-photo aspect-[4/3] w-full">
                  <Image
                    src={item.src}
                    alt={item.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-3.5">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-[12px] font-semibold" style={{ color: "var(--d-ink)", fontFamily: "var(--d-display)" }}>
                      {item.title}
                    </h3>
                    {industry.heroVariant === "corporate" ? (
                      <span className="shrink-0 rounded-full px-2 py-0.5 text-[8.5px] font-semibold" style={{ background: "var(--d-surface)", color: "var(--d-accent)" }}>
                        Available
                      </span>
                    ) : null}
                  </div>
                  <div className="mt-2 flex items-center justify-between gap-2">
                    <span className="text-[10px]" style={{ color: "var(--d-muted)" }}>
                      {item.meta}
                    </span>
                    <Link
                      href={`${base}/contact`}
                      className="text-[9px] font-bold uppercase tracking-[0.1em]"
                      style={{ color: "var(--d-accent)" }}
                    >
                      Enquire
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export function ServicesSection({
  industry,
  tier,
  title = "Services",
  kicker = "What we do",
  text,
  compact = false,
}: BaseProps & { title?: string; kicker?: string; text?: string; compact?: boolean }) {
  const base = pageBase(industry, tier);
  const layout =
    industry.heroVariant === "editorial" ||
    industry.heroVariant === "photo" ||
    industry.heroVariant === "boutique" ||
    industry.heroVariant === "romantic"
      ? "list"
      : "cards";

  const services = compact ? industry.services.slice(0, 4) : industry.services;

  return (
    <section className="border-y py-14 md:py-20" style={{ borderColor: "var(--d-line)", background: "var(--d-surface)" }}>
      <div className="container-d">
        <SectionHead kicker={kicker} title={title} text={text} />

        {layout === "list" ? (
          <div className="mt-9 border-t" style={{ borderColor: "var(--d-line)" }}>
            {services.map((service, index) => (
              <Link
                key={service.name}
                href={`${base}/contact`}
                className="group grid gap-2 border-b py-5 sm:grid-cols-[40px_1.1fr_1.6fr_auto] sm:items-center sm:gap-5"
                style={{ borderColor: "var(--d-line)" }}
              >
                <span className="text-[10px] font-semibold" style={{ color: "var(--d-accent)" }}>
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="text-[15px] transition-opacity group-hover:opacity-60" style={{ fontFamily: "var(--d-display)", color: "var(--d-ink)" }}>
                  {service.name}
                </span>
                <span className="text-[11px] leading-relaxed" style={{ color: "var(--d-muted)" }}>
                  {service.description}
                </span>
                <span className="text-[11px] font-semibold whitespace-nowrap" style={{ color: "var(--d-ink)" }}>
                  {service.price}
                </span>
              </Link>
            ))}
          </div>
        ) : (
          <div className="mt-9 grid gap-4 sm:grid-cols-2">
            {services.map((service) => (
              <div
                key={service.name}
                className="flex flex-col justify-between border p-5"
                style={{ borderColor: "var(--d-line)", borderRadius: "var(--d-radius)", background: "var(--d-bg)" }}
              >
                <div>
                  <h3 className="text-[15px]" style={{ fontFamily: "var(--d-display)", color: "var(--d-ink)" }}>
                    {service.name}
                  </h3>
                  <p className="mt-2 text-[11px] leading-[1.8]" style={{ color: "var(--d-muted)" }}>
                    {service.description}
                  </p>
                </div>
                <div className="mt-5 flex items-center justify-between border-t pt-3" style={{ borderColor: "var(--d-line)" }}>
                  <span className="text-[11px] font-semibold" style={{ color: "var(--d-accent)" }}>
                    {service.price ?? "On request"}
                  </span>
                  <Link
                    href={`${base}/contact`}
                    className="text-[9px] font-bold uppercase tracking-[0.12em]"
                    style={{ color: "var(--d-ink)" }}
                  >
                    Enquire →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export function AboutSection({ industry, tier, full = false }: BaseProps & { full?: boolean }) {
  const base = pageBase(industry, tier);
  return (
    <section className="py-14 md:py-20">
      <div className="container-d grid gap-10 md:grid-cols-2 md:items-center md:gap-14">
        <div className={`demo-photo aspect-[4/3] w-full ${industry.heroVariant === "boutique" ? "md:order-2" : ""}`} style={{ borderRadius: "var(--d-radius)" }}>
          <Image
            src={industry.about.image}
            alt={`${industry.brand} — ${industry.about.title}`}
            fill
            sizes="(max-width: 768px) 100vw, 48vw"
            className="object-cover"
          />
        </div>
        <div>
          <SectionHead kicker="About" title={industry.about.title} />
          {(full ? industry.about.paragraphs : industry.about.paragraphs.slice(0, 2)).map((paragraph) => (
            <p key={paragraph.slice(0, 20)} className="mt-3 text-[12px] leading-[1.9]" style={{ color: "var(--d-muted)" }}>
              {paragraph}
            </p>
          ))}

          <div className="mt-6 space-y-3">
            {industry.about.points.map((point) => (
              <div key={point.title} className="flex gap-3">
                <span
                  className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full"
                  style={{ background: "var(--d-surface)", color: "var(--d-accent)" }}
                >
                  <svg viewBox="0 0 16 16" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path d="m3.5 8.4 2.9 2.8 6-6.4" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <div>
                  <p className="text-[11.5px] font-semibold" style={{ color: "var(--d-ink)" }}>
                    {point.title}
                  </p>
                  <p className="text-[10.5px] leading-relaxed" style={{ color: "var(--d-muted)" }}>
                    {point.text}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {!full ? (
            <Link
              href={`${base}/contact`}
              className="mt-7 inline-flex px-5 py-2.5 text-[10px] font-semibold"
              style={{ background: "var(--d-accent)", color: "var(--d-accent-ink)", borderRadius: "var(--d-radius)" }}
            >
              Talk to us
            </Link>
          ) : null}
        </div>
      </div>
    </section>
  );
}

export function ProcessSection({ industry }: BaseProps) {
  if (!industry.process) return null;
  return (
    <section className="py-14 md:py-20" style={{ background: "var(--d-surface)" }}>
      <div className="container-d">
        <SectionHead kicker="Process" title={industry.process.title} align="center" />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {industry.process.steps.map((step, index) => (
            <div key={step.title} className="border-t pt-5" style={{ borderColor: "var(--d-accent)" }}>
              <p className="text-[10px] font-semibold tracking-[0.16em]" style={{ color: "var(--d-accent)" }}>
                {String(index + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-3 text-[15px]" style={{ fontFamily: "var(--d-display)", color: "var(--d-ink)" }}>
                {step.title}
              </h3>
              <p className="mt-2 text-[11px] leading-[1.8]" style={{ color: "var(--d-muted)" }}>
                {step.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function TestimonialsSection({ industry }: BaseProps) {
  return (
    <section className="py-14 md:py-20">
      <div className="container-d">
        <div className="grid gap-6 md:grid-cols-2">
          {industry.testimonials.slice(0, 2).map((testimonial) => (
            <figure
              key={testimonial.name}
              className="border p-6 md:p-8"
              style={{ borderColor: "var(--d-line)", borderRadius: "var(--d-radius)", background: "var(--d-surface)" }}
            >
              <span className="block text-[30px] leading-none" style={{ fontFamily: "var(--d-display)", color: "var(--d-accent)" }}>
                &ldquo;
              </span>
              <blockquote className="mt-2 text-[14px] leading-[1.65]" style={{ fontFamily: "var(--d-display)", color: "var(--d-ink)" }}>
                {testimonial.quote}
              </blockquote>
              <figcaption className="mt-5 text-[9.5px] uppercase tracking-[0.14em]" style={{ color: "var(--d-muted)" }}>
                {testimonial.name} · {testimonial.meta}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

export function TeamSection({
  industry,
  tier,
  title,
  kicker = "Our people",
}: BaseProps & { title: string; kicker?: string }) {
  const teamModule = industry.admin.modules.find(
    (module) => module.key === "doctors" || module.key === "faculty",
  );
  if (!teamModule) return null;
  const base = pageBase(industry, tier);

  return (
    <section className="py-14 md:py-20">
      <div className="container-d">
        <SectionHead kicker={kicker} title={title} />
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {teamModule.rows.map((row, index) => (
            <div
              key={row[0]}
              className="flex items-center gap-4 border p-4"
              style={{ borderColor: "var(--d-line)", borderRadius: "var(--d-radius)" }}
            >
              <span
                className="grid h-12 w-12 shrink-0 place-items-center rounded-full text-[13px] font-semibold"
                style={{ background: "var(--d-surface)", color: "var(--d-accent)", fontFamily: "var(--d-display)" }}
              >
                {row[0]
                  .replace(/^(Dr\.|Mrs\.|Mr\.|Ms\.)\s*/i, "")
                  .split(" ")
                  .map((part) => part[0])
                  .join("")
                  .slice(0, 2)}
              </span>
              <div className="min-w-0">
                <p className="truncate text-[12.5px] font-semibold" style={{ color: "var(--d-ink)" }}>
                  {row[0]}
                </p>
                <p className="mt-0.5 truncate text-[10px]" style={{ color: "var(--d-muted)" }}>
                  {row[1]}
                </p>
                <p className="mt-1 text-[9px] uppercase tracking-[0.1em]" style={{ color: "var(--d-accent)" }}>
                  {row[2] ?? `0${index + 1}`}
                </p>
              </div>
            </div>
          ))}
        </div>
        <p className="mt-5 text-[10px]" style={{ color: "var(--d-muted)" }}>
          Sample profiles shown for demonstration.{" "}
          <Link href={`${base}/contact`} className="underline underline-offset-2">
            Book an appointment
          </Link>
        </p>
      </div>
    </section>
  );
}

export function CtaSection({
  industry,
  tier,
  title,
  text,
}: BaseProps & { title?: string; text?: string }) {
  const base = pageBase(industry, tier);
  const lastPage = industry.pages[industry.pages.length - 1];
  return (
    <section className="py-14 md:py-20">
      <div className="container-d">
        <div
          className="relative overflow-hidden px-6 py-10 md:px-12 md:py-14"
          style={{ background: "var(--d-ink)", borderRadius: "var(--d-radius)" }}
        >
          <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full" style={{ background: "color-mix(in srgb, var(--d-accent) 30%, transparent)", filter: "blur(60px)" }} />
          <div className="relative flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-[9px] font-semibold uppercase tracking-[0.26em]" style={{ color: "var(--d-accent)" }}>
                {industry.brand}
              </p>
              <h2 className="mt-3 max-w-[22ch] text-[clamp(1.6rem,3.4vw,2.5rem)] leading-[1.1] text-white" style={{ fontFamily: "var(--d-display)" }}>
                {title ?? "Let's talk about your requirements."}
              </h2>
              <p className="mt-3 max-w-md text-[11.5px] leading-[1.8] text-white/60">
                {text ?? "Share a few details and we will come back with availability, a clear scope and a fixed price."}
              </p>
            </div>
            <Link
              href={`${base}/${lastPage.slug}`}
              className="inline-flex shrink-0 items-center gap-2 px-6 py-3.5 text-[11px] font-semibold"
              style={{ background: "var(--d-accent)", color: "var(--d-accent-ink)", borderRadius: "var(--d-radius)" }}
            >
              {lastPage.label}
              <svg viewBox="0 0 16 16" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <path d="M3 8h9M8.5 4.5 12 8l-3.5 3.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export function StatsBand({ industry }: BaseProps) {
  return (
    <section className="border-y" style={{ borderColor: "var(--d-line)" }}>
      <div className="container-d grid gap-6 py-7 sm:grid-cols-3">
        {industry.hero.stats.map((stat) => (
          <div key={stat.label} className="flex items-baseline gap-3">
            <span className="text-[20px]" style={{ fontFamily: "var(--d-display)", color: "var(--d-ink)" }}>
              {stat.value}
            </span>
            <span className="text-[9.5px] uppercase tracking-[0.12em]" style={{ color: "var(--d-muted)" }}>
              {stat.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
