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
  role: "AI Product Builder & Product Designer",
  headline:
    "Ten years of product and visual design — now conceiving, specifying and shipping AI products from 0 to 1, built with AI coding agents.",
  shortBio:
    "I bridge product ownership, human-AI interaction design and fast, working builds: from written specs, guardrails and evaluation cases to Figma systems and a running product.",
  availability: "Open to product roles on AI teams, and to AI agent and design projects · Remote, UK/EU & US ET overlap",
  location: "Rawalpindi, Pakistan (UTC+5)",
  email: "faizulhassan.edu@gmail.com",
  linkedin: "https://www.linkedin.com/in/itsfaizsi",
  linkedinDisplay: "linkedin.com/in/itsfaizsi",
  guestnixUrl: "https://guestnix.com",
  guestnixDisplay: "guestnix.com",
  resumePath: "/Faizul-Hassan-Resume-2026.pdf",
  resumes: [
    { label: "Product roles", detail: "Product Owner · APM · Technical PM", href: "/resume/Faizul-Hassan-Resume-Product.pdf" },
    { label: "Design roles", detail: "AI Product Designer · UX/UI", href: "/resume/Faizul-Hassan-Resume-Design.pdf" },
  ],
  openTo: ["Product Owner", "Associate / Technical PM", "Forward-deployed PM", "AI Product Designer"],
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
      role: "Creator & Product Lead — AI operations software for short-term rentals",
      period: "2026 – Present",
      context: "Solo AI-native product · guestnix.com",
      link: "https://guestnix.com",
      highlights: [
        "Conceived, specified, and led end-to-end delivery of an AI-native short-term rental operations platform coordinating guest messaging, turnover, and maintenance with human-in-the-loop approval guardrails.",
        "Authored modular PRDs, approval UX, safety constraints, and evaluation/tracing test cases while directing AI coding agents (Claude Code, Codex) to build and test the live web app and launch site.",
        "Previously designed and sold a standalone Short-Term Rental Digital Guidebook to hospitality customers, translating real operator feedback into Guestnix’s core workflow.",
      ],
    },
    {
      id: "urducanvas",
      company: "UrduCanvas",
      role: "Creator & Product Lead — Browser-Based Urdu Design Editor",
      period: "2023 – 2024",
      context: "Self-initiated MERN product · 2,500–3,000 organic users",
      highlights: [
        "Designed and shipped a browser-based Urdu typography and graphic design editor from 0 to 1, owning UX architecture, canvas interface design, user feedback loops, and developer coordination.",
        "Grew to 2,500–3,000 registered users in its first year through organic search. A paid-plan test showed weak willingness to pay, so I wound it down and carried the lesson into Guestnix: validate payment early.",
      ],
    },
    {
      id: "ux-avenue",
      company: "UX Avenue",
      role: "Independent Product Designer",
      period: "Jan 2022 – 2023",
      context: "Independent design practice",
      highlights: [
        "Delivered end-to-end UX/UI design for web applications and business software, translating complex requirements into structured user flows, reusable Figma component libraries, and interactive prototypes.",
        "Conducted information architecture audits and usability reviews to simplify multi-step operational workflows and improve developer handoff clarity.",
      ],
    },
    {
      id: "tff",
      company: "Technology for the Future",
      role: "UX Designer (Contract)",
      period: "2021 · 4 Months",
      context: "Student-sponsor web portal",
      highlights: [
        "Designed an accessibility-focused student-and-sponsor web portal, owning information architecture, gamification mechanics, responsive UI, and direct handoff with front-end engineers.",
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
        "0-to-1 Product Ownership",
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
