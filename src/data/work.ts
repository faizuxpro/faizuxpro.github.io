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
    title: "Musawwir AI",
    kind: "AI product · Arabic design studio",
    year: "2023–26",
    accent: "#B45309",
    cover: "/images/musawwir/landing.jpg",
    summary:
      "An AI design studio for Arabic social posts. It grew out of UrduCanvas, an Urdu design editor that reached 2,500–3,000 users.",
    tags: ["0 → 1 product", "Multi-agent AI", "Arabic / RTL", "MCP"],
    featured: true,
    page: {
      kicker: "Case study · 2023–2026 · Solo founder",
      lead: "Musawwir turns a one-sentence brief into an Arabic social post that you can still edit, layer by layer. It's my third attempt at better design tools for right-to-left languages, after an Urdu editor and a fine-tuning experiment.",
      meta: [
        { icon: Target, label: "Role", value: "Solo founder: product, AI pipeline, UX, build" },
        { icon: Globe, label: "Users", value: "Small businesses in the Gulf posting in Arabic" },
        { icon: Code2, label: "Built with", value: "Next.js, FastAPI, PydanticAI, FLUX, Supabase" },
        { icon: Rocket, label: "Status", value: "Free public beta, plus a Claude connector" },
      ],
      links: [
        { href: "https://musawwir.app", label: "Open musawwir.app" },
        { href: "https://musawwir.app/claude", label: "Musawwir for Claude" },
      ],
      sections: [
        {
          blocks: [
            {
              type: "head",
              eyebrow: "Where it started",
              title: "UrduCanvas had users, but nobody paid.",
              intro:
                "In 2023 I designed and launched UrduCanvas, a browser editor for Urdu posters and social posts. It reached 2,500–3,000 sign-ups in its first year, all from search. When I tested a paid plan, almost no one upgraded, so I shut it down rather than keep building for people who wouldn't pay.",
            },
            {
              type: "figure",
              frame: "browser",
              narrow: true,
              item: {
                src: "/images/urducanvas.jpg",
                alt: "UrduCanvas homepage showing the Urdu poster editor",
                caption: "UrduCanvas, 2023: an Urdu poster editor with fonts, templates and layers.",
              },
            },
            {
              type: "text",
              paragraphs: [
                "In 2026, for my GIKI applied-AI bootcamp capstone, I tried to have a small 3B model write editable layouts as data instead of images. It completed only 13 of 75 test runs. That told me a small fine-tuned model wasn't the answer, and the work should go into the system around a model instead.",
                "I rebuilt the idea as Musawwir, this time for Arabic, which opens it up to businesses across the Gulf and the wider Arab world.",
              ],
            },
          ],
        },
        {
          tone: "soft",
          blocks: [
            {
              type: "head",
              eyebrow: "The problem",
              title: "AI image tools can't write Arabic.",
              intro:
                "Ask an image model for an Arabic poster and the letters come out broken, because Arabic is joined and written right to left. Even when the result looks fine, it's a flat image, so changing a price or a date means starting again.",
            },
            {
              type: "text",
              paragraphs: [
                "My approach: let the AI make the judgement calls (the idea, the copy, the photo, the layout plan) and let code handle what has to be exact, like setting Arabic type and measuring whether it fits. The output is a document with real text layers, not a picture.",
              ],
            },
          ],
        },
        {
          blocks: [
            { type: "head", eyebrow: "The product", title: "From a sentence to an editable post." },
            {
              type: "text",
              paragraphs: [
                "You describe a post, or a campaign of 3–6 posts, in Arabic, English or Roman Urdu. You can pick a brand kit and a format. If the request is vague, a prompt coach fills in what's missing.",
              ],
              aside: { src: "/images/musawwir/studio-brief.jpg", alt: "Musawwir studio brief screen", caption: "The brief screen." },
              asideFrame: "browser",
            },
            {
              type: "text",
              paragraphs: [
                "While it works, each step shows up in a side panel: the idea it picked, the photos it generated, the one it rejected and why. People trust the result more when they can see how it got there, and it made debugging much faster for me.",
              ],
              aside: { src: "/images/musawwir/agent-timeline-top.jpg", alt: "Agent steps listed in the studio panel", caption: "A real run, step by step." },
            },
            {
              type: "gallery",
              columns: 2,
              frame: "browser",
              items: [
                { src: "/images/musawwir/editor-inspector.jpg", alt: "Editor with an Arabic headline selected", caption: "The result opens in a full editor. Every word is real Arabic text you can change." },
                { src: "/images/musawwir/editor-rtl.jpg", alt: "Editor interface in Arabic, right to left", caption: "The whole interface switches to right-to-left for Arabic speakers." },
              ],
            },
          ],
        },
        {
          tone: "soft",
          blocks: [
            {
              type: "head",
              eyebrow: "How it works",
              title: "Four AI steps, and code for the exact parts.",
            },
            {
              type: "cards",
              numbered: true,
              columns: 4,
              items: [
                { title: "Art director", text: "An LLM reads the brief, suggests two ideas and plans the layers." },
                { title: "Images", text: "FLUX makes the photos. A vision model throws out any that are off-brief or contain fake text." },
                { title: "Layout", text: "Code sets the Arabic type in the real editor and measures every line." },
                { title: "Critic", text: "A vision model scores the finished render and lists what to fix." },
              ],
            },
            {
              type: "figure",
              narrow: true,
              item: {
                src: "/images/musawwir/draft-vs-polished.jpg",
                alt: "First draft scored 6 out of 10 next to the revised version scored 8 out of 10",
                caption: "One real run for a Riyadh restaurant's iftar offer. The first render scored 6/10: the text overflowed and the photo got lost. After seeing its own render and the critic's notes, the art director redid it for 8/10. A redo only replaces the draft if it scores higher.",
              },
            },
          ],
        },
        {
          blocks: [
            { type: "head", eyebrow: "Decisions", title: "What I chose, and why." },
            {
              type: "cards",
              columns: 2,
              items: [
                { icon: Brain, title: "Hosted models, no fine-tuning", text: "The capstone showed a small fine-tuned model wasn't reliable. Hosted open models keep improving, so I spent my time on the pipeline instead." },
                { icon: Type, title: "Code sets every word", text: "Image models can't spell Arabic. Real text layers also make the post editable." },
                { icon: LayoutGrid, title: "Building blocks, not templates", text: "Fixed templates all looked the same, and fully free layouts looked messy. After about ten rounds of testing, the AI composes from a set of professional blocks." },
                { icon: Search, title: "Check every render", text: "Free models make layout mistakes they can see but can't predict, so every design is rendered and reviewed before the user sees it." },
              ],
            },
            {
              type: "text",
              paragraphs: [
                "Testing against a competitor changed my pitch. I gave Canva's AI the same brief for a Saudi fintech brand. It put a Dubai skyline on a Saudi brand, but its output was editable too. So editable layers alone weren't a selling point. I now lead with Arabic quality and the self-check.",
              ],
            },
          ],
        },
        {
          tone: "soft",
          blocks: [
            { type: "head", eyebrow: "Output", title: "Posts it made from one sentence each." },
            {
              type: "gallery",
              columns: 4,
              items: [
                { src: "/images/musawwir/out-coffee.jpg", alt: "Coffee launch post" },
                { src: "/images/musawwir/out-ramadan.jpg", alt: "Ramadan greeting" },
                { src: "/images/musawwir/out-fintech.jpg", alt: "Fintech app post" },
                { src: "/images/musawwir/out-resort.jpg", alt: "Resort offer" },
                { src: "/images/musawwir/out-burger.jpg", alt: "Burger delivery post" },
                { src: "/images/musawwir/out-national-day.jpg", alt: "National day post" },
                { src: "/images/musawwir/out-oud.jpg", alt: "Oud perfume launch" },
                { src: "/images/musawwir/out-honey.jpg", alt: "Sidr honey post" },
              ],
            },
          ],
        },
        {
          blocks: [
            {
              type: "head",
              eyebrow: "Musawwir in Claude",
              title: "An MCP connector so Claude can design in it.",
            },
            {
              type: "text",
              paragraphs: [
                "I also built Musawwir as an MCP server with 12 tools, so people can ask Claude for a design and get an editable Musawwir file back. Claude can read the design guide, search 3,000 ornaments, generate photos, build and edit layers, and export.",
                "The most useful tool is render_preview. It tells the model exactly what's wrong with a layout, like text running outside its box, so the model can fix it before showing the user. Claude only gets access after the user signs in and approves it.",
              ],
              aside: { src: "/images/musawwir/claude-chat.jpg", alt: "Claude designing a Ramadan greeting with Musawwir tools", caption: "Claude builds the design, then gives the headline more room before showing it." },
            },
          ],
        },
        {
          tone: "soft",
          blocks: [
            { type: "head", eyebrow: "What I learned", title: "What I'd take to the next product." },
            {
              type: "cards",
              numbered: true,
              columns: 3,
              items: [
                { title: "Usage isn't demand", text: "UrduCanvas had thousands of users and almost no buyers. I'd test payment earlier." },
                { title: "Show the model its work", text: "The biggest quality gain came from giving the model its own render plus measured notes." },
                { title: "Measure quality", text: "\"Looks better\" isn't a metric. Next I'm building a scorer for contrast, spacing and hierarchy to rank designs automatically." },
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
