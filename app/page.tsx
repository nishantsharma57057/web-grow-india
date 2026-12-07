import type { CSSProperties, ReactNode } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import EnquiryPopup from "@/components/EnquiryPopup";
import "./home-design.css";
import DesignHeader from "@/components/design/DesignHeader";
import DesignFooter from "@/components/design/DesignFooter";
import ReviewCarousel, { Stars } from "@/components/design/ReviewCarousel";
import ClientWork from "@/components/ClientWork";
import CountUp from "@/components/design/CountUp";
import Reveal from "@/components/Reveal";
import { industries } from "@/lib/industries";
import { services as serviceList } from "@/lib/services";
import JsonLd from "@/components/JsonLd";
import { faqSchema, priceListSchema } from "@/lib/schema";
import {
  homeFaqs,
  packages,
  processSteps,
  serviceAreas,
  testimonials,
  whyUs,
} from "@/lib/site";

export const metadata: Metadata = {
  title: {
    absolute:
      "Grow Online India — Website Design Company in India from ₹5,999",
  },
  description:
    "Grow Online India designs and builds professional websites for Indian businesses — business websites from ₹5,999, websites with an admin dashboard at ₹12,000 and e-commerce stores from ₹12,000. Published prices, fixed scope, fast delivery.",
  keywords: [
    "website design company in India",
    "website development company India",
    "affordable website design India",
    "website design price in India",
    "business website packages India",
    "website with admin dashboard",
    "ecommerce website development India",
    "small business website India",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    title: "Website Design Company in India — Websites from ₹5,999",
    description:
      "Business websites from ₹5,999, admin dashboards at ₹12,000 and online stores from ₹12,000. Fixed scope, published prices, built for Indian businesses.",
    url: "/",
    type: "website",
  },
};

const ArrowIcon = ({ size = 15 }: { size?: number }) => (
  <svg
    viewBox="0 0 16 16"
    width={size}
    height={size}
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    aria-hidden="true"
  >
    <path d="M3 8h9M8.5 4.5 12 8l-3.5 3.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const packageHref = (tier: "basic" | "business" | "custom") =>
  `/start-project?package=${encodeURIComponent(
    tier === "basic"
      ? "Basic Website — ₹5,999"
      : tier === "business"
        ? "Business Pro Website — ₹12,000"
        : "E-commerce & Custom — ₹12,000 – ₹15,000",
  )}`;

const serviceVisuals: Record<string, { gradient: string; icon: ReactNode }> = {
  "business-websites": {
    gradient: "#6c4bff, #a58cff",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
        <rect x="3" y="4" width="18" height="14" rx="2.5" />
        <path d="M3 9h18M7 13h5" strokeLinecap="round" />
      </svg>
    ),
  },
  "admin-dashboards": {
    gradient: "#1f9d7c, #8ef0c8",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
        <rect x="3" y="4" width="18" height="16" rx="2.5" />
        <path d="M3 9h18M9 9v11M12.5 12.5h5M12.5 16h3" strokeLinecap="round" />
      </svg>
    ),
  },
  ecommerce: {
    gradient: "#e0932f, #f8d39b",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
        <path d="M5 8h14l-1.2 11a2 2 0 0 1-2 1.8H8.2a2 2 0 0 1-2-1.8L5 8Z" strokeLinejoin="round" />
        <path d="M9 8V6.5a3 3 0 0 1 6 0V8" strokeLinecap="round" />
      </svg>
    ),
  },
  custom: {
    gradient: "#2f7ee0, #9ac8ff",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
        <path d="m8 8-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
};

const featuredDemos = [
  "interior-designers",
  "dental-clinics",
  "hotels-resorts",
  "jewellery-boutiques",
  "makeup-artists",
  "real-estate",
]
  .map((slug) => industries.find((industry) => industry.slug === slug))
  .filter((industry): industry is (typeof industries)[number] => Boolean(industry));

const reasons = [
  {
    number: "01",
    title: whyUs[0].title,
    text: whyUs[0].text,
    icon: (
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
        <path d="M12.5 3.5H18a2.5 2.5 0 0 1 2.5 2.5v5.5L12 20a2 2 0 0 1-2.8 0l-5.2-5.2a2 2 0 0 1 0-2.8l8.5-8.5Z" strokeLinejoin="round" />
        <circle cx="16.5" cy="7.5" r="1.3" />
      </svg>
    ),
  },
  {
    number: "02",
    title: whyUs[3].title,
    text: whyUs[3].text,
    icon: (
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
        <rect x="3" y="4" width="18" height="16" rx="2.5" />
        <path d="M3 9h18M9 9v11" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    number: "03",
    title: whyUs[4].title,
    text: whyUs[4].text,
    icon: (
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
        <path d="M4 5.5h16v10H9.5L4 19V5.5Z" strokeLinejoin="round" />
        <path d="M8 9h8M8 12h5" strokeLinecap="round" />
      </svg>
    ),
  },
];

const heroFacts = [
  { label: "Basic website", value: "₹5,999" },
  { label: "Business Pro", value: "₹12,000" },
  { label: "Portfolio websites", value: "18" },
];

const reviewAverage = testimonials.length
  ? (
      testimonials.reduce((total, review) => total + review.rating, 0) /
      testimonials.length
    ).toFixed(1)
  : null;

export default function HomePage() {
  return (
    <div className="ag">
      <DesignHeader />

      <main id="main">
        <JsonLd data={[faqSchema(), priceListSchema()]} />

        {/* ---------------- hero ---------------- */}
        <section className="ag-hero">
          <div className="ag-hero-grid" aria-hidden="true" />
          <span className="ag-glow ag-glow-a" aria-hidden="true" />
          <span className="ag-glow ag-glow-b" aria-hidden="true" />

          <div className="ag-shell">
            <div className="ag-hero-inner">
              <div className="ag-hero-copy">
                <span className="ag-hero-tag">
                  <b>
                    <span className="ag-pulse" />
                    Website design studio · India
                  </b>
                  Two partners · published starting prices
                </span>

                <h1>
                  Website Design in India,{" "}
                  <em>
                    Built to Grow <span>Your Business</span>
                  </em>
                </h1>

                <p>
                  Grow Online India designs and builds fast, mobile-first
                  business websites, admin dashboards and online stores — clear
                  packages from ₹5,999, fixed scope in writing, and a direct line
                  to the two people doing the work.
                </p>

                <div className="ag-hero-actions">
                  <EnquiryPopup className="ag-btn ag-btn-violet" label="Enquiry now" />
                  <a href="#packages" className="ag-btn ag-btn-glass">
                    <svg viewBox="0 0 16 16" width="14" height="14" fill="currentColor" aria-hidden="true">
                      <path d="M5 3.2 12.5 8 5 12.8V3.2Z" />
                    </svg>
                    See packages &amp; prices
                  </a>
                </div>

                <div className="ag-hero-facts">
                  {heroFacts.map((fact) => (
                    <div key={fact.label}>
                      <small>{fact.label}</small>
                      <strong>{fact.value}</strong>
                    </div>
                  ))}
                </div>
                <p className="ag-hero-note">
                  One-time starting prices. Domain, hosting and paid third-party
                  services are billed separately at cost. Working with businesses
                  in Delhi NCR, Mumbai, Bengaluru, Jaipur, Pune, Hyderabad and
                  across India.
                </p>
              </div>

              <div className="ag-hero-visual">
                <figure className="ag-shot ag-shot-main">
                  <Image
                    src="/design/hero-team.jpg"
                    alt="Indian business owner giving a thumbs up at his laptop, team working behind him"
                    fill
                    priority
                    sizes="(max-width: 920px) 70vw, 40vw"
                  />
                </figure>

                <figure className="ag-shot ag-shot-small">
                  <Image
                    src="/design/hero-team-2.jpg"
                    alt="Three Indian colleagues reviewing a website together on a laptop"
                    fill
                    sizes="(max-width: 920px) 30vw, 20vw"
                  />
                </figure>

                <div className="ag-float-card ag-float-seo">
                  <span className="ag-float-icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="1.7">
                      <path d="M4 18h16M7 18V9M12 18V5M17 18v-6" strokeLinecap="round" />
                    </svg>
                  </span>
                  <span>
                    <small>Basic website</small>
                    <strong>₹5,999 <em>one-time</em></strong>
                  </span>
                </div>

                <div className="ag-float-card ag-float-growth">
                  <span>
                    <small>Portfolio websites</small>
                    <strong>18 <em>across 9 industries</em></strong>
                  </span>
                </div>
              </div>
            </div>

            <div className="ag-hero-strip">
              <div className="ag-hero-stat">
                <strong>
                  <CountUp value={18} />
                </strong>
                <p>Portfolio websites built</p>
              </div>
              <div className="ag-hero-stat">
                <strong>
                  <CountUp value={9} />
                </strong>
                <p>Industries covered</p>
              </div>
              <div className="ag-hero-stat">
                <strong>
                  <CountUp value={3} />
                </strong>
                <p>Published packages</p>
              </div>
              <div className="ag-hero-stat">
                <strong>
                  <CountUp value={2} />
                </strong>
                <p>Partners, direct contact</p>
              </div>
            </div>
          </div>
        </section>

        {/* ---------------- benefits ---------------- */}
        <section className="ag-section ag-benefits" id="benefits">
          <div className="ag-shell">
            <Reveal>
              <div className="ag-head-row">
                <div>
                  <span className="ag-eyebrow">Why a website</span>
                  <h2 className="ag-h2">A website that works for your business, 24/7.</h2>
                </div>
              </div>
              <p className="ag-lede">
                A professional website from Grow Online India helps you get found
                on Google, build trust and sell more — even while you sleep. Every
                site is designed mobile-first, loaded with on-page SEO and built
                to turn visitors into enquiries and orders.
              </p>
            </Reveal>

            <div className="ag-why-grid">
              {[
                {
                  title: "Reach more customers",
                  text: "Be found on Google and shared on WhatsApp by anyone, anytime.",
                },
                {
                  title: "Build trust instantly",
                  text: "A clean, professional site makes your business look credible from the first click.",
                },
                {
                  title: "Sell & take inquiries 24/7",
                  text: "Visitors can enquire or buy even when your shop is closed.",
                },
                {
                  title: "Showcase your work",
                  text: "Photos, services and testimonials in one place for customers to see.",
                },
                {
                  title: "Save time on calls",
                  text: "Answer common questions on the site instead of repeating them on the phone.",
                },
                {
                  title: "Own your online presence",
                  text: "Your domain, code and content stay in your name — no platform lock-in.",
                },
              ].map((item, index) => (
                <Reveal key={item.title} delay={index * 90} className="ag-cell">
                  <article className="ag-why-card">
                    <span className="ag-why-num">{String(index + 1).padStart(2, "0")}</span>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ---------------- packages ---------------- */}
        <section className="ag-section ag-packages" id="packages">
          <div className="ag-shell">
            <Reveal>
              <div className="ag-head-row">
                <div>
                  <span className="ag-eyebrow">Website packages</span>
                  <h2 className="ag-h2">Three packages. One honest price list.</h2>
                </div>
                <Link href="/pricing" className="ag-btn ag-btn-outline ag-btn-sm">
                  Compare all features
                  <ArrowIcon size={14} />
                </Link>
              </div>
              <p className="ag-lede">
                Website design prices in India are usually hidden behind a sales
                call. Ours are published: pick the smallest package that does the
                job — we will say so if that is the ₹5,999 one.
              </p>
            </Reveal>

            <div className="ag-packages-grid">
              {packages.map((pkg, index) => (
                <Reveal key={pkg.tier} delay={index * 80} className="ag-cell">
                  <article className={`ag-pkg ${pkg.highlight ? "is-featured" : ""}`}>
                    {pkg.highlight ? <span className="ag-pkg-badge">Most chosen</span> : null}
                    <h3 className="ag-pkg-name">{pkg.name}</h3>
                    <p className="ag-pkg-label">{pkg.label}</p>
                    <p className="ag-pkg-price">{pkg.price}</p>
                    <p className="ag-pkg-note">
                      {pkg.tier === "custom" ? "Quoted after scope" : "One-time starting price"}
                    </p>
                    <p className="ag-pkg-summary">{pkg.summary}</p>
                    <ul className="ag-pkg-list">
                      {pkg.features.slice(0, 5).map((feature) => (
                        <li key={feature}>
                          <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                            <path d="m3.5 8.4 2.9 2.8 6-6.4" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                          {feature}
                        </li>
                      ))}
                    </ul>
                    <div className="ag-pkg-foot">
                      <Link
                        href={packageHref(pkg.tier)}
                        className={`ag-btn ${pkg.highlight ? "ag-btn-violet" : "ag-btn-outline"}`}
                      >
                        {pkg.cta}
                        <ArrowIcon size={14} />
                      </Link>
                      <Link href={`/pricing#${pkg.tier}`} className="ag-pkg-more">
                        What is included
                      </Link>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>

            <Reveal className="ag-packages-foot">
              <p>
                All prices are one-time starting prices in Indian Rupees. Domain
                and hosting are billed separately at cost, and additional pages
                or custom features are quoted in writing before work begins.
              </p>
              <Link href="/pricing" className="ag-btn ag-btn-outline ag-btn-sm">
                Full pricing &amp; FAQs
                <ArrowIcon size={14} />
              </Link>
            </Reveal>
          </div>
        </section>

        {/* ---------------- story ---------------- */}
        <section className="ag-section ag-story" id="about">
          <div className="ag-shell ag-story-grid">
            <Reveal>
              <div className="ag-collage">
                <span className="ag-dots" aria-hidden="true" />
                <div className="ag-collage-main">
                  <Image
                    src="/design/story-team.jpg"
                    alt="Indian web designers reviewing a client website together on a studio monitor"
                    fill
                    sizes="(max-width: 920px) 90vw, 45vw"
                  />
                </div>
                <div className="ag-collage-small">
                  <Image
                    src="/design/story-team-2.jpg"
                    alt="Two Indian colleagues planning a website layout with wireframes and a laptop"
                    fill
                    sizes="(max-width: 920px) 45vw, 22vw"
                  />
                </div>
                <div className="ag-badge-years">
                  <strong>₹5,999</strong>
                  <span>Starting price</span>
                </div>
              </div>
            </Reveal>

            <Reveal delay={120}>
              <span className="ag-eyebrow">Who we are</span>
              <h2 className="ag-h2">Websites built around your business</h2>
              <p className="ag-lede">
                Grow Online India is a website design company in India run by two
                partners. One of us leads design, the other leads development,
                and both of us speak to clients. Every project starts with a
                written scope and a published starting price, so there are no
                surprises halfway through.
              </p>

              <div className="ag-checks">
                {[
                  "Design and development in the same team",
                  "Built in Next.js — fast, and easy to extend later",
                  "The domain, code and content stay in your name",
                ].map((item) => (
                  <div className="ag-check" key={item}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                      <path d="m5 12.5 4.5 4.5L19 7.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    {item}
                  </div>
                ))}
              </div>

              <div className="ag-story-actions">
                <Link href="/about" className="ag-btn ag-btn-outline">
                  More about us
                  <ArrowIcon />
                </Link>
                <div className="ag-story-metric">
                  <div>
                    <strong>18</strong>
                    <span>Portfolio websites</span>
                  </div>
                </div>
                <div className="ag-story-metric">
                  <div>
                    <strong>9</strong>
                    <span>Industries covered</span>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ---------------- services ---------------- */}
        <section className="ag-section ag-services" id="services">
          <div className="ag-shell">
            <Reveal>
              <div className="ag-head-row">
                <div>
                  <span className="ag-eyebrow">What we do</span>
                  <h2 className="ag-h2">Four services, done properly</h2>
                </div>
                <Link href="/services" className="ag-btn ag-btn-outline ag-btn-sm">
                  All services
                  <ArrowIcon size={14} />
                </Link>
              </div>
              <p className="ag-lede">
                Websites, admin dashboards, online stores and custom features.
                Each one covers a fixed list of work, and anything beyond it is
                quoted before we start.
              </p>
            </Reveal>

            <div className="ag-services-grid">
              {serviceList.map((service, index) => {
                const visual = serviceVisuals[service.slug];
                return (
                  <Reveal key={service.slug} delay={(index % 4) * 70} className="ag-cell">
                    <Link
                      href={`/services#${service.slug}`}
                      className="ag-service"
                      style={
                        {
                          "--sv-a": visual.gradient.split(", ")[0],
                          "--sv-b": visual.gradient.split(", ")[1],
                        } as CSSProperties
                      }
                    >
                      <div className="ag-service-visual" aria-hidden="true">
                        {visual.icon}
                      </div>
                      <div className="ag-service-body">
                        <h3>{service.short}</h3>
                        <p>{service.summary}</p>
                        <span className="ag-service-price">{service.price}</span>
                        <span className="ag-service-arrow">
                          Explore service
                          <ArrowIcon size={12} />
                        </span>
                      </div>
                    </Link>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* ---------------- live clients ---------------- */}
        <ClientWork variant="home" />

        {/* ---------------- work ---------------- */}
        <section className="ag-section ag-work" id="work">
          <div className="ag-shell">
            <Reveal>
              <span className="ag-eyebrow">Designs by industry</span>
              <h2 className="ag-h2">Nine industry designs, ready to adapt.</h2>
              <p className="ag-lede">
                These are the designs we keep ready for the industries we work with
                most — each one written around what that industry&apos;s customers
                actually ask before they buy, in a Basic and a Business Pro version.
              </p>
            </Reveal>

            <div className="ag-work-grid">
              {featuredDemos.map((demo, index) => (
                <Reveal key={demo.slug} delay={(index % 2) * 90} className="ag-cell">
                  <Link href={`/demos/${demo.slug}/basic`} className="ag-work-card">
                    <div className="ag-browser">
                      <div className="ag-browser-bar" aria-hidden="true">
                        <i />
                        <i />
                        <i />
                        <span />
                      </div>
                      <div className="ag-shot">
                        <Image
                          src={`/demos/shots/${demo.slug}.jpg`}
                          alt={`Home page of the ${demo.name} website design`}
                          fill
                          sizes="(max-width: 700px) 92vw, (max-width: 900px) 84vw, 560px"
                        />
                      </div>
                    </div>

                    <div className="ag-work-meta">
                      <div>
                        <small>Design · {demo.shortName}</small>
                        <h3>{demo.brand}</h3>
                      </div>
                      <span className="ag-work-arrow" aria-hidden="true">
                        <svg viewBox="0 0 20 20" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.7">
                          <path d="M5 15 15 5M7 5h8v8" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </span>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>

            <Reveal className="ag-work-foot">
              <p>
                Client websites link to their live domains. The industry designs are
                clearly marked as illustrations, with sample names and content.
              </p>
              <Link href="/portfolio" className="ag-btn ag-btn-outline ag-btn-sm">
                See all client work and designs
                <ArrowIcon size={14} />
              </Link>
            </Reveal>
          </div>
        </section>

        {/* ---------------- reviews ---------------- */}
        <section className="ag-section ag-testimonials" id="reviews">
          <div className="ag-shell">
            <Reveal>
              <div className="ag-head-row ag-testi-head">
                <div>
                  <span className="ag-eyebrow">Client reviews</span>
                  <h2 className="ag-h2">What clients say after launch</h2>
                </div>
                {reviewAverage ? (
                  <div className="ag-testi-rating">
                    <Stars count={5} />
                    <span>
                      <b>{reviewAverage}</b> from {testimonials.length} client{" "}
                      {testimonials.length === 1 ? "review" : "reviews"}
                    </span>
                  </div>
                ) : null}
              </div>
              <p className="ag-lede">
                {testimonials.length
                  ? "Words from businesses we have designed and built websites for. Every quote is the client's own, published with their permission."
                  : "We are collecting our first client reviews. This space stays empty until real clients approve their own words — we do not publish stock testimonials or invented results."}
              </p>
            </Reveal>

            <ReviewCarousel reviews={testimonials} />

            <Reveal className="ag-testi-foot">
              <p>
                Worked with us? <Link href="/contact">Send your feedback</Link> —
                we add a review only once you approve the wording.
              </p>
              <Link href="/start-project" className="ag-btn ag-btn-outline ag-btn-sm">
                Start a project
                <ArrowIcon size={14} />
              </Link>
            </Reveal>
          </div>
        </section>

        {/* ---------------- why ---------------- */}
        <section className="ag-section ag-why">
          <div className="ag-shell">
            <Reveal>
              <div className="ag-why-head">
                <span className="ag-eyebrow">The difference</span>
                <h2 className="ag-h2">Why choose us?</h2>
                <p className="ag-lede">
                  Published prices, content you can update yourself, and a
                  direct line to the two people building the site — no account
                  managers in between.
                </p>
              </div>
            </Reveal>

            <div className="ag-why-grid">
              {reasons.map((reason, index) => (
                <Reveal key={reason.number} delay={index * 90} className="ag-cell">
                  <article className="ag-why-card">
                    <span className="ag-why-num">{reason.number}</span>
                    <span className="ag-why-icon" aria-hidden="true">
                      {reason.icon}
                    </span>
                    <h3>{reason.title}</h3>
                    <p>{reason.text}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ---------------- faq ---------------- */}
        <section className="ag-section ag-white" id="faq">
          <div className="ag-shell">
            <div className="ag-split">
              <Reveal>
                <div className="ag-sticky">
                  <span className="ag-eyebrow">Website questions, answered</span>
                  <h2 className="ag-h2">What you need to know before you buy.</h2>
                  <p className="ag-lede">
                    Straight answers on website cost in India, delivery time,
                    SEO, ownership and payments. If your question is not here,
                    ask us on WhatsApp — you will get a real answer, not a sales
                    call.
                  </p>
                  <div className="ag-actions">
                    <Link href="/pricing" className="ag-btn ag-btn-outline">
                      See full pricing
                      <ArrowIcon />
                    </Link>
                  </div>
                  <p className="ag-faq-areas">
                    Working with businesses across{" "}
                    {serviceAreas.slice(0, -1).join(", ")} and{" "}
                    {serviceAreas[serviceAreas.length - 1]}.
                  </p>
                </div>
              </Reveal>

              <Reveal delay={60}>
                <div className="ag-faqs">
                  {homeFaqs.map((faq, index) => (
                    <details key={faq.q} className="ag-faq" open={index === 0}>
                      <summary>
                        {faq.q}
                        <span aria-hidden="true">
                          <svg viewBox="0 0 16 16" width="11" height="11" fill="none" stroke="currentColor" strokeWidth="1.8">
                            <path d="M8 3v10M3 8h10" strokeLinecap="round" />
                          </svg>
                        </span>
                      </summary>
                      <p>{faq.a}</p>
                    </details>
                  ))}
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ---------------- cta ---------------- */}
        <section className="ag-cta-section">
          <div className="ag-shell">
            <Reveal>
              <div className="ag-cta">
                <div className="ag-cta-grid" aria-hidden="true" />
                <span className="ag-cta-orb" aria-hidden="true" />
                <div>
                  <span className="ag-eyebrow ag-cta-eyebrow">Start a project</span>
                  <h2>Open the portfolio, then tell us what you need.</h2>
                  <p>
                    Send your requirements and we will recommend the smallest
                    package that does the job, confirm the scope in writing, and
                    give you a start date.
                  </p>
                </div>
                <div className="ag-cta-actions">
                  <Link href="/portfolio" className="ag-btn ag-btn-light">
                    View our portfolio
                    <ArrowIcon />
                  </Link>
                  <EnquiryPopup className="ag-btn ag-btn-glass" label="Enquiry now" />
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ---------------- industries ---------------- */}
        <section className="ag-partners">
          <div className="ag-shell">
            <Reveal className="ag-partners-head">
              <h2>Nine industries, one approach</h2>
              <p>Every portfolio website is a complete website designed for one industry.</p>
            </Reveal>
          </div>

          <div className="ag-marquee" aria-hidden="true">
            <div className="ag-marquee-track">
              {[...industries, ...industries].map((industry, index) => (
                <span className="ag-partner" key={`a-${industry.slug}-${index}`}>
                  <i />
                  {industry.shortName}
                </span>
              ))}
            </div>
          </div>
          <div className="ag-marquee" aria-hidden="true">
            <div className="ag-marquee-track is-reverse">
              {[...industries.slice().reverse(), ...industries.slice().reverse()].map((industry, index) => (
                <span className="ag-partner" key={`b-${industry.slug}-${index}`}>
                  <i />
                  {industry.shortName}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* ---------------- process ---------------- */}
        <section className="ag-section ag-process">
          <div className="ag-shell">
            <Reveal>
              <span className="ag-eyebrow">How we work</span>
              <h2 className="ag-h2">Four steps, no surprises</h2>
              <p className="ag-lede">
                This is the whole process. Scope and price are agreed in writing
                before design starts, and you review the site before it goes live.
              </p>
            </Reveal>

            <div className="ag-steps-grid">
              {processSteps.map((step, index) => (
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
      </main>

      <DesignFooter />

    </div>
  );
}
