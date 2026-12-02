import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import { processSteps } from "@/lib/site";

export default function ProcessTimeline() {
  return (
    <section className="relative overflow-hidden bg-navy py-20 text-white md:py-28">
      <div className="pointer-events-none absolute inset-0 grid-lines opacity-50" />
      <div className="pointer-events-none absolute -left-24 top-1/3 h-72 w-72 rounded-full bg-electric/15 blur-3xl" />
      <div className="container-x relative">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            index="05"
            eyebrow="How it works"
            tone="dark"
            title={
              <>
                Four steps from idea
                <br />
                to a live website.
              </>
            }
          />
          <p className="max-w-sm text-[14px] leading-relaxed text-white/50 md:text-right">
            Most basic website projects are delivered in one to two weeks once
            content and approvals are ready.
          </p>
        </div>

        <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 md:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((step, index) => (
            <Reveal key={step.number} delay={index * 70}>
              <div className="group relative h-full bg-navy p-6 transition-colors duration-300 hover:bg-[#101d3f] md:p-7">
                <div className="flex items-center justify-between">
                  <span className="font-display text-[34px] font-extrabold leading-none tracking-[-0.05em] text-white/15 transition-colors duration-300 group-hover:text-lime/70">
                    {step.number}
                  </span>
                  <span className="grid h-7 w-7 place-items-center rounded-full border border-white/15 text-white/40">
                    <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
                      <path d="M3 8h9M8.5 4.5 12 8l-3.5 3.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                </div>
                <h3 className="mt-6 font-display text-[17px] font-bold text-white">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-[13px] leading-relaxed text-white/50">
                  {step.text}
                </p>
                <span className="mt-6 block h-[2px] w-10 rounded-full bg-lime/70 transition-all duration-300 group-hover:w-16" />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
