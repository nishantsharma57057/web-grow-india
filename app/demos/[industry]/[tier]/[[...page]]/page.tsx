import { socialImage } from "@/lib/social";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import DemoFrame from "@/components/demo/DemoFrame";
import DemoSite, { demoThemeVars } from "@/components/demo/DemoSite";
import DemoAdmin from "@/components/demo/DemoAdmin";
import DemoHero from "@/components/demo/Heroes";
import DemoContactForm from "@/components/demo/DemoContactForm";
import {
  AboutSection,
  CtaSection,
  GallerySection,
  IntroSection,
  PageHeader,
  ProcessSection,
  SectionHead,
  ServicesSection,
  TeamSection,
  TestimonialsSection,
} from "@/components/demo/Sections";
import { getIndustry, isTier, type Industry, type Tier } from "@/lib/industries";

type PageKind = "home" | "showcase" | "services" | "about" | "contact" | "team" | "story";

const kindOverrides: Record<string, Record<string, PageKind>> = {
  "dental-clinics": { treatments: "services", doctors: "team" },
  "coaching-institutes": { courses: "services", faculty: "team" },
  "hotels-resorts": { rooms: "services", experiences: "showcase" },
  "jewellery-boutiques": { collections: "showcase", craft: "story" },
};

function pageKind(industry: Industry, slug: string): PageKind {
  const override = kindOverrides[industry.slug]?.[slug];
  if (override) return override;
  const index = industry.pages.findIndex((page) => page.slug === slug);
  const fallback: PageKind[] = ["home", "showcase", "services", "about", "contact"];
  return fallback[index] ?? "showcase";
}

function HomeSections({ industry, tier }: { industry: Industry; tier: Tier }) {
  const variant = industry.heroVariant;

  if (variant === "editorial") {
    return (
      <>
        <IntroSection industry={industry} tier={tier} />
        <GallerySection industry={industry} tier={tier} kicker="Portfolio" title="Selected projects" limit={4} />
        <ServicesSection industry={industry} tier={tier} kicker="What we do" title="Services" />
        <TestimonialsSection industry={industry} tier={tier} />
        <CtaSection industry={industry} tier={tier} title="Planning a project this year?" text="Send us the brief. We will reply with a studio visit and an honest scope." />
      </>
    );
  }

  if (variant === "beauty") {
    return (
      <>
        <GallerySection industry={industry} tier={tier} kicker="Recent work" title="Real brides, real light" limit={3} />
        <ServicesSection industry={industry} tier={tier} kicker="Bridal packages" title="Services & packages" text="Travel, trials and additional looks can be added to any package." />
        <IntroSection industry={industry} tier={tier} />
        <TestimonialsSection industry={industry} tier={tier} />
        <CtaSection industry={industry} tier={tier} title="Checking dates for a wedding?" text="Share your date and venue. We will confirm availability within a day." />
      </>
    );
  }

  if (variant === "corporate") {
    return (
      <>
        <GallerySection industry={industry} tier={tier} kicker="Featured listings" title="Homes on our books" limit={3} />
        <ServicesSection industry={industry} tier={tier} kicker="How we help" title="Buy, sell or rent with one advisor" />
        <AboutSection industry={industry} tier={tier} />
        <TestimonialsSection industry={industry} tier={tier} />
        <CtaSection industry={industry} tier={tier} title="Tell us what you are looking for." text="We will send a short list that actually matches your budget and commute." />
      </>
    );
  }

  if (variant === "clinical") {
    return (
      <>
        <ServicesSection industry={industry} tier={tier} kicker="Treatments" title="Care for every stage" text="Fixed quotes are shared in writing before any treatment begins." />
        <TeamSection industry={industry} tier={tier} title="Meet the doctors" kicker="Our specialists" />
        <GallerySection industry={industry} tier={tier} kicker="The clinic" title="Inside Smilewise" limit={3} />
        <TestimonialsSection industry={industry} tier={tier} />
        <CtaSection industry={industry} tier={tier} title="Book an appointment." text="Send a request and we will confirm a slot the same day where possible." />
      </>
    );
  }

  if (variant === "romantic") {
    return (
      <>
        <IntroSection industry={industry} tier={tier} />
        <GallerySection industry={industry} tier={tier} kicker="Recent weddings" title="Celebrations we planned" limit={3} />
        <ServicesSection industry={industry} tier={tier} kicker="Packages" title="Ways to work with us" />
        <ProcessSection industry={industry} tier={tier} />
        <TestimonialsSection industry={industry} tier={tier} />
        <CtaSection industry={industry} tier={tier} title="Let's start with a conversation." text="Tell us the date, the venue and roughly how many people you are expecting." />
      </>
    );
  }

  if (variant === "photo") {
    return (
      <>
        <GallerySection industry={industry} tier={tier} kicker="Selected galleries" title="Recent weddings" limit={4} />
        <AboutSection industry={industry} tier={tier} />
        <ServicesSection industry={industry} tier={tier} kicker="Coverage" title="Packages & pricing" />
        <CtaSection industry={industry} tier={tier} title="Checking a wedding date?" text="Send the date and location — I reply personally within a day." />
      </>
    );
  }

  if (variant === "campus") {
    return (
      <>
        <ServicesSection industry={industry} tier={tier} kicker="Courses & fees" title="Programmes for 2027" text="Fees are annual and published openly. Scholarship seats are limited." />
        <TeamSection industry={industry} tier={tier} title="The teaching team" kicker="Faculty" />
        <ProcessSection industry={industry} tier={tier} />
        <TestimonialsSection industry={industry} tier={tier} />
        <CtaSection industry={industry} tier={tier} title="Admissions are open." text="Book a free diagnostic test and a counselling slot for your child." />
      </>
    );
  }

  if (variant === "resort") {
    return (
      <>
        <IntroSection industry={industry} tier={tier} />
        <GallerySection industry={industry} tier={tier} kicker="The house" title="Around the property" limit={4} />
        <ServicesSection industry={industry} tier={tier} kicker="Stay with us" title="Rooms & tariffs" text="Tariffs include breakfast and taxes. Minimum two-night stay in season." />
        <TestimonialsSection industry={industry} tier={tier} />
        <CtaSection industry={industry} tier={tier} title="Planning a Goan escape?" text="Share your dates and we will reply with availability and a direct rate." />
      </>
    );
  }

  return (
    <>
      <GallerySection industry={industry} tier={tier} kicker="Collections" title="Selected pieces" limit={4} />
      <IntroSection industry={industry} tier={tier} />
      <ServicesSection industry={industry} tier={tier} kicker="Atelier services" title="Made for you" />
      <ProcessSection industry={industry} tier={tier} />
      <TestimonialsSection industry={industry} tier={tier} />
      <CtaSection industry={industry} tier={tier} title="Visit the atelier." text="Appointments are private. Bring your outfit and we will design around it." />
    </>
  );
}

function ContactDetails({ industry }: { industry: Industry }) {
  return (
    <div className="space-y-6">
      <SectionHead kicker="Visit or call" title="We would love to hear from you." text="A sample contact page — the details below are written examples." />
      <dl className="divide-y" style={{ borderColor: "var(--d-line)" }}>
        {[
          ["Phone", industry.contact.phone],
          ["Email", industry.contact.email],
          ["Address", industry.contact.address],
          ["Hours", industry.contact.hours],
        ].map(([label, value]) => (
          <div key={label} className="flex flex-wrap justify-between gap-2 border-t py-3" style={{ borderColor: "var(--d-line)" }}>
            <dt className="text-[9px] font-semibold uppercase tracking-[0.14em]" style={{ color: "var(--d-muted)" }}>
              {label}
            </dt>
            <dd className="max-w-[260px] text-right text-[11.5px]" style={{ color: "var(--d-ink)" }}>
              {value}
            </dd>
          </div>
        ))}
      </dl>
      <div
        className="relative h-[170px] overflow-hidden border"
        style={{
          borderColor: "var(--d-line)",
          borderRadius: "var(--d-radius)",
          backgroundImage:
            "linear-gradient(90deg, rgba(0,0,0,0.05) 1px, transparent 1px), linear-gradient(rgba(0,0,0,0.05) 1px, transparent 1px)",
          backgroundSize: "34px 34px",
          background: "var(--d-surface)",
        }}
      >
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          <span
            className="grid h-9 w-9 place-items-center rounded-full text-[13px]"
            style={{ background: "var(--d-accent)", color: "var(--d-accent-ink)" }}
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <path d="M12 21s7-5.4 7-11a7 7 0 1 0-14 0c0 5.6 7 11 7 11Z" />
              <circle cx="12" cy="10" r="2.4" />
            </svg>
          </span>
          <p className="mt-2 text-[11px] font-semibold" style={{ color: "var(--d-ink)" }}>
            {industry.brand}
          </p>
          <p className="max-w-[240px] text-[9.5px]" style={{ color: "var(--d-muted)" }}>
            Google Maps is embedded in the live version of this website.
          </p>
        </div>
      </div>
    </div>
  );
}

function DemoContent({
  industry,
  tier,
  pageSlug,
}: {
  industry: Industry;
  tier: Tier;
  pageSlug: string;
}) {
  if (pageSlug === "") {
    return (
      <>
        <DemoHero industry={industry} tier={tier} />
        <HomeSections industry={industry} tier={tier} />
      </>
    );
  }

  const page = industry.pages.find((item) => item.slug === pageSlug);
  if (!page) notFound();
  const kind = pageKind(industry, pageSlug);

  if (kind === "contact") {
    return (
      <>
        <PageHeader kicker="Contact" title={page.label} text="Tell us what you need. In the live website this form saves the inquiry to the admin dashboard and emails the business." />
        <section className="py-12 md:py-16">
          <div className="container-d grid gap-10 lg:grid-cols-[1fr_1.05fr]">
            <ContactDetails industry={industry} />
            <DemoContactForm serviceOptions={industry.services.map((service) => service.name)} />
          </div>
        </section>
      </>
    );
  }

  if (kind === "services") {
    return (
      <>
        <PageHeader kicker="Services" title={page.label} text={industry.tagline} />
        <ServicesSection industry={industry} tier={tier} kicker="What we offer" title={`${page.label}, explained`} compact={false} />
        <ProcessSection industry={industry} tier={tier} />
        <CtaSection industry={industry} tier={tier} />
      </>
    );
  }

  if (kind === "team") {
    return (
      <>
        <PageHeader kicker="Our people" title={page.label} text="Sample profiles of the team behind this website design." />
        <TeamSection industry={industry} tier={tier} title={page.label} kicker="Profiles" />
        <CtaSection industry={industry} tier={tier} />
      </>
    );
  }

  if (kind === "story") {
    return (
      <>
        <PageHeader kicker="Behind the work" title={page.label} text={industry.tagline} />
        <AboutSection industry={industry} tier={tier} full />
        <ProcessSection industry={industry} tier={tier} />
        <CtaSection industry={industry} tier={tier} />
      </>
    );
  }

  if (kind === "about") {
    return (
      <>
        <PageHeader kicker="About" title={page.label} text={industry.about.title} />
        <AboutSection industry={industry} tier={tier} full />
        <ProcessSection industry={industry} tier={tier} />
        <TestimonialsSection industry={industry} tier={tier} />
        <CtaSection industry={industry} tier={tier} />
      </>
    );
  }

  return (
    <>
      <PageHeader kicker="Portfolio" title={page.label} text={industry.tagline} />
      <GallerySection industry={industry} tier={tier} kicker="All work" title="A closer look" />
      <CtaSection industry={industry} tier={tier} />
    </>
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ industry: string; tier: string; page?: string[] }>;
}): Promise<Metadata> {
  const { industry: slug, tier, page } = await params;
  const industry = getIndustry(slug);
  if (!industry || !isTier(tier)) return { title: "Page not found" };

  const pageLabel = page?.[0]
    ? industry.pages.find((item) => item.slug === page[0])?.label ?? "Overview"
    : "Home";

  return {
    title: `${industry.name} — ${tier === "pro" ? "Business Pro" : "Basic"} website design (${pageLabel})`,
    description: `${industry.description} Sample ${tier === "pro" ? "admin-managed" : "portfolio"} website design by Grow Online India.`,
    alternates: { canonical: `/demos/${slug}/${tier}${page?.length ? "/" + page[0] : ""}` },
    robots: { index: !page?.length, follow: true },
    openGraph: {
      images: [socialImage],
      title: `${industry.name} — ${tier === "pro" ? "Business Pro" : "Basic"} design demo`,
      description: `Explore a sample website for ${industry.name} by Grow Online India.`,
      url: `/demos/${slug}/${tier}`,
    },
  };
}

export default async function DemoPage({
  params,
  searchParams,
}: {
  params: Promise<{ industry: string; tier: string; page?: string[] }>;
  searchParams: Promise<{ embed?: string }>;
}) {
  const resolved = await params;
  const query = await searchParams;
  const industry = getIndustry(resolved.industry);

  if (!industry || !isTier(resolved.tier) || (resolved.page?.length ?? 0) > 1) notFound();

  const tier = resolved.tier;
  const pageSlug = resolved.page?.[0] ?? "";
  const embed = query.embed === "1";

  if (pageSlug === "admin") {
    if (tier !== "pro") notFound();
    const admin = (
      <div style={demoThemeVars(industry)} className="demo">
        <DemoAdmin industry={industry} />
      </div>
    );
    if (embed) return admin;
    return (
      <DemoFrame
        slug={industry.slug}
        industryName={industry.name}
        brand={industry.brand}
        tier={tier}
      >
        {admin}
      </DemoFrame>
    );
  }

  if (pageSlug !== "" && !industry.pages.some((page) => page.slug === pageSlug)) {
    notFound();
  }

  const site = (
    <DemoSite industry={industry} tier={tier} embed={embed}>
      <DemoContent industry={industry} tier={tier} pageSlug={pageSlug} />
    </DemoSite>
  );

  if (embed) return site;

  return (
    <DemoFrame
      slug={industry.slug}
      industryName={industry.name}
      brand={industry.brand}
      tier={tier}
    >
      {site}
    </DemoFrame>
  );
}
