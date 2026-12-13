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
   * cutout: transparent artwork standing on the bottom edge, shown whole.
   * small: inset, for low-resolution screenshots that would blur if enlarged.
   * wall: a wide grid of logo cards with its own spacing, no shadow.
   */
  layout: "bleed" | "wide" | "cutout" | "small" | "phones" | "wall";
  /** object-position, when the left edge is not the best part to keep. */
  focus?: string;
  /** Cut-out strip sitting on the top edge of the screenshot. */
  topper?: string;
  /** Looping clip for the topper strip, on a black background (blended into the cover). topper is its poster. */
  topperVideo?: string;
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
    topper: "/images/guestnix/crew-line-poster.webp",
    topperVideo: "/images/guestnix/crew-line.mp4",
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
    layout: "bleed",
  },
  "schedule-us": {
    name: "Schedule Us",
    headline: "Find a time\nthat works for\neveryone.",
    sub: "Group scheduling\nfor mobile and web",
    alt: "Schedule Us welcome, events dashboard, new event and confirmation screens",
    shots: ["m-home", "m-dashboard", "m-step-1", "m-step-5"].map((n) => `/images/schedule-us/cs/${n}.webp`),
    layout: "phones",
  },
  innervrse: {
    name: "InnerVRse",
    headline: "A calm place,\nright in the\nbrowser.",
    sub: "A browser-based VR\nrelaxation experience",
    alt: "A person in a VR headset using the InnerVRse landscape picker and sound mixer",
    shots: ["/images/innervrse/cover-headset.webp"],
    layout: "cutout",
  },
  identity: {
    name: "Identity Systems",
    headline: "55+ brand\nmarks and\nidentities.",
    sub: "Logos and visual identities\nfor clients worldwide",
    alt: "A wall of client logos, including Aleena, Amal, Hiro, ViperTec and Happy Tummy",
    shots: ["/images/identity/logo-wall.webp"],
    layout: "wall",
  },
  tff: {
    name: "Technology for the Future",
    headline: "Keys that\nopen doors\nto mentors.",
    sub: "Gamified mentoring app,\nmobile and desktop",
    alt: "WUV desktop dashboard with dream cards, hero army and share-to-earn panel",
    shots: ["/images/tff/dashboard.webp"],
    layout: "bleed",
  },
} satisfies Record<string, Cover>;

export type CoverId = keyof typeof COVERS;
