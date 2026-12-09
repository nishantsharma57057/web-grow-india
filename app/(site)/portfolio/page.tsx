import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import ClientWork from "@/components/ClientWork";
import PortfolioGrid from "@/components/PortfolioGrid";
import CtaBand from "@/components/CtaBand";
import EnquiryPopup from "@/components/EnquiryPopup";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { whatsappLink } from "@/lib/site";
import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Website Portfolio — Client Websites & Industry Designs",
  keywords: [
    "website portfolio India",
    "website design examples India",
    "small business website design",
    "interior designer website design",
    "dental clinic website design",
    "hotel website design India",
  ],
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
  "Secure admin login and dashboard (Business Pro only)",
  "Add, edit and delete content yourself",
  "Manage gallery images, services and prices",
  "Inquiry inbox with status tracking",
  "Dynamic, database-backed sections",
];

const CheckIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
    <path d="m5 12.5 4.5 4.5L19 7.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const WhatsAppIcon = () => (
  <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.52-8.413" />
  </svg>
);

const EnquiryNow = () => (
  <EnquiryPopup className="ag-btn ag-btn-violet" label="Enquiry now" />
);

const WhatsAppUs = () => (
  <a
    href={whatsappLink(
      "Hi Grow Online India, I want to know whether the Basic website or Business Pro fits my business.",
    )}
    target="_blank"
    rel="noopener noreferrer"
    className="ag-btn ag-btn-whatsapp"
  >
    <WhatsAppIcon />
    WhatsApp us
  </a>
);

export default function PortfolioPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Portfolio", path: "/portfolio" },
        ])}
      />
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

          <div className="ag-split is-even ag-split-cards" style={{ marginTop: 40 }}>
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
                  <div className="ag-pkg-actions">
                    <EnquiryNow />
                    <WhatsAppUs />
                  </div>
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
                  <div className="ag-pkg-actions">
                    <EnquiryNow />
                    <WhatsAppUs />
                  </div>
                </div>
              </article>
            </Reveal>
          </div>

          <div className="ag-checks" style={{ marginTop: 28 }}>
            <div className="ag-check">
              <CheckIcon />
              Both versions include the contact form, the WhatsApp button and a
              mobile-first design. The admin dashboard is part of Business Pro only
              — on the Basic package we make content changes for you on request.
            </div>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
