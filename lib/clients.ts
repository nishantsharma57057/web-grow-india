export type ClientSite = {
  name: string;
  url: string;
  domain: string;
  niche: string;
  location: string;
  summary: string;
  tags: string[];
  image?: string;
};

export const clients: ClientSite[] = [
  {
    name: "Aanch The Fire",
    url: "https://aanchthefire.com/",
    domain: "aanchthefire.com",
    niche: "Restaurant & events",
    location: "Sikandra, Agra",
    summary:
      "A restaurant site people can actually use at the table: the full menu with printed prices, dine-in pre-orders, table requests, and a separate enquiry route for birthdays and ring ceremonies in the party hall.",
    tags: ["Menu & pre-order", "Table requests", "Party hall enquiries"],
    image: "/clients/aanch.jpg",
  },
  {
    name: "AMC Infotech Solution",
    url: "https://amcinfotech.com/",
    domain: "amcinfotech.com",
    niche: "Laptop buy · sell · exchange",
    location: "Sanjay Place, Agra",
    summary:
      "A live second-hand laptop inventory with Mac and Windows filters, a condition guide that answers the awkward questions before the visit, and a sell-your-laptop flow for people upgrading.",
    tags: ["Live inventory", "Condition guide", "Sell / exchange"],
    image: "/clients/amc.jpg",
  },
  {
    name: "ATC Groups",
    url: "http://atcgroups.in/",
    domain: "atcgroups.in",
    niche: "Electric vehicles",
    location: "Bodla, Agra",
    summary:
      "Kinetic Green's electric range laid out properly — passenger and cargo three-wheelers, scooters and buggies with their own pages, plus a dealership enquiry form for a growing dealer network.",
    tags: ["Vehicle pages", "Dealership enquiry", "Dealer network"],
  },
  {
    name: "Brijbhog Misthan Bhandar",
    url: "https://brijbhogmisthanbhandarnrestaurant.com/",
    domain: "brijbhogmisthanbhandarnrestaurant.com",
    niche: "Mithai, restaurant & catering",
    location: "Sikandra, Agra",
    summary:
      "A sweet counter online. The full mithai menu with each sweet described, wedding gift boxes for shagun and baraat, the dining hall, and catering enquiries that scale from 200 to 2,000 guests.",
    tags: ["Mithai menu", "Wedding boxes", "Catering enquiries"],
    image: "/clients/brijbhog.jpg",
  },
  {
    name: "Kusum Communications",
    url: "https://kusumcommunications.com/",
    domain: "kusumcommunications.com",
    niche: "Video production studio",
    location: "Mumbai · Delhi · Hyderabad",
    summary:
      "Nine production services, a project showcase, the founder's story and client reviews — put together so it can be sent to a brand before a pitch call instead of after.",
    tags: ["Service pages", "Project showcase", "Studio profile"],
    image: "/clients/kusum.jpg",
  },
  {
    name: "UPSC Pe Charcha",
    url: "https://upscpecharcha.in/",
    domain: "upscpecharcha.in",
    niche: "UPSC preparation & analysis",
    location: "Online",
    summary:
      "A reading-first exam site: articles filed under GS papers and sub-topics, previous-year paper solutions, and a layout built for long-form study notes on a phone at 11 pm.",
    tags: ["Article library", "Topic filing", "Pre 2026 solutions"],
    image: "/clients/upsc.jpg",
  },
  {
    name: "Ohio",
    url: "http://ohio.co.in/",
    domain: "ohio.co.in",
    niche: "Live client website",
    location: "India",
    summary:
      "A live client website designed and built by us. Open it to see the real content structure, navigation and mobile layout being used by the business every day.",
    tags: ["Live website", "Client project"],
  },
];
