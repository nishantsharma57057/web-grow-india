import HeroGraph from "./HeroGraph";
import JsonLd from "./JsonLd";
import { breadcrumbSchema } from "@/lib/schema";
import { siteUrl } from "@/lib/site";
import Link from "next/link";
import type { ReactNode } from "react";

export default function PageHero({
  path,
  eyebrow,
  title,
  description,
  aside,
}: {
  path: string;
  eyebrow: string;
  title: ReactNode;
  description?: string;
  aside?: ReactNode;
}) {
  return (
    <section className="ag-page-hero">
      <HeroGraph />
      <JsonLd data={[
        breadcrumbSchema([{ name: "Home", path: "/" }, { name: eyebrow, path }]),
        {
          "@context": "https://schema.org",
          "@type": path === "/about" ? "AboutPage" : path === "/contact" ? "ContactPage" : path === "/portfolio" ? "CollectionPage" : "WebPage",
          "@id": siteUrl + path + "#page", url: siteUrl + path,
          name: typeof title === "string" ? title : eyebrow, description, inLanguage: "en-IN",
          isPartOf: { "@id": siteUrl + "/#website" },
          publisher: { "@id": siteUrl + "/#organization" },
        },
      ]} />

      <div className="ag-shell ag-page-hero-inner">
        <nav className="ag-crumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <span aria-hidden="true">/</span>
          <span>{eyebrow}</span>
        </nav>

        <div className={`ag-page-hero-body ${aside ? "" : "is-solo"}`}>
          <div>

            <h1>{title}</h1>
            {description ? <p>{description}</p> : null}
            {!["/terms", "/privacy", "/contact", "/start-project"].includes(path) && (
              <div className="inner-actions">
                <Link className="ag-btn ag-btn-violet" href={path.startsWith("/website-design/") ? "#guide" : "/start-project"}>
                  {path.startsWith("/website-design/") ? "See features and costs" : "Request a quote"}
                </Link>
                <Link href={path === "/portfolio" ? "#designs" : "/portfolio#designs"}>Explore demos →</Link>
              </div>
            )}
          </div>
          {aside ? <div className="ag-page-hero-aside">{aside}</div> : null}
        </div>
      </div>
    </section>
  );
}
