export type Service = {
  slug: string;
  short: string;
  title: string;
  summary: string;
  description: string;
  includes: string[];
  price: string;
  bestFor: string;
};

export const services: Service[] = [
  {
    slug: "business-websites",
    short: "Business & portfolio websites",
    title: "Business and portfolio websites",
    summary: "Credibility-first websites for professionals, studios and local businesses.",
    description:
      "A clean, fast website that makes a small business look established. We design around your services, your work and the way customers decide — then build it to load quickly on a phone.",
    includes: [
      "Up to 5 pages, written and designed around your business",
      "Portfolio / project gallery layout",
      "Contact form with WhatsApp and Google Maps",
      "Basic on-page SEO setup",
      "Mobile-first responsive build",
    ],
    price: "From ₹5,999",
    bestFor: "Small businesses, professionals, personal brands and studios",
  },
  {
    slug: "admin-dashboards",
    short: "Websites with admin dashboards",
    title: "Website development with admin dashboards",
    summary: "Update your own content, gallery, services and inquiries.",
    description:
      "A full website plus a secure admin panel, so you are not dependent on a developer for every price change or new photograph. You manage content, we keep the website running.",
    includes: [
      "Everything in the Basic website package",
      "Secure admin login and content management",
      "Add, edit and delete services, projects or rooms",
      "Gallery and image management",
      "Inquiry dashboard with status tracking",
      "Database integration where required",
    ],
    price: "₹12,000",
    bestFor: "Clinics, hotels, institutes, real estate businesses and growing companies",
  },
  {
    slug: "ecommerce",
    short: "E-commerce websites",
    title: "E-commerce websites",
    summary: "A catalogue, cart and order flow built around how you actually sell.",
    description:
      "Product catalogue, cart and checkout with an admin dashboard for products, orders and customers. Payment gateways and shipping rules are scoped with you before development starts.",
    includes: [
      "Product catalogue and collections",
      "Shopping cart and online ordering",
      "Product, inventory and order management",
      "Customer management",
      "Payment gateway integration",
      "Order notification emails",
    ],
    price: "₹12,000 – ₹15,000+",
    bestFor: "Boutiques, D2C brands, restaurants and stores",
  },
  {
    slug: "custom",
    short: "Custom features & redesigns",
    title: "Custom functionality and website redesigns",
    summary: "Bookings, workflows, dashboards — or a rebuild of a website that is not working.",
    description:
      "If your business needs a booking system, a quote calculator, a multi-step workflow or a complete redesign of an older website, we scope it clearly and quote before development.",
    includes: [
      "Custom booking or appointment systems",
      "Advanced forms and multi-step workflows",
      "Dashboards and internal tools",
      "Redesign and rebuild of existing websites",
      "Performance and mobile improvements",
      "Third-party API integrations",
    ],
    price: "Quoted after scope",
    bestFor: "Businesses with specific processes that off-the-shelf websites cannot handle",
  },
];
