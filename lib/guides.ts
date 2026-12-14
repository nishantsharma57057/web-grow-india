export const guides = [
  {
    slug: "schools", name: "Schools", title: "School website design in India",
    intro: "Help parents check admission dates, understand fees and arrange a campus visit. Keep class information and transport details easy to find on a phone.",
    image: "coaching-2", demo: "coaching-institutes", example: "Coaching institute",
    pages: ["School overview", "Classes and curriculum", "Admissions and fees", "Campus and transport", "Contact and visits"],
    question: "How can we reduce repeat admission calls?",
    answer: "Publish class-wise eligibility, the application calendar and a document checklist alongside the fees. Place a campus visit request next to the checklist so parents can choose their next step.",
    admin: "Your admissions team can update deadlines and notices without waiting for a developer. Student logins and school ERP integrations need a separate scope.",
    request: "A parent asks about Class 6, the bus route to their area and a Saturday visit.",
    prepare: "Share your prospectus, current fee schedule, approved campus photos, transport routes and admissions contact."
  },
  {
    slug: "real-estate-agents", name: "Real estate agents", title: "Real estate website design for agents",
    intro: "Show flats, plots and villas with prices, neighbourhoods and photo galleries. Let buyers ask about a specific property and request a site visit.",
    image: "realestate-2", demo: "real-estate", example: "Real estate",
    pages: ["Agency overview", "Featured properties", "Locality guide", "About the agent", "Site visit enquiries"],
    question: "How can I spend less time on unsuitable leads?",
    answer: "Show the asking price, area, property type and locality before the enquiry button. Include the listing reference in the message so you can discuss the right property on the first call.",
    admin: "Add photos, revise prices and mark listings sold. Agree on filters and the number of properties to import before work begins.",
    request: "A buyer wants a 3 BHK in Sikandra, has a ₹75 lakh budget and can visit on Sunday.",
    prepare: "Send current listings with property IDs, locations, prices, dimensions, photos and your preferred visit times."
  },
  {
    slug: "doctors", name: "Doctors and clinics", title: "Website design for doctors and clinics",
    intro: "Help patients find the right doctor, check consultation hours and request an appointment. Put the clinic address, directions and reception number together.",
    image: "dental-2", demo: "dental-clinics", example: "Dental clinic",
    pages: ["Clinic overview", "Doctor profiles", "Services", "Hours and directions", "Appointment requests"],
    question: "Does a website request confirm an appointment?",
    answer: "The standard form sends a request to reception. Your team checks availability and confirms the time. Live calendar booking requires a separate integration.",
    admin: "Reception can update schedules, publish changes to clinic hours and review incoming requests. The enquiry form is for scheduling. It does not need medical histories or reports.",
    request: "A visitor asks whether the clinic has an evening consultation available on Wednesday.",
    prepare: "Provide approved doctor biographies, qualifications, services, consultation timings, location links and reception details."
  },
  {
    slug: "fashion-designers", name: "Fashion designers", title: "Fashion designer and boutique websites",
    intro: "Organise collections by occasion, show fabric and fit details and turn a lookbook into fitting requests. Add online checkout when your products are ready to ship.",
    image: "photographer-2", demo: "jewellery-boutiques", example: "Jewellery boutique",
    pages: ["Designer profile", "Collections", "Custom orders", "Sizing and fittings", "Visit the boutique"],
    question: "Do I need an online store for made-to-order outfits?",
    answer: "A lookbook with design references, price ranges and lead times is usually enough for custom work. A store makes sense when customers can choose a size, pay and receive a ready-to-ship item.",
    admin: "Manage seasonal collections and replace sold designs. For a cart, payments and order management, compare the ₹12,000–₹15,000 e-commerce package.",
    request: "A customer asks about a bridal lehenga from your collection, their wedding month and a first fitting.",
    prepare: "Collect your lookbook photos, design codes, starting prices, production timelines and studio appointment details."
  },
];

export const guidePath = (slug: string) => `/website-design/${slug}`;
