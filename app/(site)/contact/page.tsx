import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import ContactForm from "@/components/ContactForm";
import { site, whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact WEB GROW INDIA",
  description:
    "Talk to WEB GROW INDIA about a website for your business. Call, email or send an inquiry — we reply within one working day.",
  alternates: { canonical: "/contact" },
};

const channels = [
  {
    label: "Call us",
    value: site.phone,
    href: `tel:${site.phone.replace(/\s/g, "")}`,
    note: site.hours,
    icon: (
      <path d="M5 3h3l2 5-2.5 1.5a12 12 0 0 0 6 6L15 13l5 2v3a2 2 0 0 1-2.2 2A16 16 0 0 1 3 5.2 2 2 0 0 1 5 3Z" />
    ),
  },
  {
    label: "Email",
    value: site.email,
    href: `mailto:${site.email}`,
    note: "Replies within one working day",
    icon: <path d="M3 6h18v12H3zM3 6l9 7 9-7" />,
  },
  {
    label: "WhatsApp",
    value: "Message the studio",
    href: whatsappLink(),
    note: "Fastest for quick questions",
    icon: <path d="M12 3a9 9 0 0 0-7.7 13.7L3 21l4.4-1.3A9 9 0 1 0 12 3Z" />,
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title={
          <>
            Tell us about
            <br />
            your business.
          </>
        }
        description="Share a few details and we will help you find the right website package. If you are in a hurry, WhatsApp is the fastest way to reach us."
      />

      <section className="py-14 md:py-20">
        <div className="container-x grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-14">
          <div className="space-y-4">
            {channels.map((channel) => (
              <a
                key={channel.label}
                href={channel.href}
                target={channel.href.startsWith("http") ? "_blank" : undefined}
                rel={channel.href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="group flex items-start gap-4 rounded-2xl border border-line bg-cream p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-ink/25"
              >
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-paper text-ink ring-1 ring-line">
                  <svg
                    viewBox="0 0 24 24"
                    className="h-[18px] w-[18px]"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    {channel.icon}
                  </svg>
                </span>
                <span className="min-w-0">
                  <span className="block text-[10px] font-bold uppercase tracking-[0.14em] text-slate">
                    {channel.label}
                  </span>
                  <span className="mt-1 block truncate text-[14px] font-semibold text-ink">
                    {channel.value}
                  </span>
                  <span className="mt-0.5 block text-[11.5px] text-slate">
                    {channel.note}
                  </span>
                </span>
                <svg
                  viewBox="0 0 16 16"
                  className="ml-auto mt-1 h-4 w-4 shrink-0 text-slate/30 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  aria-hidden="true"
                >
                  <path d="M4 12 12 4M6 4h6v6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            ))}

            <div className="rounded-2xl border border-line p-5">
              <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-slate">
                Studio
              </p>
              <p className="mt-2 text-[13px] leading-relaxed text-charcoal/80">
                {site.location}. We work with businesses across India and meet
                online; in-person meetings can be arranged for local projects.
              </p>
              <p className="mt-3 text-[12px] text-slate">{site.hours}</p>
            </div>

            <div className="rounded-2xl bg-ink p-5 text-white">
              <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-lime">
                Already have a website?
              </p>
              <p className="mt-2 text-[12.5px] leading-relaxed text-white/60">
                Send the link with your inquiry. We will tell you honestly
                whether it needs a redesign or just a few fixes.
              </p>
              <Link href="/start-project" className="mt-3 inline-block text-[11.5px] font-bold text-white underline decoration-lime decoration-2 underline-offset-4">
                Start a project inquiry →
              </Link>
            </div>
          </div>

          <ContactForm />
        </div>
      </section>
    </>
  );
}
