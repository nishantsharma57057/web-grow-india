"use client";

import { useEffect, useState, type CSSProperties } from "react";
import Image from "next/image";
import { site } from "@/lib/site";
import EnquiryPopup from "@/components/EnquiryPopup";

const links = [
  { label: "Services", href: "/services" },
  { label: "Pricing", href: "/pricing" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function DesignHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const top = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setScrolled(top > 16);
      setProgress(max > 0 ? Math.min(1, Math.max(0, top / max)) : 0);
    };

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header className={`ag-header ${scrolled ? "is-scrolled" : ""}`}>
      <span
        className="ag-progress"
        aria-hidden="true"
        style={{ "--progress": progress } as CSSProperties}
      />

      <div className="ag-shell ag-header-inner">
        <a href="#main" className="ag-logo" aria-label="Grow Online India — home">
          <Image
            src="/brand/logo-mark-on-dark.webp"
            alt=""
            width={400}
            height={352}
            priority
            className="ag-logo-mark"
          />
          <span className="ag-logo-text">
            <strong>GROW ONLINE</strong>
            <span>INDIA</span>
          </span>
        </a>

        <nav className="ag-nav" aria-label="Primary">
          {links.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>

        <div className="ag-header-right">
          <a
            href={`tel:${site.phone.replace(/\s/g, "")}`}
            className="ag-phone"
          >
            <svg
              viewBox="0 0 20 20"
              width="15"
              height="15"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              aria-hidden="true"
            >
              <path
                d="M4.2 3h2.6l1.3 3.4-1.7 1.2a9.7 9.7 0 0 0 5 5l1.2-1.7L16 12.2v2.6c0 .9-.7 1.6-1.6 1.6A11.9 11.9 0 0 1 2.6 4.6C2.6 3.7 3.3 3 4.2 3Z"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            {site.phone}
          </a>

          <EnquiryPopup className="ag-btn ag-btn-violet ag-btn-sm" label="Enquiry now" />

          <button
            type="button"
            className="ag-burger"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="ag-mobile-menu"
            onClick={() => setOpen((value) => !value)}
          >
            <span aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
          </button>
        </div>
      </div>

      <div
        id="ag-mobile-menu"
        className={`ag-mobile-menu ${open ? "is-open" : ""}`}
      >
        <div className="ag-shell">
          <a href="#main" className="ag-mobile-logo" aria-label="Grow Online India — home">
            <Image
              src="/brand/logo-on-dark.webp"
              alt="Grow Online India — Build, Grow, Succeed Online"
              width={800}
              height={290}
            />
          </a>
          <nav aria-label="Mobile">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
              >
                {link.label}
                <svg
                  viewBox="0 0 16 16"
                  width="15"
                  height="15"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  aria-hidden="true"
                >
                  <path d="M6 3.5 10.5 8 6 12.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            ))}
            <EnquiryPopup className="ag-btn ag-btn-violet" label="Enquiry now" />
          </nav>
        </div>
      </div>
    </header>
  );
}
