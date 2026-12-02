import { customModule, galleryModule, inquiryModule, serviceModule, testimonialModule } from "./builders";
import type { Industry } from "./types";

const gallery = [
  { src: "/demos/jewellery.jpg", title: "Meenakari bridal set", meta: "22k gold · ₹4,85,000", tall: true },
  { src: "/demos/jewellery-2.jpg", title: "Uncut diamond choker", meta: "18k gold · ₹3,20,000" },
  { src: "/demos/jewellery.jpg", title: "Temple gold bangles", meta: "22k · pair · ₹2,15,000" },
  { src: "/demos/jewellery-2.jpg", title: "Solitaire ring · 0.9 ct", meta: "Platinum · ₹2,60,000" },
  { src: "/demos/jewellery.jpg", title: "Kundan jhumkas", meta: "22k gold · ₹1,48,000" },
];

const services = [
  { name: "Bridal sets", description: "Made to order around your lehenga, with a home trial in Jaipur.", price: "From ₹3,50,000" },
  { name: "Everyday gold", description: "Light, wearable pieces in 18k and 22k, hallmarked and priced by weight.", price: "From ₹28,000" },
  { name: "Custom commissions", description: "A sketch, a wax model and two approvals before the piece is cast.", price: "On request" },
  { name: "Heirloom restyling", description: "Old family gold reworked into a piece you will actually wear.", price: "From ₹65,000" },
];

const collections = [
  ["Bridal 2026", "42 pieces", "Published"],
  ["Everyday gold", "68 pieces", "Published"],
  ["Heirloom restyling", "12 commissions", "Draft"],
];

const inquiries = [
  { name: "Aditi Rathi", contact: "+91 98290 31278", requirement: "Bridal set for November wedding", status: "New", date: "15 Nov 2026" },
  { name: "Ishaan Agarwal", contact: "+91 98111 55043", requirement: "Solitaire ring, 1 ct", status: "New", date: "13 Nov 2026" },
  { name: "Meenal Jain", contact: "+91 99287 40815", requirement: "Heirloom bangles restyling", status: "Contacted", date: "09 Nov 2026" },
  { name: "Kritika Soni", contact: "+91 98290 77612", requirement: "Kundan jhumkas, view in store", status: "Closed", date: "31 Oct 2026" },
];

export const jewellery: Industry = {
  slug: "jewellery-boutiques",
  name: "Jewellery & Fashion Boutiques",
  shortName: "Jewellery",
  tagline: "Luxury editorial layout for product-led brands.",
  description:
    "Generous white space, gold accents and finely typeset collections — with a product dashboard for prices, images and inquiries.",
  cardPoints: ["Collection pages", "Product detail", "Appointment requests"],
  brand: "Ratna Atelier",
  brandNote: "Fine jewellery · Jaipur",
  heroVariant: "boutique",
  theme: {
    bg: "#fbf8f1",
    surface: "#f2e9da",
    surfaceAlt: "#e8dcc6",
    ink: "#2a2319",
    muted: "#7d7160",
    line: "rgba(42,35,25,0.12)",
    accent: "#94703a",
    accentInk: "#ffffff",
    display: '"Jost", sans-serif',
    body: '"Karla", sans-serif',
    radius: "0px",
    navUpper: true,
  },
  hero: {
    eyebrow: "Fine jewellery atelier · Jaipur",
    title: "Heirlooms, made today.",
    accent: "made today.",
    sub: "Hand-finished gold, uncut diamonds and bridal sets — made by the same karigars we have worked with for three decades.",
    cta: "Explore collections",
    ctaAlt: "Book an appointment",
    image: "/demos/jewellery.jpg",
    imageAlt: "Gold necklace with uncut diamonds arranged on ivory silk",
    stats: [
      { value: "BIS", label: "Hallmarked gold" },
      { value: "Jaipur", label: "Atelier & showroom" },
      { value: "Custom", label: "Bridal commissions" },
    ],
  },
  about: {
    title: "Made by hand, priced by weight.",
    paragraphs: [
      "Ratna is a family atelier in Jaipur's Johari Bazaar. Every piece is made in-house: the sketch, the wax model, the setting and the final polish.",
      "We show making charges separately and never quote a price we cannot honour a week later. If a piece is not right, we remake it.",
    ],
    points: [
      { title: "Transparent pricing", text: "Gold rate, weight and making charges listed separately." },
      { title: "In-house karigars", text: "Meenakari, kundan and setting done under one roof." },
      { title: "Private viewing", text: "Appointments after hours, with chai and no rush." },
    ],
    image: "/demos/jewellery-2.jpg",
  },
  services,
  gallery,
  pages: [
    { slug: "", label: "Maison" },
    { slug: "collections", label: "Collections" },
    { slug: "craft", label: "The Craft" },
    { slug: "about", label: "Atelier" },
    { slug: "contact", label: "Visit" },
  ],
  process: {
    title: "A bridal commission",
    steps: [
      { title: "Conversation", text: "Bring your outfit or its photograph; we design around it." },
      { title: "Sketch", text: "Two directions, a wax model and a firm quote by weight." },
      { title: "Delivery", text: "Four to six weeks, with a final fitting at the atelier." },
    ],
  },
  testimonials: [
    {
      quote:
        "They redid my mother's necklace without losing a single stone, and it finally looks like something I can wear.",
      name: "Meenal Jain",
      meta: "Heirloom restyling",
    },
    {
      quote:
        "The making charges were written down before we started. No surprises at billing, which is rare here.",
      name: "Aditi Rathi",
      meta: "Bridal commission",
    },
  ],
  contact: {
    phone: "+91 90000 00009",
    email: "atelier@ratna.example",
    address: "Johari Bazaar, Jaipur 302003",
    hours: "Mon – Sat, 11:00 AM – 7:30 PM",
  },
  basicNotes: ["5 pages", "Collections", "Product gallery", "Appointment form"],
  proNotes: ["Manage products", "Upload images", "Update pricing", "Customer inquiries"],
  admin: {
    metrics: [
      { label: "Products live", value: "112", note: "4 drafts" },
      { label: "New enquiries", value: "4", note: "Bridal season" },
      { label: "Collections", value: "3", note: "1 draft" },
      { label: "Appointments", value: "6", note: "This week" },
    ],
    modules: [
      galleryModule("Products", gallery, "Published", "Add product"),
      customModule("collections", "Collections", ["Collection", "Size", "Status"], collections, "Add collection"),
      serviceModule("Services", services),
      inquiryModule("Customer enquiries", inquiries),
      testimonialModule("Client notes", [
        { name: "Meenal Jain", meta: "Heirloom restyling" },
        { name: "Aditi Rathi", meta: "Bridal commission" },
      ]),
    ],
    inquiries,
  },
};
