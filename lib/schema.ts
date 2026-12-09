import {
  homeFaqs,
  packages,
  seoKeywords,
  site,
  siteUrl,
  type Faq,
} from "@/lib/site";
import { services } from "@/lib/services";

const priceValue = (price: string) => {
  const digits = price.replace(/[^\d]/g, "");
  return digits ? Number(digits.slice(0, 5)) : undefined;
};

export const organizationSchema = () => ({
  "@context": "https://schema.org",
  "@type": ["ProfessionalService", "Organization"],
  "@id": `${siteUrl}/#organization`,
  name: site.name,
  alternateName: "GROW ONLINE INDIA",
  legalName: site.legalName,
  url: siteUrl,
  logo: `${siteUrl}/icon.png`,
  image: `${siteUrl}/design/hero-team.jpg`,
  description: site.description,
  email: site.email,
  telephone: site.phone,
  priceRange: "₹5,999 – ₹15,000",
  currenciesAccepted: "INR",
  paymentAccepted: "Bank transfer, UPI",
  areaServed: site.areaServed.map((city) => ({
    "@type": "City",
    name: city,
  })),
  address: {
    "@type": "PostalAddress",
    addressCountry: "IN",
    addressRegion: "India",
  },
  knowsAbout: seoKeywords,
  sameAs: site.socials.map((social) => social.href),
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
    ],
    opens: "10:00",
    closes: "19:00",
  },
  makesOffer: packages.map((pkg) => ({
    "@type": "Offer",
    name: pkg.name,
    description: pkg.summary,
    price: priceValue(pkg.price),
    priceCurrency: "INR",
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

export const faqSchema = (faqs: Faq[] = homeFaqs) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": `${siteUrl}/#faq`,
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
        price: priceValue(service.price),
        priceCurrency: "INR",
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
    price: priceValue(pkg.price),
    priceCurrency: "INR",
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
