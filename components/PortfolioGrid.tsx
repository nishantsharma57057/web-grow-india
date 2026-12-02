import Link from "next/link";
import MiniSite, { type MiniPreset } from "./MiniSite";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { industries } from "@/lib/industries";

const presetBySlug: Record<string, MiniPreset> = {
  "interior-designers": "interior",
  "makeup-artists": "makeup",
  "real-estate": "realestate",
  "dental-clinics": "dental",
  "wedding-planners": "wedding",
  "wedding-photographers": "photographer",
  "coaching-institutes": "coaching",
  "hotels-resorts": "hotel",
  "jewellery-boutiques": "jewellery",
};

export default function PortfolioGrid({ compact = false }: { compact?: boolean }) {
  return (
    <section id="portfolio" className="relative scroll-mt-24 py-20 md:py-28">
      <div className="container-x">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            index="03"
            eyebrow="Industry demos"
            title={
              <>
                See what your business
                <br />
                could look like online.
              </>
            }
            description="Explore professionally designed website examples created for different industries. Choose your business category and explore the right website solution."
          />
          <div className="flex shrink-0 items-center gap-3 rounded-2xl border border-line bg-cream px-4 py-3.5">
            <span className="font-display text-[28px] font-extrabold leading-none text-ink">
              9
            </span>
            <p className="text-[11px] leading-tight text-slate">
              industries
              <br />
              <span className="text-ink">× 2 versions each</span>
            </p>
            <span className="mx-1 h-8 w-px bg-line" />
            <p className="max-w-[110px] text-[11px] leading-tight text-slate">
              Basic portfolio or full admin dashboard
            </p>
          </div>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {industries.map((industry, index) => {
            const preset = presetBySlug[industry.slug] ?? "interior";
            return (
              <Reveal key={industry.slug} delay={(index % 3) * 60}>
                <article
                  id={compact ? undefined : industry.slug}
                  className="group flex h-full scroll-mt-28 flex-col overflow-hidden rounded-2xl border border-line bg-cream transition-all duration-400 hover:-translate-y-1 hover:shadow-[0_30px_70px_-45px_rgba(7,12,26,0.55)]"
                >
                  <Link
                    href={`/demos/${industry.slug}/basic`}
                    className="relative block overflow-hidden bg-[#0f172b] p-4 pb-0"
                    aria-label={`Open the ${industry.name} basic demo website`}
                  >
                    <div className="pointer-events-none absolute inset-0 grid-lines opacity-40" />
                    <div className="relative transition-transform duration-500 group-hover:scale-[1.015]">
                      <MiniSite preset={preset} />
                    </div>
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#0f172b] to-transparent" />
                    <span className="absolute right-4 top-4 rounded-full border border-white/20 bg-ink/80 px-2.5 py-1 text-[9.5px] font-bold uppercase tracking-[0.12em] text-white/80 backdrop-blur">
                      18 demo sites
                    </span>
                  </Link>

                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="font-display text-[15.5px] font-bold leading-tight text-ink">
                        {industry.name}
                      </h3>
                      <span className="mt-0.5 shrink-0 font-display text-[10px] font-bold tracking-[0.1em] text-slate/40">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <p className="mt-2 text-[12.5px] leading-relaxed text-slate">
                      {industry.tagline}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {industry.cardPoints.map((point) => (
                        <span
                          key={point}
                          className="rounded-full bg-paper px-2 py-1 text-[10px] font-medium text-charcoal/60 ring-1 ring-line"
                        >
                          {point}
                        </span>
                      ))}
                    </div>

                    <div className="mt-auto pt-5">
                      <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.16em] text-slate/60">
                        Choose a version
                      </p>
                      <div className="flex gap-2">
                        <Link
                          href={`/demos/${industry.slug}/basic`}
                          className="btn btn-outline btn-sm flex-1"
                        >
                          Basic Website
                        </Link>
                        <Link
                          href={`/demos/${industry.slug}/pro`}
                          className="btn btn-dark btn-sm flex-1"
                        >
                          Business Pro
                          <span className="h-1.5 w-1.5 rounded-full bg-lime" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-dashed border-ink/15 bg-paper/60 px-5 py-4 sm:flex-row sm:items-center">
          <p className="text-[12.5px] leading-relaxed text-slate">
            Every demo is a sample design by WEB GROW INDIA. Business names and
            admin data inside demos are fictional.
          </p>
          <Link
            href="/start-project"
            className="text-[12.5px] font-bold text-ink underline decoration-electric decoration-2 underline-offset-4 transition-colors hover:text-electric"
          >
            Build one for my business →
          </Link>
        </div>
      </div>
    </section>
  );
}
