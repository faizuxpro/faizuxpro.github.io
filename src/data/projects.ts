export type ShotStatus = "ready" | "draft-shot" | "architecture-preview";

export interface CaseStudyMetric {
  value: string;
  label: string;
}

export interface CaseStudyStep {
  title: string;
  detail: string;
}

export interface CaseStudy {
  slug: string;
  title: string;
  subtitle: string;
  category: "AI Product" | "Product Build" | "AI Research" | "Client UX/UI";
  period: string;
  role: string;
  statusLabel: string;
  featured: boolean;
  shotStatus: ShotStatus;
  heroImage?: string;
  heroImageAlt?: string;
  secondaryImage?: string;
  secondaryImageAlt?: string;
  liveUrl?: string;
  summary: string;
  problem: string;
  approach: string;
  outcome: string;
  metrics: CaseStudyMetric[];
  processSteps: CaseStudyStep[];
  designDecisions: string[];
  tags: string[];
}

export type ArchiveCategory = "All" | "Product UI" | "Mobile" | "Brand & Print";

export interface ArchiveItem {
  id: string;
  title: string;
  subtitle: string;
  category: Exclude<ArchiveCategory, "All">;
  year: string;
  image: string;
  shotStatus: ShotStatus;
  notes: string;
}

export const FLAGSHIP_AGENTS = [
  { name: "Coordinator", role: "Daily briefs & portfolio synthesis", color: "#8B5CF6" },
  { name: "Guest Experience", role: "Multilingual guest drafts", color: "#EC4899" },
  { name: "Reservations", role: "Bookings & calendar checks", color: "#3B82F6" },
  { name: "Operations", role: "Turnovers & cleaning dispatch", color: "#F97316" },
  { name: "Finance & Owners", role: "Payout matching & ledgers", color: "#EAB308" },
  { name: "Growth", role: "Pricing & occupancy insights", color: "#22C55E" },
  { name: "Admin", role: "System rules & workspace state", color: "#06B6D4" },
  { name: "Studio", role: "Listing copy & property assets", color: "#EF4444" },
] as const;

export const APPROVAL_STAGES = [
  {
    id: "ingest",
    step: "01",
    label: "Guest writes",
    actor: "Channel Inbox",
    summary: "Incoming guest inquiry arrives with booking context, house rules, and stay dates.",
    guardrail: "Read-only context hydration; no external action triggered.",
  },
  {
    id: "draft",
    step: "02",
    label: "Agent drafts reply",
    actor: "Guest Experience Agent",
    summary: "Specialist agent synthesizes property notes and drafts a localized response.",
    guardrail: "Prompt-injection filter + missing-data blanks instead of guessing.",
  },
  {
    id: "card",
    step: "03",
    label: "Approval card",
    actor: "Deterministic Gate",
    summary: "Rendered as a single clear decision card with tappable fill-in values and diff preview.",
    guardrail: "Payments, outbound messages, and settings changes hard-stop here.",
  },
  {
    id: "approve",
    step: "04",
    label: "Manager approves",
    actor: "Human Operator",
    summary: "Operator reviews one question and one action row—approve, edit inline, or dismiss.",
    guardrail: "Every human edit is logged as a correction signal for evals.",
  },
  {
    id: "audit",
    step: "05",
    label: "Sent & logged",
    actor: "Audit Ledger",
    summary: "Approved reply dispatches to the guest and records an immutable trace in Live Activity.",
    guardrail: "Full trace stored with actor, timestamp, and policy version.",
  },
] as const;

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: "guestnix",
    title: "Guestnix",
    subtitle: "Multi-agent AI operations software for short-term rentals, with a human approval gate",
    category: "AI Product",
    period: "2026 – Present",
    role: "Creator, Product Lead & AI Interface Designer",
    statusLabel: "Flagship · Working product",
    featured: true,
    shotStatus: "ready",
    heroImage: "/images/covers/guestnix.webp",
    heroImageAlt:
      "Guestnix command screen displaying Needs You approval queue, Live Activity feed, 8 AI agent statuses, and Homes Today overview",
    secondaryImage: "/images/guestnix-team.jpg",
    secondaryImageAlt: "The eight Guestnix specialist AI agents",
    liveUrl: "https://guestnix.com",
    summary:
      "Short-term rental operators juggle a PMS, channel manager, messaging inbox, cleaning scheduler, and spreadsheets. Guestnix unifies operations into one workspace where eight specialist AI agents prepare routine work and the manager approves anything consequential.",
    problem:
      "Hospitality operators cannot afford autonomous AI hallucinating a refund, leaking door codes, or sending an unverified message to a guest. Yet reviewing raw chat logs across disconnected tools creates even more cognitive load.",
    approach:
      "Started with real customer discovery by designing and selling a standalone Short-Term Rental Digital Welcome Guidebook, then translated operator feedback into modular PRDs, a 5-part agent reliability architecture, and a calm approval-first command UI directed with Claude Code and Codex.",
    outcome:
      "Shipped a working full-stack application and launch site backed by 1,100+ automated tests, 78+ agent evaluation cases, and 2 security audits before launch.",
    metrics: [
      { value: "8", label: "Specialist AI agents in one thread" },
      { value: "1,100+", label: "Automated tests in 160 files" },
      { value: "78+", label: "Agent evaluation & safety cases" },
      { value: "2", label: "Security audits before launch" },
    ],
    processSteps: [
      {
        title: "Requirements first",
        detail:
          "Authored 24 written specs covering data modeling, agent harness, safety constraints, and screen-level acceptance criteria.",
      },
      {
        title: "Mock up, then build",
        detail:
          "Every visible interaction was validated as an interactive mockup before AI coding agents modified application state.",
      },
      {
        title: "Done means used",
        detail:
          "Features counted as complete only after live verification in the running browser app with real worker queues.",
      },
      {
        title: "No silent cuts",
        detail:
          "Every phase logged intended scope versus simplifications so product trade-offs stayed explicit and intentional.",
      },
    ],
    designDecisions: [
      "One clear decision at a time: each agent proposal arrives as a structured card showing what, where, content, one question, and one action row.",
      "Drafts as fill-in sentences: every system parameter in a proposal is inline and tappable; missing fields remain explicit blanks rather than fabricated guesses.",
      "Colour means an agent or a status: the shell stays monochrome stone, ink, and white so visual attention lands exclusively on exceptions and agent ownership.",
      "Show less first: deep execution traces open on demand; failures stay one quiet line; every empty state offers an immediate next action.",
      "5-part reliability architecture: audit logs, deterministic guardrails, real-scenario eval suites, human correction logging, and hard approval gates.",
    ],
    tags: ["Multi-Agent SaaS", "Human-in-the-Loop UX", "PRDs & Evals", "Claude Code & Codex"],
  },
  {
    slug: "urducanvas",
    title: "UrduCanvas",
    subtitle: "Browser-based Urdu typography & graphic design editor built from 0 to 1",
    category: "Product Build",
    period: "2023 – 2024",
    role: "Creator, Product Designer & Builder",
    statusLabel: "0-to-1 Launch · Sunset Case Study",
    featured: true,
    shotStatus: "draft-shot",
    heroImage: "/images/covers/urducanvas.webp",
    heroImageAlt: "UrduCanvas browser-based RTL typography and poster canvas editor",
    summary:
      "A web-based Urdu graphic design and calligraphy editor tailored for non-technical creators—combining right-to-left (RTL) Nastaliq typography controls, template flows, and layer editing directly in the browser.",
    problem:
      "Mainstream web design tools lacked proper Urdu Nastaliq kerning, ligature handling, and RTL layout workflows, forcing creators onto heavy desktop software or fragmented mobile apps.",
    approach:
      "Owned end-to-end UX architecture, canvas workspace design, RTL typography toolbar, template workflows, and MERN-stack implementation with AI-assisted coding and developer coordination.",
    outcome:
      "Reached 2,500–3,000 registered users in its first year purely through organic search. A paid-plan test showed weak willingness to pay, so I wound the product down deliberately—and kept the lesson that shaped Guestnix: organic traffic does not validate willingness to pay.",
    metrics: [
      { value: "2,500–3K", label: "Organic registered users in Year 1" },
      { value: "0 → 1", label: "MERN web canvas built & launched" },
      { value: "RTL", label: "Custom Urdu typography workspace" },
      { value: "$0", label: "Ad spend — all growth from search" },
    ],
    processSteps: [
      {
        title: "Creator workflow mapping",
        detail: "Mapped how social creators compose Urdu poetry, thumbnails, and posters without desktop Illustrator skills.",
      },
      {
        title: "Canvas & RTL toolbar",
        detail: "Designed an approachable canvas workspace with font selectors, stroke/shadow presets, layers, and export controls.",
      },
      {
        title: "Organic growth loop",
        detail: "Indexed Urdu design templates for search discovery, driving steady signups without paid acquisition.",
      },
      {
        title: "Monetization retrospective",
        detail: "Evaluated paid conversion honestly and sunset the product rather than over-investing into a non-paying segment.",
      },
    ],
    designDecisions: [
      "Kept canvas tools immediately visible on-screen for non-technical users instead of burying typography controls in nested panels.",
      "Prioritized pre-styled Nastaliq presets and instant template remixing over blank-canvas complexity.",
      "Built direct user feedback loops into export and template flows to uncover real usage patterns.",
    ],
    tags: ["Canvas UX", "RTL Typography", "MERN Stack", "Product Discovery"],
  },
  {
    slug: "musawwir-ai",
    title: "Musawwir AI",
    subtitle: "Multi-agent AI design studio for editable Arabic posts and campaigns",
    category: "AI Research",
    period: "2026",
    role: "AI Systems & Design Builder (GIKI-SkyLabs Capstone)",
    statusLabel: "Grade A · Applied AI Capstone",
    featured: true,
    shotStatus: "architecture-preview",
    summary:
      "An AI design studio for Arabic posts and campaigns. A team of agents writes the copy, makes the photos, sets real Arabic type and checks its own render, and every layer stays editable. Also usable from Claude as an MCP connector.",
    problem:
      "Raster image generators produce flattened pixels that designers cannot edit, move, or localize for Urdu typography—making them unusable inside structured layout tools.",
    approach:
      "Designed a JSON schema representing canvas bounds, Urdu text layers, and asset slots; fine-tuned Qwen 2.5 (~3B) on structured layout pairs and integrated a retrieval step for matching graphic assets.",
    outcome:
      "Completed with Grade A in the GIKI-SkyLabs Advanced AI Bootcamp. The prototype revealed hands-on limits of 3B-scale spatial reasoning and proved why asset retrieval requires clean metadata indexing before generation.",
    metrics: [
      { value: "Qwen 2.5", label: "~3B open model fine-tuned" },
      { value: "JSON", label: "Structured editable layout output" },
      { value: "2 wks", label: "Sprint from schema to live eval" },
      { value: "Grade A", label: "GIKI-SkyLabs Bootcamp evaluation" },
    ],
    processSteps: [
      {
        title: "Schema-first output design",
        detail: "Defined strict JSON coordinates, hierarchy, and Urdu text properties compatible with web canvas editors.",
      },
      {
        title: "Fine-tuning 3B baseline",
        detail: "Prepared structured layout training examples and fine-tuned Qwen 2.5 (~3B) for reliable JSON syntax.",
      },
      {
        title: "Asset retrieval pairing",
        detail: "Connected layout slots to a partial asset retrieval index to ground visual elements.",
      },
      {
        title: "Failure-mode analysis",
        detail: "Documented spatial overlap errors and retrieval mismatches to guide future model sizing and eval rubrics.",
      },
    ],
    designDecisions: [
      "Treated AI layout generation as structured data (editable layers) rather than a black-box image.",
      "Separated typography hierarchy from asset retrieval so each stage could be evaluated independently.",
      "Used qualitative layout inspection to connect model capacity directly to visual craft quality.",
    ],
    tags: ["Fine-Tuning", "Qwen 2.5 (3B)", "Structured JSON", "Applied AI"],
  },
  {
    slug: "xitplan",
    title: "XitPlan",
    subtitle: "Fintech savings & financial accountability mobile app UX/UI",
    category: "Client UX/UI",
    period: "2022",
    role: "Lead Product & UI/UX Designer",
    statusLabel: "Client Product · Full System",
    featured: true,
    shotStatus: "draft-shot",
    heroImage: "/images/xitplan.jpg",
    heroImageAlt: "XitPlan mobile fintech screens showing goals, money management, and budgets",
    summary:
      "A behavioral fintech app helping users stay accountable to savings targets through clear daily goals, budget distribution bars, and partner check-ins.",
    problem:
      "Traditional budgeting apps overwhelm people with retrospective spreadsheets instead of showing actionable daily progress toward concrete savings milestones.",
    approach:
      "Delivered secondary research synthesis, personas and empathy maps, a feature-priority matrix with the client, closed card sorting for the information architecture, mid-fidelity wireframes, a style guide and an interactive Figma prototype.",
    outcome:
      "Equipped the startup team with developer-ready flows covering goal creation, weekly spend nudges, XP accountability streaks, and category budget distribution.",
    metrics: [
      { value: "47", label: "Screens in the shared case study" },
      { value: "End-to-End", label: "Flows, IA, UI & prototypes" },
      { value: "Mobile", label: "iOS & Android responsive patterns" },
    ],
    processSteps: [
      {
        title: "Behavioral goal framing",
        detail: "Structured daily micro-contributions and accountability partner nudges above raw transaction tables.",
      },
      {
        title: "Money management hub",
        detail: "Organized Xit Pay, Payments, Accounts, Budgets, and Analytics into a scannable 3x3 service grid.",
      },
      {
        title: "Style guide & prototype",
        detail: "Built a style guide and an interactive Figma prototype, then prepared the developer handover.",
      },
    ],
    designDecisions: [
      "Paired remaining monthly budget numbers with immediate directional feedback (+15% on track) to reduce financial anxiety.",
      "Used progressive disclosure on goal cards so users can mark done, inspect details, or skip in one tap.",
    ],
    tags: ["Fintech UX", "Design Systems", "Figma", "Mobile App"],
  },
  {
    slug: "loc-stylist",
    title: "LOC Stylist (LocArt Studio)",
    subtitle: "Salon booking & community mobile experience shipped to iOS and Android",
    category: "Client UX/UI",
    period: "2023 – 2024",
    role: "Product & Mobile UI/UX Designer",
    statusLabel: "Client Product · Shipped to App Stores",
    featured: false,
    shotStatus: "draft-shot",
    heroImage: "/images/locstylist.jpg",
    heroImageAlt: "LOC Stylist mobile home screen iterations v1 and v2",
    summary:
      "End-to-end mobile UX flows and iterative home screen exploration for a specialty hair-care and salon booking platform.",
    problem:
      "Booking specialty loc care required juggling DMs, unclear service tiers, and scattered education resources—leading to drop-offs before appointment confirmation.",
    approach:
      "Explored multiple home screen hierarchy directions (v1 high-contrast grid vs. v2 editorial explore cards) alongside stylist discovery and booking flows for client agency handoff.",
    outcome:
      "The client's development agency built and shipped the production iOS and Android applications directly from the finalized Figma deliverables.",
    metrics: [
      { value: "iOS + Android", label: "Built by client agency from designs" },
      { value: "v1 / v2", label: "Iterative home IA comparisons" },
      { value: "Booking", label: "End-to-end service discovery flow" },
    ],
    processSteps: [
      {
        title: "Home hierarchy iteration",
        detail: "Compared utility-first 2x3 action tiles against content-led editorial banners to balance bookings and education.",
      },
      {
        title: "Booking & service flows",
        detail: "Mapped stylist selection, service options, store access, and profile states for clean engineering execution.",
      },
    ],
    designDecisions: [
      "Elevated primary salon booking and store shortcuts above secondary social links.",
      "Delivered annotated screen variants so stakeholders could sign off cleanly before mobile engineering.",
    ],
    tags: ["Mobile UX", "Booking Flow", "Client Handoff", "iOS & Android"],
  },
  {
    slug: "technology-for-the-future",
    title: "Technology for the Future",
    subtitle: "Accessible student-sponsor portal & gamified achievement system",
    category: "Client UX/UI",
    period: "2021 · 4 Months",
    role: "UX Designer (Contract)",
    statusLabel: "Contract · Web Portal",
    featured: false,
    shotStatus: "draft-shot",
    heroImage: "/images/tff-gamification.jpg",
    heroImageAlt: "Technology for the Future gamified achievement screen with keys and hero badge",
    summary:
      "Information architecture, accessible interaction flows, and gamified milestone mechanics connecting students with educational sponsors.",
    problem:
      "Students needed clear motivation to document learning milestones while sponsors needed an intuitive, accessible portal to understand impact and award support.",
    approach:
      "Partnered directly with front-end engineers to structure accessible web portal navigation alongside an engaging key-unlock and 'Become Hero' sponsorship mechanic.",
    outcome:
      "Delivered responsive portal flows and gamification UI specifications enabling smooth front-end implementation.",
    metrics: [
      { value: "4 mos", label: "Embedded contract delivery" },
      { value: "A11y", label: "Accessibility-focused portal IA" },
      { value: "Gamified", label: "Milestone key & sponsor rewards" },
    ],
    processSteps: [
      {
        title: "Portal information architecture",
        detail: "Aligned student milestone tracking and sponsor discovery under clear, accessible navigation.",
      },
      {
        title: "Gamification mechanics",
        detail: "Designed progressive key-unlock visual feedback ('Dream Pack', milestone meter, share actions) to drive sponsor engagement.",
      },
    ],
    designDecisions: [
      "Balanced playful milestone rewards for students with clear, high-contrast sponsorship actions.",
      "Collaborated directly with front-end engineers on responsive breakpoints and interaction states.",
    ],
    tags: ["Accessibility", "Gamification", "Web Portal", "IA"],
  },
];

export const ARCHIVE_ITEMS: ArchiveItem[] = [
  {
    id: "scheduleus",
    title: "Schedule Us",
    subtitle: "Group event & study meetup coordination mobile app",
    category: "Mobile",
    year: "2022",
    image: "/images/scheduleus.jpg",
    shotStatus: "ready",
    notes: "Onboarding, login, and event dashboard flows designed to solve multi-person scheduling friction.",
  },
  {
    id: "gameplan",
    title: "GamePlan",
    subtitle: "3D spatial equipment planning desktop interface",
    category: "Product UI",
    year: "2022",
    image: "/images/gameplan.jpg",
    shotStatus: "ready",
    notes: "High-contrast dark desktop workspace uniting 3D viewport manipulation with build/plan mode sidebars.",
  },
  {
    id: "noah-portal",
    title: "NOAH Portal",
    subtitle: "Procurement & inventory analytics SaaS workspace",
    category: "Product UI",
    year: "2021",
    image: "/images/noah-portal.jpg",
    shotStatus: "draft-shot",
    notes: "Itemized manufacturer table, category filters, and project spend comparison charts.",
  },
  {
    id: "gas-detector",
    title: "Gas Detection HMI",
    subtitle: "Industrial sensor threshold & alarm touch interface",
    category: "Product UI",
    year: "2021",
    image: "/images/gas-detector.jpg",
    shotStatus: "draft-shot",
    notes: "Localized industrial control UI with immediate green/amber/red sensor status coding (In Use, Removed, Blocked).",
  },
  {
    id: "innervrse",
    title: "innerVRse",
    subtitle: "VR mindfulness & ambient soundscape interface",
    category: "Product UI",
    year: "2022",
    image: "/images/innervrse.jpg",
    shotStatus: "draft-shot",
    notes: "Spatial 3-panel VR cockpit for selecting 20+ relaxing landscapes and mixing ambient audio sliders.",
  },
  {
    id: "brandbassador",
    title: "Brandbassador",
    subtitle: "Creator mission & brand reward mobile app screens",
    category: "Mobile",
    year: "2022",
    image: "/images/brandbassador.jpg",
    shotStatus: "draft-shot",
    notes: "Brand discovery grid, mission tab navigation, and creator profile UI.",
  },
  {
    id: "arabic-services",
    title: "Arabic Services & Learning App",
    subtitle: "RTL Arabic consumer marketplace & learning UI",
    category: "Mobile",
    year: "2022",
    image: "/images/arabic-services-app.jpg",
    shotStatus: "draft-shot",
    notes: "Right-to-left Arabic navigation, category directory, and specialist profile cards.",
  },
  {
    id: "elearning-app",
    title: "Mobile E-Learning Portal",
    subtitle: "Student assignment tracker & profile mobile UI",
    category: "Mobile",
    year: "2021",
    image: "/images/elearning-app.jpg",
    shotStatus: "draft-shot",
    notes: "Action-oriented daily assignment queue and video lesson tracker.",
  },
  {
    id: "service-portal",
    title: "Network Service Qualifications",
    subtitle: "Enterprise telecom order & qualification table UI",
    category: "Product UI",
    year: "2020",
    image: "/images/service-portal.jpg",
    shotStatus: "draft-shot",
    notes: "Dense data table with connection speed metrics, status badges, and search filtering.",
  },
  {
    id: "medical-emails",
    title: "Christus Health Email UX",
    subtitle: "Appointment confirmation & reminder email system",
    category: "Brand & Print",
    year: "2021",
    image: "/images/medical-emails.jpg",
    shotStatus: "draft-shot",
    notes: "Spanish-language patient confirmation templates structured for mobile scannability and rapid confirmation.",
  },
  {
    id: "logos-collection",
    title: "Identity & Mark Collection",
    subtitle: "Selected brand marks (Hiro, Delmy, CGMP, Al Calderon)",
    category: "Brand & Print",
    year: "2018 – 2022",
    image: "/images/logos.jpg",
    shotStatus: "ready",
    notes: "Custom logo geometry and identity systems across healthcare AI, real estate, jewelry, and biotech.",
  },
  {
    id: "mystaffhub",
    title: "MyStaffHub Brand Guidelines",
    subtitle: "Visual identity system & brand documentation",
    category: "Brand & Print",
    year: "2020",
    image: "/images/mystaffhub-brand.jpg",
    shotStatus: "draft-shot",
    notes: "Logomark construction, color system, and corporate brand guideline presentation.",
  },
  {
    id: "magento-brochure",
    title: "Magento Hosting Collateral",
    subtitle: "Editorial print brochure & product positioning",
    category: "Brand & Print",
    year: "2019",
    image: "/images/magento-brochure.jpg",
    shotStatus: "draft-shot",
    notes: "Print brochure layout and technical infrastructure visual hierarchy.",
  },
];

export function getCaseStudyBySlug(slug: string): CaseStudy | undefined {
  return CASE_STUDIES.find((item) => item.slug === slug);
}
