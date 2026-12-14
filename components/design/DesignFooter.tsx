import { guides, guidePath } from "@/lib/guides";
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
              href="/"
              className="ag-footer-logo"
              aria-label="Grow Online India — home"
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
              A two-partner web agency helping Indian businesses get a
              professional online presence — with published prices and a direct
              line to the people doing the work.
            </p>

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

        <nav className="guide-nav" aria-label="Website design by industry">
          <strong>Website design for</strong>
          {guides.map(g => <Link key={g.slug} href={guidePath(g.slug)}>{g.name}</Link>)}
        </nav>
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
