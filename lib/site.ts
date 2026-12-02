export const site = {
  name: "WEB GROW INDIA",
  wordmark: { top: "WEB GROW", bottom: "INDIA" },
  tagline: "Your Business Deserves a Better Website.",
  description:
    "We design and build professional websites for Indian businesses — clear packages, honest pricing and a direct line to the people writing your code.",
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "919876543210",
  phone: process.env.NEXT_PUBLIC_CONTACT_PHONE || "+91 98765 43210",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "hello@webgrowindia.in",
  location: "Remote-first studio · Serving businesses across India",
  hours: "Mon – Sat · 10:00 AM to 7:00 PM IST",
  // Replace these placeholder destinations with the real business profiles.
  socials: [
    { label: "Instagram", href: "https://www.instagram.com/" },
    { label: "LinkedIn", href: "https://www.linkedin.com/" },
    { label: "Facebook", href: "https://www.facebook.com/" },
  ],
};

export const whatsappLink = (message?: string) =>
  `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(
    message ||
      "Hi WEB GROW INDIA, I would like to know more about getting a website for my business.",
  )}`;

export const nav = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Pricing", href: "/pricing" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export type PackageTier = "basic" | "business" | "custom";

export type Package = {
  tier: PackageTier;
  name: string;
  price: string;
  priceNote?: string;
  label: string;
  summary: string;
  features: string[];
  bestFor: string[];
  cta: string;
  highlight?: boolean;
  note?: string;
};

export const packages: Package[] = [
  {
    tier: "basic",
    name: "Basic Website",
    price: "₹5,999",
    label: "Perfect for personal brands & small businesses",
    summary:
      "A clean, fast five-page website that makes your business look credible from the first click.",
    features: [
      "Up to 5 website pages",
      "Professional portfolio / business website",
      "Mobile-responsive design",
      "Modern UI/UX design",
      "Contact form",
      "WhatsApp integration",
      "Google Maps integration",
      "Basic on-page SEO setup",
      "Social media links",
      "Basic speed optimization",
    ],
    bestFor: ["Portfolios", "Small businesses", "Personal brands", "Professionals"],
    cta: "Get Basic Website",
  },
  {
    tier: "business",
    name: "Business Pro Website",
    price: "₹12,000",
    label: "Best for growing businesses",
    summary:
      "Everything in Basic, plus an admin dashboard so you can update your own website without a developer.",
    features: [
      "Everything in Basic Website",
      "Admin dashboard",
      "Secure admin login",
      "Manage website content",
      "Add, edit and delete content",
      "Manage products or services (where applicable)",
      "Manage gallery and images",
      "Inquiry management",
      "Dynamic website sections",
      "Enhanced functionality",
      "Database integration where required",
    ],
    bestFor: [
      "Clinics",
      "Hotels",
      "Coaching institutes",
      "Real estate businesses",
      "Growing companies",
    ],
    cta: "Choose Business Pro",
    highlight: true,
  },
  {
    tier: "custom",
    name: "E-Commerce & Custom",
    price: "₹12,000 – ₹15,000",
    label: "Built around your business requirements",
    summary:
      "For businesses that need online selling, bookings or specific functionality. Scope first, then a fixed quote.",
    features: [
      "Product catalogue",
      "Shopping cart",
      "Online ordering",
      "Product and inventory management",
      "Admin dashboard",
      "Order management",
      "Customer management",
      "Payment gateway integration",
      "Custom booking systems",
      "Advanced forms and workflows",
      "Other custom features depending on requirements",
    ],
    bestFor: [
      "Online stores",
      "Restaurants and cloud kitchens",
      "Booking-based businesses",
      "Businesses with custom workflows",
    ],
    cta: "Discuss Your Requirements",
    note: "Custom pricing is finalized after understanding your requirements. Features requiring additional development or third-party paid services may be quoted separately.",
  },
];

export const whyUs = [
  {
    title: "Affordable packages",
    text: "Fixed starting prices published openly — from ₹5,999 for a complete business website.",
  },
  {
    title: "Custom, considered design",
    text: "Every website is designed around your business, not dropped into a generic template.",
  },
  {
    title: "Mobile-friendly by default",
    text: "Most of your customers arrive on a phone. Every layout is built for small screens first.",
  },
  {
    title: "Admin dashboard options",
    text: "Change content, services, galleries and inquiries yourself — no developer needed.",
  },
  {
    title: "Direct developer contact",
    text: "You speak with the two people designing and building your website. No account managers.",
  },
  {
    title: "Built for your industry",
    text: "Clinics, studios, stores, hotels, institutes — we start from your business model.",
  },
  {
    title: "Transparent pricing",
    text: "What is included is listed clearly. Custom work is quoted before we begin.",
  },
  {
    title: "Support after delivery",
    text: "Guidance on hosting, domain, content updates and fixes after your website goes live.",
  },
];

export const processSteps = [
  {
    number: "01",
    title: "Share your requirements",
    text: "Tell us about your business and what kind of website you need. A short call or WhatsApp message is enough to start.",
  },
  {
    number: "02",
    title: "Choose your package",
    text: "Select Basic, Business Pro or Custom Development. We confirm the scope, features and final price in writing.",
  },
  {
    number: "03",
    title: "Design & development",
    text: "We design and develop your website according to your business needs, sharing progress as sections come together.",
  },
  {
    number: "04",
    title: "Launch your website",
    text: "Review the completed website, request changes, approve it — then we help you take your business online.",
  },
];

export type Testimonial = {
  quote: string;
  name: string;
  initials: string;
  role: string;
  location: string;
  service: string;
  rating: number;
};

// Empty until real reviews exist. Add an entry only for a genuine client quote
// whose exact wording they have approved — the homepage carousel and the
// rating badge both read from this list, and the section shows an honest
// "no reviews yet" panel while it is empty.
//
// Example entry:
// {
//   quote: "The client's own words, copied as they approved them.",
//   name: "Client name",
//   initials: "CN",
//   role: "Founder, Business name",
//   location: "City",
//   service: "Basic Website",
//   rating: 5,
// },
export const testimonials: Testimonial[] = [];

export const industriesList = [
  "Interior Designers & Architects",
  "Makeup Artists & Beauty Professionals",
  "Real Estate & Builders",
  "Dental Clinics & Specialist Clinics",
  "Wedding Planners & Event Companies",
  "Wedding Photographers",
  "Coaching Institutes & Educational Centres",
  "Hotels, Resorts & Homestays",
  "Jewellery & Fashion Boutiques",
  "Other / Not sure yet",
];

export const websiteTypes = [
  "Basic 5-page Website",
  "Business Website with Admin Dashboard",
  "E-commerce Website",
  "Custom Website",
];

export const inquiryPackages = [
  "Basic Website — ₹5,999",
  "Business Pro Website — ₹12,000",
  "E-commerce & Custom — ₹12,000 – ₹15,000",
  "Not sure yet",
];
