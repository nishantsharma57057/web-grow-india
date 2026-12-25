import { socialImage } from "@/lib/social";
import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import ContactForm from "@/components/ContactForm";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { site, whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Get a Website — Start Your Project from ₹5,999",
  description:
    "Start a website project with Grow Online India. Share your business details, website type and preferred package, and we will reply with a clear recommendation and a fixed price from ₹5,999.",
  keywords: [
    "get a website built India",
    "website design booking India",
    "website project enquiry",
    "business website from 5999",
  ],
  alternates: { canonical: "/start-project" },
  openGraph: {
    images: [socialImage],
    title: "Start a Website Project — Grow Online India",
    description:
      "Tell us what your business needs and get a recommendation with a fixed price from ₹5,999. Nothing is charged until you approve the quote.",
    url: "/start-project",
    type: "website",
  },
};

export default function Connect() {
  return <div className="ag-shell connect">
    <div>
      <PageHero path="/start-project" eyebrow="Project enquiry" title="Request a website quote" description="Tell us what you sell and how customers usually reach you. We’ll reply with a suggested package, scope and cost." />
      <address>
        <a href={`tel:${site.phone.replace(/\s/g,"")}`}>{site.phone}</a>
        <a href={`mailto:${site.email}`}>{site.email}</a>
        <a href={whatsappLink()}><WhatsAppIcon />Chat on WhatsApp</a>
        <p>{site.hours}</p>
      </address>
      <Link href="/pricing">Check package prices →</Link>
    </div>
    <ContactForm  />
  </div>;
}
