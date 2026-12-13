/**
 * LocArt Stylist case-study content, written from the final design handover (LocArt Submission, 20 Sep 2024).
 * Screens are numbered as in that handover. screens/ holds full-length exports at 2x, phone/ the first
 * screen-height of each with rounded corners, for carousels.
 */

const IMG = "/images/locart";

export const LA = {
  year: "2021–24",
  lead: "A booking app for a loc salon that is also a school, a shop and a members' club: services, classes, merch and rewards behind one home screen, plus a studio side for the team.",
  note: "Designed from scratch for the client. Their software agency built the Android app from these designs. Names, prices and card numbers in the screens are placeholders.",
  meta: [
    { label: "My role", value: "Sole product and UI/UX designer, from scratch" },
    { label: "Scope", value: "Information architecture, flows, client app, studio admin app, visual design, handover" },
    { label: "Platform", value: "Mobile app, Android first" },
    { label: "Delivered", value: "40+ annotated screens, banner set, flow map. Built into an Android app by the client's agency" },
  ],
  hmw: "How might we fit a salon, a loc-science school, a shop and a rewards club into one app, without making it harder to book a chair?",
  problem: [
    "LocArt Hair Studio in Georgia is more than a salon. It teaches loc science, trains new locticians, sells products and merch, and runs a paid rewards club.",
    "Loc appointments are long and often combine several services, need a specific loctician, and some need a consultation first. The app had to make that booking simple while still giving the school, the shop and the club a real place.",
  ],
  pillars: [
    { title: "Studio services", text: "Book salon services and shop merch: the everyday reasons to open the app." },
    { title: "Institute sciences", text: "Loc science and paid training courses, for clients who want to learn and stylists who want to qualify." },
    { title: "Lifestyle spaces", text: "Movement and lifestyle content that keeps the community around the brand between visits." },
  ],
  booking: [
    { title: "Services grouped, priced and timed", text: "Accordion groups like Loc Maintenance and Starter Locs show each service's duration and price up front, so long, combined appointments hold no surprises." },
    { title: "A running total that knows time", text: "A sticky bar counts services, price and total hours as you pick, and a warning appears when a service needs a consultation call first." },
    { title: "Pick a day, a slot and a loctician", text: "A week strip, morning and evening slots, and a loctician filter, with 'any available' for the most choice." },
    { title: "Sign up only when it matters", text: "Guests browse and build a booking first. Account details are asked at checkout, with Google and Facebook as shortcuts." },
    { title: "Rewards at the right moment", text: "Free appointments left are shown at checkout with one-tap redeem, and joining the club is offered right before payment." },
    { title: "Pay now or at the salon", text: "Card or pay on venue, then a confirmation with an appointment ID, add to calendar and directions." },
  ],
  rewards: [
    { value: "$99", text: "a year to join the LocArt Rewards Club, offered on the home banner and at checkout." },
    { value: "4", text: "free appointments for members, counted down and redeemable at checkout." },
    { value: "Points", text: "on every dollar, spent on tiered offers like 10% off LocArt Express or a free guest service." },
  ],
  studio: [
    { title: "One login, two roles", text: "Admins and locticians sign in to the same access area. Each gets a radial menu with only their tools." },
    { title: "Team calendar", text: "A list for one loctician or a side-by-side calendar for the whole team, with unavailable time shaded." },
    { title: "Walk-ins and phone bookings", text: "Staff create a booking for a client in one sheet: customer, time, services and loctician." },
    { title: "Business insights", text: "Revenue this week, appointments today, monthly revenue and cancellations or no-shows at a glance." },
    { title: "Team, clients and stock", text: "Manage locticians and their schedules, client history, and product inventory with reorder." },
  ],
  images: {
    banners: `${IMG}/banners.webp`,
  },
};

export const laScreen = (n: number) => `${IMG}/screens/${n}.webp`;
export const laPhone = (n: number) => `${IMG}/phone/${n}.webp`;

export const LA_FLOWS: { title: string; text: string; screens: number[] }[] = [
  {
    title: "First look",
    text: "Two welcome slides, science meets art, then four free appointments, before a home screen built on three pillars.",
    screens: [1, 2, 3, 4],
  },
  {
    title: "The salon",
    text: "One illustrated header with a single call to action, and tiles for the studio story, the loc team, portfolio albums and contacts.",
    screens: [5, 6, 7, 8, 9, 10],
  },
  {
    title: "Booking and checkout",
    text: "Services, time, details, checkout, the rewards offer, card payment and confirmation, one decision per screen.",
    screens: [11, 12, 13, 14, 15, 16, 17, 18],
  },
  {
    title: "Education and merch",
    text: "The same pattern for the school and the shop: a hero with one action, tiles below, and course enrolment that reuses the booking checkout.",
    screens: [20, 21, 22, 23],
  },
  {
    title: "Appointments and profile",
    text: "Upcoming visits with a map and calendar button, appointment details, loyalty points, saved cards and payment history.",
    screens: [24, 25, 26, 27, 28, 29, 30, 31],
  },
  {
    title: "The studio side",
    text: "Admin and loctician tools inside the same app: calendar, manual booking, insights, team, clients and inventory.",
    screens: [32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42],
  },
];

export const LA_PROCESS = [
  { step: "Brief", title: "Understanding the business", text: "Salon, school, shop and club: what each one needs from the app, and what the studio team needs behind it." },
  { step: "Structure", title: "Three pillars", text: "Six areas grouped into Studio, Institute and Lifestyle, so the home screen stays short as the business grows." },
  { step: "Flows", title: "Booking first", text: "The booking and checkout flow mapped end to end, including multi-service, consultation and rewards cases." },
  { step: "Patterns", title: "One section template", text: "An illustrated hero, one call to action and a tile grid, reused for salon, education and merch." },
  { step: "Studio", title: "Admin and loctician app", text: "Role-based tools for calendars, manual bookings, insights, team, clients and stock." },
  { step: "Visuals", title: "Brand, banners and options", text: "Teal from the logo, editorial photography, two splash directions and six promotional banner variants." },
  { step: "Handover", title: "Annotated flow map", text: "Every screen on one board, with notes on flow and states, for the client's development agency." },
];
