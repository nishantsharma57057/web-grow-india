import { socialImage } from "@/lib/social";
import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import Image from "next/image";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "About Grow Online India — Website Design Agency" },
  description:
    "Grow Online India is a two-partner website design and development agency in India, helping small and growing businesses build a professional online presence at published, affordable prices.",
  keywords: [
    "website design agency India",
    "website design company India",
    "affordable website developer India",
    "freelance website designer India",
  ],
  alternates: { canonical: "/about" },
  openGraph: {
    images: [socialImage],
    title: "About Grow Online India — Website Design Agency",
    description:
      "Two partners who design, build and support websites for Indian businesses — with published prices and direct contact.",
    url: "/about",
    type: "website",
  },
};

export default function About() {
  return <>
    <PageHero path="/about" eyebrow="About us" title="Two partners, one point of contact."
      description="We’re the two people behind Grow Online India. When you call about a website, you speak directly to someone who will work on it." />
    <div className="ag-shell story-book">
      <figure>
        <Image src="/clients/amc.jpg" alt="AMC Infotech website showing its refurbished laptop catalogue" width={900} height={580} priority />
        <figcaption>AMC Infotech Solution · Agra</figcaption>
      </figure>
      <article>
        <h2>“Do you have this laptop in stock?”</h2>
        <p>For a refurbished laptop shop, stock changes all the time. A customer might travel across Agra to see one particular MacBook. A photo and a phone number only tell them where to go.</p>
        <p>For AMC Infotech, we built a catalogue that lets buyers narrow down the available laptops. Someone selling an old laptop has a separate path to request a valuation.</p>
        <a href="https://amcinfotech.com/" target="_blank" rel="noopener noreferrer">Visit AMC Infotech ↗</a>
        <h2>What we’ll ask you first</h2>
        <p>Think of the last three calls you took from new customers. What did they want to know? What did you send them on WhatsApp? That’s usually the best place to start planning your website.</p>
        <p>Before you pay, we agree on pages, cost and delivery in writing. You review the work on your phone and test the enquiry form before it goes live.</p>
        <Link href="/terms">Read our project terms →</Link>
        <h2>Talk to us</h2><p>{site.hours}</p>
        <a href={`tel:${site.phone.replace(/\s/g,"")}`}>{site.phone}</a>
      </article>
    </div>
  </>;
}
