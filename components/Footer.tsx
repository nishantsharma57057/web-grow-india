import Link from "next/link";
import Logo from "./Logo";
import { nav, packages, site, whatsappLink } from "@/lib/site";
import { industries } from "@/lib/industries";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-ink text-white">
      <div className="pointer-events-none absolute inset-0 grid-lines opacity-40" />
      <div className="container-x relative py-16 md:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <Logo tone="dark" />
            <p className="mt-5 max-w-xs text-[13.5px] leading-relaxed text-white/55">
              A two-partner website studio helping Indian businesses get a
              professional online presence — without enterprise agency pricing.
            </p>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-[12.5px] font-semibold text-white/85 transition-colors hover:border-lime hover:text-lime"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
                <path d="M17.5 14.4c-.3-.2-1.9-.9-2.2-1-.3-.1-.5-.2-.7.1-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-.3-.2-1.3-.5-2.4-1.5-.9-.8-1.4-1.7-1.6-2-.2-.3 0-.4.1-.6l.5-.6c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.5 0-.2-.7-1.7-.9-2.3-.2-.5-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.2 1.1-1.2 2.7 0 1.6 1.2 3.2 1.3 3.4.2.2 2.3 3.7 5.7 5 3.4 1.3 3.4.9 4 .8.6-.1 1.9-.8 2.2-1.5.3-.8.3-1.4.2-1.5-.1-.2-.3-.2-.6-.4Z" />
                <path d="M12 2a10 10 0 0 0-8.5 15.3L2 22l4.9-1.4A10 10 0 1 0 12 2Zm0 18.2c-1.6 0-3.1-.4-4.4-1.2l-.3-.2-2.9.8.8-2.8-.2-.3A8.2 8.2 0 1 1 12 20.2Z" />
              </svg>
              Chat on WhatsApp
            </a>
            <div className="mt-6 flex gap-3">
              {site.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-white/12 px-3 py-1.5 text-[11.5px] font-medium text-white/60 transition-colors hover:border-white/40 hover:text-white"
                >
                  {social.label}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-[11px] font-bold uppercase tracking-[0.2em] text-white/40">
              Quick links
            </h3>
            <ul className="mt-5 space-y-3 text-[13.5px]">
              {[...nav, { label: "Get Your Website", href: "/start-project" }].map(
                (item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-white/65 transition-colors hover:text-lime"
                    >
                      {item.label}
                    </Link>
                  </li>
                ),
              )}
            </ul>
          </div>

          <div>
            <h3 className="text-[11px] font-bold uppercase tracking-[0.2em] text-white/40">
              Packages
            </h3>
            <ul className="mt-5 space-y-3 text-[13.5px]">
              {packages.map((pkg) => (
                <li key={pkg.tier}>
                  <Link
                    href={`/pricing#${pkg.tier}`}
                    className="text-white/65 transition-colors hover:text-lime"
                  >
                    {pkg.name}
                  </Link>
                </li>
              ))}
              <li className="pt-2 text-[12px] text-white/35">
                All prices are starting prices. GST, domain and hosting are
                billed separately at cost.
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-[11px] font-bold uppercase tracking-[0.2em] text-white/40">
              Get in touch
            </h3>
            <ul className="mt-5 space-y-3 text-[13.5px] text-white/65">
              <li>
                <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="transition-colors hover:text-lime">
                  {site.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${site.email}`} className="transition-colors hover:text-lime">
                  {site.email}
                </a>
              </li>
              <li>{site.location}</li>
              <li>{site.hours}</li>
            </ul>
            <h3 className="mt-8 text-[11px] font-bold uppercase tracking-[0.2em] text-white/40">
              Portfolio
            </h3>
            <div className="mt-4 flex flex-wrap gap-x-3 gap-y-2 text-[12px] text-white/50">
              {industries.slice(0, 5).map((industry) => (
                <Link
                  key={industry.slug}
                  href={`/portfolio#${industry.slug}`}
                  className="transition-colors hover:text-lime"
                >
                  {industry.shortName}
                </Link>
              ))}
              <Link href="/portfolio" className="font-semibold text-lime/80">
                All nine →
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-white/10 pt-7 text-[12px] text-white/40 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} Grow Online India. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <Link href="/privacy" className="transition-colors hover:text-white">
              Privacy Policy
            </Link>
            <Link href="/terms" className="transition-colors hover:text-white">
              Terms &amp; Conditions
            </Link>
            <Link href="/admin" className="transition-colors hover:text-white">
              Admin
            </Link>
          </div>
        </div>
        <p className="mt-4 max-w-3xl text-[11.5px] leading-relaxed text-white/30">
          Client websites listed in our portfolio are real businesses and link to
          their live domains. The industry designs are samples created by Grow Online
          India for illustration — business names, content and admin data inside
          them are written examples, not real client records.
        </p>
      </div>
    </footer>
  );
}
