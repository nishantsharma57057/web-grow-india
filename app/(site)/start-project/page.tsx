import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { inquiryPackages, processSteps, whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Get a Website — Start Your Project from ₹5,999",
  description:
    "Start a website project with Grow Online India. Share your business details, website type and preferred package, and we will reply within one working day with a clear recommendation and a fixed price from ₹5,999.",
  keywords: [
    "get a website built India",
    "website design booking India",
    "website project enquiry",
    "business website from 5999",
  ],
  alternates: { canonical: "/start-project" },
  openGraph: {
    title: "Start a Website Project — Grow Online India",
    description:
      "Tell us what your business needs and get a recommendation with a fixed price from ₹5,999. Nothing is charged until you approve the quote.",
    url: "/start-project",
    type: "website",
  },
};

export default function StartProjectPage() {
  return (
    <>
      <PageHero
        eyebrow="Project inquiry"
        title={
          <>
            Get your website
            <br />
            started this week.
          </>
        }
        description="Fill in the form and we will reply within one working day with a recommendation, a clear scope and a fixed price. Nothing is charged until you approve the quote."
        aside={
          <a
            href={whatsappLink(
              "Hi Grow Online India, I want to get a website built for my business. Here are my requirements:",
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="ag-channel"
            style={{
              border: "1px solid rgba(255,255,255,0.14)",
              background: "rgba(255,255,255,0.06)",
              backdropFilter: "blur(12px)",
            }}
          >
            <span
              className="ag-channel-icon"
              style={{ background: "#1faa54", color: "#fff" }}
              aria-hidden="true"
            >
              <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                <path d="M12 2a10 10 0 0 0-8.5 15.3L2 22l4.9-1.4A10 10 0 1 0 12 2Zm0 18.2c-1.6 0-3.1-.4-4.4-1.2l-.3-.2-2.9.8.8-2.8-.2-.3A8.2 8.2 0 1 1 12 20.2Z" />
              </svg>
            </span>
            <span style={{ minWidth: 0 }}>
              <small style={{ color: "rgba(255,255,255,0.45)" }}>Prefer chatting?</small>
              <strong style={{ color: "#fff" }}>Send your requirements on WhatsApp</strong>
              <em style={{ color: "rgba(255,255,255,0.55)" }}>
                Fastest reply during working hours
              </em>
            </span>
          </a>
        }
      />

      <section className="ag-section">
        <div className="ag-shell">
          <div className="ag-split is-form-reverse">
            <Reveal>
              <ContactForm />
            </Reveal>

            <Reveal delay={70}>
              <div className="ag-panel">
                <span className="ag-panel-label">What happens next</span>
                <ol className="ag-list" style={{ marginTop: 18 }}>
                  {processSteps.map((step) => (
                    <li key={step.number}>
                      <span
                        className="ag-why-num"
                        style={{ flex: "none", marginTop: 2 }}
                      >
                        {step.number}
                      </span>
                      <span>
                        <strong
                          style={{
                            display: "block",
                            fontSize: 12.5,
                            fontWeight: 600,
                            color: "var(--ag-ink)",
                          }}
                        >
                          {step.title}
                        </strong>
                        <span style={{ fontSize: 11.5, color: "var(--ag-muted)" }}>
                          {step.text}
                        </span>
                      </span>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="ag-quote" style={{ marginTop: 16 }}>
                <span style={{ marginTop: 0 }}>Package reference</span>
                <ul className="ag-glass-list">
                  {inquiryPackages.slice(0, 3).map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <p style={{ marginTop: 14, fontSize: 11.5, color: "rgba(255,255,255,0.5)" }}>
                  Not sure? Choose &ldquo;Not sure yet&rdquo; and we will recommend
                  the smallest package that fits your requirements.
                </p>
              </div>

              <p className="ag-note">
                <strong style={{ color: "var(--ag-ink)" }}>
                  We do not call you repeatedly.
                </strong>{" "}
                One reply, one clear quote. If it is not the right fit, we will
                tell you that too.
              </p>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
