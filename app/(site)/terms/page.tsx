import { socialImage } from "@/lib/social";
import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "The terms that apply to website design and development projects with Grow Online India — pricing, GST, payments, cancellations, revisions, hosting renewals, handover and support.",
  openGraph: { images: [socialImage], title: "Terms & Conditions", description: "The terms that apply to website design and development projects with Grow Online India — pricing, GST, payments, cancellations, revisions, hosting renewals, handover and support.", url: "/terms", type: "website" },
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
      "Prices published on this website are starting prices for the scope described in each package. A final quotation is issued after we understand your requirements, and that written quotation is the price you pay for the stated scope.",
      "The Basic package includes up to five pages and the Business Pro package includes up to ten pages plus dynamic sections. Additional pages, custom features and extra design directions are quoted separately and approved in writing before the work begins.",
      "Domain registration, hosting, paid plugins, payment gateway charges and other third-party costs are additional and are billed at actual cost.",
    ],
  },
  {
    title: "3. GST and invoicing",
    body: [
      "Prices shown on this website are starting prices before tax. Where GST applies, it is charged at the current rate and shown as a separate line on the invoice.",
      "An invoice is issued for every payment, with the project description, the amount received and the balance due. Ask for a GST invoice with your business details at the start of the project so it is recorded correctly.",
    ],
  },
  {
    title: "4. Payments",
    body: [
      "Unless the quotation states otherwise, projects begin with an advance payment and the balance is due before the website is transferred to your hosting account or handed over. The advance amount and the payment stages are written in your quotation.",
      "Work may be paused if an invoice remains unpaid for more than fourteen days.",
    ],
  },
  {
    title: "5. Cancellation and refunds",
    body: [
      "You may cancel a project at any time in writing. If you cancel before design work starts, the advance is refunded minus any work already completed and billed.",
      "If you cancel after a design direction has been approved or after development has started, the advance covers the work delivered up to that point and is not refunded in full. Any amount for work not yet started is returned.",
      "Domain, hosting and other third-party payments already made to a registrar, host or gateway are governed by that provider's own refund policy.",
    ],
  },
  {
    title: "6. Client responsibilities and delays",
    body: [
      "You agree to provide accurate business information, content, images and any required credentials in a timely manner, and to review designs and approvals promptly. Delays in content or feedback move the delivery timeline by the same period.",
      "You confirm that any text, images or logos you supply are yours to use or properly licensed. We are not responsible for claims that arise from content you supplied.",
    ],
  },
  {
    title: "7. Revisions and scope changes",
    body: [
      "Each package includes two rounds of revisions within the agreed scope: one on the design and one after development. Further rounds, new page structures, new sections or a change of design direction after approval are a scope change and are quoted separately.",
      "A scope change is confirmed in writing with its price and its effect on the delivery date before the work starts.",
    ],
  },
  {
    title: "8. Launch, hosting and renewals",
    body: [
      "We help you register the domain and set up hosting in your own name and your own account. Renewal reminders and renewal payments then come to you directly, at the registrar's and host's own rates, and we confirm the expected renewal cost before you buy.",
      "We do not hold your domain, hosting account or admin credentials on your behalf after handover.",
    ],
  },
  {
    title: "9. Handover and ownership",
    body: [
      "Once the final payment is received, you own the website design, code and content created for your project. We hand over the source code, the admin login details and a short written guide to editing the site.",
      "Third-party components, fonts, images and plugins remain under their own licences, and we tell you which ones your website uses.",
    ],
  },
  {
    title: "10. Support after launch",
    body: [
      "Your quotation states the support period that follows launch. During that period we fix any problem in the work we delivered at no charge.",
      "New pages, new features, redesigns and ongoing content updates are not part of support and are quoted separately. Ongoing maintenance can be arranged as a separate agreement.",
    ],
  },
  {
    title: "11. Portfolio and industry designs",
    body: [
      "The industry designs on this website are sample designs. Business names, photographs, reviews and dashboard data shown inside them are written examples and exist only to demonstrate the packages. They are not real client websites or real customer records. Client websites listed under the portfolio are real businesses and link to their live domains.",
      "We may show completed client work in our portfolio unless you ask us not to.",
    ],
  },
  {
    title: "12. Data and privacy",
    body: [
      "Inquiry details are stored only to respond to you and to deliver a project, and are handled as described in our privacy policy. Website data collected from your own site's visitors belongs to you, and we delete working copies after handover unless you ask us to keep a backup.",
    ],
  },
  {
    title: "13. Limitation of liability",
    body: [
      "We aim to deliver a working, tested website, but we do not guarantee specific traffic, search rankings, sales or business outcomes. Third-party services such as hosting providers, payment gateways and domain registrars operate under their own terms.",
      "Our liability for any claim relating to a project is limited to the fees paid for that project.",
    ],
  },
  {
    title: "14. Governing law",
    body: [
      "These terms are governed by the laws of India, and disputes are subject to the jurisdiction of courts in India.",
    ],
  },
];

export default function TermsPage() {
  return (
    <>
      <PageHero
        path="/terms"
        eyebrow="Terms & Conditions"
        title="Project terms and conditions"
        description="The commercial basics for working with Grow Online India — scope, price, GST, payment, cancellation, ownership and support after launch."
      />

      <section className="ag-section">
        <div className="ag-shell">
          <div className="ag-split is-doc">
            <aside className="ag-sticky ag-panel" style={{ padding: 22 }}>
              <nav className="contents" aria-label="On this page">
                {sections.map((section,i)=><a key={section.title} href={`#part-${i+1}`}>{section.title}</a>)}
              </nav>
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
                9 December 2026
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
              {sections.map((section,i) => (
                <section id={`part-${i+1}`} key={section.title}>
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
