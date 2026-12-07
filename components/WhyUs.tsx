import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import { whyUs } from "@/lib/site";

const icons = [
  <path key="0" d="M4 7h16M7 7V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v2m-1 0v12a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V7" />,
  <path key="1" d="M12 3v4m0 10v4M3 12h4m10 0h4M6.3 6.3l2.8 2.8m5.8 5.8 2.8 2.8m0-11.4-2.8 2.8m-5.8 5.8-2.8 2.8" />,
  <path key="2" d="M7 3h10a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Zm3 14h4" />,
  <path key="3" d="M3 5h18v12H3zM8 21h8M12 17v4M7 9h3m4 0h3M7 12.5h10" />,
  <path key="4" d="M4 20v-1a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6M12 3a4 4 0 1 1 0 8 4 4 0 0 1 0-8Z" />,
  <path key="5" d="M4 20V8l8-5 8 5v12M9 20v-6h6v6" />,
  <path key="6" d="M3 6h18M3 12h18M3 18h10" />,
  <path key="7" d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm0 5v4l3 2" />,
];

export default function WhyUs() {
  return (
    <section className="relative py-20 md:py-28">
      <div className="container-x">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            index="04"
            eyebrow="Why Grow Online India"
            title={
              <>
                Professional websites.
                <br />
                <span className="relative inline-block">
                  Without the expensive price tag.
                  <span className="absolute inset-x-0 -bottom-1 h-[5px] rounded-full bg-lime/70" />
                </span>
              </>
            }
          />
          <p className="max-w-sm text-[14px] leading-relaxed text-slate md:text-right">
            You get a website built by the people you speak to. No account
            managers, no outsourced template, no surprise invoices.
          </p>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {whyUs.map((item, index) => {
            const featured = index === 0;
            return (
              <Reveal
                key={item.title}
                delay={index * 45}
                className={featured ? "md:col-span-2" : ""}
              >
                <article
                  className={`group flex h-full flex-col justify-between rounded-2xl border p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_60px_-40px_rgba(7,12,26,0.5)] ${
                    featured
                      ? "border-transparent bg-ink text-white"
                      : "border-line bg-cream"
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <span
                      className={`grid h-10 w-10 place-items-center rounded-xl ${
                        featured
                          ? "bg-lime text-ink"
                          : "border border-line bg-paper text-ink"
                      }`}
                    >
                      <svg
                        viewBox="0 0 24 24"
                        className="h-[19px] w-[19px]"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        {icons[index]}
                      </svg>
                    </span>
                    <span
                      className={`font-display text-[11px] font-bold tracking-[0.12em] ${
                        featured ? "text-white/35" : "text-slate/50"
                      }`}
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <div className="mt-7">
                    <h3
                      className={`font-display text-[16.5px] font-bold ${
                        featured ? "text-white" : "text-ink"
                      }`}
                    >
                      {item.title}
                    </h3>
                    <p
                      className={`mt-2 max-w-[420px] text-[13px] leading-relaxed ${
                        featured ? "text-white/60" : "text-slate"
                      }`}
                    >
                      {item.text}
                    </p>
                  </div>
                  {featured ? (
                    <div className="mt-6 flex items-center gap-3 border-t border-white/10 pt-5">
                      <span className="rounded-full bg-lime px-3 py-1 text-[11px] font-bold text-ink">
                        From ₹5,999
                      </span>
                      <span className="text-[11.5px] text-white/45">
                        Fixed package, published openly
                      </span>
                    </div>
                  ) : null}
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
