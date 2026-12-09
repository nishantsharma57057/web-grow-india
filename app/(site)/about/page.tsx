import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import CtaBand from "@/components/CtaBand";
import Reveal from "@/components/Reveal";
import { site } from "@/lib/site";
import { clients } from "@/lib/clients";
import { industries } from "@/lib/industries";
import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: { absolute: "About Grow Online India — Website Design Studio" },
  description:
    "Grow Online India is a two-partner website design and development studio in India, helping small and growing businesses build a professional online presence at published, affordable prices.",
  keywords: [
    "website design studio India",
    "website design company India",
    "affordable website developer India",
    "freelance website designer India",
  ],
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About Grow Online India — Website Design Studio",
    description:
      "Two partners who design, build and support websites for Indian businesses — with published prices and direct contact.",
    url: "/about",
    type: "website",
  },
};

const approach = [
  {
    number: "01",
    title: "Understand the business",
    text: "What you sell, who buys it and what makes someone choose you. The website follows from that, not from a trend.",
  },
  {
    number: "02",
    title: "Recommend the right package",
    text: "If the Basic package does the job, we say so. If you need a dashboard, we explain why before you pay for one.",
  },
  {
    number: "03",
    title: "Build to requirements",
    text: "Pages, galleries, listings or dashboards designed around how your business actually works.",
  },
  {
    number: "04",
    title: "Support after launch",
    text: "Help with hosting, domain, small changes and fixes once the website is live — not just a handover email.",
  },
];

const principles = [
  {
    title: "Honest scope",
    text: "Every feature, page count and limit is confirmed in writing before development begins.",
  },
  {
    title: "Direct communication",
    text: "You message the two people doing the work. No account managers, no ticket queues.",
  },
  {
    title: "Design that lasts",
    text: "Clean typography, restrained colour and layouts that will still look current in three years.",
  },
  {
    title: "Built for phones",
    text: "Most of your customers will arrive on a phone, so every layout is designed there first.",
  },
  {
    title: "No fake proof",
    text: "No invented client counts, awards or testimonials. Industry designs are labelled as illustrations, and client work links to a live website.",
  },
  {
    title: "Clear pricing",
    text: "Starting prices are published. Custom work is quoted before it is started.",
  },
];

const CheckIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
    <path d="m5 12.5 4.5 4.5L19 7.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const ArrowIcon = () => (
  <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
    <path d="M3 8h9M8.5 4.5 12 8l-3.5 3.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ])}
      />
      <PageHero
        eyebrow="About"
        title={
          <>
            Helping businesses grow
            <br />
            through better websites.
          </>
        }
        description="Grow Online India helps small and growing businesses establish a professional online presence through affordable website development."
        aside={
          <div className="ag-glass">
            <span className="ag-glass-label">The short version</span>
            <p>
              Two partners. Design and development in-house. Published pricing.
              Websites that are built to be updated, not rebuilt every two years.
            </p>
            <p style={{ marginTop: 12, fontSize: 11.5 }}>{site.location}</p>
          </div>
        }
      />

      <section className="ag-section ag-story">
        <div className="ag-shell ag-story-grid">
          <Reveal>
            <div className="ag-collage">
              <span className="ag-dots" aria-hidden="true" />
              <div className="ag-collage-main">
                <Image
                  src="/design/hero.jpg"
                  alt="The Grow Online India team working on a website layout"
                  fill
                  sizes="(max-width: 920px) 90vw, 45vw"
                />
              </div>
              <div className="ag-collage-small">
                <Image
                  src="/design/insight-2.jpg"
                  alt="Strategy session with wireframes on a glass wall"
                  fill
                  sizes="(max-width: 920px) 45vw, 22vw"
                />
              </div>
              <div className="ag-badge-years">
                <strong>2</strong>
                <span>Partners, direct contact</span>
              </div>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <span className="ag-eyebrow">Why the studio exists</span>
            <h2 className="ag-h2">Good websites were priced out of reach.</h2>
            <p className="ag-lede">
              A lot of small Indian businesses are still invisible online, or
              represented by an outdated page that loads slowly and does not work
              on a phone. The usual reason is not that they do not want a website
              — it is that agency quotes start at a number that does not make
              sense for a clinic, a studio or a shop.
            </p>
            <p className="ag-lede">
              Grow Online India was started to close that gap: professionally
              designed websites with clear, published pricing, built by the people
              you actually speak to. We work with a small number of clients at a
              time so the quality does not slip.
            </p>

            <div className="ag-checks">
              {[
                "Design and development in the same two-person team",
                "Published starting prices, confirmed in writing",
                "The domain, code and content stay in your name",
              ].map((item) => (
                <div className="ag-check" key={item}>
                  <CheckIcon />
                  {item}
                </div>
              ))}
            </div>

            <div className="ag-story-actions">
              <Link href="/start-project" className="ag-btn ag-btn-violet">
                Start a project
                <ArrowIcon />
              </Link>
              <div className="ag-story-metric">
                <div>
                  <strong>{clients.length}</strong>
                  <span>Live client websites</span>
                </div>
              </div>
              <div className="ag-story-metric">
                <div>
                  <strong>{industries.length}</strong>
                  <span>Industries covered</span>
                </div>
              </div>
              <div className="ag-story-metric">
                <div>
                  <strong>{industries.length * 2}</strong>
                  <span>Industry designs</span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="ag-section ag-process">
        <div className="ag-shell">
          <Reveal>
            <div className="ag-head-row">
              <div>
                <span className="ag-eyebrow">How we work</span>
                <h2 className="ag-h2">Four things happen on every project.</h2>
              </div>
            </div>
            <p className="ag-lede">
              This is the whole process, whether it is a ₹5,999 website or a
              custom build.
            </p>
          </Reveal>

          <div className="ag-steps-grid">
            {approach.map((step, index) => (
              <Reveal key={step.number} delay={index * 80} className="ag-cell">
                <article className="ag-step">
                  <span className="ag-step-num">{step.number}</span>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="ag-section">
        <div className="ag-shell">
          <Reveal>
            <div className="ag-why-head">
              <span className="ag-eyebrow">What you can expect</span>
              <h2 className="ag-h2">Six things we hold ourselves to.</h2>
              <p className="ag-lede">
                These are the standards we apply to every project, whether it is a
                ₹5,999 website or a custom build.
              </p>
            </div>
          </Reveal>

          <div className="ag-why-grid">
            {principles.map((principle, index) => (
              <Reveal key={principle.title} delay={(index % 3) * 70} className="ag-cell">
                <article className="ag-why-card">
                  <span className="ag-why-num">{String(index + 1).padStart(2, "0")}</span>
                  <h3>{principle.title}</h3>
                  <p>{principle.text}</p>
                </article>
              </Reveal>
            ))}
          </div>

          <div className="ag-split is-even" style={{ marginTop: 34 }}>
            <Reveal>
              <div className="ag-quote">
                <p>
                  &ldquo;You should be able to explain your website to a customer
                  without apologising for it.&rdquo;
                </p>
                <span>Our working principle</span>
              </div>
            </Reveal>

            <Reveal delay={80}>
              <div className="ag-panel">
                <span className="ag-panel-label">How to reach us</span>
                <ul className="ag-list" style={{ marginTop: 16 }}>
                  <li>
                    <CheckIcon />
                    <a href={`mailto:${site.email}`}>{site.email}</a>
                  </li>
                  <li>
                    <CheckIcon />
                    <a href={`tel:${site.phone.replace(/\s/g, "")}`}>{site.phone}</a>
                  </li>
                  <li>
                    <CheckIcon />
                    {site.hours}
                  </li>
                </ul>
                <div className="ag-actions" style={{ marginTop: 22 }}>
                  <Link href="/portfolio" className="ag-btn ag-btn-outline ag-btn-sm">
                    Browse the portfolio
                    <ArrowIcon />
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
