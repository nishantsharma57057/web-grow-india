import type { Metadata } from "next";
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
  metadataBase: new URL("https://webgrowindia.in"),
  title: {
    default: "WEB GROW INDIA — Professional Websites from ₹5,999",
    template: "%s — WEB GROW INDIA",
  },
  description:
    "WEB GROW INDIA designs and builds professional, affordable websites for Indian businesses — business websites from ₹5,999, admin dashboards from ₹12,000 and custom e-commerce builds up to ₹15,000.",
  keywords: [
    "website development India",
    "affordable website design",
    "business website with admin dashboard",
    "e-commerce website development",
    "portfolio website design",
    "website redesign India",
  ],
  openGraph: {
    title: "WEB GROW INDIA — Your Business Deserves a Better Website",
    description:
      "Beautiful, professional and affordable websites for Indian businesses. Starting at ₹5,999 with admin dashboard and e-commerce options.",
    type: "website",
    locale: "en_IN",
    siteName: "WEB GROW INDIA",
  },
  twitter: {
    card: "summary_large_image",
    title: "WEB GROW INDIA — Your Business Deserves a Better Website",
    description:
      "Professional websites for Indian businesses. Business sites from ₹5,999, admin dashboards from ₹12,000.",
  },
  robots: { index: true, follow: true },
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
