import Link from "next/link";
import Reveal from "./Reveal";
import { site } from "@/lib/site";

const approach = [
  "Understand the client's business before designing anything.",
  "Recommend the right package, even when it is the cheaper one.",
  "Build a website around real requirements, not a template.",
  "Focus on professional design, functionality and usability.",
];

export default function AboutTeaser() {
  return (
    <section className="relative py-20 md:py-28">
      <div className="container-x">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <Reveal>
            <div className="relative overflow-hidden rounded-[24px] bg-navy p-7 text-white md:p-9">
              <div className="pointer-events-none absolute inset-0 grid-lines opacity-50" />
              <div className="pointer-events-none absolute -bottom-16 -right-12 h-52 w-52 rounded-full bg-lime/12 blur-3xl" />
              <div className="relative">
                <span className="eyebrow text-white/45">The studio</span>
                <p className="mt-5 font-display text-[clamp(1.7rem,3vw,2.4rem)] font-extrabold leading-[1.06]">
                  Two partners.
                  <br />
                  <span className="font-serif font-medium italic text-lime">
                    One point of contact.
                  </span>
                </p>
                <p className="mt-4 max-w-sm text-[13px] leading-relaxed text-white/55">
                  Grow Online India is run by two partners who design, build and
                  support every website themselves. The person who answers your
                  message is the person writing your code.
                </p>

                <div className="mt-8 space-y-3 border-t border-white/10 pt-6">
                  {[
                    ["Design + development", "in-house"],
                    ["Communication", "direct"],
                    ["Pricing", "published"],
                  ].map(([label, value]) => (
                    <div key={label} className="flex items-center justify-between gap-4">
                      <span className="text-[11.5px] text-white/45">{label}</span>
                      <span className="rounded-full bg-white/8 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.1em] text-white/80">
                        {value}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="mt-8 flex items-center gap-3">
                  <span className="rounded-full bg-lime px-3 py-1.5 text-[10.5px] font-bold text-ink">
                    Websites from ₹5,999
                  </span>
                  <a
                    href={`mailto:${site.email}`}
                    className="text-[11.5px] font-medium text-white/50 underline-offset-4 transition-colors hover:text-white hover:underline"
                  >
                    {site.email}
                  </a>
                </div>
              </div>
            </div>
          </Reveal>

          <div className="lg:pt-3">
            <Reveal delay={60}>
              <span className="eyebrow text-slate">
                <span className="text-electric">06</span> About us
              </span>
              <h2 className="mt-4 max-w-[19ch] text-[clamp(1.9rem,3.6vw,3rem)] font-extrabold leading-[1.03] text-ink">
                Helping businesses grow through better websites.
              </h2>
              <p className="mt-5 max-w-lg text-[14px] leading-relaxed text-slate">
                Grow Online India helps small and growing businesses establish a
                professional online presence through affordable website
                development. Our approach is simple and repeatable.
              </p>

              <ol className="mt-7 space-y-4">
                {approach.map((item, index) => (
                  <li key={item} className="flex gap-4">
                    <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full border border-line bg-cream font-display text-[10px] font-bold text-ink">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="text-[13px] leading-relaxed text-charcoal/80">
                      {item}
                    </span>
                  </li>
                ))}
              </ol>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link href="/about" className="btn btn-dark btn-sm">
                  More about the studio
                </Link>
                <Link
                  href="/portfolio"
                  className="text-[12.5px] font-semibold text-ink underline decoration-lime decoration-[3px] underline-offset-4"
                >
                  See the portfolio websites
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
