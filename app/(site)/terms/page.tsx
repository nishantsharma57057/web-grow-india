import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "The terms that apply to website design and development projects with Grow Online India.",
  alternates: { canonical: "/terms" },
};

const sections = [
  {
    title: "1. About these terms",
    body: [
      "These terms apply to website design, development and support services provided by Grow Online India. A project-specific quote or agreement may add to or vary them; where it does, the signed quote takes precedence.",
    ],
  },
  {
    title: "2. Quotations and pricing",
    body: [
      "Prices published on this website are starting prices for the scope described in each package. A final quotation is issued after we understand your requirements.",
      "Domain registration, hosting, paid plugins, payment gateway charges and other third-party costs are additional and are billed at actual cost. Any custom development outside the agreed scope is quoted separately and approved in writing before it begins.",
    ],
  },
  {
    title: "3. Payments",
    body: [
      "Unless the quotation states otherwise, projects begin with an advance payment and the balance is due before the website is transferred to your hosting account or handed over.",
      "Work may be paused if an invoice remains unpaid for more than fourteen days.",
    ],
  },
  {
    title: "4. Client responsibilities",
    body: [
      "You agree to provide accurate business information, content, images and any required credentials in a timely manner, and to review designs and approvals promptly. Delays in content or feedback will move the delivery timeline accordingly.",
      "You confirm that any text, images or logos you supply are yours to use or properly licensed.",
    ],
  },
  {
    title: "5. Revisions",
    body: [
      "Each package includes a reasonable round of revisions within the agreed scope. Additional design directions, page structures or feature changes after approval may be quoted separately.",
    ],
  },
  {
    title: "6. Launch, hosting and handover",
    body: [
      "We assist with domain and hosting setup, but hosting accounts should be registered in your name. Once final payment is received, you own the website design, code and content created for your project.",
      "Support after launch covers guidance and fixes for a reasonable period. Ongoing content updates and maintenance can be arranged separately.",
    ],
  },
  {
    title: "7. Portfolio and industry designs",
    body: [
      "The industry designs on this website are sample designs. Business names, photographs, reviews and dashboard data shown inside them are written examples and exist only to demonstrate the packages. They are not real client websites or real customer records. Client websites listed under the portfolio are real businesses and link to their live domains.",
      "We may show completed client work in our portfolio unless you ask us not to.",
    ],
  },
  {
    title: "8. Limitation of liability",
    body: [
      "We aim to deliver a working, tested website, but we do not guarantee specific traffic, search rankings, sales or business outcomes. Third-party services such as hosting providers, payment gateways and domain registrars operate under their own terms.",
      "Our liability for any claim relating to a project is limited to the fees paid for that project.",
    ],
  },
  {
    title: "9. Governing law",
    body: [
      "These terms are governed by the laws of India, and disputes are subject to the jurisdiction of courts in India.",
    ],
  },
];

export default function TermsPage() {
  return (
    <>
      <PageHero
        eyebrow="Terms & Conditions"
        title="Clear terms, before we start."
        description="The commercial basics for working with Grow Online India — scope, payment, ownership and what happens after launch."
      />

      <section className="ag-section">
        <div className="ag-shell">
          <div className="ag-split is-doc">
            <aside className="ag-sticky ag-panel" style={{ padding: 22 }}>
              <span className="ag-panel-label">Effective from</span>
              <p
                style={{
                  marginTop: 8,
                  fontFamily: "var(--font-display)",
                  fontSize: 14,
                  fontWeight: 600,
                  color: "var(--ag-ink)",
                }}
              >
                1 December 2026
              </p>
              <p
                style={{
                  marginTop: 14,
                  fontSize: 12,
                  lineHeight: 1.7,
                  color: "var(--ag-muted)",
                }}
              >
                Need a written quotation or a project agreement? Write to{" "}
                <a href={`mailto:${site.email}`} style={{ color: "var(--ag-violet-deep)" }}>
                  {site.email}
                </a>
                .
              </p>
              <Link
                href="/pricing"
                className="ag-btn ag-btn-outline ag-btn-sm"
                style={{ marginTop: 18 }}
              >
                See packages
              </Link>
            </aside>

            <div className="ag-prose">
              {sections.map((section) => (
                <section key={section.title}>
                  <h2>{section.title}</h2>
                  {section.body.map((paragraph) => (
                    <p key={paragraph.slice(0, 24)}>{paragraph}</p>
                  ))}
                </section>
              ))}

              <p className="ag-note">
                These terms are a plain-language summary of how we work, not legal
                advice. For larger or custom projects we can provide a detailed
                project agreement.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
