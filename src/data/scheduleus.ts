/**
 * Schedule Us case-study content, rewritten from the original case study board
 * (public/images/wp/schedule-us/content.png). Screens are cut from that board into public/images/schedule-us/cs.
 */

const IMG = "/images/schedule-us/cs";
export const su = (name: string) => `${IMG}/${name}.webp`;

export const SU = {
  year: "2020",
  lead: "A rebrand and redesign of Schedule Us (schd.us), a website and app for finding a time that works for a whole group, from a new logo to web, tablet and phone screens and a clickable prototype.",
  meta: [
    { label: "My role", value: "Product and brand designer" },
    { label: "Scope", value: "Rebrand, UX improvements, UI modernisation, interactive prototype" },
    { label: "Platforms", value: "Responsive web, tablet, iOS and Android" },
    { label: "Delivered", value: "31 desktop screens, mobile and tablet views, brand guidelines" },
  ],
  hmw: "How might we make picking a time for a group as easy as sending one link?",
  problem: [
    "Schedule Us helps friends, families and teams plan get-togethers: a dinner, a study session, a birthday party, or anything in between.",
    "The product worked, but the old logo and app icon were generic and the interface felt dated. Creating an event took too many unclear steps, and the site did little to explain the product to new visitors.",
  ],
  scope: [
    { title: "Rebrand", text: "New logo, app icon, theme, colours and layout." },
    { title: "Better UX", text: "Simpler event creation and a clear view of everyone's availability." },
    { title: "Modern UI", text: "A redesigned, consistent interface across every screen." },
    { title: "Every screen size", text: "Responsive web, tablet and phone, plus a clickable prototype." },
  ],
  logoProcess: [
    { title: "Friends", text: "A group of people" },
    { title: "Brand initial", text: "The S of Schedule Us" },
    { title: "Get together", text: "People meeting in a circle" },
  ],
  colors: [
    { name: "Primary", hex: "#864DC5", rgb: "134 77 197", cmyk: "32 61 0 23" },
    { name: "Orchid", hex: "#C858BA", rgb: "200 88 186", cmyk: "0 56 7 22" },
    { name: "Plum", hex: "#742092", rgb: "116 32 146", cmyk: "21 78 0 43" },
    { name: "Mauve", hex: "#85557B", rgb: "133 85 123", cmyk: "0 36 8 48" },
  ],
  landing: [
    { title: "Explains the product", text: "The landing page now scrolls through what Schedule Us does, instead of stopping at one screen." },
    { title: "Illustrations", text: "Friendly illustrations draw the eye and make a utility feel social." },
    { title: "Key features with icons", text: "Automatic event time, location finder, text and email invites, contact syncing." },
    { title: "Calls to action", text: "Clear prompts to get started and create a first event." },
    { title: "Every device", text: "App Store and Google Play badges show it's available everywhere." },
  ],
  auth: [
    "On desktop, sign-up and log-in open as pop-ups over a dark overlay, so people never lose their place.",
    "Each form has its own illustration to keep it welcoming.",
    "While creating a password, a small checklist shows which rules are met.",
  ],
  steps: [
    {
      n: 1,
      title: "Event details",
      text: "Name the event and pick a category, from celebration to study. The category lets Schedule Us theme the email invitations.",
      img: "step-1",
    },
    {
      n: 2,
      title: "Venue",
      text: "Search for a place, use your current location, or find one on the map by category, such as a restaurant, café or park.",
      img: "step-2",
    },
    {
      n: 3,
      title: "Attendees",
      text: "Search people already on Schedule Us, your contacts, or an existing group. Everyone added shows up straight away.",
      img: "step-3",
    },
    {
      n: 4,
      title: "Date and time",
      text: "Two choices: set the time yourself, or ask Schedule Us to help pick one from everyone's availability.",
      img: "step-4",
    },
    {
      n: 5,
      title: "Additional details",
      text: "A description and a few options, such as whether attendees can see each other, discuss the event or bring guests.",
      img: "step-5",
    },
  ],
  prototype: "https://xd.adobe.com/view/034d5d49-4fbc-4b01-9f74-cf402413a321-561e/",
  video: "https://www.youtube-nocookie.com/embed/or5Q8CFb-yg",
};

export const SU_MOBILE: { title: string; text: string; screens: { img: string; alt: string }[] }[] = [
  {
    title: "Scheduling on the phone",
    text: "The same five steps, one per screen, with progress always visible at the top.",
    screens: [
      { img: "m-step-1", alt: "Step 1, event details, on the phone" },
      { img: "m-step-5", alt: "Step 5, additional details, on the phone" },
      { img: "m-dashboard", alt: "Events dashboard on the phone" },
      { img: "m-account", alt: "My account on the phone" },
    ],
  },
  {
    title: "Getting in",
    text: "The landing page, sign-up, log-in and contact form, each kept to one clear action.",
    screens: [
      { img: "m-home", alt: "Landing page on the phone" },
      { img: "m-register", alt: "Create an account on the phone" },
      { img: "m-login", alt: "Log in on the phone" },
      { img: "m-contact", alt: "Contact form on the phone" },
    ],
  },
];

/** Pixel sizes, so the page keeps room for images that load later and section links land in the right place. */
const SU_SIZES: Record<string, [number, number]> = {
  "account": [1720, 999],
  "app-icon": [246, 204],
  "dashboard": [1692, 999],
  "landing": [1460, 4494],
  "logo-process": [606, 204],
  "logo": [246, 204],
  "m-account": [384, 804],
  "m-contact": [384, 804],
  "m-dashboard": [384, 804],
  "m-home-full": [360, 4546],
  "m-home": [384, 804],
  "m-login": [384, 804],
  "m-register": [384, 804],
  "m-step-1": [380, 794],
  "m-step-5": [380, 794],
  "mobile-hero": [900, 830],
  "mobile-process": [900, 1860],
  "register": [1400, 908],
  "responsive": [900, 620],
  "scheduled": [900, 700],
  "signin": [1400, 977],
  "step-1": [1700, 999],
  "step-2": [1264, 976],
  "step-3": [1264, 969],
  "step-4-help": [1600, 1423],
  "step-4": [1440, 839],
  "step-5": [1332, 1032],
  "tablet-photo": [900, 600],
  "tablet-screens": [900, 2391],
  "upgrade": [1720, 999],
};
export const suImg = (name: string) => ({ src: su(name), width: SU_SIZES[name]?.[0], height: SU_SIZES[name]?.[1] });
