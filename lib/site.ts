export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://growonlineindia.com";

export const site = {
  name: "Grow Online India",
  legalName: "Grow Online India",
  wordmark: { top: "GROW ONLINE", bottom: "INDIA" },
  tagline: "Your Business Deserves a Better Website.",
  description:
    "Grow Online India is a website design and development company for Indian businesses — business websites from ₹5,999, admin dashboards at ₹12,000 and e-commerce builds from ₹12,000.",
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "919876543210",
  phone: process.env.NEXT_PUBLIC_CONTACT_PHONE || "+91 98765 43210",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "hello@growonlineindia.com",
  location: "Remote-first studio · Serving businesses across India",
  areaServed: [
    "Delhi NCR",
    "Mumbai",
    "Bengaluru",
    "Hyderabad",
    "Pune",
    "Jaipur",
    "Ahmedabad",
    "Chandigarh",
    "Lucknow",
    "Indore",
  ],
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
      "Hi Grow Online India, I would like to know more about getting a website for my business.",
  )}`;

export const seoKeywords = [
  "website design company in India",
  "website development company India",
  "affordable website design India",
  "website design price in India",
  "business website packages India",
  "website with admin dashboard",
  "ecommerce website development India",
  "small business website India",
  "website designer near me",
  "professional website for Indian business",
  "portfolio website design India",
  "website redesign India",
];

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
    title: "Admin dashboard on Business Pro",
    text: "With the Business Pro package you change content, services, galleries and inquiries yourself — no developer needed. Basic content edits are done by us on request.",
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

export type Faq = { q: string; a: string };

// Written to answer the questions people actually type into Google, ChatGPT and
// Perplexity before they buy a website. Every answer states a real price or a
// real limit — no invented statistics. The homepage renders this list and the
// same array feeds the FAQPage structured data.
export const homeFaqs: Faq[] = [
  {
    q: "How much does a website cost in India?",
    a: "A complete five-page business website from Grow Online India costs ₹5,999 as a one-time starting price. A website with an admin dashboard costs ₹12,000, and e-commerce or custom builds are quoted between ₹12,000 and ₹15,000 after the scope is agreed. Domain and hosting are billed separately at actual cost.",
  },
  {
    q: "What is included in the ₹5,999 website package?",
    a: "The Basic package includes up to five pages, a custom mobile-first design, a contact form, WhatsApp and Google Maps integration, social links, basic on-page SEO, speed optimisation and help connecting your domain and hosting. There is no hidden charge for design revisions within the agreed scope.",
  },
  {
    q: "How long does it take to build a website?",
    a: "A five-page website is typically ready in about a week once your content and photographs are in hand. A Business Pro website with an admin dashboard or an e-commerce build takes longer, and the exact timeline is confirmed in writing before work begins.",
  },
  {
    q: "Will my website rank on Google?",
    a: "Every website we build ships with clean, search-friendly foundations: fast loading pages, proper headings, page titles and descriptions, mobile-friendly layouts, a sitemap and structured data. Ranking for competitive keywords also depends on content, reviews and time, so we set up the technical base and tell you honestly what else is needed — we do not promise a number one position.",
  },
  {
    q: "Can I update the website myself after launch?",
    a: "Yes. The Business Pro package includes a secure admin dashboard for editing pages, services, galleries, products and inquiries without a developer. The Basic package is a static website, so small content changes are handled by us on request.",
  },
  {
    q: "Do you build online stores and payment gateways?",
    a: "Yes. The E-commerce & Custom package covers a product catalogue, shopping cart, online ordering, product and order management, customer management and payment gateway integration, with a fixed quote agreed before development.",
  },
  {
    q: "Who owns the website, domain and content?",
    a: "You do. Once the project is complete and paid for, the design, code and content belong to you, and the domain is registered in your own name. We do not lock clients into a proprietary platform.",
  },
  {
    q: "Are these prices inclusive of GST?",
    a: "No. The prices shown are starting prices before tax. Where GST applies, it is charged at the current rate and shown as a separate line on the invoice, so you always see the full amount before you pay.",
  },
  {
    q: "What happens to my domain and hosting renewal?",
    a: "Domain and hosting are registered in your own name, so the renewal reminder and the payment go to you, at the registrar's own rate. We help you set up the first year and tell you the renewal cost up front. We never hold your domain on our account.",
  },
  {
    q: "What if I cancel the project after paying?",
    a: "If you cancel before design starts, we refund the advance minus any work already done and billed. Once a design is approved and development has begun, the advance covers the work delivered up to that point. The exact terms are written in your quote before you pay anything.",
  },
  {
    q: "What support do I get after the website goes live?",
    a: "Every project ends with a handover: domain, hosting and admin credentials in your name, plus a written support period for fixing anything in the work we delivered. New pages, new features and ongoing content updates are quoted separately. The support period is stated in your quote.",
  },
  {
    q: "Do you work with businesses outside your city?",
    a: "Yes. We work remotely with businesses across India — Delhi NCR, Mumbai, Bengaluru, Hyderabad, Pune, Jaipur, Ahmedabad, Chandigarh and smaller cities too. Calls, WhatsApp and screen sharing cover everything a physical meeting would.",
  },
];

export const serviceAreas = [
  "Delhi NCR",
  "Mumbai",
  "Bengaluru",
  "Hyderabad",
  "Pune",
  "Jaipur",
  "Ahmedabad",
  "Chandigarh",
  "Lucknow",
  "Indore",
  "Kolkata",
  "Chennai",
];
