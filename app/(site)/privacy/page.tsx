import { socialImage } from "@/lib/social";
import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Grow Online India collects, uses and protects the information you share through website inquiries.",
  openGraph: { images: [socialImage], title: "Privacy Policy", description: "How Grow Online India collects, uses and protects the information you share through website inquiries.", url: "/privacy", type: "website" },
  alternates: { canonical: "/privacy" },
};

const sections = [
  {
    title: "1. What we collect",
    body: [
      "When you submit an inquiry, we collect the details you provide: your name, business name, mobile number, email address, business category, website type, preferred package, required features and any message you write.",
      "We also store the date and time of the submission so inquiries can be followed up in order. We do not collect payment information through this website.",
    ],
  },
  {
    title: "2. Why we collect it",
    body: [
      "Your details are used only to understand your requirements, respond to your inquiry, prepare a quote and deliver the website project if you choose to proceed.",
      "We do not sell, rent or share your information with advertising networks or unrelated third parties.",
    ],
  },
  {
    title: "3. Where it is stored",
    body: [
      "Inquiries are stored in a database managed by Grow Online India and are accessible only through a password-protected admin dashboard. Access is limited to the partners who need it to respond to you.",
      "If you ask us to delete your inquiry, we will remove it from the database unless we are required to retain it for legal or accounting reasons.",
    ],
  },
  {
    title: "4. Cookies",
    body: [
      "This website does not use marketing or analytics cookies. A single session cookie is set only when an administrator signs in to the inquiry dashboard, so the login persists while they work.",
    ],
  },
  {
    title: "5. Third-party services",
    body: [
      "The website loads typefaces from Google Fonts, which receives the standard request information such as your IP address when fonts are delivered.",
      "If you choose to contact us through WhatsApp, your use of WhatsApp is governed by WhatsApp's own privacy policy.",
      "Websites we build for clients may include analytics, payment gateways or booking tools; those are configured per project and disclosed to the client.",
    ],
  },
  {
    title: "6. Your choices",
    body: [
      "You can ask us to correct, export or delete the information you have submitted by writing to the email address below. We will respond within a reasonable period.",
    ],
  },
  {
    title: "7. Updates",
    body: [
      "If this policy changes, the updated version will be published on this page with a revised date.",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        path="/privacy"
        eyebrow="Privacy Policy"
        title="Privacy policy"
        description="This policy explains what we collect when you send an inquiry, why we collect it, and how you can have it removed."
      />

      <section className="ag-section">
        <div className="ag-shell">
          <div className="ag-split is-doc">
            <aside className="ag-sticky ag-panel" style={{ padding: 22 }}>
              <nav className="contents" aria-label="On this page">
                {sections.map((section,i)=><a key={section.title} href={`#part-${i+1}`}>{section.title}</a>)}
              </nav>
              <span className="ag-panel-label">Last updated</span>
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
                Questions about your data? Write to{" "}
                <a href={`mailto:${site.email}`} style={{ color: "var(--ag-violet-deep)" }}>
                  {site.email}
                </a>
                .
              </p>
              <Link
                href="/contact"
                className="ag-btn ag-btn-outline ag-btn-sm"
                style={{ marginTop: 18 }}
              >
                Contact us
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
                This policy is written in plain language for a small agency. It
                is not legal advice; if your business needs a formally reviewed
                privacy policy, we can point you to a template or a lawyer.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
