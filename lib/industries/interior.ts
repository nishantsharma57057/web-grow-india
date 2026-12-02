import { galleryModule, inquiryModule, serviceModule, testimonialModule } from "./builders";
import type { Industry } from "./types";

const gallery = [
  { src: "/demos/interior.jpg", title: "Worli sea-facing apartment", meta: "4 BHK · 3,400 sq ft", tall: true },
  { src: "/demos/interior-2.jpg", title: "Alibaug weekend villa", meta: "Villa · 5,200 sq ft" },
  { src: "/demos/interior-2.jpg", title: "Khar kitchen & pantry", meta: "Renovation · 240 sq ft" },
  { src: "/demos/interior.jpg", title: "Bandra family home", meta: "3 BHK · 1,900 sq ft", tall: true },
  { src: "/demos/interior-2.jpg", title: "Juhari boutique office", meta: "Workplace · 1,100 sq ft" },
];

const services = [
  {
    name: "Full home interiors",
    description: "Layout, joinery, lighting and styling handled end to end with site supervision.",
    price: "From ₹8L",
  },
  {
    name: "Kitchen & wardrobe design",
    description: "Ergonomic, material-led storage designed around how your family actually cooks and lives.",
    price: "From ₹2.4L",
  },
  {
    name: "Boutique workspaces",
    description: "Calm, practical offices and studios for teams of 5 to 40 people.",
    price: "On request",
  },
  {
    name: "Furniture & styling",
    description: "Sourcing, custom pieces and final styling so the house feels finished, not staged.",
    price: "From ₹95K",
  },
];

const inquiries = [
  { name: "Meera Kapoor", contact: "+91 98200 41123", requirement: "3 BHK full interiors, Bandra", status: "New", date: "12 Nov 2026" },
  { name: "Rahul Sheth", contact: "+91 99301 22784", requirement: "Kitchen renovation, Powai", status: "Contacted", date: "09 Nov 2026" },
  { name: "Ananya Iyer", contact: "+91 98195 66210", requirement: "Alibaug villa interiors", status: "New", date: "07 Nov 2026" },
  { name: "Vikram Rao", contact: "+91 98670 90344", requirement: "Office design, Lower Parel", status: "Closed", date: "28 Oct 2026" },
];

export const interior: Industry = {
  slug: "interior-designers",
  name: "Interior Designers & Architects",
  shortName: "Interiors",
  tagline: "Quiet, material-led design that lets the work speak.",
  description:
    "A portfolio-first website for studios that sell taste and trust — large project imagery, a considered type system and an inquiry flow built for site visits.",
  cardPoints: ["Project gallery", "Studio story", "Visit requests"],
  brand: "Aurelia Interiors",
  brandNote: "Interior architecture studio · Mumbai",
  heroVariant: "editorial",
  theme: {
    bg: "#f6f3ec",
    surface: "#ece5d8",
    surfaceAlt: "#e2d9c8",
    ink: "#2b2822",
    muted: "#797266",
    line: "rgba(43,40,34,0.14)",
    accent: "#8a6f47",
    accentInk: "#ffffff",
    display: '"Cormorant Garamond", serif',
    body: '"Karla", sans-serif',
    radius: "2px",
    navUpper: true,
  },
  hero: {
    eyebrow: "Interior architecture & design",
    title: "Quietly considered spaces.",
    accent: "spaces.",
    sub: "We design homes and boutique workplaces across Mumbai — warm materials, honest detailing and rooms that age well.",
    cta: "View our projects",
    ctaAlt: "Book a studio visit",
    image: "/demos/interior.jpg",
    imageAlt: "Sunlit living room with oak joinery and linen seating",
    stats: [
      { value: "48", label: "Homes completed" },
      { value: "11", label: "Years in practice" },
      { value: "Mumbai", label: "Studio base" },
    ],
  },
  about: {
    title: "Design that starts with how you live.",
    paragraphs: [
      "Aurelia is a five-person studio working on a small number of homes each year. We begin with long conversations, measured drawings and material samples — not mood boards copied from the internet.",
      "Our work leans on natural light, honest joinery and a restrained palette, so a room still feels right five years later.",
    ],
    points: [
      { title: "Material-first planning", text: "Every finish is chosen in person, with samples on site." },
      { title: "In-house detailing", text: "Joinery drawings and lighting plans made by the same team." },
      { title: "Site supervision", text: "Weekly visits until the last handle is fitted." },
    ],
    image: "/demos/interior-2.jpg",
  },
  services,
  gallery,
  pages: [
    { slug: "", label: "Studio" },
    { slug: "work", label: "Projects" },
    { slug: "services", label: "Services" },
    { slug: "about", label: "About" },
    { slug: "contact", label: "Contact" },
  ],
  process: {
    title: "How a project runs",
    steps: [
      { title: "Conversation", text: "A site visit and a frank discussion of scope, budget and timeline." },
      { title: "Concept", text: "Layouts, material palettes and a room-by-room direction." },
      { title: "Detail & build", text: "Drawings, vendors and weekly site supervision." },
    ],
  },
  testimonials: [
    {
      quote:
        "They pushed back on two ideas we were attached to, and were right both times. The house is calmer than we imagined.",
      name: "Meera & Arjun Kapoor",
      meta: "Worli apartment",
    },
    {
      quote:
        "Nothing was rushed and nothing was left half-finished. Six months later, not a single hinge has given trouble.",
      name: "Rhea Sheth",
      meta: "Khar residence",
    },
  ],
  contact: {
    phone: "+91 90000 00001",
    email: "studio@aurelia.example",
    address: "Bandra West, Mumbai — studio visits by appointment",
    hours: "Mon – Sat, 10:30 AM – 6:30 PM",
  },
  basicNotes: ["5 pages", "Project gallery", "Inquiry form", "Mobile-first"],
  proNotes: ["Add projects", "Upload images", "Manage services", "Inquiry dashboard"],
  admin: {
    metrics: [
      { label: "Published projects", value: "6", note: "2 drafts" },
      { label: "New inquiries", value: "3", note: "This week" },
      { label: "Services live", value: "4", note: "All visible" },
      { label: "Gallery images", value: "24", note: "Optimised" },
    ],
    modules: [
      galleryModule("Projects", gallery, "Published", "Add project"),
      serviceModule("Services", services),
      inquiryModule("Inquiries", inquiries),
      testimonialModule("Testimonials", [
        { name: "Meera & Arjun Kapoor", meta: "Worli apartment" },
        { name: "Rhea Sheth", meta: "Khar residence" },
      ]),
    ],
    inquiries,
  },
};
