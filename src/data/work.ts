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
import type { CoverId } from "@/data/covers";

export type Block =
  | { type: "head"; /** Shorter tracker label, when the eyebrow is too long. */ step?: string; eyebrow: string; title: string; intro?: string }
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
  cover: CoverId;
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

const range = (a: number, b: number) => Array.from({ length: b - a + 1 }, (_, i) => a + i);

export const WORK: Work[] = [
  {
    slug: "guestnix",
    title: "Guestnix",
    kind: "AI product · Property management",
    year: "2025–now",
    accent: "#0F766E",
    cover: "guestnix",
    summary:
      "A property management system run by eight AI specialists. The agents do the daily work; the manager approves what matters.",
    tags: ["AI product design", "Multi-agent AI", "Human-in-the-loop UX", "Evals"],
    featured: true,
  },
  {
    slug: "musawwir-ai",
    title: "Musawwir AI",
    kind: "AI product · Arabic design studio",
    year: "2023–26",
    accent: "#B45309",
    cover: "musawwir",
    summary:
      "An AI design studio for Arabic social posts. It grew out of UrduCanvas, an Urdu design editor that reached 2,500–3,000 users.",
    tags: ["0 → 1 product", "Multi-agent AI", "Arabic / RTL", "MCP"],
    featured: true,
    page: {
      kicker: "Case study · 2023–2026 · Solo founder",
      lead: "Musawwir turns a one-sentence brief into an Arabic social post that you can still edit, layer by layer. It's my third attempt at better design tools for right-to-left languages, after an Urdu editor and a fine-tuning experiment.",
      meta: [
        { icon: Target, label: "Role", value: "Founder and designer: product, AI pipeline, UX, build" },
        { icon: Globe, label: "Users", value: "Small businesses in the Gulf posting in Arabic" },
        { icon: Code2, label: "Built with", value: "Next.js, FastAPI, PydanticAI, FLUX, Supabase" },
        { icon: Rocket, label: "Status", value: "Free public beta, plus a Claude connector" },
      ],
      links: [
        { href: "https://musawwir.app", label: "musawwir.app" },
        { href: "https://musawwir.app/claude", label: "musawwir.app/claude" },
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
              step: "In Claude",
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
    slug: "xitplan",
    title: "XitPlan",
    kind: "Fintech mobile app",
    year: "2022",
    accent: "#1F6BFF",
    cover: "xitplan",
    summary:
      "A savings app that makes money goals social: an accountability partner, small daily goals and rewards. Research to 47-screen prototype.",
    tags: ["UX research", "Information architecture", "Mobile UI", "Prototype"],
    featured: true,
  },
  {
    slug: "locart-stylist",
    title: "LocArt Stylist",
    kind: "Mobile app · Booking",
    year: "2021–24",
    accent: "#0891B2",
    cover: "locart",
    summary: "Booking, classes, merch and a rewards club for a loc salon, plus a studio app for the team. Designed from scratch; built into an Android app by the client's agency.",
    tags: ["Mobile UX", "Booking flow", "Admin app"],
  },
  {
    slug: "technology-for-the-future",
    title: "Technology for the Future",
    kind: "Gamified mentoring app",
    year: "2021",
    accent: "#7E22CE",
    cover: "tff",
    summary: "WUV, a mentoring app where young people earn keys to open doors to mentors. Reward system and product flows across about 175 mobile and desktop screens.",
    tags: ["Gamification", "Mobile and desktop", "Product flows"],
    page: {
      kicker: "Case study · Gamified mentoring app · 2021",
      lead: "WUV connects young people in the US with mentors, called Champions. Students earn keys and spend them to open doors to mentors. I designed the reward system and the product flows across about 175 mobile and desktop screens.",
      meta: [
        { icon: PenTool, label: "Role", value: "Product designer (freelance)" },
        { icon: MonitorSmartphone, label: "Platforms", value: "iOS, Android and desktop web" },
        { icon: Gamepad2, label: "Focus", value: "Rewards that lead to real mentor meetings" },
        { icon: Users, label: "Audience", value: "Students aged 8 to 20 looking for a career mentor" },
      ],
      sections: [
        {
          blocks: [
            {
              type: "head",
              eyebrow: "The problem",
              title: "A list of mentors doesn't get a teenager to reach out.",
              intro:
                "Young people looking for a career mentor rarely message a stranger. The product needed a reason to come back every day and a low-stakes way to make first contact.",
            },
            {
              type: "figure",
              frame: "board",
              item: { src: "/images/tff/dashboard.webp", alt: "WUV desktop dashboard with dream cards, hero army and share-to-earn panel", caption: "Desktop home: dream cards to unlock, the hero army and keys earned by sharing.", width: 2400, height: 1350 },
            },
          ],
        },
        {
          tone: "soft",
          blocks: [
            { type: "head", step: "Reward loop", eyebrow: "The reward loop", title: "Keys open doors." },
            {
              type: "cards",
              columns: 3,
              numbered: true,
              items: [
                { title: "Keys open doors", text: "Swiping right on a Champion spends a key. When both sides swipe right, a door opens and they can talk." },
                { title: "Hero stars and levels", text: "Stars and a 1 to 9 level show a Champion's potential at a glance." },
                { title: "Keys for referrals", text: "Inviting a friend earns three keys, so growth feeds the loop." },
              ],
            },
            {
              type: "gallery",
              frame: "phone",
              columns: 4,
              items: [
                { src: "/images/tff/m-coin-reward.webp", alt: "Coin reward after sign-up", caption: "Coins on sign-up, then the champion survey", width: 750, height: 1334 },
                { src: "/images/tff/m-home.webp", alt: "Home card with skip, star and key actions", caption: "Swipe a card: skip, star or give a key", width: 750, height: 1334 },
                { src: "/images/tff/m-open-door.webp", alt: "It's an open door match screen", caption: "A mutual match opens a door", width: 750, height: 1334 },
                { src: "/images/tff/m-hero-stars.webp", alt: "Opportunities list filtered by hero stars", caption: "Opportunities, sorted by who starred you", width: 750, height: 1334 },
              ],
            },
            {
              type: "figure",
              frame: "board",
              item: { src: "/images/tff/badges.webp", alt: "WUV badge system: levels 1 to 9, key, gem and coin", caption: "The badge system: nine levels, plus keys, gems and coins.", width: 2000, height: 1125 },
            },
          ],
        },
        {
          blocks: [
            {
              type: "head",
              step: "Meetings",
              eyebrow: "From match to meeting",
              title: "The loop ends in a conversation.",
              intro: "A match leads to an audio, video or in-person meeting with a chosen topic. Afterwards the student rates it and can gift coins as thanks.",
            },
            {
              type: "gallery",
              frame: "phone",
              columns: 4,
              items: [
                { src: "/images/tff/m-meetings.webp", alt: "Pending meeting request", caption: "Meeting requests", width: 750, height: 1334 },
                { src: "/images/tff/m-meeting-type.webp", alt: "Choose audio, video or in-person", caption: "Audio, video or in person", width: 750, height: 1334 },
                { src: "/images/tff/m-feedback.webp", alt: "Meeting feedback with star rating", caption: "Rate the meeting", width: 750, height: 1334 },
                { src: "/images/tff/m-gift.webp", alt: "Gift coins to say thanks", caption: "Gift coins as thanks", width: 750, height: 1334 },
              ],
            },
          ],
        },
        {
          tone: "soft",
          blocks: [
            {
              type: "head",
              step: "Economy",
              eyebrow: "The economy",
              title: "Coins, a coin bank and a Hero Plan.",
              intro: "Coins fund meetings and boosts. A coin bank shows every transaction, and the Hero Plan subscription adds monthly coins and extra reach.",
            },
            {
              type: "gallery",
              frame: "phone",
              columns: 4,
              items: [
                { src: "/images/tff/m-coin-bank.webp", alt: "Coin balance and coin packs", caption: "Coin balance", width: 750, height: 1334 },
                { src: "/images/tff/m-transactions.webp", alt: "Coin transactions list", caption: "Every coin in and out", width: 750, height: 1334 },
                { src: "/images/tff/m-hero-plan.webp", alt: "Hero Plan offer", caption: "Hero Plan", width: 750, height: 1334 },
                { src: "/images/tff/m-subscribe.webp", alt: "Hero Plan pricing options", caption: "Plan options", width: 750, height: 1334 },
              ],
            },
            {
              type: "figure",
              frame: "board",
              item: { src: "/images/tff/dream-pack.webp", alt: "Dream Pack modal with award keys and become hero actions", caption: "Desktop Dream Pack: award keys to unlock a dream, or become its hero.", width: 2000, height: 1125 },
            },
          ],
        },
        {
          blocks: [
            {
              type: "head",
              step: "Iteration",
              eyebrow: "Iteration",
              title: "Seven directions with the founder.",
              intro:
                "I mapped the flows on a UI kit first, then designed the visual system. The founder's direction kept moving toward a space-game look, so the desktop went through seven rounds before the final.",
            },
            {
              type: "gallery",
              frame: "board",
              columns: 2,
              items: [
                { src: "/images/tff/direction-v1.webp", alt: "Desktop direction 1", caption: "Round 1", width: 1400, height: 788 },
                { src: "/images/tff/direction-v3.webp", alt: "Desktop direction 3", caption: "Round 3", width: 1400, height: 776 },
                { src: "/images/tff/direction-v5.webp", alt: "Desktop direction 5", caption: "Round 5", width: 1400, height: 788 },
                { src: "/images/tff/direction-v7.webp", alt: "Desktop direction 7, final", caption: "Round 7, final", width: 1400, height: 788 },
              ],
            },
          ],
        },
        {
          tone: "soft",
          blocks: [
            { type: "head", step: "Testing", eyebrow: "Test plan", title: "A usability study, planned task by task." },
            {
              type: "text",
              paragraphs: [
                "I wrote a moderated usability test plan for 5 to 8 participants: 16 core tasks, from registering through an invite link to gifting coins after a meeting, each with follow-up questions.",
                "It measured task success, error rate, time on task, drop-off, the System Usability Scale and Net Promoter Score. The study didn't run before the client changed direction, but the plan set out what good looked like for each flow.",
              ],
            },
          ],
        },
      ],
    },
  },
  {
    slug: "innervrse",
    title: "InnerVRse",
    kind: "Web VR experience",
    year: "2022",
    accent: "#4F46E5",
    cover: "innervrse",
    summary: "A browser-based VR space for relaxing: pick a calming 360° landscape, mix ambient sound and follow a guided breathing session.",
    tags: ["WebXR", "Spatial UI", "Live demo"],
    page: {
      kicker: "Case study · Web VR experience · 2022, updated 2026 · Live demo",
      lead: "A browser-based VR space for relaxing: pick a calming landscape, add ambient sound, and breathe along on a desktop, a phone or in a VR headset.",
      meta: [
        { icon: PenTool, label: "Role", value: "Designer and builder" },
        { icon: Globe, label: "Platform", value: "WebXR in the browser: desktop, phone and VR headsets" },
        { icon: Code2, label: "Built with", value: "A-Frame 1.8, three.js, WebXR, Web Audio and a Canvas 2D interface" },
        { icon: Rocket, label: "Status", value: "Self-initiated. Built in 2022, finished and live in 2026" },
      ],
      links: [
        { href: "https://faizux.github.io/innerverse/", label: "Live demo" },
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
              item: { src: "/images/innervrse/splash.webp", alt: "InnerVRse start screen with an Enter Experience button under a night sky", caption: "The start screen. One button takes you in.", width: 2000, height: 1125 },
            },
          ],
        },
        {
          tone: "soft",
          blocks: [
            {
              type: "head",
              eyebrow: "Interface",
              title: "A spatial cockpit, kept simple.",
              intro:
                "Three curved glass panels sit around you: navigation on the left, the main screen in the centre and sound on the right. Hide them all with one button when you only want the view.",
            },
            {
              type: "figure",
              frame: "board",
              item: { src: "/images/innervrse/home.webp", alt: "InnerVRse navigation, landscape picker and sound mixer over a beach", caption: "Navigation, landscapes and BG Sound Tuning inside the experience", width: 2000, height: 1125 },
            },
            {
              type: "cards",
              columns: 3,
              items: [
                { icon: Globe, title: "11 landscapes", text: "360° video by Atmosphaeres, from a sunlit beach and lavender fields to a winter creek and an arctic shore." },
                { icon: MonitorSmartphone, title: "Mouse or touch", text: "On a desktop the mouse turns your head and a ring in the centre selects. On a phone, move it or drag to look around." },
                { icon: Layers, title: "VR headsets", text: "The same panels work with laser pointers from the headset's controllers." },
              ],
            },
          ],
        },
        {
          blocks: [
            {
              type: "head",
              eyebrow: "Sound and breathing",
              title: "Mix the sound, then follow the breath.",
              intro:
                "Each landscape starts with its own sound mix. Layer any of 16 sounds or pick a preset, then choose a breathing rhythm and a session length. A glowing orb grows and shrinks with each breath.",
            },
            {
              type: "gallery",
              frame: "board",
              columns: 2,
              items: [
                { src: "/images/innervrse/sounds.webp", alt: "InnerVRse sound library with 16 sounds and presets", caption: "Sound library: 16 sounds, each with its own volume, plus presets", width: 2000, height: 1125 },
                { src: "/images/innervrse/session.webp", alt: "Breathing orb over a mossy waterfall during a session", caption: "A session: breathing orb, timer and an optional chime", width: 2000, height: 1125 },
              ],
            },
            {
              type: "cards",
              columns: 4,
              items: [
                { title: "Calm · 4·6", text: "A long exhale to settle." },
                { title: "Box · 4·4·4·4", text: "Steady, even focus." },
                { title: "Relax · 4·7·8", text: "A deep unwind for sleep." },
                { title: "My Activity", text: "Sessions, minutes and day streak, saved only on your device." },
              ],
            },
          ],
        },
        {
          tone: "soft",
          blocks: [
            {
              type: "head",
              eyebrow: "2022 to 2026",
              title: "Same design, finished.",
              intro:
                "I built InnerVRse in 2022 as an A-Frame WebVR prototype. In 2026 I came back to it: library upgrades to A-Frame 1.8 and WebXR, fixes and minor tweaks, and then I put it online. The curved glass interface still follows the 2022 design.",
            },
            {
              type: "gallery",
              frame: "board",
              columns: 2,
              items: [
                { src: "/images/innervrse/ui.webp", alt: "The 2022 InnerVRse start screen", caption: "2022: the original start screen", width: 1599, height: 757 },
                { src: "/images/innervrse/cover.webp", alt: "The 2022 InnerVRse interface inside VR", caption: "2022: the original interface", width: 1596, height: 899 },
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
    cover: "gameplan",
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
    year: "2020",
    accent: "#7C3AED",
    cover: "schedule-us",
    summary:
      "A rebrand and redesign of a group-scheduling product, from a new logo to responsive web, tablet and phone screens and an interactive prototype.",
    tags: ["Rebrand", "Responsive UI", "Prototype"],
    page: {
      kicker: "Case study · Web and mobile app · 2020",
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
    slug: "logoidentity_design",
    title: "Identity Systems",
    kind: "Brand identity",
    year: "2016–19",
    accent: "#E11D48",
    cover: "identity",
    summary: "55+ logos and visual identities for clients worldwide, in healthcare, real estate, tech, beauty and more.",
    tags: ["Logo design", "Brand identity"],
    page: {
      kicker: "Brand work · 2016–2019",
      lead: "55+ logos and visual identities for clients worldwide. Two full identity systems, then a selection of marks for healthcare, real estate, technology, beauty and media.",
      meta: [
        { icon: PenTool, label: "Role", value: "Brand and visual designer" },
        { icon: Palette, label: "Scope", value: "Logos, identity systems, stationery and mockups" },
        { icon: Globe, label: "Clients", value: "US, UK, Middle East and international businesses" },
        { icon: Type, label: "Craft", value: "Custom marks, bilingual wordmarks and type treatments" },
      ],
      sections: [
        {
          blocks: [
            {
              type: "head",
              step: "Aleena",
              eyebrow: "Identity system · Aleena",
              title: "A delivery brand built on a falcon.",
              intro:
                "Aleena is a delivery service in Saudi Arabia that wanted to be known as the fastest and most trustworthy. The name means \u201con us\u201d in Arabic, so the identity had to work in Arabic and English from day one.",
            },
            {
              type: "figure",
              frame: "board",
              item: {
                src: "/images/identity/aleena/hero.webp",
                alt: "Aleena hero: a falcon in flight above the Arabic and English logo lockups",
                caption: "Arabic lockup, icon and English lockup, side by side",
                width: 2000,
                height: 1144,
              },
            },
            {
              type: "cards",
              columns: 3,
              numbered: true,
              items: [
                { title: "Falcon", text: "A symbol of pride in Arabian countries, and of speed and accuracy." },
                { title: "Delivery on time", text: "Speed lines turn the bird into motion, like a parcel on its way." },
                { title: "\u201cAyn\u201d (\u0639)", text: "The brand initial in Arabic, hidden in the shape of the mark." },
              ],
            },
            {
              type: "figure",
              frame: "board",
              item: {
                src: "/images/identity/aleena/concept.webp",
                alt: "Aleena concept: falcon plus delivery on time plus the Arabic letter Ayn equals the Aleena icon",
                caption: "Falcon + on-time delivery + \u201cAyn\u201d = the Aleena icon",
                width: 2000,
                height: 680,
              },
            },
          ],
        },
        {
          tone: "soft",
          blocks: [
            { type: "head", step: "Aleena in use", eyebrow: "Aleena · System and uses", title: "One mark, from app icon to truck." },
            {
              type: "figure",
              frame: "board",
              item: {
                src: "/images/identity/aleena/logo-system.webp",
                alt: "Aleena logo system: lockups on navy and amber, three app icons and the Arabic wordmark",
                caption: "Two colours, two scripts and an app icon that holds up at small sizes",
                width: 2000,
                height: 1263,
              },
            },
            {
              type: "gallery",
              frame: "board",
              columns: 2,
              items: [
                { src: "/images/identity/aleena/van.webp", alt: "Aleena delivery van livery", caption: "Delivery van", width: 2000, height: 811 },
                { src: "/images/identity/aleena/truck.webp", alt: "Aleena truck and trailer livery", caption: "Truck and trailer", width: 2000, height: 878 },
                { src: "/images/identity/aleena/posters.webp", alt: "Aleena posters in Arabic and English", caption: "Posters in Arabic and English", width: 2000, height: 1241 },
                { src: "/images/identity/aleena/uniform.webp", alt: "Aleena polo shirt uniform", caption: "Driver uniform", width: 1757, height: 2090 },
              ],
            },
          ],
        },
        {
          blocks: [
            {
              type: "head",
              step: "Amal",
              eyebrow: "Identity system · Amal Hair Salon",
              title: "A salon mark drawn in a few strokes.",
              intro:
                "A logo for Amal Hair Salon: a face and flowing hair in a few pink strokes, set beside a script wordmark. It works on white, on dark photography and on the salon\u2019s street sign.",
            },
            {
              type: "figure",
              frame: "tile",
              narrow: true,
              item: { src: "/images/identity/amal/logo.webp", alt: "Amal Hair Salon logo", width: 1000, height: 340 },
            },
            {
              type: "gallery",
              frame: "board",
              columns: 2,
              items: [
                { src: "/images/identity/amal/portrait.webp", alt: "Amal logo in white on a dark portrait photo", caption: "On dark photography", width: 1000, height: 656 },
                { src: "/images/identity/amal/tools.webp", alt: "Amal logo on salon tools and products", caption: "On salon tools and products", width: 1000, height: 654 },
                { src: "/images/identity/amal/styling.webp", alt: "Amal campaign image with a stylist blow-drying hair", caption: "Campaign image", width: 1000, height: 662 },
                { src: "/images/identity/amal/signage.webp", alt: "Amal hanging street sign on a brick building", caption: "Street sign", width: 1000, height: 741 },
              ],
            },
          ],
        },
        {
          tone: "soft",
          blocks: [
            {
              type: "head",
              step: "Selected marks",
              eyebrow: "Selected marks",
              title: "A mark for every kind of business.",
              intro: "More logos from freelance work, from a virtual health assistant to a flying club. Click any mark to see it larger.",
            },
            {
              type: "gallery",
              frame: "tile",
              columns: 4,
              items: (
                [
                  ["hiro", "Hiro, a virtual health assistant"],
                  ["happy-tummy", "Happy Tummy"],
                  ["vipertec", "ViperTec"],
                  ["jack-dunn-flying-club", "Jack Dunn Flying Club"],
                  ["rapid-review-challenge", "Rapid Review Challenge"],
                  ["starline-building", "Starline Building Co"],
                  ["victra-beauty", "Victra Beauty Services"],
                  ["advanced-pain-tulsa", "Advanced Pain of Tulsa"],
                  ["delmy", "Delmy Jewelry"],
                  ["biochemunity", "BioChemunity"],
                  ["cgmp-academy", "CGMP Academy"],
                  ["board-stiff", "Board Stiff Design"],
                  ["denzil-lacey", "Denzil Lacey"],
                  ["dinue", "Dinue"],
                  ["dream-real-estate", "Dream Real Estate Team"],
                  ["hayaat", "Hayaat Group of Education"],
                  ["home-accents", "@Home Accents"],
                  ["homeserve", "HomeServe"],
                  ["howsy", "Howsy"],
                  ["liox", "Liox Cleaners"],
                  ["mylifehub", "MyLifeHub"],
                  ["primar-tv", "Primär TV"],
                  ["upbeat", "Upbeat Social Innovation Forum"],
                ] as const
              ).map(([n, name]) => ({ src: `/images/identity/logos/${n}.webp`, alt: `${name} logo`, width: 1200, height: 840 })),
            },
          ],
        },
      ],
    },
  },
];

export const workBySlug = (slug: string) => WORK.find((w) => w.slug === slug || (slug === "urducanvas" && w.slug === "musawwir-ai"));

export function neighbours(slug: string) {
  const i = WORK.findIndex((w) => w.slug === slug);
  return {
    prev: WORK[(i - 1 + WORK.length) % WORK.length],
    next: WORK[(i + 1) % WORK.length],
  };
}
