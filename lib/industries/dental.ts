import { inquiryModule, serviceModule, testimonialModule, customModule } from "./builders";
import type { Industry } from "./types";

const gallery = [
  { src: "/demos/dental.jpg", title: "Reception & waiting lounge", meta: "Indiranagar clinic" },
  { src: "/demos/dental-2.jpg", title: "Treatment suite 01", meta: "Implant & surgery" },
  { src: "/demos/dental.jpg", title: "Sterilisation bay", meta: "Class B autoclave" },
  { src: "/demos/dental-2.jpg", title: "Consultation room", meta: "Second floor" },
];

const services = [
  { name: "Dental implants", description: "Single-tooth to full-arch implants with CBCT planning and fixed quotes.", price: "From ₹32,000" },
  { name: "Invisible aligners", description: "Clear aligner treatment planned digitally, with progress reviews every six weeks.", price: "From ₹1.4L" },
  { name: "Root canal treatment", description: "Single-sitting RCT with rotary instruments and a crown plan included.", price: "From ₹6,500" },
  { name: "Family & kids' dentistry", description: "Preventive care, sealants and fillings in a child-friendly room.", price: "From ₹1,200" },
  { name: "Whitening & aesthetics", description: "In-clinic whitening and composite bonding for a natural finish.", price: "From ₹9,000" },
];

const doctors = [
  ["Dr. Aditi Menon", "BDS, MDS · Implantology", "Available"],
  ["Dr. Rohan Bhat", "BDS, MDS · Endodontics", "Available"],
  ["Dr. Sneha Pillai", "BDS · Paediatric dentistry", "On leave"],
];

const inquiries = [
  { name: "Kavita Reddy", contact: "+91 98450 22134", requirement: "Implant consultation", status: "New", date: "14 Nov 2026" },
  { name: "Arvind Nair", contact: "+91 98456 90871", requirement: "Root canal, lower molar", status: "New", date: "13 Nov 2026" },
  { name: "Simran Kaur", contact: "+91 99452 33520", requirement: "Aligners for daughter", status: "Contacted", date: "11 Nov 2026" },
  { name: "Deepak Rao", contact: "+91 97318 44029", requirement: "Whitening before wedding", status: "Closed", date: "04 Nov 2026" },
];

export const dental: Industry = {
  slug: "dental-clinics",
  name: "Dental Clinics & Specialist Clinics",
  shortName: "Dental",
  tagline: "Clean, reassuring healthcare design with appointment flow.",
  description:
    "A calm white-and-blue layout with treatment explainers, doctor profiles and an appointment request flow that reduces phone calls.",
  cardPoints: ["Treatments", "Doctor profiles", "Appointments"],
  brand: "Smilewise Dental Studio",
  brandNote: "Multi-speciality dental clinic · Bengaluru",
  heroVariant: "clinical",
  theme: {
    bg: "#f7fafd",
    surface: "#e8f1fa",
    surfaceAlt: "#d9e8f7",
    ink: "#0f2a3d",
    muted: "#587287",
    line: "rgba(15,42,61,0.1)",
    accent: "#1b6fb5",
    accentInk: "#ffffff",
    display: '"Plus Jakarta Sans", sans-serif',
    body: '"Inter", sans-serif',
    radius: "14px",
  },
  hero: {
    eyebrow: "Dental care in Indiranagar",
    title: "A calmer kind of dental visit.",
    accent: "dental visit.",
    sub: "Implants, aligners and family dentistry with clear explanations, fixed quotes and appointments that actually start on time.",
    cta: "Request an appointment",
    ctaAlt: "Meet the doctors",
    image: "/demos/dental.jpg",
    imageAlt: "Bright modern dental clinic reception",
    stats: [
      { value: "4", label: "Specialists" },
      { value: "12,000+", label: "Patients treated" },
      { value: "Mon–Sat", label: "Open 9 AM – 8 PM" },
    ],
  },
  about: {
    title: "Careful dentistry, explained plainly.",
    paragraphs: [
      "Smilewise was set up to take the anxiety out of dental care: longer appointments, a written treatment plan and no upsell at the chair.",
      "Our four specialists work in one clinic, so complex cases are discussed together instead of being bounced between practices.",
    ],
    points: [
      { title: "Written quotes", text: "You know the full cost before treatment begins." },
      { title: "Sterilisation visible", text: "Class B autoclaves and single-use kits, shown to every patient." },
      { title: "Family appointments", text: "Back-to-back slots so one visit covers the whole household." },
    ],
    image: "/demos/dental-2.jpg",
  },
  services,
  gallery,
  pages: [
    { slug: "", label: "Home" },
    { slug: "treatments", label: "Treatments" },
    { slug: "doctors", label: "Doctors" },
    { slug: "about", label: "Clinic" },
    { slug: "contact", label: "Appointments" },
  ],
  process: {
    title: "Your first visit",
    steps: [
      { title: "Book a slot", text: "Send a request online or on WhatsApp — we confirm within an hour." },
      { title: "Consultation", text: "A 30-minute exam with digital X-rays and a written plan." },
      { title: "Treatment", text: "Fixed pricing, staged if needed, with follow-up included." },
    ],
  },
  testimonials: [
    {
      quote:
        "First dentist who explained why the filling was needed and what it would cost before starting. My daughter now asks to go.",
      name: "Kavita Reddy",
      meta: "Family patient, 3 years",
    },
    {
      quote:
        "I had put off a root canal for two years. It was done in one sitting, painlessly, exactly as quoted.",
      name: "Arvind Nair",
      meta: "Root canal patient",
    },
  ],
  contact: {
    phone: "+91 90000 00004",
    email: "care@smilewise.example",
    address: "100 Feet Road, Indiranagar, Bengaluru 560038",
    hours: "Mon – Sat, 9:00 AM – 8:00 PM",
  },
  basicNotes: ["5 pages", "Treatments", "Doctor profiles", "Appointment form"],
  proNotes: ["Manage doctors", "Edit treatments", "Appointment inbox", "Testimonials"],
  admin: {
    metrics: [
      { label: "Appointments today", value: "14", note: "3 slots free" },
      { label: "New requests", value: "4", note: "Unconfirmed" },
      { label: "Treatments live", value: "5", note: "All priced" },
      { label: "Doctors", value: "3", note: "1 on leave" },
    ],
    modules: [
      customModule("doctors", "Doctors", ["Name", "Qualification", "Status"], doctors, "Add doctor"),
      serviceModule("Treatments", services, "Add treatment"),
      inquiryModule("Appointments", inquiries, "Export requests"),
      customModule(
        "clinic",
        "Clinic information",
        ["Field", "Value"],
        [
          ["Phone", "+91 90000 00004"],
          ["Address", "100 Feet Road, Indiranagar"],
          ["Hours", "Mon – Sat, 9:00 AM – 8:00 PM"],
          ["Emergency line", "Enabled"],
        ],
        "Edit details",
      ),
      testimonialModule("Patient reviews", [
        { name: "Kavita Reddy", meta: "Family patient" },
        { name: "Arvind Nair", meta: "Root canal patient" },
      ]),
    ],
    inquiries,
  },
};
