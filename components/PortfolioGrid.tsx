import Link from "next/link";
import Image from "next/image";
import Reveal from "./Reveal";
import { industries } from "@/lib/industries";
import { portfolioNotes } from "@/lib/portfolio-notes";



export default function PortfolioGrid({ compact = false }: { compact?: boolean }) {
  return (
    <section id="designs" className="ag-section ag-work">
      <div className="ag-shell">
        <Reveal>
          <div className="ag-head-row">
            <div>
              <span className="ag-eyebrow">Designs by industry</span>
              <h2 className="ag-h2">Explore the demos</h2>
            </div>
            <div className="ag-mini-stats is-light" style={{ minWidth: 260 }}>
              <div>
                <strong>9</strong>
                <span>industries, each designed separately</span>
              </div>
              <div>
                <strong>2</strong>
                <span>versions of every design</span>
              </div>
            </div>
          </div>
          <p className="ag-lede">
            Choose your industry and compare the basic website with the version that includes an admin dashboard.
          </p>
        </Reveal>

        <div className="ag-work-grid is-three">
          {industries.map((industry, index) => {

            const note = portfolioNotes[industry.slug];
            return (
              <Reveal key={industry.slug} delay={(index % 3) * 70} className="ag-cell">
                <article
                  id={compact ? undefined : industry.slug}
                  className="ag-work-card is-study"
                  style={{ scrollMarginTop: 110 }}
                >
                  <Link
                    href={`/demos/${industry.slug}/basic`}
                    className="ag-browser"
                    aria-label={`Open the ${industry.name} website design`}
                  >
                    <div className="ag-browser-bar" aria-hidden="true">
                      <i />
                      <i />
                      <i />
                      <span />
                    </div>
                    <div className="ag-shot">
                      <Image src={`/demos/shots/${industry.slug}.jpg`} alt={industry.name + " demo homepage"} fill sizes="(max-width: 800px) 95vw, 360px" />
                    </div>
                  </Link>

                  <div className="ag-work-meta">
                    <div>
                      <small>
                        Design {index + 1} of 9 · {industry.shortName}
                      </small>
                      <h3>{industry.name}</h3>
                    </div>
                  </div>

                  {note ? (
                    <>
                      <p className="ag-study-for">{note.forWhom}</p>
                      <p className="ag-study-brief">{note.brief}</p>
                    </>
                  ) : (
                    <p className="ag-study-brief" style={{ marginTop: 6 }}>
                      {industry.tagline}
                    </p>
                  )}

                  <div className="ag-tags">
                    {industry.cardPoints.slice(0, 3).map((point) => (
                      <span className="ag-tag" key={point}>
                        {point}
                      </span>
                    ))}
                  </div>

                  <div className="ag-work-links">
                    <Link href={`/demos/${industry.slug}/basic`} className="ag-btn ag-btn-outline">
                      Basic website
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
            Business names, photographs, prices and reviews inside these nine
            designs are written samples for illustration — they are design work,
            not client websites. The real client websites are listed above.
          </p>
          <Link href="/start-project" className="ag-btn ag-btn-outline ag-btn-sm">
            Build one for my business
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
