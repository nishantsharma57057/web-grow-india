import { socialImage } from "@/lib/social";
import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import ContactForm from "@/components/ContactForm";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { site, whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact — Get a Website Quote Today",
  description:
    "Talk to Grow Online India about a website for your business. Call, WhatsApp, email or send an inquiry — we respond with a recommendation and a fixed price.",
  keywords: [
    "website designer near me",
    "get a website quote India",
    "website design enquiry India",
    "hire website developer India",
  ],
  alternates: { canonical: "/contact" },
  openGraph: {
    images: [socialImage],
    title: "Contact Grow Online India — Website Design Enquiries",
    description:
      "Call, WhatsApp or email Grow Online India. Get a clear recommendation and a fixed price.",
    url: "/contact",
    type: "website",
  },
};

export default function Connect() {
  return <div className="ag-shell connect">
    <div>
      <PageHero path="/contact" eyebrow="Contact" title="Let’s talk about your website." description="Have a question about price or delivery? Call us directly or leave your number for a callback." />
      <address>
        <a href={`tel:${site.phone.replace(/\s/g,"")}`}>{site.phone}</a>
        <a href={`mailto:${site.email}`}>{site.email}</a>
        <a href={whatsappLink()}><WhatsAppIcon />Chat on WhatsApp</a>
        <p>{site.hours}</p>
      </address>
      <Link href="/start-project">Send a detailed project brief →</Link>
    </div>
    <ContactForm quick />
  </div>;
}
