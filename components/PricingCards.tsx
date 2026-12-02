import Link from "next/link";
import { inquiryPackages, packages } from "@/lib/site";

function Check({ tone }: { tone: "dark" | "light" }) {
  return (
    <svg
      viewBox="0 0 16 16"
      className={`mt-[3px] h-3.5 w-3.5 shrink-0 ${tone === "dark" ? "text-lime" : "text-electric"}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      aria-hidden="true"
    >
      <path d="m3.5 8.4 2.9 2.8 6-6.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const packageIndex = { basic: 0, business: 1, custom: 2 } as const;

export default function PricingCards() {
  return (
    <div className="grid items-stretch gap-5 lg:grid-cols-3">
      {packages.map((pkg) => {
        const highlighted = pkg.highlight;
        const isCustom = pkg.tier === "custom";
        const href = `/start-project?package=${encodeURIComponent(
          inquiryPackages[packageIndex[pkg.tier]],
        )}`;

        return (
          <article
            key={pkg.tier}
            id={pkg.tier}
            className={`group relative flex scroll-mt-28 flex-col rounded-[22px] p-6 transition-transform duration-400 hover:-translate-y-1.5 md:p-7 ${
              highlighted
                ? "bg-ink text-white shadow-[0_36px_80px_-40px_rgba(7,12,26,0.75)] lg:-my-3 lg:py-10"
                : "border border-line bg-cream text-charcoal shadow-[0_18px_50px_-40px_rgba(7,12,26,0.5)]"
            }`}
          >
            {highlighted ? (
              <>
                <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[22px]">
                  <div className="absolute -right-16 -top-20 h-56 w-56 rounded-full bg-electric/25 blur-3xl" />
                  <div className="absolute inset-0 grid-lines opacity-30" />
                </div>
                <span className="absolute -top-3 left-6 rounded-full bg-lime px-3 py-1 text-[10.5px] font-bold uppercase tracking-[0.14em] text-ink">
                  Recommended
                </span>
              </>
            ) : null}

            <div className="relative">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3
                    className={`text-[19px] font-extrabold ${highlighted ? "text-white" : "text-ink"}`}
                  >
                    {pkg.name}
                  </h3>
                  <p
                    className={`mt-1.5 max-w-[220px] text-[12.5px] leading-snug ${
                      highlighted ? "text-white/55" : "text-slate"
                    }`}
                  >
                    {pkg.label}
                  </p>
                </div>
                <span
                  className={`grid h-9 w-9 place-items-center rounded-full border text-[11px] font-bold ${
                    highlighted
                      ? "border-white/15 bg-white/5 text-lime"
                      : "border-line bg-paper text-ink/60"
                  }`}
                >
                  {pkg.tier === "basic" ? "01" : pkg.tier === "business" ? "02" : "03"}
                </span>
              </div>

              <div className="mt-6 flex items-end gap-2">
                <span
                  className={`font-display font-extrabold leading-none tracking-[-0.04em] tabular ${
                    isCustom ? "text-[30px]" : "text-[42px]"
                  }`}
                >
                  {pkg.price}
                </span>
              </div>
              <p
                className={`mt-2 text-[11px] font-semibold uppercase tracking-[0.14em] ${
                  highlighted ? "text-lime/80" : "text-slate"
                }`}
              >
                {isCustom ? "Scope-based pricing" : "One-time starting price"}
              </p>

              <p
                className={`mt-5 border-t pt-5 text-[13px] leading-relaxed ${
                  highlighted ? "border-white/10 text-white/65" : "border-line text-slate"
                }`}
              >
                {pkg.summary}
              </p>

              <ul className="mt-5 space-y-2.5">
                {pkg.features.map((feature) => (
                  <li key={feature} className="flex gap-2.5">
                    <Check tone={highlighted ? "dark" : "light"} />
                    <span
                      className={`text-[12.8px] leading-snug ${
                        highlighted ? "text-white/80" : "text-charcoal/85"
                      }`}
                    >
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <div
                className={`mt-6 rounded-xl border p-3.5 ${
                  highlighted ? "border-white/10 bg-white/[0.04]" : "border-line bg-paper/70"
                }`}
              >
                <p
                  className={`text-[10px] font-bold uppercase tracking-[0.16em] ${
                    highlighted ? "text-white/40" : "text-slate/80"
                  }`}
                >
                  Best for
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {pkg.bestFor.map((item) => (
                    <span
                      key={item}
                      className={`rounded-full px-2.5 py-1 text-[10.5px] font-medium ${
                        highlighted
                          ? "bg-white/8 text-white/75"
                          : "bg-white text-charcoal/70 ring-1 ring-line"
                      }`}
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              {pkg.note ? (
                <p
                  className={`mt-4 rounded-xl border border-dashed p-3 text-[11.5px] leading-relaxed ${
                    highlighted
                      ? "border-white/20 text-white/55"
                      : "border-ink/15 text-slate"
                  }`}
                >
                  {pkg.note}
                </p>
              ) : null}
            </div>

            <div className="relative mt-7 pt-1 lg:mt-auto">
              <Link
                href={href}
                className={`btn w-full ${
                  highlighted ? "btn-primary" : isCustom ? "btn-dark" : "btn-outline"
                }`}
              >
                {pkg.cta}
                <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                  <path d="M3 8h9M8.5 4.5 12 8l-3.5 3.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
            </div>
          </article>
        );
      })}
    </div>
  );
}
