import { galleryModule, inquiryModule, serviceModule } from "./builders";
import type { Industry } from "./types";

const gallery = [
  { src: "/demos/wedding.jpg", title: "Aarohi & Kabir · Udaipur", meta: "3-day wedding · 240 guests", tall: true },
  { src: "/demos/wedding-2.jpg", title: "Mehendi lunch at Devgarh", meta: "Day wedding · 120 guests" },
  { src: "/demos/wedding.jpg", title: "Naina & Arjun · Goa", meta: "Beach wedding · 180 guests" },
  { src: "/demos/wedding-2.jpg", title: "Sangeet at The Leela", meta: "Evening event · 300 guests" },
];

const services = [
  { name: "Full wedding planning", description: "Everything from budget and vendors to the final guest departure.", price: "From ₹6L" },
  { name: "Design & décor", description: "Concept, florals, lighting and print, developed as one visual system.", price: "From ₹2.5L" },
  { name: "Destination weddings", description: "Venue recce, room blocks and local vendor management in Rajasthan and Goa.", price: "On request" },
  { name: "Mehendi & sangeet", description: "Standalone event production for one celebration, not the whole wedding.", price: "From ₹1.2L" },
];

const inquiries = [
  { name: "Aarohi Sharma", contact: "+91 98100 27115", requirement: "December 2027, Udaipur", status: "New", date: "15 Nov 2026" },
  { name: "Rhea Bhatia", contact: "+91 98718 55230", requirement: "Mehendi only, Delhi", status: "New", date: "12 Nov 2026" },
  { name: "Karan Malhotra", contact: "+91 99999 41027", requirement: "Goa wedding, 200 guests", status: "Contacted", date: "08 Nov 2026" },
  { name: "Simran Bedi", contact: "+91 98111 30872", requirement: "Décor consultation", status: "Closed", date: "29 Oct 2026" },
];

export const wedding: Industry = {
  slug: "wedding-planners",
  name: "Wedding Planners & Event Companies",
  shortName: "Weddings",
  tagline: "An editorial, image-led site for high-trust celebrations.",
  description:
    "Full-bleed photography, a slow serif type rhythm and packages that make the scope — and the budget — easy to understand.",
  cardPoints: ["Event portfolio", "Packages", "Enquiry flow"],
  brand: "Meraki Events",
  brandNote: "Wedding planning & design · Udaipur",
  heroVariant: "romantic",
  theme: {
    bg: "#fcf9f4",
    surface: "#f3e9db",
    surfaceAlt: "#e9dcc8",
    ink: "#33291f",
    muted: "#84766a",
    line: "rgba(51,41,31,0.12)",
    accent: "#9a7b4c",
    accentInk: "#ffffff",
    display: '"Cormorant Garamond", serif',
    body: '"Karla", sans-serif',
    radius: "2px",
  },
  hero: {
    eyebrow: "Wedding planning & design studio",
    title: "Weddings that feel like you.",
    accent: "like you.",
    sub: "Full planning and design for three-day Indian weddings — from the first mood board to the last guest check-out.",
    cta: "Plan with us",
    ctaAlt: "See recent weddings",
    image: "/demos/wedding.jpg",
    imageAlt: "Outdoor wedding table setting with marigold and white flowers at dusk",
    stats: [
      { value: "60+", label: "Weddings planned" },
      { value: "Udaipur", label: "Home base" },
      { value: "Pan-India", label: "Destination work" },
    ],
  },
  about: {
    title: "Calm planning for loud celebrations.",
    paragraphs: [
      "Meraki is a seven-person team that takes on twelve weddings a year. We stay deliberately small so the people who design your wedding are the people running it.",
      "Our work is rooted in Indian celebration — the rituals, the food, the family politics — with a restrained visual language that keeps the photographs timeless.",
    ],
    points: [
      { title: "One design language", text: "Invitations, décor and signage briefed together." },
      { title: "Vendor network", text: "Florists, chefs and photographers we have worked with for years." },
      { title: "On-ground team", text: "A production lead per event, not one coordinator for everything." },
    ],
    image: "/demos/wedding-2.jpg",
  },
  services,
  gallery,
  pages: [
    { slug: "", label: "Home" },
    { slug: "weddings", label: "Weddings" },
    { slug: "packages", label: "Packages" },
    { slug: "about", label: "Studio" },
    { slug: "contact", label: "Enquire" },
  ],
  process: {
    title: "From first call to farewell",
    steps: [
      { title: "Discovery", text: "A call about the guest list, budget, venues and family expectations." },
      { title: "Design", text: "Mood boards, vendor shortlists and a costed plan in one document." },
      { title: "Execution", text: "A production team on site for every event, start to finish." },
    ],
  },
  testimonials: [
    {
      quote:
        "Our families disagreed on almost everything. Meraki kept the peace and the wedding still looked like one idea.",
      name: "Aarohi & Kabir",
      meta: "Udaipur, 240 guests",
    },
    {
      quote:
        "Three days, zero panicked calls to us. They handled a venue change two weeks out without a single visible seam.",
      name: "Naina & Arjun",
      meta: "Goa, 180 guests",
    },
  ],
  contact: {
    phone: "+91 90000 00005",
    email: "studio@merakievents.example",
    address: "Rampura, Udaipur — planning across Rajasthan & Goa",
    hours: "Mon – Sat, 11:00 AM – 7:00 PM",
  },
  basicNotes: ["5 pages", "Wedding portfolio", "Packages", "Enquiry form"],
  proNotes: ["Manage events", "Upload galleries", "Edit packages", "Enquiry inbox"],
  admin: {
    metrics: [
      { label: "Events published", value: "9", note: "3 this season" },
      { label: "New enquiries", value: "3", note: "2 for 2027" },
      { label: "Packages", value: "4", note: "Live" },
      { label: "Gallery albums", value: "12", note: "260 photos" },
    ],
    modules: [
      galleryModule("Weddings", gallery, "Published", "Add wedding"),
      serviceModule("Packages", services, "Add package"),
      inquiryModule("Enquiries", inquiries),
      galleryModule("Gallery albums", gallery, "Published", "Upload album", "albums"),
    ],
    inquiries,
  },
};
