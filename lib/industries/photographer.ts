import { galleryModule, inquiryModule, serviceModule, testimonialModule } from "./builders";
import type { Industry } from "./types";

const gallery = [
  { src: "/demos/photographer.jpg", title: "Tara & Ishaan · Goa", meta: "Beach wedding · Full day", tall: true },
  { src: "/demos/photographer-2.jpg", title: "Haldi morning, Jaipur", meta: "Multi-day wedding" },
  { src: "/demos/photographer.jpg", title: "Alisha & Dev · Alibaug", meta: "Intimate wedding · 40 guests" },
  { src: "/demos/photographer-2.jpg", title: "Saanjh · editorial series", meta: "Personal project" },
  { src: "/demos/photographer.jpg", title: "Naina & Arjun · Udaipur", meta: "Three-day coverage" },
];

const services = [
  { name: "Full-day coverage", description: "Twelve hours, two photographers and a same-week preview gallery.", price: "₹1,60,000" },
  { name: "Multi-day wedding", description: "Mehendi, haldi, wedding and reception with one consistent visual edit.", price: "₹2,40,000" },
  { name: "Pre-wedding story", description: "A half-day session at a location that means something to you.", price: "₹65,000" },
  { name: "Albums & fine-art prints", description: "Designed, archival albums made after the edit is approved.", price: "From ₹28,000" },
];

const inquiries = [
  { name: "Tara Menon", contact: "+91 98201 41782", requirement: "Goa wedding, Feb 2027", status: "New", date: "15 Nov 2026" },
  { name: "Dev Khanna", contact: "+91 98991 33056", requirement: "Two-day Udaipur wedding", status: "New", date: "13 Nov 2026" },
  { name: "Alisha Fernandes", contact: "+91 98221 90431", requirement: "Alibaug, 40 guests", status: "Contacted", date: "09 Nov 2026" },
  { name: "Rohan Kulkarni", contact: "+91 99205 67128", requirement: "Pre-wedding in Goa", status: "Closed", date: "27 Oct 2026" },
];

export const photographer: Industry = {
  slug: "wedding-photographers",
  name: "Wedding Photographers",
  shortName: "Photography",
  tagline: "A gallery-first site that stays out of the photographs' way.",
  description:
    "Wide margins, quiet typography and full-bleed image grids — the kind of website that makes a portfolio feel like an exhibition.",
  cardPoints: ["Gallery-led", "Packages", "Date enquiries"],
  brand: "Aanand Rao",
  brandNote: "Documentary wedding photography · Goa",
  heroVariant: "photo",
  theme: {
    bg: "#fbfaf7",
    surface: "#f0ece4",
    surfaceAlt: "#e4dfd4",
    ink: "#1b1a18",
    muted: "#77726a",
    line: "rgba(27,26,24,0.12)",
    accent: "#1b1a18",
    accentInk: "#ffffff",
    display: '"Marcellus", serif',
    body: '"Inter", sans-serif',
    radius: "0px",
    navUpper: true,
  },
  hero: {
    eyebrow: "Wedding photography · Goa & destination",
    title: "Weddings, remembered honestly.",
    accent: "honestly.",
    sub: "Unposed, warm and quietly cinematic wedding photography — for couples who want the day as it actually felt, not as it was staged.",
    cta: "View the galleries",
    ctaAlt: "Check my dates",
    image: "/demos/photographer.jpg",
    imageAlt: "Backlit wedding portrait with soft film grain",
    stats: [
      { value: "120+", label: "Weddings covered" },
      { value: "14", label: "Years behind the camera" },
      { value: "Goa", label: "Base · travels anywhere" },
    ],
  },
  about: {
    title: "Present, quiet, and always watching.",
    paragraphs: [
      "Aanand shoots alone or with one second photographer, never a crew. He works in available light, keeps direction to a minimum and gives couples one clear portrait slot so the rest of the day belongs to them.",
      "Films are edited by hand in a warm, low-contrast palette and delivered with a print release you actually own.",
    ],
    points: [
      { title: "Unposed", text: "No 40-person group photograph unless you ask for one." },
      { title: "Hand-edited", text: "Every frame colour-graded, no presets on autopilot." },
      { title: "Two-week preview", text: "A curated set within fourteen days of your wedding." },
    ],
    image: "/demos/photographer-2.jpg",
  },
  services,
  gallery,
  pages: [
    { slug: "", label: "Index" },
    { slug: "galleries", label: "Galleries" },
    { slug: "packages", label: "Packages" },
    { slug: "about", label: "About" },
    { slug: "contact", label: "Enquire" },
  ],
  process: {
    title: "Working together",
    steps: [
      { title: "Call", text: "A short conversation about the wedding, the people and the light." },
      { title: "Book", text: "A signed agreement and a 30% retainer hold your date." },
      { title: "The day", text: "I arrive early, stay late, and photograph without interrupting." },
    ],
  },
  testimonials: [
    {
      quote:
        "We barely noticed him all day, and he somehow caught every look my parents exchanged. That is the whole job.",
      name: "Tara & Ishaan",
      meta: "Goa wedding",
    },
    {
      quote:
        "No stiff posing, no 'look at the camera'. Just our wedding, looking exactly as warm as it felt.",
      name: "Naina & Arjun",
      meta: "Udaipur wedding",
    },
  ],
  contact: {
    phone: "+91 90000 00006",
    email: "hello@aanandrao.example",
    address: "Anjuna, Goa — available across India and abroad",
    hours: "Replies within one working day",
  },
  basicNotes: ["5 pages", "Full gallery", "About page", "Inquiry form"],
  proNotes: ["Upload galleries", "Organise by event", "Manage packages", "Inquiry inbox"],
  admin: {
    metrics: [
      { label: "Galleries live", value: "14", note: "2 private" },
      { label: "New enquiries", value: "3", note: "For 2027" },
      { label: "Photos hosted", value: "1,248", note: "Web-optimised" },
      { label: "Booked dates", value: "11", note: "Next season" },
    ],
    modules: [
      galleryModule("Galleries", gallery, "Published", "Upload gallery"),
      serviceModule("Packages", services, "Add package"),
      inquiryModule("Enquiries", inquiries),
      testimonialModule("Kind words", [
        { name: "Tara & Ishaan", meta: "Goa wedding" },
        { name: "Naina & Arjun", meta: "Udaipur wedding" },
      ]),
    ],
    inquiries,
  },
};
