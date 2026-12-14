import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHero from "@/components/PageHero";
import JsonLd from "@/components/JsonLd";
import EnquiryPopup from "@/components/EnquiryPopup";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { guides, guidePath } from "@/lib/guides";
import { siteUrl, whatsappLink } from "@/lib/site";

type Props = { params: Promise<{ industry: string }> };
export const generateStaticParams = () => guides.map(g => ({ industry: g.slug }));
export const dynamicParams = false;

async function guideFor(params: Props["params"]) {
  const { industry } = await params;
  return guides.find(g => g.slug === industry) ?? notFound();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const g = await guideFor(params);
  const title = g.title + " from ₹5,999";
  const url = guidePath(g.slug);
  return {
    title, description: g.intro, alternates: { canonical: url },
    openGraph: { title, description: g.intro, url, type: "website", images: [`/demos/${g.image}.jpg`] },
    twitter: { card: "summary_large_image", title, description: g.intro, images: [`/demos/${g.image}.jpg`] },
  };
}

export default async function Guide({ params }: Props) {
  const g = await guideFor(params);
  const path = guidePath(g.slug);
  return (
    <>
      <JsonLd data={{
        "@context": "https://schema.org", "@type": "Service", "@id": siteUrl + path + "#service",
        name: g.title, description: g.intro, url: siteUrl + path,
        provider: { "@id": siteUrl + "/#organization" }, areaServed: { "@type": "Country", name: "India" },
        offers: { "@type": "Offer", name: "Up to five pages", price: 5999, priceCurrency: "INR", url: siteUrl + "/pricing#basic" }
      }} />
      <PageHero path={path} eyebrow={g.name} title={g.title} description={g.intro}
        aside={<Image className="guide-photo" src={`/demos/${g.image}.jpg`} width={540} height={345} alt="" priority />} />
      <section id="guide" className="ag-shell guide">
        <div>
          <h2>{g.question}</h2><p>{g.answer}</p>
          <h2>What can I include for ₹5,999?</h2>
          <p>A mobile-friendly website with up to five pages, an enquiry form, WhatsApp and Google Maps. Here’s one possible layout.</p>
          <ol>{g.pages.map(page => <li key={page}>{page}</li>)}</ol>
          <h2>When is the ₹12,000 dashboard worth it?</h2><p>{g.admin}</p>
          <p>Domain, hosting and applicable GST are extra. <Link href="/pricing">Compare all packages →</Link></p>
          <h2>What should I send for a quote?</h2><p>{g.prepare}</p>
          <EnquiryPopup label="Request a quote" brief={g.title} />
        </div>
        <aside>
          <span className="ag-eyebrow">Example enquiry</span>
          <p>{g.request}</p>
          <a className="guide-chat" href={whatsappLink(`Hi Grow Online India, I’m interested in ${g.title}. Can you suggest a package?`)}><WhatsAppIcon /> Discuss my website</a>
          <hr />
          <h3>{g.example} demo</h3>
          <Link href={`/demos/${g.demo}/basic`}><Image src={`/demos/shots/${g.demo}.jpg`} width={560} height={360} alt={g.example + " example website"} />Open sample website ↗</Link>
          <Link href={`/demos/${g.demo}/pro/admin`}>Try the sample dashboard ↗</Link>
        </aside>
      </section>
    </>
  );
}
