import Link from "next/link";
import Reveal from "./Reveal";
import { whatsappLink } from "@/lib/site";

const ArrowIcon = () => (
  <svg viewBox="0 0 16 16" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
    <path d="M3 8h9M8.5 4.5 12 8l-3.5 3.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export default function CtaBand() {
  return (
    <section className="ag-cta-section">
      <div className="ag-shell">
        <Reveal>
          <div className="ag-cta">
            <div className="ag-cta-grid" aria-hidden="true" />
            <span className="ag-cta-orb" aria-hidden="true" />
            <div>
              <span className="ag-eyebrow ag-cta-eyebrow">Start a project</span>
              <h2>Ready to take your business online?</h2>
              <p>
                Tell us about your business. We will help you find the right
                website package — and tell you honestly if you need less than you
                think.
              </p>
            </div>
            <div className="ag-cta-actions">
              <Link href="/start-project" className="ag-btn ag-btn-light">
                Get your website
                <ArrowIcon />
              </Link>
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="ag-btn ag-btn-glass"
              >
                WhatsApp us
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
