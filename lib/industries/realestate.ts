import {
  customModule,
  galleryModule,
  inquiryModule,
  serviceModule,
  testimonialModule,
} from "./builders";
import type { Industry } from "./types";

const gallery = [
  { src: "/demos/realestate.jpg", title: "Skyline Residences, Baner", meta: "3 & 4 BHK · ₹1.4 – 2.1 Cr", tall: true },
  { src: "/demos/realestate-2.jpg", title: "The Grove Villas, Sarjapur", meta: "4 BHK villas · ₹3.2 Cr onwards" },
  { src: "/demos/realestate.jpg", title: "North Court, Kharadi", meta: "2 BHK · ₹78 L onwards" },
  { src: "/demos/realestate-2.jpg", title: "Mahim Bay Apartments", meta: "Sea-facing · ₹2.6 Cr onwards" },
];

const services = [
  { name: "Buying advisory", description: "Shortlists built around commute, budget and resale — with honest comparisons.", price: "Buyer-side" },
  { name: "Selling your home", description: "Photography, pricing strategy and qualified buyer viewings.", price: "1% commission" },
  { name: "New project advisory", description: "RERA checks, builder history and payment-plan review before you book.", price: "Free" },
  { name: "Rental management", description: "Tenant screening, agreements and upkeep for NRI owners.", price: "On request" },
];

const inquiries = [
  { name: "Sameer Kulkarni", contact: "+91 98220 55671", requirement: "3 BHK in Baner, ₹1.6 Cr", status: "New", date: "14 Nov 2026" },
  { name: "Aarti Deshpande", contact: "+91 99700 34128", requirement: "Sell 2 BHK, Kothrud", status: "Contacted", date: "12 Nov 2026" },
  { name: "Nikhil Vora", contact: "+91 98675 88123", requirement: "Villa in Sarjapur", status: "New", date: "10 Nov 2026" },
  { name: "Farah Qureshi", contact: "+91 98201 77890", requirement: "Rental management, 2 units", status: "Closed", date: "01 Nov 2026" },
];

export const realestate: Industry = {
  slug: "real-estate",
  name: "Real Estate & Builders",
  shortName: "Real Estate",
  tagline: "Listings that read like a brochure, not a classified.",
  description:
    "A structured, trust-first website with property cards, price context and inquiry CTAs — plus a dashboard to add listings and mark them sold.",
  cardPoints: ["Property listings", "Project pages", "Lead capture"],
  brand: "North & Key Realty",
  brandNote: "Property consultants · Pune & Bengaluru",
  heroVariant: "corporate",
  theme: {
    bg: "#f3f5f2",
    surface: "#e5ebe5",
    surfaceAlt: "#d7e2d9",
    ink: "#122019",
    muted: "#5d6d64",
    line: "rgba(18,32,25,0.12)",
    accent: "#0f5c46",
    accentInk: "#ffffff",
    display: '"Sora", sans-serif',
    body: '"Inter", sans-serif',
    radius: "4px",
  },
  hero: {
    eyebrow: "Residential · Commercial · Advisory",
    title: "The right address, without the guesswork.",
    accent: "guesswork.",
    sub: "Curated homes, new projects and straight answers for buyers in Pune and Bengaluru — no pressure calls, no hidden inventory.",
    cta: "Browse listings",
    ctaAlt: "Book a site visit",
    image: "/demos/realestate.jpg",
    imageAlt: "Modern villa exterior at golden hour with pool",
    stats: [
      { value: "260+", label: "Families helped" },
      { value: "2", label: "Cities covered" },
      { value: "RERA", label: "Registered agents" },
    ],
  },
  about: {
    title: "Advice before inventory.",
    paragraphs: [
      "North & Key is a small advisory team, not a listing portal. We work with a short list of builders and a focused set of resale neighbourhoods, so recommendations stay honest.",
      "Every buyer gets a comparison sheet covering price history, approvals, commute and resale — including the properties we would not buy ourselves.",
    ],
    points: [
      { title: "Verified inventory", text: "RERA numbers and title checks before a project is listed." },
      { title: "One advisor", text: "A single point of contact from shortlist to registration." },
      { title: "Local knowledge", text: "Two cities, chosen deliberately — not a national network." },
    ],
    image: "/demos/realestate-2.jpg",
  },
  services,
  gallery,
  pages: [
    { slug: "", label: "Home" },
    { slug: "listings", label: "Listings" },
    { slug: "services", label: "Services" },
    { slug: "about", label: "About" },
    { slug: "contact", label: "Contact" },
  ],
  process: {
    title: "How we work with buyers",
    steps: [
      { title: "Brief", text: "Budget, commute, loan status and the non-negotiables." },
      { title: "Shortlist", text: "Three to five properties, with an honest comparison." },
      { title: "Visit & close", text: "Site visits, negotiation and paperwork support." },
    ],
  },
  testimonials: [
    {
      quote:
        "They talked us out of a project with a payment plan that looked good on paper. That honesty is why we bought through them.",
      name: "Sameer & Ruchi Kulkarni",
      meta: "3 BHK, Baner",
    },
    {
      quote:
        "Sold in five weeks at a price two other agents said was impossible. The photography alone made a difference.",
      name: "Aarti Deshpande",
      meta: "Seller, Kothrud",
    },
  ],
  contact: {
    phone: "+91 90000 00003",
    email: "hello@northandkey.example",
    address: "Baner Road, Pune · Indiranagar, Bengaluru",
    hours: "Mon – Sat, 9:30 AM – 7:00 PM",
  },
  basicNotes: ["5 pages", "Property listings", "Project gallery", "Inquiry form"],
  proNotes: ["Add properties", "Update prices", "Mark as sold", "Lead dashboard"],
  admin: {
    metrics: [
      { label: "Live listings", value: "18", note: "3 sold" },
      { label: "New leads", value: "7", note: "Last 7 days" },
      { label: "Site visits", value: "4", note: "Scheduled" },
      { label: "Projects", value: "6", note: "2 featured" },
    ],
    modules: [
      galleryModule("Properties", gallery, "Available", "Add property"),
      serviceModule("Services", services),
      customModule(
        "featured",
        "Featured projects",
        ["Project", "Location", "Status"],
        [
          ["Skyline Residences", "Baner, Pune", "Featured"],
          ["The Grove Villas", "Sarjapur, Bengaluru", "Featured"],
          ["North Court", "Kharadi, Pune", "Draft"],
        ],
        "Add project",
      ),
      inquiryModule("Leads", inquiries),
      testimonialModule("Testimonials", [
        { name: "Sameer & Ruchi Kulkarni", meta: "Buyers, Baner" },
        { name: "Aarti Deshpande", meta: "Seller, Kothrud" },
      ]),
    ],
    inquiries,
  },
};
