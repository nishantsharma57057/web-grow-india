import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import PricingCards from "@/components/PricingCards";
import ComparisonTable from "@/components/ComparisonTable";
import CtaBand from "@/components/CtaBand";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import JsonLd from "@/components/JsonLd";
import { whatsappLink } from "@/lib/site";
import { faqSchema, priceListSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Website Design Price in India — Packages from ₹5,999",
  description:
    "Website design price in India with nothing hidden: a five-page business website from ₹5,999, a website with an admin dashboard at ₹12,000, and e-commerce or custom builds from ₹12,000 to ₹15,000.",
  keywords: [
    "website design price in India",
    "website packages India",
    "affordable website design India",
    "business website cost India",
    "website with admin dashboard price",
    "ecommerce website cost India",
  ],
  alternates: { canonical: "/pricing" },
  openGraph: {
    title: "Website Packages & Pricing — Grow Online India",
    description:
      "Basic website ₹5,999 · Business Pro with admin dashboard ₹12,000 · E-commerce and custom builds ₹12,000–₹15,000. One-time prices, written scope.",
    url: "/pricing",
    type: "website",
  },
};

const faqs = [
  {
    q: "Is the price really fixed?",
    a: "The listed price covers the features in that package, up to the stated page count. If your requirements need additional pages, integrations or custom development, we quote the difference in writing before starting any work. You will never receive an unexpected invoice.",
  },
  {
    q: "What about domain and hosting?",
    a: "Domain and hosting are billed separately at actual cost, and both can stay in your own name. We help you choose a plan, set it up and connect the domain. Typical hosting for these websites is inexpensive.",
  },
  {
    q: "How long does a website take?",
    a: "Timelines are confirmed in writing before we start, based on the number of pages and how quickly your content is ready. A five-page website with content in hand moves much faster than one still deciding on photographs.",
  },
  {
    q: "Can I start with Basic and upgrade later?",
    a: "Yes. Many clients start with the five-page website, then add an admin dashboard once the site is bringing in inquiries. We build the Basic website in a way that can be extended into Business Pro without starting over.",
  },
  {
    q: "Who owns the website and the content?",
    a: "You do. Once the project is completed and paid for, the design, code and content belong to you, and the domain is registered in your name. We do not lock clients into a proprietary platform.",
  },
  {
    q: "Do you charge extra for payment gateways?",
    a: "Payment gateway integration is part of the e-commerce scope. The gateway itself may charge setup or transaction fees, and any paid third-party service is billed at cost with your approval.",
  },
  {
    q: "What do you need from me to start?",
    a: "Your business details, the pages you need, any logo or photographs you already have, and a rough idea of the enquiries you want to receive. If something is missing, we tell you what to prepare.",
  },
  {
    q: "Are these prices inclusive of GST?",
    a: "No. The prices shown are starting prices before tax. Where GST applies, it is charged at the current rate and shown as a separate line on the invoice, so the full amount is clear before you pay.",
  },
  {
    q: "Who pays the domain and hosting renewal next year?",
    a: "You do, and that is deliberate. The domain and hosting are registered in your own name and your own account, so the renewal comes to you at the registrar's own rate and nobody can hold your website hostage. We confirm the expected renewal cost before you buy.",
  },
  {
    q: "What if I cancel the project after paying?",
    a: "Before design starts, the advance is refunded minus any work already completed. After a design is approved or development has started, the advance covers the work delivered up to that point. The exact terms are written in your quotation before you pay.",
  },
  {
    q: "How many revisions are included?",
    a: "Two rounds within the agreed scope: one on the design and one after development. Further rounds, new pages or a change of design direction after approval are a scope change, quoted in writing with its effect on the delivery date before it starts.",
  },
  {
    q: "Is support included after launch?",
    a: "Yes. Your quotation states the support period after launch, and during that period we fix any problem in the work we delivered at no charge. New pages, new features and ongoing content updates are quoted separately.",
  },
];

const includedAlways = [
  "Custom design, not a reused template",
  "Mobile-first responsive build",
  "Contact form and WhatsApp",
  "Basic on-page SEO",
  "Domain & hosting guidance",
];

export default function PricingPage() {
  return (
    <>
      <JsonLd data={[priceListSchema(), faqSchema(faqs)]} />
      <PageHero
        eyebrow="Pricing"
        title={
          <>
            A professional website
            <br />
            at a price that makes sense.
          </>
        }
        description="Website packages for Indian businesses, with the features and limits written down. Start with a five-page website or add an admin dashboard and manage the site yourself."
        aside={
          <div className="ag-glass">
            <span className="ag-glass-label">Every package includes</span>
            <ul className="ag-glass-list">
              {includedAlways.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        }
      />

      <section className="ag-section">
        <div className="ag-shell">
          <Reveal>
            <div className="ag-head-row">
              <div>
                <span className="ag-eyebrow">Website packages</span>
                <h2 className="ag-h2">Three packages. One honest price list.</h2>
              </div>
              <Link href="#compare" className="ag-btn ag-btn-outline ag-btn-sm">
                Compare all features
              </Link>
            </div>
            <p className="ag-lede">
              Prices are published, not quoted after a sales call. Pick the
              smallest package that does the job — we will say so if that is the
              ₹5,999 one.
            </p>
          </Reveal>

          <Reveal delay={80} className="ag-cell">
            <div style={{ marginTop: 44 }}>
              <PricingCards />
            </div>
          </Reveal>

          <p className="ag-lede" style={{ marginTop: 30, fontSize: 12.5 }}>
            All prices shown are one-time starting prices in Indian Rupees,
            before GST. Where GST applies it is added at the current rate and
            shown on the invoice. Domain registration and hosting are billed at
            actual cost and registered in your own name, so renewals stay in your
            control. E-commerce and custom work is quoted up to ₹15,000 for a
            standard build; larger catalogues and custom workflows are quoted
            separately. Revisions, cancellation and support terms are listed in
            our <Link href="/terms">terms</Link>.
          </p>
        </div>
      </section>

      <section id="compare" className="ag-section ag-white" style={{ scrollMarginTop: 96 }}>
        <div className="ag-shell">
          <Reveal>
            <SectionHeading
              eyebrow="Side by side"
              title="Compare the packages properly."
              description="No asterisks hidden in a footnote. This is what sits inside each package, including what the cheaper one cannot do."
            />
          </Reveal>
          <Reveal delay={70}>
            <div style={{ marginTop: 40 }}>
              <ComparisonTable />
            </div>
          </Reveal>
          <div className="ag-packages-foot">
            <p>
              Optional add-ons (extra pages, payment gateway, booking systems) are
              quoted separately before development.
            </p>
            <a
              href={whatsappLink(
                "Hi Grow Online India, I have a question about website packages and pricing.",
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="ag-btn ag-btn-outline ag-btn-sm"
            >
              Ask a pricing question
            </a>
          </div>
        </div>
      </section>

      <section className="ag-section">
        <div className="ag-shell">
          <div className="ag-split">
            <Reveal>
              <div className="ag-sticky">
                <span className="ag-eyebrow">Questions</span>
                <h2 className="ag-h2">Before you choose.</h2>
                <p className="ag-lede">
                  Still unsure which package fits? Send us your requirements and
                  we will recommend the smallest package that does the job
                  properly.
                </p>
                <div className="ag-actions">
                  <Link href="/start-project" className="ag-btn ag-btn-violet">
                    Get a recommendation
                  </Link>
                </div>
              </div>
            </Reveal>

            <Reveal delay={60}>
              <div className="ag-faqs">
                {faqs.map((faq, index) => (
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

      <CtaBand />
    </>
  );
}
