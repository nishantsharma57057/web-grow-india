import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import EnquiryPopup from "@/components/EnquiryPopup";
import DesignHeader from "@/components/design/DesignHeader";
import DesignFooter from "@/components/design/DesignFooter";
import WhatsAppFab from "@/components/WhatsAppFab";
import ProjectPreview from "@/components/ProjectPreview";
import JsonLd from "@/components/JsonLd";
import { faqSchema, priceListSchema } from "@/lib/schema";
import { homeFaqs, packages, inquiryPackages, whatsappLink } from "@/lib/site";
import "./home-design.css";

export const metadata: Metadata = {
  title: {
    absolute:
      "Grow Online India — Website Design Company in India from ₹5,999",
  },
  description:
    "Grow Online India designs and builds professional websites for Indian businesses — business websites from ₹5,999, websites with an admin dashboard at ₹12,000 and e-commerce stores from ₹12,000. Published prices, fixed scope, fast delivery.",
  keywords: [
    "website design company in India",
    "website development company India",
    "affordable website design India",
    "website design price in India",
    "business website packages India",
    "website with admin dashboard",
    "ecommerce website development India",
    "small business website India",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    title: "Website Design Company in India — Websites from ₹5,999",
    description:
      "Business websites from ₹5,999, admin dashboards at ₹12,000 and online stores from ₹12,000. Fixed scope, published prices, built for Indian businesses.",
    url: "/",
    type: "website",
  },
};

const uses = [
  "Show your work, list services and let visitors call or message you.",
  "Update products, prices and photos yourself from an admin dashboard.",
  "Sell online with a product catalogue, cart and checkout tailored to your store.",
];

export default function HomePage() {
  return (
    <div className="ag">
      <DesignHeader />
      <main id="main" className="agency">
        <JsonLd data={[faqSchema(), priceListSchema()]} />
        <section className="intro">
          <div className="ag-shell duo">
            <div>
              <p className="agency-kicker">Web design agency · India</p>
              <h1>Turn website visits into <em>enquiries.</em></h1>
              <p className="pitch">We build mobile-friendly websites for Indian businesses. Show customers what you offer and give them a direct way to book, buy or message you.</p>
              <div className="actions">
                <EnquiryPopup className="ag-btn ag-btn-violet" label="Enquiry Now" />
                <a href="#packages">See pricing ↓</a>
              </div>
              <p className="rate">Starting from <strong>₹5,999</strong> for up to five pages</p>
            </div>
            <ProjectPreview />
          </div>
        </section>
        <section id="packages" className="ag-shell band">
          <p className="agency-kicker">Website packages</p>
          <h2>What should your website do?</h2>
          <div className="offers">
            {packages.map((pkg, i) => (
              <article key={pkg.tier}>
                <h3>{pkg.name}</h3>
                <strong>{pkg.price}</strong>
                <p>{uses[i]}</p>
                <Link href={`/start-project?package=${encodeURIComponent(inquiryPackages[i])}`}>Get a quote ↗</Link>
              </article>
            ))}
          </div>
          <p className="cost-note">Domain, hosting and applicable GST are extra.</p>
          <Link href="/pricing">Compare features and ongoing costs →</Link>
        </section>
        <section id="about" className="story">
          <div className="ag-shell band duo">
            <Image src="/design/delhi.jpg" alt="A shopkeeper arranging goods in a Delhi shop" width={960} height={578} sizes="(max-width: 900px) 95vw, 530px" />
            <div>
              <p className="agency-kicker">Planning your website</p>
              <h2>What do customers ask you on the phone?</h2>
              <p>For a shop, it might be “Is this in stock?” For a wedding photographer, “Are you free on my date?” We start with those questions and build the pages and enquiry form around them.</p>
              <Link href="/portfolio#designs">Explore demos for nine industries →</Link>
            </div>
          </div>
        </section>
        <section id="faq" className="ag-shell band duo questions">
          <div>
            <p className="agency-kicker">Before you decide</p>
            <h2>Questions about your project?</h2>
            <a href={whatsappLink()}>Ask us on WhatsApp ↗</a>
          </div>
          <div>
            {homeFaqs.map(({q, a}) => (
              <details key={q}><summary>{q}</summary><p>{a}</p></details>
            ))}
          </div>
        </section>
      </main>
      <DesignFooter />
      <WhatsAppFab />
    </div>
  );
}
