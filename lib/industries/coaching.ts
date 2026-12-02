import { customModule, inquiryModule, serviceModule, testimonialModule } from "./builders";
import type { Industry } from "./types";

const gallery = [
  { src: "/demos/coaching.jpg", title: "Physics lecture theatre", meta: "Batch of 18" },
  { src: "/demos/coaching-2.jpg", title: "Doubt-solving room", meta: "Open till 8 PM" },
  { src: "/demos/coaching.jpg", title: "Weekly test hall", meta: "Every Saturday" },
  { src: "/demos/coaching-2.jpg", title: "Reference library", meta: "1,200 titles" },
];

const services = [
  { name: "Class 9–10 foundation", description: "Concept-first science and maths with weekly parent updates.", price: "₹48,000 / year" },
  { name: "Class 11–12 science", description: "Board syllabus taught alongside competitive foundation.", price: "₹92,000 / year" },
  { name: "NEET programme", description: "Two-year medical entrance preparation with 44 tests per year.", price: "₹1,45,000 / year" },
  { name: "JEE Main + Advanced", description: "Problem-solving intensive with limited batch strength.", price: "₹1,60,000 / year" },
];

const faculty = [
  ["Dr. R. K. Sharma", "Physics · 19 years", "Published"],
  ["Mrs. Anita Joshi", "Chemistry · 14 years", "Published"],
  ["Mr. Sandeep Verma", "Mathematics · 11 years", "Published"],
];

const batches = [
  ["NEET 2027 · Morning", "8:00 – 11:30 AM", "4 seats left"],
  ["JEE 2027 · Evening", "4:00 – 7:30 PM", "Waitlist"],
  ["Class 10 Foundation", "Sat – Sun, 9:00 AM", "Open"],
];

const inquiries = [
  { name: "Sunita Agarwal", contact: "+91 98263 31045", requirement: "NEET 2027 admission", status: "New", date: "15 Nov 2026" },
  { name: "Rajesh Patil", contact: "+91 98932 22471", requirement: "Class 10 foundation", status: "New", date: "12 Nov 2026" },
  { name: "Neha Jain", contact: "+91 99771 65038", requirement: "JEE evening batch", status: "Contacted", date: "10 Nov 2026" },
  { name: "Manish Tiwari", contact: "+91 98260 18394", requirement: "Scholarship test details", status: "Closed", date: "02 Nov 2026" },
];

export const coaching: Industry = {
  slug: "coaching-institutes",
  name: "Coaching Institutes & Educational Centres",
  shortName: "Coaching",
  tagline: "Clear information hierarchy with admissions as the loudest CTA.",
  description:
    "Course details, faculty credibility and batch availability presented so parents can decide quickly — with admission inquiries routed into a dashboard.",
  cardPoints: ["Courses & fees", "Faculty", "Admission enquiries"],
  brand: "Northstar Academy",
  brandNote: "Class 9–12 · NEET · JEE · Indore",
  heroVariant: "campus",
  theme: {
    bg: "#f5f7ff",
    surface: "#e8ecfb",
    surfaceAlt: "#dae2fa",
    ink: "#121a38",
    muted: "#5b6484",
    line: "rgba(18,26,56,0.1)",
    accent: "#e8542f",
    accentInk: "#ffffff",
    display: '"Outfit", sans-serif',
    body: '"Inter", sans-serif',
    radius: "10px",
  },
  hero: {
    eyebrow: "Indore · Since 2014",
    title: "Small batches. Clear thinking. Real results.",
    accent: "Real results.",
    sub: "Concept-first coaching for Class 9–12, NEET and JEE — with weekly assessments, doubt sessions and a mentor for every student.",
    cta: "Apply for admission",
    ctaAlt: "See courses & fees",
    image: "/demos/coaching.jpg",
    imageAlt: "Students in a bright modern classroom during a lecture",
    stats: [
      { value: "1:18", label: "Mentor to student" },
      { value: "12", label: "Years teaching" },
      { value: "44", label: "Tests per year" },
    ],
  },
  about: {
    title: "Teaching that explains the why.",
    paragraphs: [
      "Northstar was founded by three teachers who were tired of 120-student halls. Every batch is capped at eighteen students, and every student gets a mentor who reviews their test performance each month.",
      "We publish our test schedule, batch strength and fee structure openly — including what we do not promise.",
    ],
    points: [
      { title: "Capped batches", text: "Eighteen students, no exceptions, no filmed overflow rooms." },
      { title: "Weekly assessment", text: "Tests returned with a written analysis, not just a rank." },
      { title: "Parent updates", text: "A monthly call with the mentor, scheduled in advance." },
    ],
    image: "/demos/coaching-2.jpg",
  },
  services,
  gallery,
  pages: [
    { slug: "", label: "Home" },
    { slug: "courses", label: "Courses" },
    { slug: "faculty", label: "Faculty" },
    { slug: "about", label: "About" },
    { slug: "contact", label: "Admissions" },
  ],
  process: {
    title: "Admission process",
    steps: [
      { title: "Enquiry", text: "Share the student's class, board and target exam." },
      { title: "Diagnostic", text: "A free 45-minute test to place the student correctly." },
      { title: "Counselling", text: "A batch recommendation, fee plan and start date." },
    ],
  },
  testimonials: [
    {
      quote:
        "The batch was small enough that my son could not hide at the back. His physics went from 42 to 88 in one year.",
      name: "Sunita Agarwal",
      meta: "Parent, NEET 2026",
    },
    {
      quote:
        "The weekly test analysis told me exactly which chapters to redo. Nobody had done that before.",
      name: "Aryan Mehta",
      meta: "JEE 2025 student",
    },
  ],
  contact: {
    phone: "+91 90000 00007",
    email: "admissions@northstar.example",
    address: "Vijay Nagar, Indore 452010",
    hours: "Mon – Sat, 8:00 AM – 8:00 PM",
  },
  basicNotes: ["5 pages", "Courses", "Faculty", "Admission form"],
  proNotes: ["Manage courses", "Faculty profiles", "Batch seats", "Admission inbox"],
  admin: {
    metrics: [
      { label: "Active students", value: "126", note: "7 batches" },
      { label: "New enquiries", value: "4", note: "2 today" },
      { label: "Seats available", value: "9", note: "Across batches" },
      { label: "Courses live", value: "4", note: "Fees updated" },
    ],
    modules: [
      serviceModule("Courses", services, "Add course"),
      customModule("faculty", "Faculty", ["Name", "Subject", "Status"], faculty, "Add faculty"),
      customModule("batches", "Batches", ["Batch", "Timing", "Seats"], batches, "Add batch"),
      inquiryModule("Admission enquiries", inquiries),
      testimonialModule("Results & reviews", [
        { name: "Sunita Agarwal", meta: "Parent, NEET 2026" },
        { name: "Aryan Mehta", meta: "JEE 2025 student" },
      ]),
    ],
    inquiries,
  },
};
