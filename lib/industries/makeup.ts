import { galleryModule, inquiryModule, serviceModule, testimonialModule } from "./builders";
import type { Industry } from "./types";

const gallery = [
  { src: "/demos/makeup.jpg", title: "Aanya · Anand Karaj", meta: "Bridal · Amritsar", tall: true },
  { src: "/demos/makeup-2.jpg", title: "Ivory & rose reception", meta: "Bridal · Delhi" },
  { src: "/demos/makeup.jpg", title: "Editorial · Vows magazine", meta: "Print · 2026" },
  { src: "/demos/makeup-2.jpg", title: "Sangeet · soft glam", meta: "Bridal party" },
  { src: "/demos/makeup.jpg", title: "Naina · Court wedding", meta: "Bridal · Gurugram" },
];

const services = [
  { name: "Bridal makeup", description: "Skin prep, trial and wedding-day makeup with touch-up kit.", price: "From ₹28,000" },
  { name: "Engagement & reception", description: "A second look designed to photograph well under evening light.", price: "From ₹18,000" },
  { name: "Editorial & campaigns", description: "Clean, directional makeup for shoots and brand films.", price: "Day rate" },
  { name: "Makeup lessons", description: "A two-hour personal session with a kit you actually own.", price: "₹9,000" },
];

const inquiries = [
  { name: "Naina Ahuja", contact: "+91 98110 47725", requirement: "November wedding, 3 events", status: "New", date: "13 Nov 2026" },
  { name: "Sanya Mehta", contact: "+91 98999 12038", requirement: "Reception makeup only", status: "New", date: "11 Nov 2026" },
  { name: "Priya Nair", contact: "+91 99106 77451", requirement: "Bridal trial next month", status: "Contacted", date: "06 Nov 2026" },
  { name: "Ishita Bansal", contact: "+91 98733 20984", requirement: "Editorial shoot, 2 looks", status: "Closed", date: "30 Oct 2026" },
];

export const makeup: Industry = {
  slug: "makeup-artists",
  name: "Makeup Artists & Beauty Professionals",
  shortName: "Makeup",
  tagline: "A soft, luxury showcase built for transformation photography.",
  description:
    "Warm neutrals, elegant serif headlines and a gallery that treats each look like a campaign — with bridal packages and date-based inquiries.",
  cardPoints: ["Look gallery", "Bridal packages", "Date inquiries"],
  brand: "Meher Beauty",
  brandNote: "Bridal & editorial makeup · New Delhi",
  heroVariant: "beauty",
  theme: {
    bg: "#fdf7f5",
    surface: "#f7e9e5",
    surfaceAlt: "#efd9d3",
    ink: "#3a2825",
    muted: "#896f66",
    line: "rgba(58,40,37,0.12)",
    accent: "#b9796b",
    accentInk: "#ffffff",
    display: '"Playfair Display", serif',
    body: '"Jost", sans-serif',
    radius: "16px",
  },
  hero: {
    eyebrow: "Bridal & editorial makeup artist",
    title: "Your glow, made for the moment.",
    accent: "moment.",
    sub: "Skin-first bridal and editorial makeup for weddings across Delhi NCR — soft, photographic and made to last sixteen hours.",
    cta: "Check available dates",
    ctaAlt: "View recent work",
    image: "/demos/makeup.jpg",
    imageAlt: "Bridal beauty portrait with soft champagne makeup",
    stats: [
      { value: "300+", label: "Brides styled" },
      { value: "9", label: "Years of practice" },
      { value: "Delhi NCR", label: "Travel area" },
    ],
  },
  about: {
    title: "Makeup that still looks like you.",
    paragraphs: [
      "Meher trained in editorial makeup before moving into weddings, and it shows: skin is prepped properly, colour is built slowly and nothing is heavier than it needs to be.",
      "She works with a small team and takes a limited number of weddings each month, so every bride gets a trial and a calm morning.",
    ],
    points: [
      { title: "Skin-first approach", text: "Prep and products chosen for your skin, not the trend cycle." },
      { title: "Photographs well", text: "Tested under daylight, tungsten and flash before your date." },
      { title: "Calm on the day", text: "A clear timeline and a touch-up kit that comes home with you." },
    ],
    image: "/demos/makeup-2.jpg",
  },
  services,
  gallery,
  pages: [
    { slug: "", label: "Home" },
    { slug: "work", label: "Portfolio" },
    { slug: "services", label: "Services" },
    { slug: "about", label: "About" },
    { slug: "contact", label: "Book" },
  ],
  process: {
    title: "Booking, simply",
    steps: [
      { title: "Enquiry", text: "Share your date, venue and number of looks." },
      { title: "Trial", text: "A three-hour trial to lock products, finish and timing." },
      { title: "The day", text: "Arrival before the first photographer, with a full kit." },
    ],
  },
  testimonials: [
    {
      quote:
        "I cried at first look and my makeup did not move. Twelve hours later it still looked like skin.",
      name: "Aanya Sethi",
      meta: "Anand Karaj, Amritsar",
    },
    {
      quote:
        "She talked me out of the heavy look I asked for, and the photographs are so much better for it.",
      name: "Naina Ahuja",
      meta: "Court wedding, Gurugram",
    },
  ],
  contact: {
    phone: "+91 90000 00002",
    email: "hello@meherbeauty.example",
    address: "Greater Kailash, New Delhi — and destination weddings across India",
    hours: "Tue – Sun, 10:00 AM – 7:00 PM",
  },
  basicNotes: ["5 pages", "Look gallery", "Packages", "WhatsApp bookings"],
  proNotes: ["Manage gallery", "Edit packages", "Booking inquiries", "Testimonials"],
  admin: {
    metrics: [
      { label: "Gallery images", value: "38", note: "6 albums" },
      { label: "New enquiries", value: "2", note: "Awaiting reply" },
      { label: "Packages live", value: "4", note: "Updated Nov" },
      { label: "Trial bookings", value: "5", note: "Next 30 days" },
    ],
    modules: [
      galleryModule("Gallery", gallery, "Published", "Upload photos"),
      serviceModule("Packages", services, "Add package"),
      inquiryModule("Bookings", inquiries, "Export enquiries"),
      testimonialModule("Testimonials", [
        { name: "Aanya Sethi", meta: "Anand Karaj, Amritsar" },
        { name: "Naina Ahuja", meta: "Court wedding, Gurugram" },
      ]),
    ],
    inquiries,
  },
};
