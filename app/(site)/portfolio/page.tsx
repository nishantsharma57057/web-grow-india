import { socialImage } from "@/lib/social";
import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import Image from "next/image";
import { clients } from "@/lib/clients";
import { industries } from "@/lib/industries";

export const metadata: Metadata = {
  title: "Website Portfolio — Client Websites & Industry Designs",
  keywords: [
    "website portfolio India",
    "website design examples India",
    "small business website design",
    "interior designer website design",
    "dental clinic website design",
    "hotel website design India",
  ],
  description:
    "Live client websites we designed and built, plus nine industry-specific website designs for interiors, makeup, real estate, dental clinics, weddings, photography, coaching, hospitality and jewellery — each in a Basic and Business Pro version.",
  openGraph: { images: [socialImage], title: "Website Portfolio — Client Websites & Industry Designs", description: "Visit client projects, then try nine industry demos. Each demo shows a basic website and a version with an admin dashboard.", url: "/portfolio", type: "website" },
  alternates: { canonical: "/portfolio" },
};

export default function Portfolio() {
  return <>
    <PageHero path="/portfolio" eyebrow="Portfolio" title="Client work"
      aside={<Link href="#designs">Skip to industry demos ↓</Link>} />
    <div className="ag-shell work-book">
      <section id="clients" aria-label="Client projects">
        {clients.filter(c=>c.image).map((c,i) => <a key={c.domain} href={c.url} target="_blank" rel="noopener noreferrer">
          <div><Image src={c.image!} alt={c.name+" homepage"} width={1000} height={650} priority={i===0} sizes="(max-width:760px) 95vw, 600px" /></div>
          <header><small>{c.niche} · {c.location}</small><h2>{c.name} <svg aria-hidden="true" width="0.75em" height="0.75em" viewBox="0 0 20 20" style={{display:"inline-block"}}><path d="M3 17 17 3M4 3h13v13" fill="none" stroke="currentColor" strokeWidth="2" /></svg></h2>
            <p>{i===0 ? "Guests can check the menu and request a table. Families planning a celebration can ask about the party hall separately." : c.tags.join(" · ")}</p>
          </header>
        </a>)}
      </section>
      <div className="more-work">{clients.filter(c=>!c.image).map(c=><a key={c.domain} href={c.url}>{c.name} <svg aria-hidden="true" width="0.75em" height="0.75em" viewBox="0 0 20 20" style={{display:"inline-block"}}><path d="M3 17 17 3M4 3h13v13" fill="none" stroke="currentColor" strokeWidth="2" /></svg></a>)}</div>
      <section id="designs">
        <h2>Try a sample website</h2>
        <p>Compare the basic design with the editable version. The businesses and records in these demos are examples.</p>
        {industries.map(i=><article key={i.slug} id={i.slug}>
          <Image src={`/demos/shots/${i.slug}.jpg`} alt="" width={152} height={96} />
          <h3>{i.name}</h3>
          <Link href={`/demos/${i.slug}/basic`}>Basic site →</Link>
          <Link href={`/demos/${i.slug}/pro`}>Business Pro →</Link>
          <Link href={`/demos/${i.slug}/pro/admin`}>Dashboard →</Link>
        </article>)}
      </section>
      <Link className="ag-btn ag-btn-violet" href="/start-project">Request a similar website</Link>
    </div>
  </>;
}
