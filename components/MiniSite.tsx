import Image from "next/image";

export type MiniPreset =
  | "interior"
  | "makeup"
  | "realestate"
  | "dental"
  | "wedding"
  | "photographer"
  | "coaching"
  | "hotel"
  | "jewellery"
  | "store";

type MiniConfig = {
  brand: string;
  nav: string[];
  kicker: string;
  headline: string;
  sub: string;
  cta: string;
  image: string;
  bg: string;
  surface: string;
  ink: string;
  accent: string;
  accentInk: string;
  displayFont: string;
  layout: "editorial" | "immersive" | "clean" | "luxury" | "store" | "corporate";
  radius: string;
  priceTag?: string;
};

const presets: Record<MiniPreset, MiniConfig> = {
  interior: {
    brand: "AURELIA",
    nav: ["Studio", "Projects", "Journal", "Contact"],
    kicker: "Interior Architecture",
    headline: "Spaces that feel quietly yours.",
    sub: "Residential and boutique interiors across Mumbai.",
    cta: "View projects",
    image: "/demos/interior.jpg",
    bg: "#f4f1ea",
    surface: "#ece7dc",
    ink: "#2c2a24",
    accent: "#8c7351",
    accentInk: "#ffffff",
    displayFont: '"Cormorant Garamond", serif',
    layout: "editorial",
    radius: "2px",
  },
  makeup: {
    brand: "MEHER BEAUTY",
    nav: ["Work", "Services", "Bridal", "Book"],
    kicker: "Bridal & Editorial Makeup",
    headline: "Your glow, perfected.",
    sub: "Soft, skin-first makeup for the biggest days.",
    cta: "Book a date",
    image: "/demos/makeup.jpg",
    bg: "#fbf5f3",
    surface: "#f3e3e0",
    ink: "#3a2724",
    accent: "#b5776a",
    accentInk: "#ffffff",
    displayFont: '"Playfair Display", serif',
    layout: "luxury",
    radius: "18px",
    priceTag: "Bridal from ₹18,000",
  },
  realestate: {
    brand: "NORTH & KEY",
    nav: ["Buy", "Rent", "Projects", "About"],
    kicker: "Property Consultants",
    headline: "Find the address that fits.",
    sub: "Curated homes and projects in Pune & Bengaluru.",
    cta: "Browse listings",
    image: "/demos/realestate.jpg",
    bg: "#f2f4f2",
    surface: "#e3e9e4",
    ink: "#14201c",
    accent: "#0f5c46",
    accentInk: "#ffffff",
    displayFont: '"Sora", sans-serif',
    layout: "corporate",
    radius: "4px",
  },
  dental: {
    brand: "Smilewise",
    nav: ["Treatments", "Doctors", "Gallery", "Book"],
    kicker: "Dental Care Clinic",
    headline: "Careful dentistry, calm visits.",
    sub: "Implants, aligners and family dental care.",
    cta: "Book appointment",
    image: "/demos/dental.jpg",
    bg: "#f7fafd",
    surface: "#e8f1fa",
    ink: "#122a3e",
    accent: "#1c6fb8",
    accentInk: "#ffffff",
    displayFont: '"Plus Jakarta Sans", sans-serif',
    layout: "clean",
    radius: "14px",
  },
  wedding: {
    brand: "MERAKI EVENTS",
    nav: ["Weddings", "Packages", "Gallery", "Contact"],
    kicker: "Wedding Planning Studio",
    headline: "Celebrations, thoughtfully made.",
    sub: "Three-day weddings, planned with calm precision.",
    cta: "Plan with us",
    image: "/demos/wedding.jpg",
    bg: "#fbf8f3",
    surface: "#f0e6d8",
    ink: "#332b23",
    accent: "#9a7b4f",
    accentInk: "#ffffff",
    displayFont: '"Cormorant Garamond", serif',
    layout: "immersive",
    radius: "3px",
  },
  photographer: {
    brand: "AANAND R.",
    nav: ["Weddings", "Editorial", "Stories", "About"],
    kicker: "Wedding Photography",
    headline: "The day, as it actually felt.",
    sub: "Documentary wedding photography in natural light.",
    cta: "View galleries",
    image: "/demos/photographer.jpg",
    bg: "#faf9f6",
    surface: "#efece4",
    ink: "#1d1c1a",
    accent: "#1d1c1a",
    accentInk: "#ffffff",
    displayFont: '"Marcellus", serif',
    layout: "editorial",
    radius: "0px",
  },
  coaching: {
    brand: "Northstar Academy",
    nav: ["Courses", "Faculty", "Results", "Admissions"],
    kicker: "Class 9—12 · NEET · JEE",
    headline: "Small batches. Serious results.",
    sub: "Concept-first coaching with weekly assessments.",
    cta: "Apply now",
    image: "/demos/coaching.jpg",
    bg: "#f5f7ff",
    surface: "#e7ebfa",
    ink: "#131b3a",
    accent: "#e8542f",
    accentInk: "#ffffff",
    displayFont: '"Outfit", sans-serif',
    layout: "clean",
    radius: "10px",
  },
  hotel: {
    brand: "KAHANI",
    nav: ["Stay", "Rooms", "Experiences", "Book"],
    kicker: "Boutique Homestay · Goa",
    headline: "A slower kind of holiday.",
    sub: "Six rooms, a courtyard pool and home-cooked meals.",
    cta: "Check availability",
    image: "/demos/hotel.jpg",
    bg: "#f6f4ee",
    surface: "#e8e3d6",
    ink: "#22271f",
    accent: "#5c7150",
    accentInk: "#ffffff",
    displayFont: '"Fraunces", serif',
    layout: "immersive",
    radius: "4px",
  },
  jewellery: {
    brand: "RATNA",
    nav: ["Collections", "Bridal", "Atelier", "Visit"],
    kicker: "Jewellery Atelier · Jaipur",
    headline: "Heirlooms, made today.",
    sub: "Hand-finished gold and uncut diamonds.",
    cta: "Explore collections",
    image: "/demos/jewellery.jpg",
    bg: "#fbf8f2",
    surface: "#f0e7d8",
    ink: "#2a231b",
    accent: "#94703a",
    accentInk: "#ffffff",
    displayFont: '"Jost", sans-serif',
    layout: "luxury",
    radius: "0px",
  },
  store: {
    brand: "KORA GOODS",
    nav: ["Shop", "New in", "Bags", "Journal"],
    kicker: "Everyday carry, made in India",
    headline: "Carry better. Carry less.",
    sub: "Full-grain leather bags, free shipping over ₹2,499.",
    cta: "Shop the collection",
    image: "/demos/store.jpg",
    bg: "#f5f2ec",
    surface: "#e9e2d5",
    ink: "#1f1b17",
    accent: "#b4552d",
    accentInk: "#ffffff",
    displayFont: '"Inter", sans-serif',
    layout: "store",
    radius: "6px",
  },
};

export default function MiniSite({
  preset,
  className = "",
  priority = false,
}: {
  preset: MiniPreset;
  className?: string;
  priority?: boolean;
}) {
  const c = presets[preset];
  const isImmersive = c.layout === "immersive";
  const isLuxury = c.layout === "luxury";
  const isEditorial = c.layout === "editorial";
  const isStore = c.layout === "store";
  const isCorporate = c.layout === "corporate";

  return (
    <div
      className={`overflow-hidden ${className}`}
      style={{
        position: "relative",
        background: c.bg,
        color: c.ink,
        borderRadius: "10px",
        boxShadow: "0 24px 60px -30px rgba(3, 8, 20, 0.55)",
      }}
    >
      {/* browser chrome */}
      <div
        className="flex items-center gap-2 border-b px-3 py-[7px]"
        style={{ background: "#0b1220", borderColor: "rgba(255,255,255,0.08)" }}
      >
        <span className="flex gap-[3px]">
          <span className="h-[4px] w-[4px] rounded-full bg-[#ff5f57]" />
          <span className="h-[4px] w-[4px] rounded-full bg-[#febc2e]" />
          <span className="h-[4px] w-[4px] rounded-full bg-[#28c840]" />
        </span>
        <span
          className="ml-1 flex-1 truncate rounded-full px-2 py-[2px] text-[4.5px] tracking-wide"
          style={{ background: "rgba(255,255,255,0.09)", color: "rgba(255,255,255,0.6)" }}
        >
          {c.brand.toLowerCase().replace(/[^a-z]/g, "")}.in
        </span>
      </div>

      {/* site nav */}
      <div
        className="flex items-center justify-between px-3 py-2"
        style={{
          background: isImmersive ? "rgba(10, 13, 18, 0.62)" : c.bg,
          borderBottom: `1px solid ${isImmersive ? "rgba(255,255,255,0.14)" : c.surface}`,
          color: isImmersive ? "#fff" : c.ink,
        }}
      >
        <span
          className="text-[7px] leading-none"
          style={{
            fontFamily: c.displayFont,
            letterSpacing: isLuxury || isEditorial ? "0.14em" : "-0.02em",
            fontWeight: isLuxury || isEditorial ? 500 : 700,
          }}
        >
          {c.brand}
        </span>
        <div className="flex items-center gap-[7px]">
          {c.nav.slice(0, 3).map((item) => (
            <span
              key={item}
              className="text-[4.5px]"
              style={{ opacity: isImmersive ? 0.85 : 0.65 }}
            >
              {item}
            </span>
          ))}
          <span
            className="rounded-full px-[6px] py-[3px] text-[4.5px] font-semibold"
            style={{ background: c.accent, color: c.accentInk }}
          >
            Enquire
          </span>
        </div>
      </div>

      {/* hero */}
      <div className="relative" style={{ minHeight: "104px" }}>
        {isImmersive ? (
          <>
            <div className="absolute inset-0">
              <Image
                src={c.image}
                alt=""
                width={640}
                height={420}
                sizes="(max-width: 768px) 45vw, 320px"
                className="h-full w-full object-cover"
                priority={priority}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-black/35" />
            </div>
            <div className="relative flex h-[104px] flex-col items-center justify-center px-4 text-center text-white">
              <span className="text-[4px] uppercase tracking-[0.3em] opacity-80">
                {c.kicker}
              </span>
              <p
                className="mt-1 text-[11px] leading-[1.05]"
                style={{ fontFamily: c.displayFont }}
              >
                {c.headline}
              </p>
              <span className="mt-1.5 border-b border-white/60 pb-[1px] text-[4.5px]">
                {c.cta}
              </span>
            </div>
          </>
        ) : isLuxury ? (
          <div className="relative px-3 pt-2">
            <div className="absolute inset-x-0 top-0 h-[46px]" style={{ background: c.surface }} />
            <div className="relative flex items-start gap-2">
              <div className="flex-1 pt-2">
                <span className="text-[4px] uppercase tracking-[0.24em]" style={{ opacity: 0.6 }}>
                  {c.kicker}
                </span>
                <p
                  className="mt-[3px] text-[11px] leading-[1.05]"
                  style={{ fontFamily: c.displayFont }}
                >
                  {c.headline}
                </p>
                <p className="mt-1 max-w-[95px] text-[4.5px] leading-[1.5]" style={{ opacity: 0.6 }}>
                  {c.sub}
                </p>
                <span
                  className="mt-2 inline-block rounded-full px-2 py-[3px] text-[4.5px] font-semibold"
                  style={{ background: c.accent, color: c.accentInk }}
                >
                  {c.cta}
                </span>
              </div>
              <div
                className="h-[74px] w-[46%] overflow-hidden"
                style={{ borderRadius: `${c.radius} ${c.radius} 0 0` }}
              >
                <Image
                  src={c.image}
                  alt=""
                  width={220}
                  height={300}
                  sizes="180px"
                  className="h-full w-full object-cover"
                  priority={priority}
                />
              </div>
            </div>
          </div>
        ) : isStore ? (
          <div className="px-3 pt-2">
            <div
              className="grid grid-cols-[1.1fr_0.9fr] gap-2 overflow-hidden p-2"
              style={{ background: c.surface, borderRadius: c.radius }}
            >
              <div className="flex flex-col justify-center">
                <span className="text-[4px] font-semibold uppercase tracking-[0.2em]" style={{ color: c.accent }}>
                  {c.kicker}
                </span>
                <p className="mt-1 text-[10px] font-semibold leading-[1.05]">{c.headline}</p>
                <p className="mt-1 text-[4.5px] leading-[1.4]" style={{ opacity: 0.6 }}>
                  {c.sub}
                </p>
                <span
                  className="mt-1.5 inline-flex w-fit items-center gap-1 rounded-[3px] px-2 py-[3px] text-[4.5px] font-semibold"
                  style={{ background: c.ink, color: "#fff" }}
                >
                  {c.cta} →
                </span>
              </div>
              <div className="h-[62px] overflow-hidden rounded-[3px] bg-white">
                <Image
                  src={c.image}
                  alt=""
                  width={200}
                  height={200}
                  sizes="160px"
                  className="h-full w-full object-cover"
                  priority={priority}
                />
              </div>
            </div>
            <div className="mt-1.5 grid grid-cols-3 gap-1.5">
              {["Totes", "Slings", "Wallets"].map((label, i) => (
                <div key={label} className="rounded-[3px] bg-white p-1">
                  <div className="h-[26px] rounded-[2px]" style={{ background: c.surface }} />
                  <p className="mt-1 text-[4px] font-medium">{label}</p>
                  <p className="text-[4px]" style={{ opacity: 0.55 }}>
                    ₹{1 + i},4{i}99
                  </p>
                </div>
              ))}
            </div>
          </div>
        ) : isCorporate ? (
          <div className="relative flex gap-2 px-3 pb-2 pt-2">
            <div className="w-[52%]">
              <span className="text-[4px] uppercase tracking-[0.2em]" style={{ color: c.accent }}>
                {c.kicker}
              </span>
              <p
                className="mt-1 text-[10px] leading-[1.1] tracking-[-0.02em]"
                style={{ fontFamily: c.displayFont }}
              >
                {c.headline}
              </p>
              <p className="mt-1 text-[4.5px] leading-[1.5]" style={{ opacity: 0.6 }}>
                {c.sub}
              </p>
              <div className="mt-1.5 flex items-center gap-1">
                <span
                  className="rounded-[2px] px-2 py-[3px] text-[4.5px] font-semibold"
                  style={{ background: c.accent, color: c.accentInk }}
                >
                  {c.cta}
                </span>
                <span className="text-[4px]" style={{ opacity: 0.5 }}>
                  Talk to us
                </span>
              </div>
            </div>
            <div className="relative h-[82px] w-[48%] overflow-hidden rounded-[3px]">
              <Image
                src={c.image}
                alt=""
                width={320}
                height={240}
                sizes="180px"
                className="h-full w-full object-cover"
                priority={priority}
              />
              <span className="absolute bottom-1 left-1 rounded-[2px] bg-white/95 px-1.5 py-[2px] text-[4px] font-semibold" style={{ color: c.ink }}>
                3 BHK · ₹1.4 Cr
              </span>
            </div>
          </div>
        ) : isEditorial ? (
          <div className="flex gap-2 px-3 pb-2 pt-2">
            <div className="flex w-[54%] flex-col justify-center">
              <span className="text-[4px] uppercase tracking-[0.26em]" style={{ opacity: 0.5 }}>
                {c.kicker}
              </span>
              <p
                className="mt-[3px] text-[11px] leading-[1.02]"
                style={{ fontFamily: c.displayFont, letterSpacing: "-0.01em" }}
              >
                {c.headline}
              </p>
              <span
                className="mt-2 w-fit border-b pb-[1px] text-[4.5px] font-medium"
                style={{ borderColor: c.accent }}
              >
                {c.cta}
              </span>
            </div>
            <div className="relative h-[86px] w-[46%] overflow-hidden">
              <Image
                src={c.image}
                alt=""
                width={320}
                height={420}
                sizes="180px"
                className="h-full w-full object-cover"
                priority={priority}
              />
            </div>
          </div>
        ) : (
          <div className="px-3 pt-2">
            <div className="flex items-center gap-2">
              <div className="flex-1">
                <span className="text-[4px] font-semibold uppercase tracking-[0.2em]" style={{ color: c.accent }}>
                  {c.kicker}
                </span>
                <p className="mt-[3px] text-[10px] font-semibold leading-[1.1]">{c.headline}</p>
                <p className="mt-1 text-[4.5px] leading-[1.4]" style={{ opacity: 0.6 }}>
                  {c.sub}
                </p>
                <div className="mt-1.5 flex gap-1">
                  <span
                    className="rounded-[3px] px-2 py-[3px] text-[4.5px] font-semibold"
                    style={{ background: c.accent, color: c.accentInk }}
                  >
                    {c.cta}
                  </span>
                  <span
                    className="rounded-[3px] border px-2 py-[3px] text-[4.5px] font-medium"
                    style={{ borderColor: c.surface }}
                  >
                    Call us
                  </span>
                </div>
              </div>
              <div className="h-[70px] w-[42%] overflow-hidden" style={{ borderRadius: c.radius }}>
                <Image
                  src={c.image}
                  alt=""
                  width={220}
                  height={220}
                  sizes="160px"
                  className="h-full w-full object-cover"
                  priority={priority}
                />
              </div>
            </div>
          </div>
        )}

        {/* little content strip */}
        <div className="grid grid-cols-3 gap-1.5 px-3 pb-3 pt-1">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="flex flex-col gap-1"
              style={{ opacity: i === 2 && isCorporate ? 0.45 : 1 }}
            >
              <div
                className="h-[18px] w-full"
                style={{
                  background: i === 0 ? c.accent : c.surface,
                  opacity: i === 0 ? 0.85 : 1,
                  borderRadius: "2px",
                }}
              />
              <div className="h-[2px] w-[80%] rounded-full" style={{ background: c.ink, opacity: 0.18 }} />
              <div className="h-[2px] w-[55%] rounded-full" style={{ background: c.ink, opacity: 0.1 }} />
            </div>
          ))}
        </div>

        {c.priceTag ? (
          <span
            className="absolute bottom-2 right-2 rounded-full px-2 py-[3px] text-[4.5px] font-semibold shadow"
            style={{ background: "#fff", color: c.ink }}
          >
            {c.priceTag}
          </span>
        ) : null}
      </div>
    </div>
  );
}
