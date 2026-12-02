import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import PageHero from "@/components/PageHero";
import { inquiryPackages, processSteps, whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Get a Website — Project Inquiry",
  description:
    "Start a website project with WEB GROW INDIA. Share your business details, website type and preferred package, and we will reply with a clear recommendation and fixed price.",
  alternates: { canonical: "/start-project" },
};

export default function StartProjectPage() {
  return (
    <>
      <PageHero
        eyebrow="Project inquiry"
        title={
          <>
            Get your website
            <br />
            started this week.
          </>
        }
        description="Fill in the form and we will reply within one working day with a recommendation, a clear scope and a fixed price. Nothing is charged until you approve the quote."
        aside={
          <a
            href={whatsappLink("Hi WEB GROW INDIA, I want to get a website built for my business. Here are my requirements:")}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between gap-4 rounded-2xl border border-line bg-cream p-4 transition-colors hover:border-ink/30"
          >
            <span>
              <span className="block text-[10px] font-bold uppercase tracking-[0.14em] text-slate">
                Prefer chatting?
              </span>
              <span className="mt-1 block text-[13.5px] font-semibold text-ink">
                Send your requirements on WhatsApp
              </span>
            </span>
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#1faa54] text-white">
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
                <path d="M12 2a10 10 0 0 0-8.5 15.3L2 22l4.9-1.4A10 10 0 1 0 12 2Zm0 18.2c-1.6 0-3.1-.4-4.4-1.2l-.3-.2-2.9.8.8-2.8-.2-.3A8.2 8.2 0 1 1 12 20.2Z" />
              </svg>
            </span>
          </a>
        }
      />

      <section className="py-14 md:py-20">
        <div className="container-x grid gap-10 lg:grid-cols-[1.35fr_0.65fr] lg:gap-14">
          <ContactForm />

          <aside className="space-y-5">
            <div className="rounded-2xl border border-line bg-cream p-6">
              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-slate">
                What happens next
              </p>
              <ol className="mt-4 space-y-4">
                {processSteps.map((step) => (
                  <li key={step.number} className="flex gap-3">
                    <span className="mt-0.5 font-display text-[10px] font-bold tracking-[0.1em] text-electric">
                      {step.number}
                    </span>
                    <div>
                      <p className="text-[12.5px] font-semibold text-ink">{step.title}</p>
                      <p className="mt-0.5 text-[11.5px] leading-relaxed text-slate">
                        {step.text}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div className="rounded-2xl bg-ink p-6 text-white">
              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-lime">
                Package reference
              </p>
              <ul className="mt-4 space-y-3">
                {inquiryPackages.slice(0, 3).map((item) => (
                  <li key={item} className="flex items-start gap-2 text-[11.5px] leading-relaxed text-white/70">
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-lime" />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-5 border-t border-white/10 pt-4 text-[11px] leading-relaxed text-white/40">
                Not sure? Choose &ldquo;Not sure yet&rdquo; and we will recommend
                the smallest package that fits your requirements.
              </p>
            </div>

            <div className="rounded-2xl border border-dashed border-ink/15 p-5">
              <p className="text-[11.5px] font-semibold text-ink">
                We do not call you repeatedly.
              </p>
              <p className="mt-1.5 text-[11.5px] leading-relaxed text-slate">
                One reply, one clear quote. If it is not the right fit, we will
                tell you that too.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
