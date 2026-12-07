import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import { site, siteUrl } from "@/lib/site";
import { seoKeywords } from "@/lib/site";
import { organizationSchema, websiteSchema } from "@/lib/schema";
import "./globals.css";

const fontHref =
  "https://fonts.googleapis.com/css2?" +
  [
    "family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500",
    "family=Fraunces:opsz,wght@9..144,300..600",
    "family=Inter:wght@400;500;600",
    "family=Jost:wght@300;400;500;600",
    "family=Karla:wght@400;500;600;700",
    "family=Manrope:wght@400;500;600;700;800",
    "family=Marcellus",
    "family=Outfit:wght@300;400;500;600;700",
    "family=Playfair+Display:ital,wght@0,400;0,500;0,600;1,400",
    "family=Plus+Jakarta+Sans:wght@400;500;600;700;800",
    "family=Sora:wght@400;500;600;700",
  ].join("&") +
  "&display=swap";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default:
      "Grow Online India — Website Design Company in India from ₹5,999",
    template: "%s — Grow Online India",
  },
  description:
    "Grow Online India is a website design and development company in India. Affordable business websites from ₹5,999, websites with an admin dashboard at ₹12,000 and e-commerce builds from ₹12,000 — fixed scope, published prices, delivered fast.",
  keywords: seoKeywords,
  applicationName: site.name,
  authors: [{ name: site.name, url: siteUrl }],
  creator: site.name,
  publisher: site.name,
  category: "Website Design & Development",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Grow Online India — Website Design Company in India from ₹5,999",
    description:
      "Professional, affordable websites for Indian businesses. Business websites from ₹5,999, admin dashboards at ₹12,000 and online stores from ₹12,000.",
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: site.name,
  },
  twitter: {
    card: "summary_large_image",
    title: "Grow Online India — Website Design Company in India",
    description:
      "Professional websites for Indian businesses. Business sites from ₹5,999, admin dashboards from ₹12,000.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  formatDetection: { telephone: true, email: true, address: false },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link rel="stylesheet" href={fontHref} />
        <meta name="theme-color" content="#0d0b1f" />
        <JsonLd data={[organizationSchema(), websiteSchema()]} />
      </head>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
