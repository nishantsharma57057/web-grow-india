import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import ProcessTimeline from "@/components/ProcessTimeline";
import CtaBand from "@/components/CtaBand";
import Reveal from "@/components/Reveal";
import { services } from "@/lib/services";
import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema, servicesSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Website Design & Development Services in India",
  description:
    "Website design and development services for Indian businesses: business and portfolio websites, websites with admin dashboards, e-commerce development, custom functionality and website redesigns — from ₹5,999.",
  keywords: [
    "website design services India",
    "website development services India",
    "business website design",
    "website with admin dashboard development",
    "ecommerce website development India",
    "website redesign services India",
  ],
  alternates: { canonical: "/services" },
  openGraph: {
    title: "Website Design & Development Services — Grow Online India",
    description:
      "Business websites from ₹5,999, admin dashboards at ₹12,000, e-commerce and custom builds. Designed and built in-house for Indian businesses.",
    url: "/services",
    type: "website",
  },
};

const ArrowIcon = () => (
  <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
    <path d="M3 8h9M8.5 4.5 12 8l-3.5 3.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const CheckIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
    <path d="m5 12.5 4.5 4.5L19 7.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const demoLink: Record<string, { href: string; label: string }> = {
  "business-websites": { href: "/demos/interior-designers/basic", label: "View a design" },
  "admin-dashboards": { href: "/demos/dental-clinics/pro/admin", label: "See the dashboard" },
  ecommerce: { href: "/demos/jewellery-boutiques/pro", label: "View the boutique design" },
};

export default function ServicesPage() {
  return (
    <>
      <JsonLd
        data={[
          servicesSchema(),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
          ]),
        ]}
      />
      <PageHero
        eyebrow="Services"
        title={
          <>
            Websites that do
            <br />a specific job.
          </>
        }
        description="We keep the service list deliberately short. Everything below is designed, built and supported in-house by the two of us — no outsourcing, no handovers to an account manager."
        aside={
          <div className="ag-glass">
            <span className="ag-glass-label">Not sure what you need?</span>
            <p>
              Describe your business and the problem. We will tell you the
              smallest website that solves it — even if that means a cheaper
              package.
            </p>
            <Link href="/start-project" className="ag-btn ag-btn-light ag-btn-sm">
              Ask us
              <ArrowIcon />
            </Link>
          </div>
        }
      />

      <div className="ag-shell" style={{ paddingTop: 28 }}>
        <div className="ag-tags" style={{ marginTop: 0 }}>
          {services.map((service) => (
            <a key={service.slug} href={`#${service.slug}`} className="ag-tag">
              {service.short}
            </a>
          ))}
        </div>
      </div>

      {services.map((service, index) => (
        <section
          key={service.slug}
          id={service.slug}
          className={`ag-section ${index % 2 === 1 ? "ag-white" : ""}`}
          style={{ scrollMarginTop: 96 }}
        >
          <div className="ag-shell">
            <div className="ag-split">
              <Reveal>
                <div className="ag-sticky">
                  <span className="ag-eyebrow">
                    <span className="ag-eyebrow-index">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    {service.price}
                  </span>
                  <h2 className="ag-h2">{service.title}</h2>
                  <p className="ag-lede">{service.description}</p>
                  <div className="ag-tags">
                    <span className="ag-tag">{service.bestFor}</span>
                  </div>
                  <div className="ag-actions">
                    <Link href="/start-project" className="ag-btn ag-btn-violet">
                      Start a project
                      <ArrowIcon />
                    </Link>
                    {demoLink[service.slug] ? (
                      <Link href={demoLink[service.slug].href} className="ag-btn ag-btn-outline">
                        {demoLink[service.slug].label}
                      </Link>
                    ) : null}
                  </div>
                </div>
              </Reveal>

              <Reveal delay={60}>
                <div className="ag-panel">
                  <span className="ag-panel-label">What is included</span>
                  <ul className="ag-list is-two">
                    {service.includes.map((item) => (
                      <li key={item}>
                        <CheckIcon />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <p className="ag-note" style={{ marginTop: 24 }}>
                    Anything outside this list is quoted separately before work
                    begins. We confirm scope, price and timeline in writing.
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </section>
      ))}

      <ProcessTimeline />
      <CtaBand />
    </>
  );
}
