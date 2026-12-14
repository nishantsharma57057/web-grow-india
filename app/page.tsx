import type { Metadata } from "next";
import WhatsAppIcon from "@/components/WhatsAppIcon";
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
import BusinessDemo from "@/components/BusinessDemo";
import HeroGraph from "@/components/HeroGraph";
import GrowthPath from "@/components/GrowthPath";
import { clients } from "@/lib/clients";
import "./home-design.css";
import "./agency-home.css";

// Update with confirmed clients at build time. Enquiries do not count as bookings.
const reported = Number(process.env.LAUNCH_CLIENTS ?? 79);
const claimed = Number.isInteger(reported) && reported >= 0 ? Math.min(100, reported) : 100;
const remaining = 100 - claimed;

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
  "Update prices and photos yourself. Track new enquiries and follow-ups in one dashboard.",
  "Sell online with a product catalogue, cart and checkout tailored to your store.",
];

export default function HomePage() {
  return (
    <div className="ag">
      <DesignHeader />
      <main id="main" className="agency">
        <JsonLd data={[faqSchema(), priceListSchema()]} />
        <section className="intro">
          <HeroGraph />
          <div className="ag-shell duo">
            <div>
              <p className="agency-kicker">Web design agency · India</p>
              <h1>Give customers a reason to <em>choose you.</em></h1>
              <p className="pitch">A parent wants to visit your school. A buyer wants to see a flat. We build websites that answer their questions and help them book the next step.</p>
              <div className="actions">
                <a className="ag-btn ag-btn-violet" href="#demos">Try my business demo ↓</a>
                <a href="#packages">See pricing ↓</a>
              </div>
              <p className="rate">Starting from <strong>₹5,999</strong> for up to five pages</p>
              {remaining > 0 && <a className="launch-link" href="#offer">{remaining} of 100 launch places left →</a>}
            </div>
            <ProjectPreview />
          </div>
        </section>
        <BusinessDemo />
        <section className="journey">
          <div className="ag-shell band duo">
            <div>
              <p className="agency-kicker">From search to sale</p>
              <h2>What happens after someone finds you?</h2>
              <p className="pitch">A buyer opens your link from Instagram, checks the price and requests a visit. You already know which flat they liked when you call.</p>
              <p className="pitch">With Business Pro, your team can review enquiries and update listings as properties sell.</p>
              <Link href="/demos/real-estate/pro">Try the real estate demo →</Link>
            </div>
            <GrowthPath />
          </div>
        </section>
        <section className="ag-shell band cases" id="clients">
          <p className="agency-kicker">Client work · Agra</p>
          <h2>See what customers can do on a site we built.</h2>
          <div className="duo">
            {clients.filter(c => ["aanchthefire.com","amcinfotech.com"].includes(c.domain)).map(c => (
              <div key={c.domain}>
                <a href={c.url} target="_blank" rel="noopener noreferrer">
                  <Image src={c.image!} width={800} height={510} sizes="(max-width:900px) 95vw, 530px" alt={c.name + " website"} />
                  {c.name} ↗
                </a>
                <p>{c.domain === "aanchthefire.com"
                  ? "Guests can check menu prices and request a table. A family planning a party can ask about the hall separately."
                  : "Laptop buyers can compare stock and condition before visiting. Customers selling a device have a separate enquiry form."}</p>
              </div>
            ))}
          </div>
          <Link href="/portfolio#clients">More client projects →</Link>
        </section>
        {remaining > 0 && (
          <section className="launch" id="offer">
            <div className="ag-shell band duo">
              <div>
                <p className="agency-kicker">Launch offer · First 100 clients</p>
                <h2>A custom website from ₹5,999.</h2>
                <p className="pitch">Get up to five mobile-friendly pages, an enquiry form, WhatsApp and Google Maps. Domain, hosting and applicable GST are extra.</p>
              </div>
              <div className="availability">
                <strong>{claimed} <span>/ 100</span></strong>
                <p>clients have taken the launch offer</p>
                <progress aria-label="Launch places taken" max={100} value={claimed} />
                <h3>{remaining} {remaining === 1 ? "place" : "places"} left. Will you be next?</h3>
                <EnquiryPopup label="Check offer availability" brief="First 100 clients · Website from ₹5,999" />
              </div>
            </div>
          </section>
        )}
        <section id="packages" className="ag-shell band">
          <p className="agency-kicker">Website packages</p>
          <h2>Choose the features you need.</h2>
          <div className="offers">
            {packages.map((pkg, i) => (
              <article key={pkg.tier} className={pkg.highlight ? "pro-offer" : undefined}>
                {pkg.highlight && <span className="pro-label">Recommended</span>}
                <h3>{pkg.name}</h3>
                <strong>{pkg.price}</strong>
                <p>{uses[i]}</p>
                <Link href={`/start-project?package=${encodeURIComponent(inquiryPackages[i])}`} className={pkg.highlight ? "pro-action" : undefined}>
                  {pkg.highlight ? "Choose Business Pro →" : "Get a quote →"}
                </Link>
                {pkg.highlight && <Link className="pro-demo" href="/demos/real-estate/pro/admin">Try the dashboard</Link>}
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
        <section className="ag-shell band process">
          <p className="agency-kicker">Working with us</p>
          <h2>Know what you’re paying for.</h2>
          <ol>
            <li><h3>Agree on the scope</h3><p>Tell us which enquiries you want. We list the pages, features, timeline and charges in writing before you pay.</p></li>
            <li><h3>Review on your phone</h3><p>Check your photos, prices and contact details. Try the enquiry form yourself and share changes before launch.</p></li>
            <li><h3>Take ownership</h3><p>Your domain is registered in your name. Once the project is paid for, the design, code and content belong to you.</p></li>
          </ol>
          <Link href="/terms">Read payment, support and cancellation terms →</Link>
        </section>
        <section id="faq" className="ag-shell band duo questions">
          <div>
            <p className="agency-kicker">Before you decide</p>
            <h2>Questions about your project?</h2>
            <a href={whatsappLink()}><WhatsAppIcon /><span>Ask us on WhatsApp</span></a>
          </div>
          <div>
            {homeFaqs.map(({q, a}) => (
              <details key={q}><summary>{q}</summary><p>{a}</p></details>
            ))}
          </div>
        </section>
        <section className="closing">
          <div className="ag-shell band">
            <h2>What would you like your next customer to do?</h2>
            <p>Send us your business name and one task, like booking a visit or requesting a quote. We’ll suggest a suitable demo and package.</p>
            <div className="actions">
              <EnquiryPopup label="Request a callback" />
              <a href={whatsappLink("Hi Grow Online India, my business is ____. I want customers to ____. Which demo would you recommend?")}><WhatsAppIcon /><span>Chat on WhatsApp</span></a>
            </div>
          </div>
        </section>
      </main>
      <DesignFooter />
      <WhatsAppFab />
    </div>
  );
}
