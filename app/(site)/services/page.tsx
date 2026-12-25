import { socialImage } from "@/lib/social";
import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import Image from "next/image";
import { services } from "@/lib/services";
import JsonLd from "@/components/JsonLd";
import { servicesSchema } from "@/lib/schema";
import { guides, guidePath } from "@/lib/guides";

export const metadata: Metadata = {
  title: "Website Design & Development Services in India",
  description:
    "Website design and development services for Indian businesses: business and portfolio websites, websites with admin dashboards, e-commerce development, custom functionality and website redesigns — from ₹5,999.",
  keywords: [
    "website design services India",
    "website development services India",
    "business website design",
    "website with admin dashboard development",
    "ecommerce website development India",
    "website redesign services India",
  ],
  alternates: { canonical: "/services" },
  openGraph: {
    images: [socialImage],
    title: "Website Design & Development Services — Grow Online India",
    description:
      "Business websites from ₹5,999, admin dashboards at ₹12,000, e-commerce and custom builds. Designed and built in-house for Indian businesses.",
    url: "/services",
    type: "website",
  },
};

const examples = [
  ["A portfolio that brings in enquiries", "A homeowner looking for an interior designer wants to see finished rooms. Put the project photos, location and a way to request a consultation together.", "interior-designers/basic", "View the interiors demo"],
  ["A website your team can update", "When a flat sells, your team can change its status, add a new listing and check which buyers asked for a visit.", "real-estate/pro/admin", "Try the property dashboard"],
  ["An online shop", "Give shoppers product details, prices and a clear checkout. We agree on payment and delivery options before building your store.", "", "Discuss a shop"],
  ["Changes to an existing website", "Send us your website link and the step where customers get stuck. We’ll review that journey and quote for the work it needs.", "", "Request a review"],
];

export default function Services() {
  return <>
    <JsonLd data={servicesSchema()} />
    <PageHero path="/services" eyebrow="Services" title="What do you need your website to do?"
      description="Choose the job you want it to handle. You can try the examples before asking for a quote." />
    <div className="ag-shell service-list">
      {services.map((service,i) => {
        const [title,copy,example,label] = examples[i];
        return <section key={service.slug} id={service.slug}>
          <div>
            <small>{service.price}</small>
            <h2>{title}</h2><p>{copy}</p>
            <details><summary>What’s included</summary><ul>{service.includes.map(line => <li key={line}>{line}</li>)}</ul></details>
            <Link href={example ? "/demos/"+example : "/start-project"}>{label} →</Link>
          </div>
          <Image src={["/demos/shots/interior-designers.jpg","/demos/shots/real-estate.jpg","/demos/jewellery-2.jpg","/clients/amc.jpg"][i]} alt={["Interior design demo","Property listing demo","Jewellery collection","AMC Infotech client website"][i]} width={760} height={480} sizes="(max-width:760px) 95vw, 540px" priority={i===0} />
        </section>;
      })}
      <nav className="sector-index" aria-label="Industry guides"><h2>Plan your website</h2>
        {guides.map(g => <Link key={g.slug} href={guidePath(g.slug)}>{g.name} →</Link>)}
        <Link href="/pricing">Compare all prices →</Link>
      </nav>
    </div>
  </>;
}
