export type PortfolioNote = {
  forWhom: string;
  brief: string;
};

/**
 * Why each design exists. Written as the client brief it answers, so a visitor
 * sees their own problem described back to them instead of a feature list.
 */
export const portfolioNotes: Record<string, PortfolioNote> = {
  "interior-designers": {
    forWhom: "For interior studios whose work is far better than their website.",
    brief:
      "Most interior websites are a photo grid and a phone number. A homeowner cannot tell what the studio is like to work with, so they message four of them and pick whoever replies first. This one opens with a finished room, the studio's own words and a site-visit request — and every project carries the size, area and budget band people always ask about on the call.",
  },
  "makeup-artists": {
    forWhom: "For bridal artists whose bookings arrive as Instagram screenshots.",
    brief:
      "A bride books six to eight months ahead and wants to see faces that look like hers, not a stock beauty shot. The gallery is grouped by wedding instead of by product, bridal packages say what is included, and the enquiry asks for the date first because that is the only answer that decides everything else.",
  },
  "real-estate": {
    forWhom: "For brokers and builders competing with portals they cannot outspend.",
    brief:
      "Buyers arrive with ten tabs open and no way to compare them. So every listing states carpet area, price band and RERA number up front, and each project page keeps one advisor's number instead of a sales desk. The dashboard lets the team mark a unit sold the same evening it is booked.",
  },
  "dental-clinics": {
    forWhom: "For clinics where the phone rings all day with price questions.",
    brief:
      "Nobody wants to call a dentist to ask what a root canal costs. Each treatment here shows a starting price and how long the appointment takes, doctor profiles sit beside the booking form, and the form asks for a preferred slot instead of telling people to ring back.",
  },
  "wedding-planners": {
    forWhom: "For planners whose quotes get compared against a one-page PDF.",
    brief:
      "Families want to know what a planner actually handles before they share a budget. Every package lists what is included and what is not, the portfolio is organised by wedding rather than by decor mood, and the enquiry asks for date, city and guest count — the three things that decide whether you can take the project.",
  },
  "wedding-photographers": {
    forWhom: "For photographers who lose work to heavier, louder websites.",
    brief:
      "The photographs are the product, so the site gets out of the way: wide margins, one image per row, and galleries that still open quickly on a phone with two bars of signal. Packages are visible without a 'email for pricing' step, because couples shortlist on price before they ever call.",
  },
  "coaching-institutes": {
    forWhom: "For institutes whose admissions depend on parents trusting the fees page.",
    brief:
      "Parents compare three institutes in one evening. Fees, batch timing, seats left and faculty experience sit on the site in that order, because that is the order the questions come in. The admission form asks for class, board and target exam, so counselling starts already informed.",
  },
  "hotels-resorts": {
    forWhom: "For homestays paying aggregator commission on their own repeat guests.",
    brief:
      "A guest wants to know what the room looks like and what it costs before handing over a card. Rooms are listed one by one with a tariff and what is included, the house says plainly that it is not a resort, and the booking request reaches the family instead of a channel manager.",
  },
  "jewellery-boutiques": {
    forWhom: "For jewellers whose best pieces only exist in a showroom drawer.",
    brief:
      "A bridal customer wants weight, purity and making charges before she visits, because she is comparing four shops on the same afternoon. Each piece shows its price breakdown, commissions are explained step by step, and the appointment button asks for a time slot rather than a general enquiry.",
  },
};
