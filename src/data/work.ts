/**
 * Every project in the portfolio: card data for the homepage, and full content for the pages built with
 * ProjectCaseStudy. Guestnix and XitPlan have their own page components (see their data files).
 * Text is based on the original case studies (pre-ai-content.json), projects.ts and the CV.
 */
import type { LucideIcon } from "lucide-react";
import {
  Bot,
  Brain,
  CalendarClock,
  Code2,
  Factory,
  Gamepad2,
  Globe,
  Layers,
  LayoutGrid,
  MonitorSmartphone,
  Palette,
  PenTool,
  Rocket,
  Search,
  Smartphone,
  Sparkles,
  Target,
  Type,
  Users,
  Workflow,
} from "lucide-react";
import type { Frame, MediaItem } from "@/components/case/Media";
import type { MetaItem } from "@/components/case/ui";

export type Block =
  | { type: "head"; eyebrow: string; title: string; intro?: string }
  | { type: "text"; paragraphs: string[]; aside?: MediaItem; asideFrame?: Frame }
  | { type: "figure"; item: MediaItem; frame?: Frame; narrow?: boolean; small?: boolean }
  | { type: "gallery"; items: MediaItem[]; frame?: Frame; columns?: 2 | 3 | 4 | 6; scroll?: boolean; itemWidth?: number }
  | { type: "stats"; items: { value: string; label: string }[] }
  | { type: "cards"; items: { title: string; text: string; icon?: LucideIcon }[]; columns?: 2 | 3 | 4; numbered?: boolean }
  | { type: "quote"; text: string; author: string; role?: string }
  | { type: "code"; code: string; caption?: string }
  | { type: "video"; src: string; title: string }
  | { type: "longboard"; title: string; items: MediaItem[]; preview?: number };

export type WorkSection = { tone?: "white" | "soft" | "dark"; blocks: Block[] };

export type Work = {
  slug: string;
  title: string;
  kind: string;
  year: string;
  accent: string;
  cover: string;
  summary: string;
  tags: string[];
  featured?: boolean;
  /** Full page content; absent for projects with a custom page (Guestnix, XitPlan). */
  page?: {
    kicker: string;
    lead: string;
    meta: MetaItem[];
    links?: { href: string; label: string }[];
    sections: WorkSection[];
  };
};

/** Real project images (no generated covers). */
const COVERS: Record<string, string> = {
  guestnix: "/images/guestnix/screens/inbox.webp",
  xitplan: "/images/xitplan/cover.webp",
  urducanvas: "/images/urducanvas.jpg",
  gameplan: "/images/gameplan/screen-1.webp",
  "schedule-us": "/images/schedule-us/featured.webp",
  innervrse: "/images/innervrse/ui.webp",
  identity: "/images/identity/collection.webp",
  "loc-stylist": "/images/locstylist.jpg",
  tff: "/images/tff-gamification.jpg",
};
const C = (slug: string) => `/images/covers/${slug}.webp`;
const range = (a: number, b: number) => Array.from({ length: b - a + 1 }, (_, i) => a + i);

export const WORK: Work[] = [
  {
    slug: "guestnix",
    title: "Guestnix",
    kind: "AI product · Property management",
    year: "2026",
    accent: "#0F766E",
    cover: C("guestnix"),
    summary:
      "A property management system run by eight AI specialists. The agents do the daily work; the manager approves what matters.",
    tags: ["Product ownership", "Multi-agent AI", "Human-in-the-loop UX", "Evals"],
    featured: true,
  },
  {
    slug: "xitplan",
    title: "XitPlan",
    kind: "Fintech mobile app",
    year: "2022",
    accent: "#1F6BFF",
    cover: C("xitplan"),
    summary:
      "A savings app that makes money goals social: an accountability partner, small daily goals and rewards. Research to 47-screen prototype.",
    tags: ["UX research", "Information architecture", "Mobile UI", "Prototype"],
    featured: true,
  },
  {
    slug: "urducanvas",
    title: "UrduCanvas → Musawwir AI",
    kind: "Creative tools · 0 → 1 and AI",
    year: "2023–26",
    accent: "#B45309",
    cover: C("urducanvas"),
    summary:
      "A browser editor for Urdu design that reached 2,500–3,000 users through search, then an AI model that outputs editable layouts instead of flat images.",
    tags: ["0 → 1 product", "Pricing lesson", "Fine-tuning", "RTL UX"],
    featured: true,
    page: {
      kicker: "Case study · Creative tools · 2023–2026",
      lead: "Two attempts at better Urdu design tools: a browser editor people found on their own, then an AI model that designs in editable layers.",
      meta: [
        { icon: Target, label: "Role", value: "Creator and product lead (UrduCanvas); AI builder (Musawwir)" },
        { icon: Code2, label: "Built with", value: "MERN stack with AI-assisted coding; Qwen 2.5 (~3B) fine-tune" },
        { icon: Users, label: "Reach", value: "2,500–3,000 registered users in year one, all from search" },
        { icon: Brain, label: "Context", value: "Self-initiated product · GIKI applied-AI bootcamp capstone" },
      ],
      sections: [
        {
          blocks: [
            {
              type: "head",
              eyebrow: "The problem",
              title: "Urdu creators had no good tool in the browser.",
              intro:
                "Mainstream design tools handled Nastaliq kerning, ligatures and right-to-left layouts poorly, so creators were stuck with heavy desktop software or patchy mobile apps.",
            },
            {
              type: "figure",
              frame: "browser",
              narrow: true,
              item: {
                src: "/images/urducanvas.jpg",
                alt: "UrduCanvas: a browser-based Urdu poster and typography editor",
                caption: "UrduCanvas: a canvas editor with Urdu typography presets, templates and layers.",
              },
            },
          ],
        },
        {
          tone: "soft",
          blocks: [
            { type: "head", eyebrow: "UrduCanvas · 2023–24", title: "From an empty canvas to thousands of users." },
            {
              type: "stats",
              items: [
                { value: "2,500–3K", label: "Registered users in the first year" },
                { value: "$0", label: "Ad spend: all growth came from search" },
                { value: "0 → 1", label: "Designed, built and launched" },
              ],
            },
            {
              type: "cards",
              numbered: true,
              columns: 4,
              items: [
                { title: "Creator workflow mapping", text: "How people make Urdu poetry posts, thumbnails and posters without desktop design skills." },
                { title: "Canvas and RTL toolbar", text: "Fonts, stroke and shadow presets, layers and export, always visible instead of buried in panels." },
                { title: "Organic growth loop", text: "Indexed Urdu design templates brought steady sign-ups from search." },
                { title: "An honest pricing test", text: "A paid plan tested whether usage meant willingness to pay." },
              ],
            },
          ],
        },
        {
          blocks: [
            {
              type: "head",
              eyebrow: "The lesson",
              title: "Traffic is not the same as willingness to pay.",
              intro:
                "The paid-plan test showed weak willingness to pay, so I wound UrduCanvas down instead of pouring more time in. That lesson shaped Guestnix: test what people will pay for early, with real customers.",
            },
          ],
        },
        {
          tone: "dark",
          blocks: [
            {
              type: "head",
              eyebrow: "Musawwir AI · 2026",
              title: "An AI that designs in layers, not pixels.",
              intro:
                "Image generators produce flat pictures a designer can't edit or localise. For my applied-AI capstone I fine-tuned an open model to output the layout itself, as structured data an editor can open.",
            },
            {
              type: "code",
              caption: "The kind of output Musawwir is trained to produce: a canvas, Urdu text layers and asset slots.",
              code: `{
  "canvas": { "width": 1080, "height": 1080 },
  "layers": [
    { "type": "urdu_text", "role": "headline", "font": "Nastaliq", "box": [96, 140, 888, 260] },
    { "type": "urdu_text", "role": "body", "box": [96, 430, 888, 180] },
    { "type": "asset", "query": "lantern, night market", "box": [600, 640, 380, 380] }
  ]
}`,
            },
          ],
        },
        {
          blocks: [
            {
              type: "cards",
              numbered: true,
              columns: 4,
              items: [
                { title: "Schema first", text: "A strict JSON format for canvas size, text hierarchy and Urdu text properties that web editors can read." },
                { title: "Fine-tuning a 3B model", text: "Structured layout examples to teach Qwen 2.5 (~3B) to return valid, editable JSON." },
                { title: "Asset retrieval", text: "Layout slots matched to graphic assets from a partial retrieval index." },
                { title: "Failure analysis", text: "Overlap errors and retrieval misses documented to guide model size and evaluation." },
              ],
            },
            {
              type: "text",
              paragraphs: [
                "What it taught me: at 3B parameters, spatial reasoning is the weak point, and retrieval is only as good as its metadata. Both shaped how I design and evaluate agent output in Guestnix: structured output, separate stages, each measured on its own.",
              ],
            },
          ],
        },
      ],
    },
  },
  {
    slug: "gameplan-soft",
    title: "Gameplan",
    kind: "Manufacturing software",
    year: "2022",
    accent: "#CA8A04",
    cover: C("gameplan"),
    summary:
      "Visual design for production-planning software that lets manufacturers plan their shop floor with a digital twin and game-like modes.",
    tags: ["Desktop UI", "Icon design", "Visual design"],
    page: {
      kicker: "Case study · Manufacturing software · 2022 · Client project",
      lead: "Visual design for software that helps small and mid-size manufacturers plan production with a digital twin and game-like modes.",
      meta: [
        { icon: PenTool, label: "Role", value: "Visual and UI designer, from first concept to final product" },
        { icon: Layers, label: "Scope", value: "User interface, icons and presentation design" },
        { icon: Factory, label: "Users", value: "Small and mid-size manufacturing companies" },
        { icon: MonitorSmartphone, label: "Platform", value: "Desktop software with a mobile sync option" },
      ],
      sections: [
        {
          blocks: [
            {
              type: "head",
              eyebrow: "The challenge",
              title: "Powerful planning software that still feels easy.",
              intro:
                "Gameplan automates production planning with a digital twin and gamification. The interface had to look good and stay easy to understand for planners in small and mid-size factories, not just for engineers.",
            },
            {
              type: "cards",
              columns: 4,
              items: [
                { icon: LayoutGrid, title: "Build mode", text: "Lay out the factory floor in the digital twin." },
                { icon: CalendarClock, title: "Plan mode", text: "Plan production on top of that layout." },
                { icon: Layers, title: "Catalogue mode", text: "Machines and equipment to place and plan with." },
                { icon: Smartphone, title: "Mobile sync", text: "Keep plans in step on a phone." },
              ],
            },
          ],
        },
        {
          tone: "soft",
          blocks: [
            { type: "head", eyebrow: "Interface", title: "The important screens." },
            {
              type: "gallery",
              frame: "browser",
              columns: 2,
              items: [1, 2, 3, 5, 6, 7].map((n) => ({
                src: `/images/gameplan/screen-${n}.webp`,
                alt: `Gameplan interface screen ${n}`,
              })),
            },
          ],
        },
        {
          blocks: [
            { type: "head", eyebrow: "Beyond the app", title: "Icons and presentation design." },
            {
              type: "gallery",
              frame: "board",
              columns: 2,
              items: [
                { src: "/images/gameplan/modes.webp", alt: "Gameplan modes overview", caption: "Modes and icon set" },
                { src: "/images/gameplan/presentation.webp", alt: "Gameplan presentation design", caption: "Presentation design" },
              ],
            },
            {
              type: "quote",
              text: "We highly recommend Faiz as a skilled and organised visual designer. He understood and executed the project well, and had great communication and response times.",
              author: "Monica",
              role: "Gameplan team lead",
            },
          ],
        },
      ],
    },
  },
  {
    slug: "responsive-webapp",
    title: "Schedule Us",
    kind: "Web & mobile app · Rebrand",
    year: "2022",
    accent: "#7C3AED",
    cover: C("schedule-us"),
    summary:
      "A rebrand and redesign of a group-scheduling product, from a new logo to responsive web, tablet and phone screens and an interactive prototype.",
    tags: ["Rebrand", "Responsive UI", "Prototype"],
    page: {
      kicker: "Case study · Web and mobile app · 2022",
      lead: "A rebrand and redesign of Schedule Us (schd.us), a website and app for finding a time that works for a whole group.",
      meta: [
        { icon: PenTool, label: "Role", value: "Product and brand designer" },
        { icon: Layers, label: "Scope", value: "Rebrand, UX improvements, UI modernisation, interactive prototype" },
        { icon: MonitorSmartphone, label: "Platforms", value: "Responsive web, tablet, iOS and Android" },
        { icon: CalendarClock, label: "Problem", value: "Picking a time that works for a group" },
      ],
      sections: [
        {
          blocks: [
            {
              type: "head",
              eyebrow: "Scope",
              title: "A new identity and a calmer product.",
              intro:
                "The old logo and app icon were too generic, and the interface felt dated. The project covered brand, experience and interface across every screen size.",
            },
            {
              type: "cards",
              columns: 4,
              items: [
                { icon: Palette, title: "Rebrand", text: "New logo, theme, colours and layout." },
                { icon: Users, title: "Better UX", text: "Simpler event creation and group availability." },
                { icon: Sparkles, title: "Modern UI", text: "A redesigned, consistent interface." },
                { icon: MonitorSmartphone, title: "Every screen", text: "Responsive web, tablet and phone, plus a clickable prototype." },
              ],
            },
          ],
        },
        {
          tone: "soft",
          blocks: [
            { type: "head", eyebrow: "Screens", title: "Web, tablet and phone." },
            {
              type: "gallery",
              frame: "board",
              columns: 2,
              items: [
                { src: "/images/schedule-us/featured.webp", alt: "Schedule Us mobile screens", caption: "Mobile app" },
                { src: "/images/schedule-us/flows.webp", alt: "Schedule Us desktop dashboard and app banner", caption: "Desktop dashboard and app banner" },
              ],
            },
            { type: "video", src: "https://www.youtube-nocookie.com/embed/or5Q8CFb-yg", title: "Schedule Us video demo" },
          ],
        },
        {
          blocks: [
            {
              type: "longboard",
              title: "The full case study, section by section",
              preview: 3,
              items: range(1, 12).map((n) => ({
                src: `/images/schedule-us/part-${n}.webp`,
                alt: `Schedule Us case study board, part ${n}`,
              })),
            },
          ],
        },
      ],
    },
  },
  {
    slug: "innervrse",
    title: "InnerVRse",
    kind: "WebVR experiment",
    year: "2022",
    accent: "#4F46E5",
    cover: C("innervrse"),
    summary: "A browser-based VR space for relaxing: pick a calming landscape, add ambient sound and step inside.",
    tags: ["WebVR", "Spatial UI", "Prototype"],
    page: {
      kicker: "Case study · WebVR experiment · 2022",
      lead: "A browser-based VR space for relaxing: pick a calming landscape, add ambient sound, and step inside with a phone headset or on a desktop.",
      meta: [
        { icon: PenTool, label: "Role", value: "Designer and builder" },
        { icon: Globe, label: "Platform", value: "WebVR in the browser; phone headsets and desktop" },
        { icon: Sparkles, label: "Focus", value: "Spatial interface design and calm, low-effort navigation" },
        { icon: Rocket, label: "Type", value: "Self-initiated prototype" },
      ],
      sections: [
        {
          blocks: [
            {
              type: "head",
              eyebrow: "The idea",
              title: "Relaxation that takes one click to start.",
              intro:
                "Most VR asks for an app store, an account and a learning curve. InnerVRse runs in the browser: choose a landscape, set the sound, and enter.",
            },
            {
              type: "figure",
              frame: "browser",
              item: { src: "/images/innervrse/ui.webp", alt: "InnerVRse landscape picker", caption: "Choosing a landscape before entering the experience." },
            },
          ],
        },
        {
          tone: "soft",
          blocks: [
            { type: "head", eyebrow: "Interface", title: "A spatial cockpit, kept simple." },
            {
              type: "gallery",
              frame: "board",
              columns: 2,
              items: [
                { src: "/images/innervrse/cover.webp", alt: "InnerVRse interface inside VR", caption: "Navigation, landscapes and sound inside the experience" },
                { src: "/images/innervrse/headset.webp", alt: "InnerVRse on a phone in a VR headset", caption: "Works with a phone in a simple headset" },
              ],
            },
          ],
        },
      ],
    },
  },
  {
    slug: "noah-portal",
    title: "NOAH Portal",
    kind: "Web app",
    year: "2021",
    accent: "#0E6B62",
    cover: C("noah-portal"),
    summary: "A procurement and inventory workspace with an item table, category filters and project spend charts.",
    tags: ["Product UI"],
    page: {
      kicker: "Project · Web app · 2021",
      lead: "A web workspace for procurement and inventory: an itemised product and manufacturer table, category filters, and charts that compare spend across projects.",
      meta: [
        { icon: PenTool, label: "Role", value: "UI/UX designer (freelance)" },
        { icon: Globe, label: "Platform", value: "Web app" },
        { icon: LayoutGrid, label: "Focus", value: "Data tables, filtering and spend charts" },
      ],
      sections: [
        {
          blocks: [
            {
              type: "head",
              eyebrow: "The work",
              title: "Making a busy inventory easy to scan.",
              intro: "The screens bring products, manufacturers, quantities and spend into one view, so a buyer can filter by category and compare projects without exporting to a spreadsheet.",
            },
            {
              type: "cards",
              columns: 3,
              items: [
                { title: "Item table", text: "Products listed with manufacturer, quantity and quick edit and delete actions." },
                { title: "Category filters", text: "A side list of furniture categories to narrow the table in one click." },
                { title: "Spend charts", text: "Bar charts comparing spend by project, category and product." },
              ],
            },
          ],
        },
      ],
    },
  },
  {
    slug: "network-qualifications",
    title: "Network Service Qualifications",
    kind: "Enterprise tool",
    year: "2020",
    accent: "#0E6B62",
    cover: C("network-qualifications"),
    summary: "An enterprise telecom tool for checking service qualifications in a dense, searchable data table.",
    tags: ["Product UI"],
    page: {
      kicker: "Project · Enterprise tool · 2020",
      lead: "An enterprise telecom tool for viewing service qualifications: a dense data table with connection speeds, status badges and search filtering.",
      meta: [
        { icon: PenTool, label: "Role", value: "UI/UX designer (freelance)" },
        { icon: Globe, label: "Platform", value: "Web app" },
        { icon: LayoutGrid, label: "Focus", value: "Dense data tables and status at a glance" },
      ],
      sections: [
        {
          blocks: [
            {
              type: "head",
              eyebrow: "The work",
              title: "Lots of rows, still readable.",
              intro: "Teams needed to check many qualification records at once. The table keeps each row compact while making speed and status easy to spot.",
            },
            {
              type: "cards",
              columns: 3,
              items: [
                { title: "Data table", text: "Date, connection speed, address and price in one compact row." },
                { title: "Status badges", text: "Colour-coded badges show the state of each order at a glance." },
                { title: "Search and paging", text: "Search and page controls for working through long lists." },
              ],
            },
          ],
        },
      ],
    },
  },
  {
    slug: "gas-detection",
    title: "Gas Detection HMI",
    kind: "Industrial interface",
    year: "2021",
    accent: "#0E6B62",
    cover: C("gas-detection"),
    summary: "A touch interface for an industrial gas-detection system, with clear green, amber and red sensor states.",
    tags: ["Product UI"],
    page: {
      kicker: "Project · Industrial interface · 2021",
      lead: "A touch-screen interface for an industrial gas-detection system, with localised labels and green, amber and red status coding for every sensor.",
      meta: [
        { icon: PenTool, label: "Role", value: "UI/UX designer (freelance)" },
        { icon: MonitorSmartphone, label: "Platform", value: "Industrial touch screen" },
        { icon: Target, label: "Focus", value: "Status you can read from across a room" },
      ],
      sections: [
        {
          blocks: [
            {
              type: "head",
              eyebrow: "The work",
              title: "Status first, everything else second.",
              intro: "On an industrial floor, people glance at the screen rather than study it. The design puts each sensor's state in large, colour-coded controls.",
            },
            {
              type: "cards",
              columns: 3,
              items: [
                { title: "Sensor states", text: "In use, removed and blocked, each with its own colour and label." },
                { title: "Threshold readings", text: "Live readings shown against their alarm thresholds." },
                { title: "Localised UI", text: "Labels and help pages in the operators' language (Finnish)." },
              ],
            },
          ],
        },
      ],
    },
  },
  {
    slug: "logoidentity_design",
    title: "Identity Systems",
    kind: "Brand identity",
    year: "2014–19",
    accent: "#E11D48",
    cover: C("identity"),
    summary: "55+ logos and visual identities for clients worldwide, in healthcare, real estate, tech, jewellery and more.",
    tags: ["Logo design", "Brand identity"],
    page: {
      kicker: "Brand work · 2014–2019",
      lead: "55+ logos and visual identities for clients worldwide, from healthcare and real estate to technology, media and jewellery.",
      meta: [
        { icon: PenTool, label: "Role", value: "Brand and visual designer" },
        { icon: Palette, label: "Scope", value: "Logos, identity systems, stationery and mockups" },
        { icon: Globe, label: "Clients", value: "US, UK and international businesses" },
        { icon: Type, label: "Craft", value: "Custom marks, wordmarks and type treatments" },
      ],
      sections: [
        {
          blocks: [
            {
              type: "head",
              eyebrow: "Selected marks",
              title: "A mark for every kind of business.",
              intro: "A selection of logos from freelance work. Click any mark to see it larger.",
            },
            {
              type: "gallery",
              frame: "tile",
              columns: 6,
              items: [
                "FOF-logo", "delmy", "accents-01-1", "nwpa-01", "option-6-01-1", "dinue",
                "ECONSULT-LOGO", "advanced-pain", "digicondeal", "innodol", "liox", "b05f7d",
                "pd3-01-1", "Global-Star", "SKYLOCK-01", "viper-tec-1", "primer-tv", "dream-realsestat-1",
              ].map((n) => ({ src: `/images/identity/tiles/${n}.webp`, alt: "Logo design" })),
            },
          ],
        },
        {
          tone: "soft",
          blocks: [
            { type: "head", eyebrow: "In context", title: "Identities, applied." },
            {
              type: "gallery",
              frame: "board",
              columns: 2,
              items: [
                { src: "/images/identity/collection.webp", alt: "Logo variations", caption: "Exploring variations of one mark" },
              ],
            },
            {
              type: "figure",
              frame: "board",
              small: true,
              item: {
                src: "/images/identity/identity-design.webp",
                alt: "Full identity presentation: logo, concept, colours and uses on vehicles and uniforms",
                caption: "A full identity, from concept to vehicles and uniforms",
              },
            },
          ],
        },
      ],
    },
  },
  {
    slug: "loc-stylist",
    title: "LOC Stylist",
    kind: "Mobile app · Booking",
    year: "2023–24",
    accent: "#0891B2",
    cover: C("loc-stylist"),
    summary: "Salon booking and hair-care education app. Flows and screens built and shipped to iOS and Android by the client's agency.",
    tags: ["Mobile UX", "Booking flow", "Handoff"],
    page: {
      kicker: "Case study · Mobile app · 2023–2024 · Client project",
      lead: "Booking flows and home-screen design for a specialist loc-care salon app, shipped to iOS and Android by the client's development agency.",
      meta: [
        { icon: PenTool, label: "Role", value: "Product and mobile UI/UX designer" },
        { icon: Workflow, label: "Scope", value: "Home screen options, stylist discovery and booking flows" },
        { icon: Smartphone, label: "Platforms", value: "iOS and Android" },
        { icon: Rocket, label: "Outcome", value: "Built and shipped by the client's agency from my Figma files" },
      ],
      sections: [
        {
          blocks: [
            {
              type: "head",
              eyebrow: "The problem",
              title: "Booking specialist hair care was all DMs.",
              intro:
                "Clients juggled direct messages, unclear service tiers and scattered care advice, and many dropped off before a booking was confirmed.",
            },
            {
              type: "text",
              paragraphs: [
                "I explored two directions for the home screen: a utility-first grid of booking actions (v1) and editorial explore cards that mix booking with education (v2). Annotated variants let the client sign off before engineering started, and the booking flow covered stylist choice, service options and store access.",
              ],
              aside: { src: "/images/locstylist.jpg", alt: "LOC Stylist home screen, version 1 and version 2" },
              asideFrame: "board",
            },
            {
              type: "cards",
              columns: 2,
              items: [
                { icon: Target, title: "Booking first", text: "Primary booking and store shortcuts above secondary social links." },
                { icon: Users, title: "Clean sign-off", text: "Annotated screen variants so stakeholders could approve before development." },
              ],
            },
          ],
        },
      ],
    },
  },
  {
    slug: "technology-for-the-future",
    title: "Technology for the Future",
    kind: "Web portal · Accessibility",
    year: "2021",
    accent: "#7E22CE",
    cover: C("tff"),
    summary: "An accessible student–sponsor web portal with a gamified milestone system. Four-month contract with the front-end team.",
    tags: ["Accessibility", "Gamification", "Information architecture"],
    page: {
      kicker: "Case study · Web portal · 2021 · 4-month contract",
      lead: "An accessible web portal that connects students with sponsors, with a game-like milestone system that makes progress worth sharing.",
      meta: [
        { icon: PenTool, label: "Role", value: "UX designer (contract)" },
        { icon: Search, label: "Scope", value: "Information architecture, accessible flows, gamification UI" },
        { icon: Gamepad2, label: "Mechanic", value: "Unlockable keys, milestone meter and sponsor rewards" },
        { icon: Bot, label: "Team", value: "Worked directly with front-end engineers" },
      ],
      sections: [
        {
          blocks: [
            {
              type: "head",
              eyebrow: "The problem",
              title: "Two audiences, one portal.",
              intro:
                "Students needed a reason to record their learning milestones; sponsors needed a clear, accessible way to see impact and give support.",
            },
            {
              type: "text",
              paragraphs: [
                "I structured the portal so milestone tracking and sponsor discovery sat under one clear, accessible navigation, then designed a key-unlock system: a milestone meter, a “Dream Pack” and a “Become Hero” sponsorship action that balance playful rewards for students with clear, high-contrast actions for sponsors.",
              ],
              aside: { src: "/images/tff-gamification.jpg", alt: "Technology for the Future gamified achievement screen" },
              asideFrame: "board",
            },
            {
              type: "cards",
              columns: 2,
              items: [
                { icon: Search, title: "Accessible by default", text: "Navigation and contrast planned for accessibility from the first wireframe." },
                { icon: Code2, title: "Built with engineers", text: "Responsive breakpoints and interaction states agreed directly with the front-end team." },
              ],
            },
          ],
        },
      ],
    },
  },
];

export const workBySlug = (slug: string) => WORK.find((w) => w.slug === slug || (slug === "musawwir-ai" && w.slug === "urducanvas"));

export function neighbours(slug: string) {
  const i = WORK.findIndex((w) => w.slug === slug);
  return {
    prev: WORK[(i - 1 + WORK.length) % WORK.length],
    next: WORK[(i + 1) % WORK.length],
  };
}
