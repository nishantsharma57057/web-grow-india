import { customModule, galleryModule, inquiryModule, serviceModule, testimonialModule } from "./builders";
import type { Industry } from "./types";

const gallery = [
  { src: "/demos/hotel.jpg", title: "Courtyard pool at dusk", meta: "The main house" },
  { src: "/demos/hotel-2.jpg", title: "Garden room 03", meta: "King bed · veranda" },
  { src: "/demos/hotel.jpg", title: "Breakfast under the mango tree", meta: "Included daily" },
  { src: "/demos/hotel-2.jpg", title: "The reading room", meta: "Open to all guests" },
];

const rooms = [
  { name: "Garden room", description: "King bed, veranda and an outdoor shower, opening onto the garden.", price: "₹6,400 / night" },
  { name: "Pool suite", description: "Larger suite with a private plunge pool and shaded sit-out.", price: "₹9,800 / night" },
  { name: "Family loft", description: "Two levels, sleeps four, with a small kitchenette.", price: "₹12,500 / night" },
];

const amenities = [
  ["Courtyard pool", "Open 7 AM – 8 PM", "Active"],
  ["Home-cooked breakfast", "Included with every room", "Active"],
  ["Airport transfers", "Dabolim & Mopa", "On request"],
  ["Pet friendly", "Garden rooms only", "Active"],
  ["Bicycles", "Four available", "Active"],
  ["Wi-Fi", "Fibre, all rooms", "Active"],
];

const inquiries = [
  { name: "Ira Chatterjee", contact: "+91 98300 41278", requirement: "Pool suite, 24–27 Dec", status: "New", date: "15 Nov 2026" },
  { name: "Tom Bradley", contact: "tom.b@example.com", requirement: "Family loft, 3 nights", status: "New", date: "14 Nov 2026" },
  { name: "Meghna Rao", contact: "+91 98450 77103", requirement: "Garden room, long weekend", status: "Contacted", date: "11 Nov 2026" },
  { name: "Siddharth Jain", contact: "+91 98111 62450", requirement: "Whole house, 14 guests", status: "Closed", date: "03 Nov 2026" },
];

export const hotel: Industry = {
  slug: "hotels-resorts",
  name: "Hotels, Resorts & Homestays",
  shortName: "Hospitality",
  tagline: "Immersive photography and a booking path that never hides.",
  description:
    "Full-width imagery, room-wise pricing and a visible availability bar — the structure that turns browsing into direct bookings.",
  cardPoints: ["Room gallery", "Tariff", "Direct bookings"],
  brand: "Kahani",
  brandNote: "Boutique homestay · Assagao, Goa",
  heroVariant: "resort",
  theme: {
    bg: "#f7f5ef",
    surface: "#eae5d7",
    surfaceAlt: "#ddd6c3",
    ink: "#22271f",
    muted: "#6f7568",
    line: "rgba(34,39,31,0.12)",
    accent: "#586d4b",
    accentInk: "#ffffff",
    display: '"Fraunces", serif',
    body: '"Manrope", sans-serif',
    radius: "4px",
  },
  hero: {
    eyebrow: "Boutique homestay · Assagao, Goa",
    title: "A slower kind of holiday.",
    accent: "holiday.",
    sub: "Six rooms, a courtyard pool and home-cooked Goan food — a quiet base for people who would rather not stay in a hotel.",
    cta: "Check availability",
    ctaAlt: "Explore the rooms",
    image: "/demos/hotel.jpg",
    imageAlt: "Boutique resort pool surrounded by palms at dusk",
    stats: [
      { value: "6", label: "Rooms only" },
      { value: "4.9", label: "Guest rating" },
      { value: "10 min", label: "From Anjuna beach" },
    ],
  },
  about: {
    title: "A family home, opened to guests.",
    paragraphs: [
      "Kahani is a restored Portuguese-era house with six rooms, run by the same family for three generations. Breakfast is cooked each morning, the pool is shared and small, and there is no lobby music.",
      "We are not a resort. There is no spa, no bar and no all-inclusive package — and that is exactly why guests come back.",
    ],
    points: [
      { title: "Six rooms", text: "Quiet by design; no groups larger than fourteen." },
      { title: "Cooked to order", text: "Goan breakfast and a fixed dinner menu, sourced locally." },
      { title: "Local guidance", text: "Beaches, bakeries and taxi contacts shared on arrival." },
    ],
    image: "/demos/hotel-2.jpg",
  },
  services: rooms,
  gallery,
  pages: [
    { slug: "", label: "Stay" },
    { slug: "rooms", label: "Rooms" },
    { slug: "experiences", label: "Experiences" },
    { slug: "about", label: "The house" },
    { slug: "contact", label: "Book" },
  ],
  process: {
    title: "Booking directly",
    steps: [
      { title: "Send dates", text: "Share your dates and number of guests — no payment now." },
      { title: "Confirmation", text: "We reply within a few hours with availability and a tariff." },
      { title: "Advance", text: "A 30% transfer holds the room; the balance is paid on arrival." },
    ],
  },
  testimonials: [
    {
      quote:
        "We came for three nights and stayed six. Breakfast under the mango tree is the whole reason to book.",
      name: "Ira Chatterjee",
      meta: "Pool suite, December",
    },
    {
      quote:
        "Quiet, beautifully kept and genuinely welcoming. The opposite of a Goa party hotel.",
      name: "Tom Bradley",
      meta: "Family loft, February",
    },
  ],
  contact: {
    phone: "+91 90000 00008",
    email: "stay@kahani.example",
    address: "Assagao, Bardez, Goa 403507",
    hours: "Reception 8:00 AM – 9:00 PM",
  },
  basicNotes: ["5 pages", "Room gallery", "Amenities", "Booking enquiry"],
  proNotes: ["Manage rooms", "Update tariffs", "Booking inquiries", "Photo gallery"],
  admin: {
    metrics: [
      { label: "Occupancy", value: "83%", note: "Next 30 days" },
      { label: "New requests", value: "5", note: "December stays" },
      { label: "Rooms live", value: "3", note: "All bookable" },
      { label: "Repeat guests", value: "38%", note: "This season" },
    ],
    modules: [
      serviceModule("Rooms", rooms, "Add room"),
      galleryModule("Room photos", gallery, "Published", "Upload photos", "photos"),
      customModule("amenities", "Amenities", ["Amenity", "Detail", "Status"], amenities, "Add amenity"),
      inquiryModule("Booking requests", inquiries, "Export requests"),
      testimonialModule("Guest reviews", [
        { name: "Ira Chatterjee", meta: "Pool suite" },
        { name: "Tom Bradley", meta: "Family loft" },
      ]),
    ],
    inquiries,
  },
};
