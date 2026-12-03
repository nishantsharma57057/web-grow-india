import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import ClientWork from "@/components/ClientWork";
import PortfolioGrid from "@/components/PortfolioGrid";
import CtaBand from "@/components/CtaBand";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { clients } from "@/lib/clients";

export const metadata: Metadata = {
  title: "Portfolio — Client Websites & Industry Designs",
  description:
    "Live client websites we designed and built, plus nine industry-specific website designs for interiors, makeup, real estate, dental clinics, weddings, photography, coaching, hospitality and jewellery — each in a Basic and Business Pro version.",
  alternates: { canonical: "/portfolio" },
};

const basicIncludes = [
  "Professionally designed 5-page website",
  "Portfolio, gallery or listing layout",
  "Contact and WhatsApp inquiry form",
  "Content updated by us when needed",
  "Fastest route to being online",
];

const proIncludes = [
  "Everything in the Basic version",
  "Secure admin login and dashboard",
  "Add, edit and delete content yourself",
  "Manage gallery images, services and prices",
  "Inquiry inbox with status tracking",
  "Dynamic, database-backed sections",
];

const stats = [
  { value: String(clients.length), label: "client websites live" },
  { value: "9", label: "industry designs" },
  { value: "2", label: "versions of each" },
  { value: "₹5,999", label: "starting price" },
];

const CheckIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
    <path d="m5 12.5 4.5 4.5L19 7.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export default function PortfolioPage() {
  return (
    <>
      <PageHero
        eyebrow="Portfolio"
        title={
          <>
            Websites running for real businesses.
            <br />
            And designs for the ones that come next.
          </>
        }
        description="This page has two halves. First, the client websites we built and still maintain — open any of them and you are looking at a live business. Below that, nine designs we made for industries we work with often, each written around the questions that industry's customers actually ask."
        aside={
          <div className="ag-mini-stats">
            {stats.map((stat) => (
              <div key={stat.label}>
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>
        }
      />

      <ClientWork />

      <PortfolioGrid />

      <section className="ag-section ag-white">
        <div className="ag-shell">
          <Reveal>
            <SectionHeading
              eyebrow="Basic vs Business Pro"
              title="Same eye for design. Very different control."
              description="Both versions are professionally designed. The difference is who updates the website after launch — us, or you through a dashboard."
            />
          </Reveal>

          <div className="ag-split is-even" style={{ marginTop: 40 }}>
            <Reveal>
              <article className="ag-pkg">
                <h3 className="ag-pkg-name">Basic website</h3>
                <p className="ag-pkg-label">A beautifully built five-page website.</p>
                <p className="ag-pkg-price">₹5,999</p>
                <p className="ag-pkg-note">One-time starting price</p>
                <p className="ag-pkg-summary">{basicIncludes[0]}</p>
                <ul className="ag-pkg-list">
                  {basicIncludes.map((item) => (
                    <li key={item}>
                      <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                        <path d="m3.5 8.4 2.9 2.8 6-6.4" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="ag-pkg-foot">
                  <Link href="/demos/interior-designers/basic" className="ag-btn ag-btn-outline">
                    Open a Basic design
                  </Link>
                </div>
              </article>
            </Reveal>

            <Reveal delay={80}>
              <article className="ag-pkg is-featured">
                <span className="ag-pkg-badge">Most chosen</span>
                <h3 className="ag-pkg-name">Business Pro</h3>
                <p className="ag-pkg-label">The same website, with a dashboard behind it.</p>
                <p className="ag-pkg-price">₹12,000</p>
                <p className="ag-pkg-note">One-time starting price</p>
                <p className="ag-pkg-summary">
                  Best for businesses whose content changes — new projects, rooms,
                  treatments, courses or prices — and who want to handle it
                  themselves.
                </p>
                <ul className="ag-pkg-list">
                  {proIncludes.map((item) => (
                    <li key={item}>
                      <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                        <path d="m3.5 8.4 2.9 2.8 6-6.4" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="ag-pkg-foot">
                  <Link href="/demos/interior-designers/pro/admin" className="ag-btn ag-btn-violet">
                    Try a Pro dashboard
                  </Link>
                </div>
              </article>
            </Reveal>
          </div>

          <div className="ag-checks" style={{ marginTop: 28 }}>
            <div className="ag-check">
              <CheckIcon />
              Both versions include the contact form, WhatsApp button and a working
              admin panel you can open and click through yourself.
            </div>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
