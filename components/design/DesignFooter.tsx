import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";

export default function DesignFooter() {
  return (
    <footer className="ag-footer" id="contact">
      <div className="ag-shell ag-footer-inner">
        <div className="ag-footer-grid">
          <div>
            <a
              href="/#main"
              className="ag-footer-logo"
              aria-label="Grow Online India — back to top"
            >
              <Image
                src="/brand/logo.webp"
                alt="Grow Online India — Build, Grow, Succeed Online"
                width={800}
                height={290}
                className="ag-footer-logo-img"
              />
            </a>
            <p className="ag-footer-about">
              A two-partner website studio helping Indian businesses get a
              professional online presence — with published prices and a direct
              line to the people doing the work.
            </p>
            <div className="ag-socials">
              {[
                {
                  label: "Instagram",
                  href: site.socials[0].href,
                  icon: (
                    <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                      <rect x="4" y="4" width="16" height="16" rx="5" />
                      <circle cx="12" cy="12" r="3.4" />
                      <path d="M16.8 7.4h.01" strokeLinecap="round" />
                    </svg>
                  ),
                },
                {
                  label: "LinkedIn",
                  href: site.socials[1].href,
                  icon: (
                    <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                      <rect x="4" y="4" width="16" height="16" rx="3" />
                      <path d="M8 10.5V16M8 7.8v.1M12 16v-3.2a2 2 0 0 1 4 0V16" strokeLinecap="round" />
                    </svg>
                  ),
                },
                {
                  label: "Facebook",
                  href: site.socials[2].href,
                  icon: (
                    <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                      <path d="M14.5 20v-6h2.2l.4-2.6h-2.6V9.7c0-.8.3-1.4 1.4-1.4h1.3V6a17 17 0 0 0-1.9-.1c-2 0-3.4 1.2-3.4 3.5v2H10V14h2.3v6" strokeLinejoin="round" />
                    </svg>
                  ),
                },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4>Company</h4>
            <ul className="ag-footer-links">
              <li><Link href="/about">About us</Link></li>
              <li><Link href="/portfolio">Our work</Link></li>
              <li><Link href="/pricing">Pricing</Link></li>
              <li><Link href="/contact">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4>Services</h4>
            <ul className="ag-footer-links">
              <li><Link href="/services#business-websites">Web design</Link></li>
              <li><Link href="/services#admin-dashboards">Development</Link></li>
              <li><Link href="/services#ecommerce">E-commerce</Link></li>
              <li><Link href="/services#custom">Custom features</Link></li>
            </ul>
          </div>

          <div>
            <h4>Get in touch</h4>
            <div className="ag-footer-contact">
              <div>
                <svg viewBox="0 0 20 20" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                  <path d="M10 17s5.5-4.6 5.5-9A5.5 5.5 0 0 0 4.5 8c0 4.4 5.5 9 5.5 9Z" strokeLinejoin="round" />
                  <circle cx="10" cy="8" r="2" />
                </svg>
                <span>{site.location}</span>
              </div>
              <div>
                <svg viewBox="0 0 20 20" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                  <rect x="3" y="5" width="14" height="10" rx="2" />
                  <path d="m4 7 6 4.2L16 7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </div>
              <div>
                <svg viewBox="0 0 20 20" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                  <path d="M4.2 3h2.6l1.3 3.4-1.7 1.2a9.7 9.7 0 0 0 5 5l1.2-1.7L16 12.2v2.6c0 .9-.7 1.6-1.6 1.6A11.9 11.9 0 0 1 2.6 4.6C2.6 3.7 3.3 3 4.2 3Z" strokeLinejoin="round" />
                </svg>
                <a href={`tel:${site.phone.replace(/\s/g, "")}`}>{site.phone}</a>
              </div>
              <div>
                <svg viewBox="0 0 20 20" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                  <circle cx="10" cy="10" r="7" />
                  <path d="M10 6v4l2.6 1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span>{site.hours}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="ag-footer-wordmark" aria-hidden="true">
          GROW ONLINE
        </div>

        <div className="ag-footer-bottom">
          <p>© {new Date().getFullYear()} Grow Online India. All rights reserved.</p>
          <nav aria-label="Legal">
            <Link href="/privacy">Privacy Policy</Link>
            <Link href="/terms">Terms &amp; Conditions</Link>
            <Link href="/pricing">Pricing</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
