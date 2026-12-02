export type Tier = "basic" | "pro";

export type HeroVariant =
  | "editorial"
  | "beauty"
  | "corporate"
  | "clinical"
  | "romantic"
  | "photo"
  | "campus"
  | "resort"
  | "boutique";

export type DemoTheme = {
  bg: string;
  surface: string;
  surfaceAlt: string;
  ink: string;
  muted: string;
  line: string;
  accent: string;
  accentInk: string;
  display: string;
  body: string;
  radius: string;
  navUpper?: boolean;
};

export type GalleryItem = {
  src: string;
  title: string;
  meta: string;
  tall?: boolean;
};

export type ServiceItem = {
  name: string;
  description: string;
  price?: string;
};

export type PageDef = { slug: string; label: string };

export type AdminModule = {
  key: string;
  label: string;
  columns: string[];
  rows: string[][];
  primaryAction: string;
};

export type SampleInquiry = {
  name: string;
  contact: string;
  requirement: string;
  status: string;
  date: string;
};

export type Industry = {
  slug: string;
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  cardPoints: string[];
  brand: string;
  brandNote: string;
  theme: DemoTheme;
  heroVariant: HeroVariant;
  hero: {
    eyebrow: string;
    title: string;
    accent: string;
    sub: string;
    cta: string;
    ctaAlt: string;
    image: string;
    imageAlt: string;
    stats: { value: string; label: string }[];
  };
  about: {
    title: string;
    paragraphs: string[];
    points: { title: string; text: string }[];
    image: string;
  };
  services: ServiceItem[];
  gallery: GalleryItem[];
  pages: PageDef[];
  process?: { title: string; steps: { title: string; text: string }[] };
  testimonials: { quote: string; name: string; meta: string }[];
  contact: { phone: string; email: string; address: string; hours: string };
  basicNotes: string[];
  proNotes: string[];
  admin: {
    metrics: { label: string; value: string; note: string }[];
    modules: AdminModule[];
    inquiries: SampleInquiry[];
  };
};
