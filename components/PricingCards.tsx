import Link from "next/link";
import { inquiryPackages, packages } from "@/lib/site";

const ArrowIcon = () => (
  <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
    <path d="M3 8h9M8.5 4.5 12 8l-3.5 3.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const packageIndex = { basic: 0, business: 1, custom: 2 } as const;

export default function PricingCards() {
  return (
    <div className="ag-packages-grid">
      {packages.map((pkg) => {
        const href = `/start-project?package=${encodeURIComponent(
          inquiryPackages[packageIndex[pkg.tier]],
        )}`;

        return (
          <article
            key={pkg.tier}
            id={pkg.tier}
            className={`ag-pkg ${pkg.highlight ? "is-featured" : ""}`}
          >
            {pkg.highlight ? <span className="ag-pkg-badge">Includes admin</span> : null}
            <h3 className="ag-pkg-name">{pkg.name}</h3>
            <p className="ag-pkg-label">{pkg.label}</p>
            <p className="ag-pkg-price">{pkg.price}</p>
            <p className="ag-pkg-note">
              {pkg.tier === "custom" ? "Quoted after scope" : "One-time starting price"}
            </p>
            <p className="ag-pkg-summary">{pkg.summary}</p>

            <ul className="ag-pkg-list">
              {pkg.features.map((feature) => (
                <li key={feature}>
                  <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path d="m3.5 8.4 2.9 2.8 6-6.4" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  {feature}
                </li>
              ))}
            </ul>

            <div className="ag-tags">
              {pkg.bestFor.map((item) => (
                <span className="ag-tag" key={item}>
                  {item}
                </span>
              ))}
            </div>

            <div className="ag-pkg-foot">
              <Link
                href={href}
                className={`ag-btn ${pkg.highlight ? "ag-btn-violet" : "ag-btn-outline"}`}
              >
                {pkg.cta}
                <ArrowIcon />
              </Link>
              {pkg.note ? <p className="ag-pkg-more">{pkg.note}</p> : null}
            </div>
          </article>
        );
      })}
    </div>
  );
}
