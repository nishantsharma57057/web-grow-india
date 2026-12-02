import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import CtaBand from "@/components/CtaBand";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About the Studio",
  description:
    "WEB GROW INDIA is a two-partner website design and development studio helping small and growing Indian businesses build a professional online presence affordably.",
  alternates: { canonical: "/about" },
};

const approach = [
  {
    number: "01",
    title: "Understand the business",
    text: "What you sell, who buys it and what makes someone choose you. The website follows from that, not from a trend.",
  },
  {
    number: "02",
    title: "Recommend the right package",
    text: "If the Basic package does the job, we say so. If you need a dashboard, we explain why before you pay for one.",
  },
  {
    number: "03",
    title: "Build to requirements",
    text: "Pages, galleries, listings or dashboards designed around how your business actually works.",
  },
  {
    number: "04",
    title: "Support after launch",
    text: "Help with hosting, domain, small changes and fixes once the website is live — not just a handover email.",
  },
];

const principles = [
  {
    title: "Honest scope",
    text: "Every feature, page count and limit is confirmed in writing before development begins.",
  },
  {
    title: "Direct communication",
    text: "You message the two people doing the work. No account managers, no ticket queues.",
  },
  {
    title: "Design that lasts",
    text: "Clean typography, restrained colour and layouts that will still look current in three years.",
  },
  {
    title: "Built for phones",
    text: "Most of your customers will arrive on a phone, so every layout is designed there first.",
  },
  {
    title: "No fake proof",
    text: "No invented client counts, awards or testimonials. The demos are labelled as demos.",
  },
  {
    title: "Clear pricing",
    text: "Starting prices are published. Custom work is quoted before it is started.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title={
          <>
            Helping businesses grow
            <br />
            through better websites.
          </>
        }
        description="WEB GROW INDIA helps small and growing businesses establish a professional online presence through affordable website development."
        aside={
          <div className="rounded-2xl border border-line bg-cream p-5">
            <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-slate">
              The short version
            </p>
            <p className="mt-2 text-[12.5px] leading-relaxed text-charcoal/80">
              Two partners. Design and development in-house. Published pricing.
              Websites that are built to be updated, not rebuilt every two years.
            </p>
            <p className="mt-3 text-[11.5px] leading-relaxed text-slate">
              {site.location}
            </p>
          </div>
        }
      />

      <section className="py-16 md:py-24">
        <div className="container-x grid gap-10 lg:grid-cols-[1fr_1fr] lg:gap-16">
          <Reveal>
            <SectionHeading eyebrow="Why the studio exists" title="Good websites were priced out of reach." />
            <div className="mt-5 space-y-4 text-[13.5px] leading-[1.85] text-slate">
              <p>
                A lot of small Indian businesses are still invisible online, or
                represented by an outdated page that loads slowly and does not
                work on a phone. The usual reason is not that they do not want a
                website — it is that agency quotes start at a number that does
                not make sense for a clinic, a studio or a shop.
              </p>
              <p>
                WEB GROW INDIA was started to close that gap: professionally
                designed websites with clear, published pricing, built by the
                people you actually speak to. We work with a small number of
                clients at a time so the quality does not slip.
              </p>
              <p>
                We are a two-partner studio. One of us leads design, the other
                leads development, and both of us speak to clients. That is the
                whole team — and it is deliberate.
              </p>
            </div>

            <div className="mt-8 rounded-2xl border border-line bg-cream p-5">
              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-slate">
                How to reach us
              </p>
              <div className="mt-3 grid gap-2 text-[12.5px]">
                <a href={`mailto:${site.email}`} className="font-semibold text-ink underline decoration-lime decoration-2 underline-offset-4">
                  {site.email}
                </a>
                <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="text-slate">
                  {site.phone}
                </a>
                <span className="text-slate">{site.hours}</span>
              </div>
            </div>
          </Reveal>

          <Reveal delay={60}>
            <div className="grid gap-4 sm:grid-cols-2">
              {approach.map((step) => (
                <article
                  key={step.number}
                  className="rounded-2xl border border-line bg-cream p-5 transition-transform duration-300 hover:-translate-y-1"
                >
                  <span className="font-display text-[22px] font-extrabold leading-none tracking-[-0.04em] text-lime">
                    {step.number}
                  </span>
                  <h3 className="mt-3 font-display text-[14.5px] font-bold text-ink">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-[12px] leading-relaxed text-slate">
                    {step.text}
                  </p>
                </article>
              ))}
            </div>
            <div className="mt-4 rounded-2xl bg-ink p-6 text-white">
              <p className="font-serif text-[20px] italic leading-snug text-white/90">
                &ldquo;You should be able to explain your website to a customer
                without apologising for it.&rdquo;
              </p>
              <p className="mt-3 text-[10.5px] uppercase tracking-[0.16em] text-white/40">
                Our working principle
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-y border-line bg-cream py-16 md:py-24">
        <div className="container-x">
          <SectionHeading
            eyebrow="What you can expect"
            title="Six things we hold ourselves to."
            description="These are the standards we apply to every project, whether it is a ₹5,999 website or a custom build."
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {principles.map((principle, index) => (
              <Reveal key={principle.title} delay={index * 40}>
                <div className="h-full rounded-2xl border border-line bg-paper p-5">
                  <div className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-electric" />
                    <span className="text-[9.5px] font-bold uppercase tracking-[0.14em] text-slate/60">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="mt-3 font-display text-[14px] font-bold text-ink">
                    {principle.title}
                  </h3>
                  <p className="mt-2 text-[12px] leading-relaxed text-slate">
                    {principle.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container-x grid gap-8 rounded-[24px] border border-line p-6 md:grid-cols-[1.2fr_0.8fr] md:p-10">
          <div>
            <h2 className="max-w-[20ch] text-[clamp(1.7rem,3vw,2.4rem)] font-extrabold leading-[1.05] text-ink">
              Ready to see what your business could look like online?
            </h2>
            <p className="mt-3 max-w-lg text-[13px] leading-relaxed text-slate">
              Explore the nine industry demos, or send us your requirements and
              we will recommend the right package. Both routes end in a clear,
              fixed quote.
            </p>
          </div>
          <div className="flex flex-col gap-3 md:items-end md:justify-center">
            <Link href="/portfolio" className="btn btn-dark w-full md:w-auto">
              Browse the demos
            </Link>
            <Link href="/start-project" className="btn btn-outline w-full md:w-auto">
              Get a website
            </Link>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
