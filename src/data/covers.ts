/** Project covers. Text and layout are live UI (ProjectCover.tsx); only the screenshots are images. */
export type Cover = {
  /** Logo shown above the headline; falls back to the project name. */
  logo?: string;
  name: string;
  /** "\n" marks the line breaks used on wide covers. */
  headline: string;
  sub: string;
  alt: string;
  /** One screenshot, or several phone screens for the "phones" layout. */
  shots: string[];
  /**
   * bleed: runs off the right and bottom edges. wide: runs off the right edge only.
   * small: inset, for low-resolution screenshots that would blur if enlarged.
   */
  layout: "bleed" | "wide" | "small" | "phones";
  /** object-position, when the left edge is not the best part to keep. */
  focus?: string;
  /** Cut-out strip sitting on the top edge of the screenshot. */
  topper?: string;
};

export const COVERS = {
  guestnix: {
    logo: "/images/guestnix/mark-white.svg",
    name: "Guestnix",
    headline: "Eight AI agents.\nOne human\napproval gate.",
    sub: "AI operations for\nshort-term rentals",
    alt: "Guestnix Inbox with a drafted guest reply waiting for approval",
    shots: ["/images/guestnix/screens/inbox.webp"],
    layout: "bleed",
    topper: "/images/guestnix/crew-line.webp",
  },
  musawwir: {
    logo: "/images/musawwir/mark.svg",
    name: "Musawwir AI",
    headline: "One sentence\nin. An Arabic\npost out.",
    sub: "AI design studio for\nArabic social posts",
    alt: "Musawwir homepage with example Arabic posts",
    shots: ["/images/musawwir/landing.jpg"],
    layout: "bleed",
    focus: "20% top",
  },
  xitplan: {
    name: "XitPlan",
    headline: "Saving,\nwith someone\nkeeping score.",
    sub: "Fintech app, from research\nto Figma prototype",
    alt: "XitPlan home, goals, reward centre and money screens",
    shots: [26, 28, 30, 32].map((n) => `/images/xitplan/screens/${n}.webp`),
    layout: "phones",
  },
  locart: {
    name: "LocArt Stylist",
    headline: "Book a loc\nappointment,\nnot a puzzle.",
    sub: "Salon booking, classes and\nrewards in one mobile app",
    alt: "LocArt Stylist home, service selection, booking confirmation and team calendar screens",
    shots: [4, 12, 18, 36].map((n) => `/images/locart/phone/${n}.webp`),
    layout: "phones",
  },
  gameplan: {
    name: "Gameplan",
    headline: "Production\nplanning,\ngamified.",
    sub: "UI, icon and presentation\ndesign for manufacturers",
    alt: "Gameplan 3D factory floor planner",
    shots: ["/images/gameplan/screen-1.webp"],
    layout: "wide",
  },
  "schedule-us": {
    name: "Schedule Us",
    headline: "Find a time\nthat works for\neveryone.",
    sub: "Group scheduling\nfor mobile and web",
    alt: "Schedule Us mobile screens",
    shots: ["/images/schedule-us/featured.webp"],
    layout: "bleed",
  },
  innervrse: {
    name: "InnerVRse",
    headline: "A calm place,\nright in the\nbrowser.",
    sub: "A browser-based VR\nrelaxation experience",
    alt: "InnerVRse scene picker in virtual reality",
    shots: ["/images/innervrse/ui.webp"],
    layout: "wide",
  },
  identity: {
    name: "Identity Systems",
    headline: "55+ brand\nmarks and\nidentities.",
    sub: "Logos and visual identities\nfor clients worldwide",
    alt: "Business cards showing a selection of logos",
    shots: ["/images/identity/collage.webp"],
    layout: "bleed",
  },
  "noah-portal": {
    name: "NOAH Portal",
    headline: "Inventory and\nspend, in\none view.",
    sub: "Procurement and inventory\nweb app",
    alt: "NOAH Portal item table and spend chart",
    shots: ["/images/noah-portal.jpg"],
    layout: "small",
  },
  "gas-detection": {
    name: "Gas Detection HMI",
    headline: "Sensor status\nyou can read\nat a glance.",
    sub: "Touch interface for an\nindustrial gas-detection system",
    alt: "Gas detection touch screen with colour-coded sensor states",
    shots: ["/images/gas-detector.jpg"],
    layout: "small",
  },
  tff: {
    name: "Technology for the Future",
    headline: "Students and\nsponsors,\none portal.",
    sub: "Accessible web portal with\na gamified milestone system",
    alt: "Technology for the Future achievement screen",
    shots: ["/images/tff-screen.jpg"],
    layout: "small",
  },
  "network-qualifications": {
    name: "Network Service Qualifications",
    headline: "Lots of rows,\nstill\nreadable.",
    sub: "Enterprise telecom\ndata-table tool",
    alt: "Service qualifications table with status badges",
    shots: ["/images/service-portal.jpg"],
    layout: "small",
  },
} satisfies Record<string, Cover>;

export type CoverId = keyof typeof COVERS;
