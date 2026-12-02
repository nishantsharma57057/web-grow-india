import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import PortfolioGrid from "@/components/PortfolioGrid";
import CtaBand from "@/components/CtaBand";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "Portfolio & Website Demos",
  description:
    "Eighteen realistic website demos across nine industries — interiors, makeup, real estate, dental clinics, weddings, photography, coaching, hospitality and jewellery. Explore Basic and Business Pro versions.",
  alternates: { canonical: "/portfolio" },
};

const basicIncludes = [
  "Professionally designed 5-page website",
  "Portfolio, gallery or listing layout",
  "Contact and WhatsApp inquiry form",
  "Content updated by us when needed",
  "Fastest route to being online",
];

const proIncludes = [
  "Everything in the Basic version",
  "Secure admin login and dashboard",
  "Add, edit and delete content yourself",
  "Manage gallery images, services and prices",
  "Inquiry inbox with status tracking",
  "Dynamic, database-backed sections",
];

export default function PortfolioPage() {
  return (
    <>
      <PageHero
        eyebrow="Portfolio"
        title={
          <>
            Eighteen demos.
            <br />
            Nine very different businesses.
          </>
        }
        description="Every demo below is a complete website designed for a specific industry — not a recoloured template. Open the Basic version to see the five-page website, or the Business Pro version to explore the admin dashboard."
        aside={
          <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line">
            <div className="bg-cream p-4">
              <p className="font-display text-[26px] font-extrabold leading-none text-ink">18</p>
              <p className="mt-1.5 text-[10.5px] leading-tight text-slate">demo websites to explore</p>
            </div>
            <div className="bg-cream p-4">
              <p className="font-display text-[26px] font-extrabold leading-none text-ink">9</p>
              <p className="mt-1.5 text-[10.5px] leading-tight text-slate">industry-specific designs</p>
            </div>
            <div className="bg-ink p-4">
              <p className="font-display text-[26px] font-extrabold leading-none text-lime">2</p>
              <p className="mt-1.5 text-[10.5px] leading-tight text-white/50">versions of every site</p>
            </div>
            <div className="bg-cream p-4">
              <p className="font-display text-[26px] font-extrabold leading-none text-ink">100%</p>
              <p className="mt-1.5 text-[10.5px] leading-tight text-slate">sample, clearly labelled</p>
            </div>
          </div>
        }
      />

      <PortfolioGrid />

      <section className="border-y border-line bg-cream py-16 md:py-24">
        <div className="container-x">
          <SectionHeading
            index="01"
            eyebrow="Basic vs Business Pro"
            title="Same eye for design. Very different control."
            description="Both versions are professionally designed. The difference is who updates the website after launch — us, or you through a dashboard."
          />

          <div className="mt-10 grid gap-5 lg:grid-cols-2">
            <Reveal>
              <article className="flex h-full flex-col rounded-2xl border border-line bg-paper p-6 md:p-8">
                <div className="flex items-center justify-between">
                  <span className="eyebrow text-slate">Basic website</span>
                  <span className="rounded-full bg-white px-3 py-1 text-[10.5px] font-bold text-ink ring-1 ring-line">
                    ₹5,999
                  </span>
                </div>
                <h3 className="mt-4 font-display text-[22px] font-extrabold text-ink">
                  A beautifully built five-page website.
                </h3>
                <p className="mt-2 text-[13px] leading-relaxed text-slate">
                  Best for businesses that want a credible online presence without
                  managing content themselves. Send us an update and we make it.
                </p>
                <ul className="mt-6 space-y-2.5">
                  {basicIncludes.map((item) => (
                    <li key={item} className="flex gap-2.5 text-[12.5px] text-charcoal/80">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-electric" />
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto pt-7">
                  <Link href="/demos/interior-designers/basic" className="btn btn-outline btn-sm">
                    Open a Basic demo
                  </Link>
                </div>
              </article>
            </Reveal>

            <Reveal delay={70}>
              <article className="flex h-full flex-col rounded-2xl border border-transparent bg-ink p-6 text-white md:p-8">
                <div className="flex items-center justify-between">
                  <span className="eyebrow text-lime">Business Pro</span>
                  <span className="rounded-full bg-lime px-3 py-1 text-[10.5px] font-bold text-ink">
                    ₹12,000
                  </span>
                </div>
                <h3 className="mt-4 font-display text-[22px] font-extrabold">
                  The same website, with a dashboard behind it.
                </h3>
                <p className="mt-2 text-[13px] leading-relaxed text-white/55">
                  Best for businesses whose content changes — new projects, rooms,
                  treatments, courses or prices — and who want to handle it
                  themselves.
                </p>
                <ul className="mt-6 space-y-2.5">
                  {proIncludes.map((item) => (
                    <li key={item} className="flex gap-2.5 text-[12.5px] text-white/80">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-lime" />
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto pt-7">
                  <Link href="/demos/interior-designers/pro/admin" className="btn btn-primary btn-sm">
                    Explore a Pro dashboard
                  </Link>
                </div>
              </article>
            </Reveal>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
