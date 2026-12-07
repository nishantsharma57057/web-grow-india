import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import ContactForm from "@/components/ContactForm";
import Reveal from "@/components/Reveal";
import { site, whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact — Get a Website Quote Today",
  description:
    "Talk to Grow Online India about a website for your business. Call, WhatsApp, email or send an inquiry — we reply within one working day with a recommendation and a fixed price.",
  keywords: [
    "website designer near me",
    "get a website quote India",
    "website design enquiry India",
    "hire website developer India",
  ],
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact Grow Online India — Website Design Enquiries",
    description:
      "Call, WhatsApp or email Grow Online India. Replies within one working day, with a clear recommendation and a fixed price.",
    url: "/contact",
    type: "website",
  },
};

const channels = [
  {
    label: "Call us",
    value: site.phone,
    href: `tel:${site.phone.replace(/\s/g, "")}`,
    note: site.hours,
    icon: (
      <path d="M5 3h3l2 5-2.5 1.5a12 12 0 0 0 6 6L15 13l5 2v3a2 2 0 0 1-2.2 2A16 16 0 0 1 3 5.2 2 2 0 0 1 5 3Z" />
    ),
  },
  {
    label: "Email",
    value: site.email,
    href: `mailto:${site.email}`,
    note: "Replies within one working day",
    icon: <path d="M3 6h18v12H3zM3 6l9 7 9-7" />,
  },
  {
    label: "WhatsApp",
    value: "Message the studio",
    href: whatsappLink(),
    note: "Fastest for quick questions",
    icon: <path d="M12 3a9 9 0 0 0-7.7 13.7L3 21l4.4-1.3A9 9 0 1 0 12 3Z" />,
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title={
          <>
            Tell us about
            <br />
            your business.
          </>
        }
        description="Share a few details and we will help you find the right website package. If you are in a hurry, WhatsApp is the fastest way to reach us."
        aside={
          <div className="ag-glass">
            <span className="ag-glass-label">Reply time</span>
            <p>
              Every inquiry gets a reply within one working day — a real answer
              with a package recommendation, not an automated acknowledgement.
            </p>
            <p style={{ marginTop: 12, fontSize: 11.5 }}>{site.hours}</p>
          </div>
        }
      />

      <section className="ag-section">
        <div className="ag-shell">
          <div className="ag-split is-form">
            <Reveal>
              <div className="ag-channels">
                {channels.map((channel) => (
                  <a
                    key={channel.label}
                    href={channel.href}
                    target={channel.href.startsWith("http") ? "_blank" : undefined}
                    rel={channel.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="ag-channel"
                  >
                    <span className="ag-channel-icon" aria-hidden="true">
                      <svg
                        viewBox="0 0 24 24"
                        width="19"
                        height="19"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        {channel.icon}
                      </svg>
                    </span>
                    <span style={{ minWidth: 0 }}>
                      <small>{channel.label}</small>
                      <strong>{channel.value}</strong>
                      <em>{channel.note}</em>
                    </span>
                  </a>
                ))}
              </div>

              <div className="ag-panel" style={{ marginTop: 16 }}>
                <span className="ag-panel-label">Studio</span>
                <p
                  style={{
                    marginTop: 10,
                    fontSize: 13,
                    lineHeight: 1.7,
                    color: "var(--ag-muted)",
                  }}
                >
                  {site.location}. We work with businesses across India and meet
                  online; in-person meetings can be arranged for local projects.
                </p>
              </div>

              <div className="ag-quote" style={{ marginTop: 16 }}>
                <span style={{ marginTop: 0 }}>Already have a website?</span>
                <p style={{ marginTop: 12, fontSize: 17 }}>
                  Send the link with your inquiry. We will tell you honestly
                  whether it needs a redesign or just a few fixes.
                </p>
                <Link
                  href="/start-project"
                  className="ag-btn ag-btn-light ag-btn-sm"
                  style={{ marginTop: 18 }}
                >
                  Start a project inquiry
                </Link>
              </div>
            </Reveal>

            <Reveal delay={70}>
              <ContactForm />
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
