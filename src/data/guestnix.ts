/**
 * Guestnix case-study content. Facts are taken from the guestnix-os and guestnix-landing repositories
 * (README, PROGRESS.md build log, docs/plan, security audits, content/agents.ts) as of 2 Dec 2026.
 * Images are copied from guestnix-landing/public and guestnix-os/docs/mockups (read-only sources).
 */

const IMG = "/images/guestnix";

export const GX = {
  period: "Sep 2026 – present",
  liveUrl: "https://guestnix.com",
  liveDisplay: "guestnix.com",
  lead: "A property management system run by eight AI specialists. The agents do the daily work; the manager decides what matters.",
  meta: [
    {
      label: "My role",
      value: "Creator and product lead: specs, design direction, every ship-or-cut decision",
    },
    {
      label: "How it was built",
      value: "AI coding agents (Claude Code, Codex) working from 24 written specs I authored",
    },
    {
      label: "Stack",
      value: "Next.js, Supabase, an always-on agent worker, Channex for Airbnb, Booking.com, Vrbo and Expedia",
    },
    { label: "Status", value: "Running on staging since 1 Nov 2026 · product site live" },
  ],
  stats: [
    { value: "8", label: "AI specialists, each with its own area" },
    { value: "24", label: "Written specs before and during the build" },
    { value: "1,100+", label: "Automated tests in 160 test files" },
    { value: "78+", label: "Agent evaluation cases" },
    { value: "2", label: "Security audits before launch" },
    { value: "261", label: "Commits in eight weeks" },
  ],
  images: {
    cover: "/images/covers/guestnix.webp",
    crewLine: `${IMG}/crew-line.webp`,
    hostMorning: `${IMG}/host-morning.jpg`,
    hostApproving: `${IMG}/host-approving.jpg`,
    markWhite: `${IMG}/mark-white.svg`,
    cardReservation: `${IMG}/app/card-14.png`,
    cardVendor: `${IMG}/app/card-20.png`,
    cardSentence: `${IMG}/app/card-17.png`,
    cardQuestion: `${IMG}/app/card-18.png`,
    cardCorrection: `${IMG}/app/card-13.png`,
  },
};

export type GxAgent = {
  id: string;
  name: string;
  job: string;
  color: string;
  handles: string;
  asksBefore: string;
};

/** From guestnix-landing/src/content/agents.ts (the product's own wording). */
export const GX_AGENTS: GxAgent[] = [
  {
    id: "nova",
    name: "Coordinator",
    job: "Plans and hands out the work",
    color: "#A66BFF",
    handles: "Your requests, the daily plan, and handing each job to the right specialist. Writes the morning brief.",
    asksBefore: "Starting anything that spends money or messages a guest on your behalf.",
  },
  {
    id: "rosie",
    name: "Guest experience",
    job: "Every guest conversation",
    color: "#FF64AD",
    handles: "Every guest message from inquiry to review, in the guest's language, answered from the house guide.",
    asksBefore: "Sending anything that promises money, discounts or exceptions.",
  },
  {
    id: "blu",
    name: "Reservations",
    job: "Bookings and calendar",
    color: "#45A2FF",
    handles: "New bookings from every channel, changes, cancellations, booking requests and calendar health.",
    asksBefore: "Accepting booking requests that break your house rules.",
  },
  {
    id: "ollie",
    name: "Operations",
    job: "Cleaning, turnovers and repairs",
    color: "#FF922B",
    handles: "Turnovers after every checkout, cleaner schedules, issues and repairs at every property.",
    asksBefore: "Booking a paid repair or a new vendor.",
  },
  {
    id: "penny",
    name: "Finance",
    job: "Payments, statements, payouts",
    color: "#FFCA28",
    handles: "Payments, fees, refunds, owner statements and payouts, reconciled against every stay.",
    asksBefore: "Every refund and every payout.",
  },
  {
    id: "sprout",
    name: "Growth",
    job: "Pricing, gap nights and reviews",
    color: "#78E03C",
    handles: "Rates, gap nights, minimum stays and replies to reviews, inside the limits you set.",
    asksBefore: "Changing prices beyond the range you set.",
  },
  {
    id: "bolt",
    name: "Admin",
    job: "Team, roles and settings",
    color: "#2AD6E8",
    handles: "Users, roles, properties and settings. Change the setup by asking instead of hunting through menus.",
    asksBefore: "Inviting people or changing who can see what.",
  },
  {
    id: "studio",
    name: "Studio",
    job: "Portal, listings and brand",
    color: "#FF6A59",
    handles: "The guest portal, listing photos and descriptions, and a consistent brand wherever guests look.",
    asksBefore: "Publishing changes to a live listing or the guest portal.",
  },
];

export const gxAgent = (id: string) => GX_AGENTS.find((a) => a.id === id) as GxAgent;

export const GX_FEATURES = [
  { title: "Guest messaging", text: "One inbox for every channel, answered in the guest's language.", icon: "guest-messaging" },
  { title: "Reservations & calendar", text: "Bookings, changes and blocks across every channel.", icon: "reservations-and-calendar" },
  { title: "Channel manager", text: "Airbnb, Booking.com, Vrbo and Expedia through Channex.", icon: "channel-manager" },
  { title: "Cleaning & tasks", text: "Turnovers scheduled after every checkout, with a cleaner app.", icon: "cleaning-and-tasks" },
  { title: "Owners & payouts", text: "Statements and payouts reconciled against every stay.", icon: "owners-and-payouts" },
  { title: "Reviews", text: "Replies drafted inside the limits you set.", icon: "reviews" },
  { title: "House guide", text: "The knowledge every answer is drawn from.", icon: "knowledge" },
  { title: "Guest portal", text: "A branded stay page for guests, in switchable looks.", icon: "guest-portal" },
].map((f) => ({ ...f, image: `${IMG}/features/${f.icon}.webp` }));

export const GX_RULES = [
  {
    title: "Autonomy is a setting, not a promise",
    text: "For every kind of action, each specialist is set to act alone, ask first, or never. Money always asks first.",
  },
  {
    title: "Limits live in code, not in the prompt",
    text: "Payments, outbound messages and settings changes stop at an approval gate the model cannot talk its way past.",
  },
  {
    title: "A missing value is a blank, never a guess",
    text: "Door codes, prices and dates the agent doesn't know stay visibly empty until a person fills them.",
  },
  {
    title: "Every correction becomes a test",
    text: "When a manager edits or rejects a draft, the change is logged and feeds the evaluation set.",
  },
];

export const GX_BUILD_LOG = [
  { date: "29 Sep", text: "Foundations: repository, safety modules, database security tests and CI on day one." },
  { date: "30 Sep", text: "Durable agent harness: a task picks up where it stopped after a crash." },
  { date: "Oct", text: "Property management core, Channex channel manager, the team thread and three redesign rounds of the agent cards." },
  { date: "1 Nov", text: "Staging live: web app and agent worker, deployed on every merge." },
  { date: "9 & 16 Nov", text: "Two security audits. No way found for one customer to read or change another's data." },
  { date: "25 Nov", text: "Guest portal rebuilt on one shared structure with switchable looks." },
];

export const GX_LESSONS = [
  {
    title: "The card is the product",
    text: "Managers judge an agent by one card. The approval card went through three rounds of redesign before a manager could read it in seconds.",
  },
  {
    title: "Evals before features",
    text: "A saved baseline across 78+ evaluation cases gives every prompt or model change a number to beat.",
  },
  {
    title: "Say what's done, honestly",
    text: "The build log marks a phase done only when its checks passed, and records what could not be verified yet.",
  },
];

/**
 * Dashboard screens rendered from guestnix-os/docs/design-shell/mockups (round 3: built with the app's own
 * components, styles and fonts). Demo data.
 */
export const GX_SCREENS = [
  {
    id: "inbox",
    label: "Inbox",
    title: "Inbox: everything waiting for a person",
    text: "Approvals, questions and messages to send, grouped by home. Each item opens as one card: the draft, what the agent checked, and one row of actions.",
    alt: "Guestnix Inbox with a drafted guest reply waiting for approval",
  },
  {
    id: "autopilot",
    label: "Autopilot",
    title: "Autopilot: the team's day at a glance",
    text: "One lane per agent across the day, what is running now with a Stop button, and what starts next on its own.",
    alt: "Guestnix Autopilot timeline showing each agent's work through the day",
  },
  {
    id: "overview",
    label: "Overview",
    title: "Overview: the month in numbers",
    text: "Revenue, occupancy, nightly rate and arrivals, with the six-month trend and where bookings come from.",
    alt: "Guestnix Overview dashboard with revenue, occupancy and channel mix",
  },
  {
    id: "today",
    label: "Today",
    title: "Today: every home on one board",
    text: "Guests in the house, arrivals and cleans across 24 hours, so a clash is visible before it happens.",
    alt: "Guestnix Today day board with arrivals and cleaning across homes",
  },
  {
    id: "homes",
    label: "Homes",
    title: "Homes: the portfolio",
    text: "Every property with its status, occupancy, owner and open tasks.",
    alt: "Guestnix Homes grid of properties with occupancy",
  },
  {
    id: "reservation",
    label: "Reservation",
    title: "Reservation: one stay, all of it",
    text: "Guest, dates, price breakdown, payments and the full conversation history on one page.",
    alt: "Guestnix reservation detail with price breakdown and history",
  },
  {
    id: "tasks",
    label: "Tasks",
    title: "Tasks: turnovers and repairs",
    text: "Cleaning, maintenance and inspections moving from open to done, assigned to cleaners and vendors.",
    alt: "Guestnix task board for turnovers and repairs",
  },
  {
    id: "knowledge",
    label: "Knowledge",
    title: "Knowledge: what the agents answer from",
    text: "House rules, check-in steps, Wi-Fi and local tips that every guest reply is drawn from.",
    alt: "Guestnix knowledge library of house guide entries",
  },
].map((x) => ({ ...x, image: `${IMG}/screens/${x.id}.webp` }));

/** The screens in reading order, grouped by what the manager is doing. */
export const GX_SCREEN_GROUPS = [
  { title: "Working with the AI team", text: "What needs a yes, and what the agents are doing right now.", screens: ["inbox", "autopilot"] },
  { title: "Running the day", text: "Homes, stays and cleaning jobs, from the full board down to one reservation.", screens: ["today", "tasks", "homes", "reservation"] },
  { title: "Seeing the whole business", text: "How the month is going, and what the team knows about each home.", screens: ["overview", "knowledge"] },
].map((g) => ({ ...g, screens: g.screens.map((id) => GX_SCREENS.find((s) => s.id === id)!) }));
