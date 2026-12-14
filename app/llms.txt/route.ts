import {
  homeFaqs,
  packages,
  serviceAreas,
  site,
  siteUrl,
} from "@/lib/site";
import { services } from "@/lib/services";

import { guides, guidePath } from "@/lib/guides";
import { industries } from "@/lib/industries";

// /llms.txt — a plain-text summary for AI answer engines (ChatGPT, Perplexity,
// Claude, Gemini). Implements the llms.txt convention so generative search
// tools quote correct prices and facts instead of guessing from the markup.
export const dynamic = "force-static";

export function GET() {
  const lines: string[] = [
    `# ${site.name}`,
    "",
    `> ${site.description}`,
    "",
    `${site.name} is a two-partner website design and development company working with small and growing businesses across India. Projects start from published prices, scope is agreed in writing, and clients deal directly with the people doing the design and development.`,
    "",
    "## Key facts",
    "",
    `- Website: ${siteUrl}`,
    `- Email: ${site.email}`,
    `- Phone / WhatsApp: ${site.phone}`,
    `- Hours: ${site.hours}`,
    `- Location: ${site.location}`,
    `- Currency: Indian Rupees (INR), one-time starting prices, before GST`,
    `- Taxes: prices are shown before GST; GST is added at the current rate and itemised on the invoice where it applies`,
    `- Serving: ${serviceAreas.join(", ")}, and the rest of India remotely`,
    `- Client projects: ${siteUrl}/portfolio`,
    `- Industry website designs: ${industries.length} industries × 2 versions = ${industries.length * 2} designs, clearly labelled as samples`,
    "",
    "## Website packages and prices",
    "",
    ...packages.flatMap((pkg) => [
      `### ${pkg.name} — ${pkg.price}`,
      pkg.summary,
      `Included: ${pkg.features.join("; ")}.`,
      `Best for: ${pkg.bestFor.join(", ")}.`,
      "",
    ]),
    "Domain and hosting are billed separately at actual cost and are registered in the client's own name, so renewals stay with the client. Additional pages or custom features are quoted in writing before work begins. The Basic package has no admin dashboard; the Business Pro package includes one.",
    "",
    "## Services",
    "",
    ...services.flatMap((service) => [
      `### ${service.title} — ${service.price}`,
      service.description,
      `Includes: ${service.includes.join("; ")}.`,
      `Best for: ${service.bestFor}.`,
      "",
    ]),
    "## Frequently asked questions",
    "",
    ...homeFaqs.flatMap((faq) => [`### ${faq.q}`, faq.a, ""]),
    "## Main pages",
    "",
    `- Home: ${siteUrl}/`,
    `- Services: ${siteUrl}/services`,
    `- Pricing: ${siteUrl}/pricing`,
    `- Portfolio: ${siteUrl}/portfolio`,
    `- About: ${siteUrl}/about`,
    `- Contact: ${siteUrl}/contact`,
    `- Start a project: ${siteUrl}/start-project`,
    `- Industry website designs: ${siteUrl}/portfolio#designs`,
    ...guides.map(g => `- [${g.title}](${siteUrl}${guidePath(g.slug)}): ${g.intro}`),
    "",
    "## Notes",
    "",
    "- Prices published here are current starting prices for the listed scope, before GST.",
    "- Two revision rounds, cancellation and refund terms, domain renewals and the post-launch support period are described at /terms.",
    "- Client work and industry sample designs are labelled separately on the portfolio page.",
    "- Names, ratings and enquiry records inside demos are examples, not client reviews.",
  ];

  return new Response(`${lines.join("\n")}\n`, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
