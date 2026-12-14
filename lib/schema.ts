import {
  homeFaqs,
  packages,
  site,
  siteUrl,
  type Faq,
} from "@/lib/site";
import { services } from "@/lib/services";

const offerPrice = (price: string) => {
  const [low, high] = (price.match(/[0-9,]+/g) ?? []).map(p => Number(p.replaceAll(",", "")));
  if (!low) return {};
  return high
    ? { priceSpecification: { "@type": "PriceSpecification", minPrice: low, maxPrice: high, priceCurrency: "INR" } }
    : { price: low, priceCurrency: "INR" };
};

export const organizationSchema = () => ({
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${siteUrl}/#organization`,
  name: site.name,
  alternateName: "GROW ONLINE INDIA",
  legalName: site.legalName,
  url: siteUrl,
  logo: `${siteUrl}/brand/logo-mark.webp`,
  image: `${siteUrl}/brand/logo.webp`,
  description: site.description,
  email: site.email,
  telephone: site.phone,
  areaServed: { "@type": "Country", name: "India" },
  contactPoint: {
    "@type": "ContactPoint", contactType: "sales", telephone: site.phone,
    email: site.email, url: siteUrl + "/contact", areaServed: "IN",
  },
  makesOffer: packages.map((pkg) => ({
    "@type": "Offer",
    name: pkg.name,
    description: pkg.summary,
    ...offerPrice(pkg.price),
    url: `${siteUrl}/pricing#${pkg.tier}`,
    availability: "https://schema.org/InStock",
  })),
});

export const websiteSchema = () => ({
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${siteUrl}/#website`,
  url: siteUrl,
  name: site.name,
  description: site.description,
  inLanguage: "en-IN",
  publisher: { "@id": `${siteUrl}/#organization` },
});

export const faqSchema = (faqs: Faq[] = homeFaqs, path = "") => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": `${siteUrl}${path || "/"}#faq`,
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.a,
    },
  })),
});

export const servicesSchema = () => ({
  "@context": "https://schema.org",
  "@type": "ItemList",
  "@id": `${siteUrl}/services#list`,
  name: "Website design and development services",
  itemListElement: services.map((service, index) => ({
    "@type": "ListItem",
    position: index + 1,
    item: {
      "@type": "Service",
      name: service.title,
      description: service.description,
      serviceType: service.short,
      url: `${siteUrl}/services#${service.slug}`,
      provider: { "@id": `${siteUrl}/#organization` },
      areaServed: { "@type": "Country", name: "India" },
      offers: {
        "@type": "Offer",
        ...offerPrice(service.price),
        url: `${siteUrl}/pricing`,
      },
    },
  })),
});

export const priceListSchema = () => ({
  "@context": "https://schema.org",
  "@type": "OfferCatalog",
  "@id": `${siteUrl}/pricing#catalog`,
  name: "Website packages and prices",
  url: `${siteUrl}/pricing`,
  provider: { "@id": `${siteUrl}/#organization` },
  itemListElement: packages.map((pkg) => ({
    "@type": "Offer",
    name: pkg.name,
    description: pkg.summary,
    ...offerPrice(pkg.price),
    url: `${siteUrl}/pricing#${pkg.tier}`,
    availability: "https://schema.org/InStock",
    itemOffered: {
      "@type": "Service",
      name: pkg.name,
      description: pkg.summary,
      serviceType: "Website design and development",
      provider: { "@id": `${siteUrl}/#organization` },
    },
  })),
});

export const breadcrumbSchema = (
  items: { name: string; path: string }[],
) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((item, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: item.name,
    item: `${siteUrl}${item.path}`,
  })),
});
