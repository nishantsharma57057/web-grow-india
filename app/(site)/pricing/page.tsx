import { socialImage } from "@/lib/social";
import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import ComparisonTable from "@/components/ComparisonTable";
import PackagePicker from "@/components/PackagePicker";
import JsonLd from "@/components/JsonLd";
import { faqSchema, priceListSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Website Design Price in India — Packages from ₹5,999",
  description:
    "Website design price in India with nothing hidden: a five-page business website from ₹5,999, a website with an admin dashboard at ₹12,000, and e-commerce or custom builds from ₹12,000 to ₹15,000.",
  keywords: [
    "website design price in India",
    "website packages India",
    "affordable website design India",
    "business website cost India",
    "website with admin dashboard price",
    "ecommerce website cost India",
  ],
  alternates: { canonical: "/pricing" },
  openGraph: {
    images: [socialImage],
    title: "Website Packages & Pricing — Grow Online India",
    description:
      "Basic website ₹5,999 · Business Pro with admin dashboard ₹12,000 · E-commerce and custom builds ₹12,000–₹15,000. One-time prices, written scope.",
    url: "/pricing",
    type: "website",
  },
};

const faqs = [
  {
    q: "Is the price really fixed?",
    a: "The listed price covers the features in that package, up to the stated page count. If your requirements need additional pages, integrations or custom development, we quote the difference in writing before starting any work. You will never receive an unexpected invoice.",
  },
  {
    q: "What about domain and hosting?",
    a: "Domain and hosting are billed separately at actual cost, and both can stay in your own name. We help you choose a plan, set it up and connect the domain. Typical hosting for these websites is inexpensive.",
  },
  {
    q: "How long does a website take?",
    a: "Timelines are confirmed in writing before we start, based on the number of pages and how quickly your content is ready. A five-page website with content in hand moves much faster than one still deciding on photographs.",
  },
  {
    q: "Can I start with Basic and upgrade later?",
    a: "Yes. Many clients start with the five-page website, then add an admin dashboard once the site is bringing in inquiries. We build the Basic website in a way that can be extended into Business Pro without starting over.",
  },
  {
    q: "Who owns the website and the content?",
    a: "You do. Once the project is completed and paid for, the design, code and content belong to you, and the domain is registered in your name. We do not lock clients into a proprietary platform.",
  },
  {
    q: "Do you charge extra for payment gateways?",
    a: "Payment gateway integration is part of the e-commerce scope. The gateway itself may charge setup or transaction fees, and any paid third-party service is billed at cost with your approval.",
  },
  {
    q: "What do you need from me to start?",
    a: "Your business details, the pages you need, any logo or photographs you already have, and a rough idea of the enquiries you want to receive. If something is missing, we tell you what to prepare.",
  },
  {
    q: "Are these prices inclusive of GST?",
    a: "No. The prices shown are starting prices before tax. Where GST applies, it is charged at the current rate and shown as a separate line on the invoice, so the full amount is clear before you pay.",
  },
  {
    q: "Who pays the domain and hosting renewal next year?",
    a: "You do, and that is deliberate. The domain and hosting are registered in your own name and your own account, so the renewal comes to you at the registrar's own rate and nobody can hold your website hostage. We confirm the expected renewal cost before you buy.",
  },
  {
    q: "What if I cancel the project after paying?",
    a: "Before design starts, the advance is refunded minus any work already completed. After a design is approved or development has started, the advance covers the work delivered up to that point. The exact terms are written in your quotation before you pay.",
  },
  {
    q: "How many revisions are included?",
    a: "Two rounds within the agreed scope: one on the design and one after development. Further rounds, new pages or a change of design direction after approval are a scope change, quoted in writing with its effect on the delivery date before it starts.",
  },
  {
    q: "Is support included after launch?",
    a: "Yes. Your quotation states the support period after launch, and during that period we fix any problem in the work we delivered at no charge. New pages, new features and ongoing content updates are quoted separately.",
  },
];


export default function Pricing() {
  return <>
    <JsonLd data={[priceListSchema(), faqSchema(faqs, "/pricing")]} />
    <PageHero path="/pricing" eyebrow="Pricing" title="Website prices in India"
      description="Select a package to see the one-time cost and what you can manage yourself." />
    <div className="ag-shell price-sheet">
      <PackagePicker />
      <section id="compare"><h2>Compare features</h2><ComparisonTable /></section>
      <section className="price-questions">
        <div><h2>Before you pay</h2><Link href="/terms">Read project terms →</Link></div>
        <div>{faqs.map(f => <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>)}</div>
      </section>
    </div>
  </>;
}
