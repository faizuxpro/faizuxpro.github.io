export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  period: string;
  context: string;
  highlights: string[];
  link?: string;
}

export interface EducationItem {
  institution: string;
  program: string;
  period: string;
  note?: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface CertificationItem {
  title: string;
  issuer: string;
  year: string;
}

export const PROFILE = {
  name: "Faizul Hassan",
  role: "AI Product Designer & Design Engineer",
  headline:
    "Ten years of product and visual design — now conceiving, specifying and shipping AI products from 0 to 1, built with AI coding agents.",
  shortBio:
    "I bridge product thinking, human-AI interaction design and fast, working builds: from written specs, guardrails and evaluation cases to Figma systems and a running product.",
  availability: "Open to AI product design and design engineering roles, and to AI agent projects · Remote, UK/EU & US ET overlap",
  location: "Rawalpindi, Pakistan (UTC+5)",
  linkedin: "https://www.linkedin.com/in/itsfaizsi",
  linkedinDisplay: "linkedin.com/in/itsfaizsi",
  github: "https://github.com/faizux",
  guestnixUrl: "https://guestnix.com",
  guestnixDisplay: "guestnix.com",
  resumePath: "/Faizul-Hassan-Resume-AI-Product-Designer.pdf",
  /** "How I design AI products", the 16-page process deck. */
  processPath: "/faiz-how-i-design-ai-products.pdf",
  openTo: ["AI Product Designer", "Design Engineer"],
  timezone: "Rawalpindi, Pakistan · UTC+5 · overlaps UK/EU hours and US Eastern mornings",
  toolkit: [
    "Claude Code",
    "Codex",
    "Cursor",
    "n8n",
    "LLM APIs & tool calling",
    "Evals & tracing",
    "Figma",
    "Next.js",
    "Supabase",
  ],
  stats: [
    { value: "10 yrs", label: "Product, UI/UX & visual craft" },
    { value: "5.0 ★", label: "35+ Freelancer.com client reviews" },
    { value: "0 → 1", label: "AI-native SaaS shipped with agents" },
    { value: "30+", label: "Global web, mobile & brand deliveries" },
  ],
  experience: [
    {
      id: "guestnix",
      company: "Guestnix",
      role: "Founder & Product Designer — AI operations software for short-term rentals",
      period: "2025 – Present",
      context: "Private beta, looking for first pilot properties · guestnix.com",
      link: "https://guestnix.com",
      highlights: [
        "Conceived, specified, and led end-to-end delivery of an AI-native short-term rental operations platform coordinating guest messaging, turnover, and maintenance with human-in-the-loop approval guardrails.",
        "Authored modular PRDs, approval UX, safety constraints, and evaluation/tracing test cases while directing AI coding agents (Claude Code, Codex) to build and test the live web app and launch site.",
        "Previously designed and sold a standalone Short-Term Rental Digital Guidebook to hospitality customers, translating real operator feedback into Guestnix’s core workflow.",
      ],
    },
    {
      id: "urducanvas",
      company: "Musawwir AI (formerly UrduCanvas)",
      role: "Founder & Product Designer — AI design studio for Arabic social posts",
      period: "2023 – 2026",
      context: "UrduCanvas 2023–24 (2,500–3,000 organic users), rebuilt as Musawwir AI in 2026 · musawwir.app",
      highlights: [
        "Designed and shipped a browser-based Urdu typography and graphic design editor from 0 to 1, owning UX architecture, canvas interface design, user feedback loops, and developer coordination.",
        "Grew to 2,500–3,000 registered users in its first year through organic search. A paid-plan test showed weak willingness to pay, so I wound it down and carried the lesson into Guestnix: validate payment early.",
      ],
    },
    {
      id: "family-platform",
      company: "Family management platform (NDA)",
      role: "Product Designer",
      period: "2023 – 2025",
      context: "Platform for large, multi-household families · details under NDA",
      highlights: [
        "Designed the product for organising large, multi-household families: members and households, roles, shared plans and everyday admin. My largest project to date.",
      ],
    },
    {
      id: "ux-avenue",
      company: "UX Avenue",
      role: "Product Designer",
      period: "Jan 2022 – 2023",
      context: "UX/UI for web apps and business software",
      highlights: [
        "Delivered end-to-end UX/UI design for web applications and business software, translating complex requirements into structured user flows, reusable Figma component libraries, and interactive prototypes.",
        "Conducted information architecture audits and usability reviews to simplify multi-step operational workflows and improve developer handoff clarity.",
      ],
    },
    {
      id: "locart",
      company: "LocArt Stylist",
      role: "Product & UI/UX Designer (client project)",
      period: "2021 – 2024",
      context: "Salon booking app and studio app · built for Android by the client's agency",
      highlights: [
        "Designed booking, classes, merch and a rewards club for a loc salon, plus a role-based studio app for the team.",
      ],
    },
    {
      id: "tff",
      company: "Technology for the Future (WUV)",
      role: "Product Designer (Freelance)",
      period: "2021",
      context: "Gamified mentoring app, mobile and desktop",
      highlights: [
        "Designed the reward system (keys, hero stars, levels, coins) and the product flows across about 175 mobile and desktop screens, and wrote the usability test plan.",
      ],
    },
    {
      id: "freelance",
      company: "Freelancer.com & Upwork",
      role: "UI/UX & Visual Designer (Global Remote Clients)",
      period: "2016 – Present",
      context: "Preferred Freelancer Program · US, UK & international clients",
      highlights: [
        "Delivered dedicated UI/UX design for web and mobile client applications alongside 30+ brand identity, logo, editorial, and marketing design engagements across US, UK, and international markets.",
        "Maintained a 5.0 rating across 35+ reviews with repeat direct engagements across fintech, healthcare, SaaS, and consumer mobile.",
      ],
    },
  ] satisfies ExperienceItem[],
  education: [
    {
      institution: "Virtual University of Pakistan",
      program: "BS Computer Science",
      period: "2024 – Present",
      note: "Data Structures, OOP, Operating Systems, Networks, Linear Algebra",
    },
    {
      institution: "Ghulam Ishaq Khan Institute (GIKI)",
      program: "Advanced AI Bootcamp — Applied AI Systems & LLM Workflows",
      period: "2026",
      note: "Graduated Grade A · Capstone: Musawwir AI",
    },
    {
      institution: "Government College University, Faisalabad",
      program: "BS (Hons) Biochemistry",
      period: "2016 – 2020",
    },
  ] satisfies EducationItem[],
  skills: [
    {
      category: "Product & AI Systems",
      items: [
        "0-to-1 Product Design",
        "PRDs & User Stories",
        "Acceptance Criteria",
        "Human-in-the-Loop AI Workflows",
        "LLM APIs & Tool Calling",
        "Deterministic Guardrails",
        "Evals & Observability Tracing",
        "Claude Code · Cursor · Codex · n8n",
      ],
    },
    {
      category: "UX/UI & Visual Design",
      items: [
        "End-to-End Product Design",
        "Figma Design Systems & Variables",
        "Information Architecture",
        "User Flows & Wireframing",
        "Usability Testing & Audits",
        "RTL Typography & Canvas UX",
        "Brand & Visual Systems",
        "Illustrator & Photoshop",
      ],
    },
    {
      category: "Technical Literacy",
      items: [
        "Next.js / React apps built with AI coding agents",
        "HTML5 / CSS3",
        "Data models & schemas (Supabase / PostgreSQL)",
        "REST APIs & webhooks (spec level)",
        "Git workflows",
      ],
    },
  ] satisfies SkillGroup[],
  certifications: [
    { title: "AI Engineer Path", issuer: "Scrimba", year: "2026" },
    { title: "Agent Harness, Evals & Observability", issuer: "Frontend Masters", year: "2026" },
    { title: "Product Analytics (PAC)", issuer: "Product School", year: "2022" },
    { title: "Enterprise Design Thinking", issuer: "IBM", year: "2022" },
    { title: "UX Design Foundation", issuer: "Google", year: "2021" },
  ] satisfies CertificationItem[],
} as const;
