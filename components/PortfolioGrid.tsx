import Link from "next/link";
import MiniSite, { type MiniPreset } from "./MiniSite";
import Reveal from "./Reveal";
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
    <section id="portfolio" className="ag-section ag-work">
      <div className="ag-shell">
        <Reveal>
          <div className="ag-head-row">
            <div>
              <span className="ag-eyebrow">Portfolio</span>
              <h2 className="ag-h2">See what your business could look like online.</h2>
            </div>
            <div className="ag-mini-stats is-light" style={{ minWidth: 260 }}>
              <div>
                <strong>9</strong>
                <span>industries covered</span>
              </div>
              <div>
                <strong>2</strong>
                <span>versions of each portfolio site</span>
              </div>
            </div>
          </div>
          <p className="ag-lede">
            Professionally designed website examples created for different
            industries. Choose your business category and open the Basic site or
            the Business Pro version with an admin dashboard.
          </p>
        </Reveal>

        <div className="ag-work-grid is-three">
          {industries.map((industry, index) => {
            const preset = presetBySlug[industry.slug] ?? "interior";
            return (
              <Reveal key={industry.slug} delay={(index % 3) * 70} className="ag-cell">
                <article
                  id={compact ? undefined : industry.slug}
                  className="ag-work-card"
                  style={{ scrollMarginTop: 110 }}
                >
                  <Link
                    href={`/demos/${industry.slug}/basic`}
                    className="ag-browser"
                    aria-label={`Open the ${industry.name} basic demo website`}
                  >
                    <div className="ag-browser-bar" aria-hidden="true">
                      <i />
                      <i />
                      <i />
                      <span />
                    </div>
                    <div style={{ padding: 12 }}>
                      <MiniSite preset={preset} />
                    </div>
                  </Link>

                  <div className="ag-work-meta">
                    <div>
                      <small>
                        Portfolio sample · {String(index + 1).padStart(2, "0")}
                      </small>
                      <h3>{industry.name}</h3>
                    </div>
                  </div>
                  <p style={{ marginTop: 6, fontSize: 12.5, lineHeight: 1.6, color: "var(--ag-muted)" }}>
                    {industry.tagline}
                  </p>

                  <div className="ag-tags">
                    {industry.cardPoints.slice(0, 3).map((point) => (
                      <span className="ag-tag" key={point}>
                        {point}
                      </span>
                    ))}
                  </div>

                  <div className="ag-work-links">
                    <Link href={`/demos/${industry.slug}/basic`} className="ag-btn ag-btn-outline">
                      Basic
                    </Link>
                    <Link href={`/demos/${industry.slug}/pro`} className="ag-btn ag-btn-violet">
                      Business Pro
                    </Link>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal className="ag-work-foot">
          <p>
            Every portfolio site is a sample design by WEB GROW INDIA. Business names and
            admin data inside them are fictional.
          </p>
          <Link href="/start-project" className="ag-btn ag-btn-outline ag-btn-sm">
            Build one for my business
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
