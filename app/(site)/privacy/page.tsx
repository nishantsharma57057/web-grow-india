import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How WEB GROW INDIA collects, uses and protects the information you share through website inquiries.",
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
      "Inquiries are stored in a database managed by WEB GROW INDIA and are accessible only through a password-protected admin dashboard. Access is limited to the partners who need it to respond to you.",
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
        eyebrow="Privacy Policy"
        title="Your information, handled carefully."
        description="This policy explains what we collect when you send an inquiry, why we collect it, and how you can have it removed."
      />

      <section className="py-14 md:py-20">
        <div className="container-x grid gap-10 lg:grid-cols-[1fr_2fr] lg:gap-16">
          <aside className="h-fit rounded-2xl border border-line bg-cream p-5 lg:sticky lg:top-28">
            <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-slate">
              Last updated
            </p>
            <p className="mt-1.5 text-[13px] font-semibold text-ink">1 December 2026</p>
            <p className="mt-4 text-[11.5px] leading-relaxed text-slate">
              Questions about your data? Write to{" "}
              <a href={`mailto:${site.email}`} className="font-semibold text-ink underline underline-offset-2">
                {site.email}
              </a>
              .
            </p>
            <Link href="/contact" className="btn btn-dark btn-sm mt-4">
              Contact us
            </Link>
          </aside>

          <div className="max-w-2xl">
            {sections.map((section) => (
              <section key={section.title} className="mb-9">
                <h2 className="font-display text-[18px] font-bold text-ink">
                  {section.title}
                </h2>
                {section.body.map((paragraph) => (
                  <p key={paragraph.slice(0, 24)} className="mt-3 text-[13px] leading-[1.85] text-slate">
                    {paragraph}
                  </p>
                ))}
              </section>
            ))}

            <div className="rounded-2xl border border-dashed border-ink/15 p-5 text-[12px] leading-relaxed text-slate">
              This policy is written in plain language for a small studio. It is
              not legal advice; if your business needs a formally reviewed
              privacy policy, we can point you to a template or a lawyer.
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
