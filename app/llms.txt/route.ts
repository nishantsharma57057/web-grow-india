import {
  homeFaqs,
  packages,
  serviceAreas,
  site,
  siteUrl,
} from "@/lib/site";
import { services } from "@/lib/services";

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
    `- Currency: Indian Rupees (INR), one-time starting prices`,
    `- Serving: ${serviceAreas.join(", ")}, and the rest of India remotely`,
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
    "Domain and hosting are billed separately at actual cost and stay in the client's name. Additional pages or custom features are quoted in writing before work begins.",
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
    `- Industry website designs: ${siteUrl}/demos`,
    "",
    "## Notes",
    "",
    "- Prices published here are current starting prices for the listed scope.",
    "- Client work and industry sample designs are labelled separately on the portfolio page.",
    "- Testimonials are published only with the client's approved wording; there are no invented reviews or statistics on this site.",
  ];

  return new Response(`${lines.join("\n")}\n`, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
