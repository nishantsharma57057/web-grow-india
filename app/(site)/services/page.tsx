import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import ProcessTimeline from "@/components/ProcessTimeline";
import CtaBand from "@/components/CtaBand";
import Reveal from "@/components/Reveal";
import { services } from "@/lib/services";

export const metadata: Metadata = {
  title: "Website Design & Development Services",
  description:
    "Business and portfolio websites, websites with admin dashboards, e-commerce development, custom functionality and website redesigns for Indian businesses.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title={
          <>
            Websites that do
            <br />
            a specific job.
          </>
        }
        description="We keep the service list deliberately short. Everything below is designed, built and supported in-house by the two of us — no outsourcing, no handovers to an account manager."
        aside={
          <div className="rounded-2xl border border-line bg-cream p-5">
            <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-slate">
              Not sure what you need?
            </p>
            <p className="mt-2 text-[12.5px] leading-relaxed text-charcoal/80">
              Describe your business and the problem. We will tell you the
              smallest website that solves it — even if that means a cheaper
              package.
            </p>
            <Link href="/start-project" className="btn btn-dark btn-sm mt-4">
              Ask us
            </Link>
          </div>
        }
      />

      <div className="container-x">
        {services.map((service, index) => (
          <section
            key={service.slug}
            id={service.slug}
            className="scroll-mt-28 border-b border-line py-14 md:py-20"
          >
            <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
              <Reveal>
                <div className="lg:sticky lg:top-28">
                  <div className="flex items-baseline gap-4">
                    <span className="font-display text-[11px] font-bold tracking-[0.14em] text-slate/50">
                      0{index + 1}
                    </span>
                    <span className="eyebrow text-electric">{service.price}</span>
                  </div>
                  <h2 className="mt-4 max-w-[16ch] text-[clamp(1.7rem,3vw,2.4rem)] font-extrabold leading-[1.05] text-ink">
                    {service.title}
                  </h2>
                  <p className="mt-4 max-w-md text-[13.5px] leading-relaxed text-slate">
                    {service.description}
                  </p>
                  <p className="mt-5 text-[11.5px] leading-relaxed text-slate/80">
                    <span className="font-semibold text-ink">Best for:</span>{" "}
                    {service.bestFor}
                  </p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <Link href={`/start-project`} className="btn btn-dark btn-sm">
                      Start a project
                    </Link>
                    {service.slug === "business-websites" ? (
                      <Link href="/demos/interior-designers/basic" className="btn btn-outline btn-sm">
                        See a demo
                      </Link>
                    ) : null}
                    {service.slug === "admin-dashboards" ? (
                      <Link href="/demos/dental-clinics/pro/admin" className="btn btn-outline btn-sm">
                        See the dashboard
                      </Link>
                    ) : null}
                    {service.slug === "ecommerce" ? (
                      <Link href="/demos/jewellery-boutiques/pro" className="btn btn-outline btn-sm">
                        See a boutique demo
                      </Link>
                    ) : null}
                  </div>
                </div>
              </Reveal>

              <Reveal delay={60}>
                <div className="rounded-2xl border border-line bg-cream p-6 md:p-8">
                  <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-slate">
                    What is included
                  </p>
                  <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                    {service.includes.map((item) => (
                      <li key={item} className="flex gap-2.5 text-[12.5px] leading-relaxed text-charcoal/85">
                        <svg
                          viewBox="0 0 16 16"
                          className="mt-[3px] h-3.5 w-3.5 shrink-0 text-electric"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          aria-hidden="true"
                        >
                          <path d="m3.5 8.4 2.9 2.8 6-6.4" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                        {item}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 border-t border-line pt-5 text-[11.5px] leading-relaxed text-slate">
                    Anything outside this list is quoted separately before work
                    begins. We confirm scope, price and timeline in writing.
                  </div>
                </div>
              </Reveal>
            </div>
          </section>
        ))}
      </div>

      <ProcessTimeline />
      <CtaBand />
    </>
  );
}
