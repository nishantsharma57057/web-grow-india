import Link from "next/link";
import type { ReactNode } from "react";

export default function PageHero({
  eyebrow,
  title,
  description,
  aside,
}: {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  aside?: ReactNode;
}) {
  return (
    <section className="ag-page-hero">
      <div className="ag-page-hero-grid" aria-hidden="true" />
      <span className="ag-page-hero-glow" aria-hidden="true" />

      <div className="ag-shell ag-page-hero-inner">
        <nav className="ag-crumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <span aria-hidden="true">/</span>
          <span>{eyebrow}</span>
        </nav>

        <div className={`ag-page-hero-body ${aside ? "" : "is-solo"}`}>
          <div>
            <span className="ag-eyebrow">{eyebrow}</span>
            <h1>{title}</h1>
            {description ? <p>{description}</p> : null}
          </div>
          {aside ? <div className="ag-page-hero-aside">{aside}</div> : null}
        </div>
      </div>
    </section>
  );
}
