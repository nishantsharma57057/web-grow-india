import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import PricingCards from "@/components/PricingCards";
import ComparisonTable from "@/components/ComparisonTable";
import CtaBand from "@/components/CtaBand";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Website Packages & Pricing",
  description:
    "Transparent website pricing for Indian businesses: Basic website from ₹5,999, Business Pro with admin dashboard at ₹12,000, and e-commerce or custom builds from ₹12,000 to ₹15,000.",
  alternates: { canonical: "/pricing" },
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
];

export default function PricingPage() {
  return (
    <>
      <PageHero
        eyebrow="Pricing"
        title={
          <>
            A professional website
            <br />
            at a price that makes sense.
          </>
        }
        description="Website packages for Indian businesses, with the features and limits written down. Start with a five-page website or add an admin dashboard and manage the site yourself."
        aside={
          <div className="rounded-2xl border border-line bg-cream p-5">
            <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-slate">
              Every package includes
            </p>
            <ul className="mt-3 space-y-2 text-[12px] text-charcoal/80">
              {[
                "Custom design, not a reused template",
                "Mobile-first responsive build",
                "Contact form and WhatsApp",
                "Basic on-page SEO",
                "Domain & hosting guidance",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-electric" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        }
      />

      <section className="py-16 md:py-24">
        <div className="container-x">
          <Reveal>
            <PricingCards />
          </Reveal>
          <p className="mt-7 max-w-3xl text-[12px] leading-relaxed text-slate">
            All prices shown are one-time starting prices in Indian Rupees.
            Domain, hosting and any paid third-party services are billed
            separately at cost. Custom pricing is finalised after understanding
            your requirements, and features requiring additional development may
            be quoted separately.
          </p>
        </div>
      </section>

      <section className="border-y border-line bg-cream py-16 md:py-24">
        <div className="container-x">
          <SectionHeading
            index="01"
            eyebrow="Side by side"
            title="Compare the packages properly."
            description="No asterisks hidden in a footnote. This is what sits inside each package, including what the cheaper one cannot do."
          />
          <div className="mt-10">
            <ComparisonTable />
          </div>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-[12px] text-slate">
              Optional add-ons (extra pages, payment gateway, booking systems) are
              quoted separately before development.
            </p>
            <a
              href={whatsappLink("Hi WEB GROW INDIA, I have a question about website packages and pricing.")}
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 text-[12.5px] font-bold text-ink underline decoration-lime decoration-[3px] underline-offset-4"
            >
              Ask a pricing question →
            </a>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container-x grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <SectionHeading eyebrow="Questions" title="Before you choose." />
            <p className="mt-4 text-[13px] leading-relaxed text-slate">
              Still unsure which package fits? Send us your requirements and we
              will recommend the smallest package that does the job properly.
            </p>
            <Link href="/start-project" className="btn btn-dark btn-sm mt-6">
              Get a recommendation
            </Link>
          </div>

          <div className="divide-y divide-line border-y border-line">
            {faqs.map((faq, index) => (
              <details key={faq.q} className="group py-1" open={index === 0}>
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-[14px] font-semibold text-ink marker:hidden">
                  {faq.q}
                  <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full border border-line text-slate transition-transform duration-300 group-open:rotate-45">
                    <svg viewBox="0 0 16 16" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                      <path d="M8 3v10M3 8h10" strokeLinecap="round" />
                    </svg>
                  </span>
                </summary>
                <p className="pb-5 pr-8 text-[13px] leading-relaxed text-slate">
                  {faq.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
