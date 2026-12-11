"use client";

import { useState } from "react";
import Link from "next/link";
import { PROFILE } from "@/data/profile";
import { EmailLink } from "@/components/EmailLink";
import { CASE_STUDIES } from "@/data/projects";
import wpData from "@/data/pre-ai-content.json";

type ExhibitId = string;

// Buttons — soft, solid, clearly clickable
const BTN =
  "inline-flex items-center justify-center gap-2.5 h-12 px-6 rounded-xl text-[0.95rem] font-semibold tracking-[-0.01em] transition-colors no-underline";
const BTN_PRIMARY = `${BTN} bg-[#0E292E] text-white hover:bg-[#0E6B62]`;
const BTN_LIVE = `${BTN} bg-[#0E6B62] text-white hover:bg-[#0E292E]`;
const BTN_GHOST = `${BTN} border-[1.5px] border-[#0E292E] text-[#0E292E] hover:bg-[#0E292E] hover:text-white`;

function splitName(raw: string) {
  const [name, role = ""] = raw.split(/\s+-\s+/).map((s) => s.replace(/\s+/g, " ").trim());
  return { name, role };
}

function SegTabs({
  value,
  onChange,
  options,
}: {
  value: string;
  onChange: (id: string) => void;
  options: { id: string; label: string }[];
}) {
  return (
    <div role="tablist" className="inline-flex p-1 gap-1 bg-[#EEF3F2] rounded-xl">
      {options.map((o) => {
        const on = o.id === value;
        return (
          <button
            key={o.id}
            type="button"
            role="tab"
            aria-selected={on}
            onClick={() => onChange(o.id)}
            className={`h-8 px-3.5 rounded-lg text-[0.82rem] font-semibold cursor-pointer transition-colors ${
              on ? "bg-[#0E292E] text-white" : "text-[#2B3D41] hover:bg-white"
            }`}
          >
            {o.label}
          </button>
        );
      })}
    </div>
  );
}

function tidy(text: string) {
  const t = text.replace(/\s*👍\s*/g, " ").trim();
  return t.endsWith("…") ? t : `${t.replace(/[\s."“”]+$/, "")}.`;
}

function Stars({ size = 20 }: { size?: number }) {
  return (
    <span className="inline-flex gap-[3px]" role="img" aria-label="5 out of 5 stars">
      {[0, 1, 2, 3, 4].map((i) => (
        <svg key={i} width={size} height={size} viewBox="0 0 24 24" aria-hidden>
          <path
            d="M12 2.6l2.83 5.9 6.47.86-4.73 4.5 1.18 6.42L12 17.2l-5.75 3.08 1.18-6.42-4.73-4.5 6.47-.86z"
            fill="#F5B400"
            stroke="#F5B400"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
        </svg>
      ))}
    </span>
  );
}

const SANS = 'var(--font-inter), "Helvetica Neue", Helvetica, Arial, sans-serif';
const SERIF = 'var(--font-serif), Georgia, "Times New Roman", serif';

const CLIENT_LOGOS = [
  { src: "/images/wp/home/Group-25596.png", alt: "Technology for the Future" },
  { src: "/images/wp/home/Group-25597.png", alt: "Eschoola" },
  { src: "/images/wp/home/Group-25598.png", alt: "MedicalMime" },
  { src: "/images/wp/home/Group-25599.png", alt: "Sensorex" },
  { src: "/images/wp/home/Group-25600.png", alt: "AlbumSaver" },
];

const MAIN_ITEMS = [
  { id: "guestnix", label: "Guestnix", year: "2026", note: "AI operations for short-term rentals" },
  { id: "musawwir", label: "Musawwir AI", year: "2023–26", note: "Started as UrduCanvas, an Urdu design editor" },
];

type PreAiProject = {
  id: string;
  title: string;
  year: string;
  kind: string;
  headline: string;
  summary: string;
  image: string;
  href: string;
};

const PRE_AI_PROJECTS: PreAiProject[] = [
  { id: "xitplan", title: "XitPlan", year: "2022", kind: "Fintech app", headline: "", summary: "", image: "/images/covers/xitplan.webp", href: "/projects/xitplan" },
  { id: "loc-stylist", title: "LOC Stylist", year: "2023–24", kind: "Mobile app", headline: "Salon booking and education, in one app", summary: "Salon booking and education app. Flows and screens built and shipped to iOS and Android by the client's agency.", image: "/images/covers/loc-stylist.webp", href: "/projects/loc-stylist" },
  { id: "gameplan", title: "Gameplan", year: "2022", kind: "B2B software", headline: "Production planning, gamified", summary: "Production-planning software for manufacturers, using a digital twin and gamification. Visual design of the UI, icons and presentations.", image: "/images/covers/gameplan.webp", href: "/projects/gameplan-soft" },
  { id: "schedule-us", title: "Schedule Us", year: "2022", kind: "Mobile and web", headline: "Find a time that works for everyone", summary: "Group availability and event scheduling for mobile and web.", image: "/images/covers/schedule-us.webp", href: "/projects/responsive-webapp" },
  { id: "innervrse", title: "InnerVRse", year: "2022", kind: "Web VR", headline: "A calm place, right in the browser", summary: "A browser-based VR relaxation experience with calming landscapes and ambient sound.", image: "/images/covers/innervrse.webp", href: "/projects/innervrse" },
  { id: "noah-portal", title: "NOAH Portal", year: "2021", kind: "Web app", headline: "", summary: "A procurement and inventory workspace: an itemised product and manufacturer table, category filters, and charts that compare spend across projects.", image: "/images/covers/noah-portal.webp", href: "/projects/noah-portal" },
  { id: "gas-detection", title: "Gas Detection HMI", year: "2021", kind: "Industrial interface", headline: "", summary: "A touch-screen interface for an industrial gas-detection system, with localised labels and green, amber and red status coding for every sensor.", image: "/images/covers/gas-detection.webp", href: "/projects/gas-detection" },
  { id: "tff", title: "Technology for the Future", year: "2021", kind: "Web portal", headline: "Students and sponsors, one portal", summary: "Accessible student–sponsor web portal with a gamified milestone system. Four-month contract.", image: "/images/covers/tff.webp", href: "/projects/technology-for-the-future" },
  { id: "network-qualifications", title: "Network Service Qualifications", year: "2020", kind: "Enterprise tool", headline: "", summary: "An enterprise telecom tool for viewing service qualifications: a dense data table with connection speeds, status badges and search filtering.", image: "/images/covers/network-qualifications.webp", href: "/projects/network-qualifications" },
  { id: "identity", title: "Identity Systems", year: "2014–19", kind: "Branding", headline: "55+ brand marks and identities", summary: "55+ brand marks and visual identities for clients worldwide.", image: "/images/covers/identity.webp", href: "/projects/logoidentity_design" },
];

export function PortfolioHome() {
  const [activeId, setActiveId] = useState<ExhibitId>("guestnix");
  const [preAiOpen, setPreAiOpen] = useState(false);
  const activePreAi = PRE_AI_PROJECTS.find((p) => p.id === activeId && p.id !== "xitplan");

  // GuestNix interactive specimen state
  const [guestnixView, setGuestnixView] = useState<"screen" | "gate">("screen");
  const [doorFilled, setDoorFilled] = useState(false);
  const [sent, setSent] = useState(false);

  // Musawwir AI <- UrduCanvas evolution state
  const [urduStage, setUrduStage] = useState<"v2" | "v1">("v2");

  // Client reviews expansion
  const [showAllReviews, setShowAllReviews] = useState(false);

  const guestnix = CASE_STUDIES.find((c) => c.slug === "guestnix")!;
  const urducanvas = CASE_STUDIES.find((c) => c.slug === "urducanvas")!;
  const musawwir = CASE_STUDIES.find((c) => c.slug === "musawwir-ai")!;

  return (
    <div
      id="top"
      className="min-h-screen bg-white text-[#0C1B1E] selection:bg-[#0E292E] selection:text-white"
      style={{ fontFamily: SANS, lineHeight: 1.55 }}
    >
      {/* ================================================================= */}
      {/* DEEP PINE POSTER HEADER                                           */}
      {/* ================================================================= */}
      <header className="bg-[#0E292E] text-[#F4F8F7]">
        <div className="w-[min(90%,82rem)] mx-auto">
          <div className="flex flex-wrap justify-between items-center gap-4 py-5 border-b border-white/15 text-[0.875rem]">
            <span className="font-medium text-white/90">Independent practice</span>
            <nav aria-label="Main navigation" className="flex flex-wrap gap-7 sm:gap-11 text-white/80">
              <a href="#work" className="hover:text-white transition-colors">
                Work
              </a>
              <a href="#experience" className="hover:text-white transition-colors">
                Experience
              </a>
              <a href="#reviews" className="hover:text-white transition-colors">
                Reviews
              </a>
              <a href="#contact" className="hover:text-white transition-colors">
                Contact
              </a>
              <a
                href={PROFILE.resumePath}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 -my-2 h-10 px-5 rounded-xl bg-white text-[#0E292E] font-semibold hover:bg-[#7CF0C8] transition-colors"
              >
                Resume
              </a>
            </nav>
          </div>

          <h1 className="font-bold text-[clamp(3.2rem,11vw,10rem)] leading-[0.95] tracking-[-0.045em] py-[clamp(1.75rem,3.6vw,3.4rem)] -ml-[0.03em]">
            Faizul Hassan
          </h1>

          <div className="grid md:grid-cols-[1fr_1.65fr_auto] gap-5 md:gap-10 items-end border-t border-white/15 pt-5 pb-8">
            <p className="font-medium text-[clamp(1.05rem,1.45vw,1.3rem)] leading-[1.28] tracking-[-0.02em]">
              AI Product Builder
              <br />
              &amp; Product Designer
            </p>
            <p className="max-w-[40ch] text-[clamp(0.98rem,1.2vw,1.12rem)] leading-[1.48] text-[#B7CCD0]">
              Ten years of product and visual craft — now building software where AI agents handle
              routine operations and humans own the final decision.
            </p>
            <p className="text-[0.85rem] text-[#98B3B8] whitespace-nowrap">
              Rawalpindi · Remote
            </p>
          </div>
        </div>
      </header>

      {/* ================================================================= */}
      {/* SELECTED WORK — CLEAN 2-COLUMN EDITORIAL STAGE                    */}
      {/* ================================================================= */}
      <main className="w-[min(90%,82rem)] mx-auto">
        <section
          id="work"
          aria-labelledby="work-heading"
          className="py-[clamp(3.5rem,6vw,6rem)] grid md:grid-cols-[minmax(13.5rem,0.72fr)_minmax(0,1.95fr)] gap-12 md:gap-[clamp(3rem,6.5vw,6.5rem)] items-start"
        >
          {/* Sticky Left Index — Pure Typography, Zero Noise */}
          <div className="md:sticky md:top-10">
            <h2 id="work-heading" className="text-[0.85rem] font-medium text-[#526468] mb-5">
              Selected work
            </h2>

            <nav aria-label="Project index" className="space-y-1.5">
              {MAIN_ITEMS.map((item) => {
                const isCurrent = activeId === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveId(item.id)}
                    aria-current={isCurrent ? "true" : undefined}
                    className={`w-full text-left rounded-2xl px-4 py-3.5 cursor-pointer group transition-colors ${
                      isCurrent ? "bg-[#0E292E] text-white" : "hover:bg-[#F3F6F5]"
                    }`}
                  >
                    <span className="flex items-baseline justify-between gap-3">
                      <span
                        className={`text-[clamp(1.35rem,2vw,1.9rem)] tracking-[-0.03em] leading-[1.15] ${
                          isCurrent ? "font-semibold" : "font-normal text-[#526468] group-hover:text-[#0C1B1E]"
                        }`}
                      >
                        {item.label}
                      </span>
                      <span className={`text-[0.8rem] tabular-nums shrink-0 ${isCurrent ? "text-[#9AB6BB]" : "text-[#6B7E82]"}`}>
                        {item.year}
                      </span>
                    </span>
                    <span className={`block mt-1 text-[0.84rem] leading-[1.4] ${isCurrent ? "text-[#B7CCD0]" : "text-[#6B7E82]"}`}>
                      {item.note}
                    </span>
                  </button>
                );
              })}

              <div className="pt-3 mt-3 border-t border-[#DCE4E3]">
                <button
                  type="button"
                  onClick={() => setPreAiOpen((v) => !v)}
                  aria-expanded={preAiOpen}
                  className="w-full text-left rounded-2xl px-4 py-3.5 cursor-pointer group hover:bg-[#F3F6F5] transition-colors"
                >
                  <span className="flex items-baseline justify-between gap-3">
                    <span className="text-[clamp(1.35rem,2vw,1.9rem)] tracking-[-0.03em] leading-[1.15] text-[#526468] group-hover:text-[#0C1B1E]">
                      Pre-AI era
                    </span>
                    <span
                      aria-hidden
                      className={`text-[1.6rem] leading-none font-light text-[#526468] transition-transform duration-300 ${
                        preAiOpen ? "rotate-45" : ""
                      }`}
                    >
                      +
                    </span>
                  </span>
                  <span className="block mt-1 text-[0.84rem] leading-[1.4] text-[#6B7E82]">
                    Client and product work · 2014–24
                  </span>
                </button>

                {preAiOpen && (
                  <ul className="mt-1 ml-4 pl-3 border-l border-[#DCE4E3] space-y-0.5">
                    {PRE_AI_PROJECTS.map((p) => {
                      const isCurrent = activeId === p.id;
                      return (
                        <li key={p.id}>
                          <button
                            type="button"
                            onClick={() => setActiveId(p.id)}
                            aria-current={isCurrent ? "true" : undefined}
                            className={`w-full flex items-baseline justify-between gap-3 text-left rounded-xl px-3.5 py-2.5 cursor-pointer transition-colors ${
                              isCurrent ? "bg-[#0E292E] text-white" : "text-[#2B3D41] hover:bg-[#F3F6F5]"
                            }`}
                          >
                            <span className={`text-[1.05rem] tracking-[-0.015em] ${isCurrent ? "font-semibold" : ""}`}>
                              {p.title}
                            </span>
                            <span className={`text-[0.78rem] tabular-nums shrink-0 ${isCurrent ? "text-[#9AB6BB]" : "text-[#6B7E82]"}`}>
                              {p.year}
                            </span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>
            </nav>
          </div>

          {/* Right Live Exhibit Stage — One Focal Point at a Time */}
          <div className="min-w-0">
            {/* 1. GUESTNIX */}
            {activeId === "guestnix" && (
              <article>
                <h3 className="text-[clamp(1.85rem,3vw,2.85rem)] font-semibold tracking-[-0.032em] leading-[1.1] max-w-[22ch] mb-7">
                  Eight specialist AI agents, one human approval gate
                </h3>

                <figure className="m-0 border border-[#DCE4E3] bg-white rounded-2xl overflow-hidden">
                  <figcaption className="flex flex-wrap justify-between items-center gap-4 px-5 py-3.5 border-b border-[#DCE4E3] text-[0.84rem]">
                    <span className="flex items-center gap-2.5 text-[#2B3D41] font-medium">
                      Guestnix · AI operations for short-term rentals
                    </span>
                    <SegTabs
                      value={guestnixView}
                      onChange={(v) => setGuestnixView(v as "screen" | "gate")}
                      options={[
                        { id: "screen", label: "Product view" },
                        { id: "gate", label: "Try the approval gate" },
                      ]}
                    />
                  </figcaption>

                  {guestnixView === "screen" ? (
                    <Link href="/projects/guestnix" className="block bg-[#F3F6F5] p-4 sm:p-6 group">
                      <img
                        src={guestnix.heroImage}
                        alt={guestnix.heroImageAlt}
                        className="w-full h-auto block rounded-lg shadow-[0_18px_44px_-22px_rgba(12,27,30,0.22)] transition-transform duration-300 group-hover:-translate-y-1 rounded-lg"
                      />
                    </Link>
                  ) : (
                    <div className="bg-[#0E292E] text-[#F4F8F7] p-7 sm:p-10">
                    <div className="space-y-6 max-w-2xl py-2">
                      <p className="text-[0.85rem] text-[#A8C3C8]">
                        Guest wrote: &ldquo;Our train arrives early — can we drop our bags at 11:30
                        AM?&rdquo;
                      </p>
                      <p
                        className="text-[clamp(1.25rem,1.9vw,1.6rem)] leading-[1.42] text-white"
                        style={{ fontFamily: SERIF }}
                      >
                        Hi Aiko — Maria finishes turnover at 11:15 AM, so early bag drop at 11:30 AM
                        works. Use side gate keypad code{" "}
                        <button
                          type="button"
                          onClick={() => setDoorFilled(true)}
                          className="bg-white/12 rounded-md px-2 py-0.5 text-[#A7F3D0] underline decoration-dotted underline-offset-4 cursor-pointer hover:bg-white/20"
                        >
                          {doorFilled ? "4829#" : "[Door code]"}
                        </button>{" "}
                        when you arrive.
                      </p>
                      <div className="flex flex-wrap items-center gap-6 pt-2 text-[0.85rem] text-[#B7CCD0]">
                        {!doorFilled && (
                          <span>
                            Blocked — tap <strong className="text-white">[Door code]</strong> above.
                            Agents never guess access pins.
                          </span>
                        )}
                        {doorFilled && !sent && (
                          <button
                            type="button"
                            onClick={() => setSent(true)}
                            className="inline-flex items-center gap-2 h-11 px-5 rounded-xl bg-[#7CF0C8] text-[#0E292E] font-semibold cursor-pointer hover:bg-white transition-colors"
                          >
                            Approve &amp; send reply
                          </button>
                        )}
                        {sent && (
                          <span className="text-[#A7F3D0]">
                            Sent via Channel Inbox · Audit #4821 logged (0 guesses).
                          </span>
                        )}
                        {(doorFilled || sent) && (
                          <button
                            type="button"
                            onClick={() => {
                              setDoorFilled(false);
                              setSent(false);
                            }}
                            className="bg-transparent border-0 p-0 text-[#9AB6BB] hover:text-white underline underline-offset-4 cursor-pointer"
                          >
                            Reset
                          </button>
                        )}
                      </div>
                    </div>
                    </div>
                  )}
                </figure>

                <div className="pt-7 max-w-[60ch] space-y-6">
                  <p className="text-[1.04rem] leading-[1.65] text-[#2B3D41]">
                    {guestnix.summary} Backed by 1,100+ automated tests, 78+ agent evaluation cases and two
                    security audits.
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <a
                      href={PROFILE.guestnixUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={BTN_LIVE}
                    >
                      Visit live product · guestnix.com
                    </a>
                    <Link href="/projects/guestnix" className={BTN_GHOST}>
                      Read case study
                    </Link>
                  </div>
                </div>
              </article>
            )}

            {/* 2. MUSAWWIR AI (Evolution of UrduCanvas) */}
            {activeId === "musawwir" && (
              <article>
                <h3 className="text-[clamp(1.85rem,3vw,2.85rem)] font-semibold tracking-[-0.032em] leading-[1.1] max-w-[22ch] mb-7">
                  Urdu design tools: a 3,000-user editor, then an AI layout model
                </h3>

                <div className="border border-[#DCE4E3] bg-white rounded-2xl overflow-hidden">
                  <div className="flex flex-wrap justify-between items-center gap-4 px-5 py-3.5 border-b border-[#DCE4E3] text-[0.84rem]">
                    <span className="text-[#2B3D41] font-medium">Two products · 2023 – 2026</span>
                    <SegTabs
                      value={urduStage}
                      onChange={(v) => setUrduStage(v as "v2" | "v1")}
                      options={[
                        { id: "v2", label: "Musawwir AI (2026)" },
                        { id: "v1", label: "UrduCanvas v1 (2023–24)" },
                      ]}
                    />
                  </div>
                  <div className="bg-[#F3F6F5] p-4 sm:p-6">

                  {urduStage === "v1" && urducanvas.heroImage ? (
                    <img
                      src={urducanvas.heroImage}
                      alt={urducanvas.heroImageAlt}
                      className="w-full h-auto block shadow-[0_18px_44px_-22px_rgba(12,27,30,0.22)] rounded-lg"
                    />
                  ) : (
                    <div className="bg-[#0E292E] text-[#F4F8F7] p-8 sm:p-12 space-y-8 rounded-xl">
                      <div className="flex justify-between text-[0.82rem] text-[#9AB6BB]">
                        <span>Musawwir AI · GIKI applied-AI capstone</span>
                        <span>Fine-tuned Qwen 2.5 (~3B)</span>
                      </div>
                      <p
                        dir="rtl"
                        className="text-[clamp(2rem,4vw,3.4rem)] leading-[1.5] text-white text-right py-4 border-y border-white/15"
                        style={{ fontFamily: SERIF }}
                      >
                        مصوّر
                      </p>
                      <p className="text-[0.95rem] text-[#B7CCD0] max-w-[50ch] leading-[1.6]">
                        A prompt goes in; an editable layout comes out — Urdu text layers, positions
                        and asset slots as structured JSON instead of a flat image, so a designer can
                        still move and change every element.
                      </p>
                    </div>
                  )}
                  </div>
                </div>

                <div className="pt-7 max-w-[60ch] space-y-6">
                  <p className="text-[1.04rem] leading-[1.65] text-[#2B3D41]">
                    {urduStage === "v2" ? musawwir.summary : urducanvas.summary}
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <Link href="/projects/musawwir-ai" className={BTN_PRIMARY}>
                      Musawwir AI case study
                    </Link>
                    <Link href="/projects/urducanvas" className={BTN_GHOST}>
                      UrduCanvas v1 case study
                    </Link>
                  </div>
                </div>
              </article>
            )}

            {/* 3. XITPLAN */}
            {activeId === "xitplan" && (
              <article>
                <h3 className="text-[clamp(1.85rem,3vw,2.85rem)] font-semibold tracking-[-0.032em] leading-[1.1] max-w-[22ch] mb-7">
                  A savings-accountability app, from research to prototype
                </h3>

                <figure className="m-0 border border-[#DCE4E3] bg-white rounded-2xl overflow-hidden">
                  <figcaption className="flex flex-wrap justify-between items-center gap-4 px-5 py-3.5 border-b border-[#DCE4E3] text-[0.84rem]">
                    <span className="text-[#2B3D41] font-medium">XitPlan · Fintech startup</span>
                    <span className="text-[#6B7E82]">Research, IA, UI, Figma prototype</span>
                  </figcaption>
                  <Link href="/projects/xitplan" className="block group overflow-hidden">
                    <img
                      src="/images/covers/xitplan.webp"
                      alt="XitPlan product design screens"
                      className="w-full h-auto block transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                  </Link>
                </figure>

                <div className="pt-7 max-w-[60ch] space-y-5">
                  <p className="text-[1.04rem] leading-[1.65] text-[#2B3D41]">
                    End-to-end product design for a fintech startup: secondary research, personas,
                    a feature-priority matrix with the client, card sorting for the information
                    architecture, wireframes, a style guide and an interactive Figma prototype.
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <Link href="/projects/xitplan" className={BTN_PRIMARY}>
                      Read case study · 47 screens
                    </Link>
                    <Link href="/projects/xitplan#prototype" className={BTN_GHOST}>
                      Try the Figma prototype
                    </Link>
                  </div>
                </div>
              </article>
            )}

            {/* 4. OTHER PRE-AI PROJECTS */}
            {activePreAi && (
              <article>
                <h3 className="text-[clamp(1.85rem,3vw,2.85rem)] font-semibold tracking-[-0.032em] leading-[1.1] max-w-[22ch] mb-7">
                  {activePreAi.title}
                </h3>

                <figure className="m-0 border border-[#DCE4E3] bg-white rounded-2xl overflow-hidden">
                  <figcaption className="flex flex-wrap justify-between items-center gap-4 px-5 py-3.5 border-b border-[#DCE4E3] text-[0.84rem]">
                    <span className="text-[#2B3D41] font-medium">
                      {activePreAi.title} · {activePreAi.kind}
                    </span>
                    <span className="text-[#6B7E82] tabular-nums">{activePreAi.year}</span>
                  </figcaption>
                  <Link href={activePreAi.href} className="block group overflow-hidden">
                    <img
                      src={activePreAi.image}
                      alt={`${activePreAi.title} cover`}
                      className="w-full h-auto block transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                  </Link>
                </figure>

                <div className="pt-7 max-w-[60ch] space-y-6">
                  <p className="text-[1.04rem] leading-[1.65] text-[#2B3D41]">{activePreAi.summary}</p>
                  <div className="flex flex-wrap gap-3">
                    <Link href={activePreAi.href} className={BTN_PRIMARY}>
                      Read case study
                    </Link>
                  </div>
                </div>
              </article>
            )}
          </div>
        </section>

        {/* ================================================================= */}
        {/* EXPERIENCE & CLIENT REVIEWS                                       */}
        {/* ================================================================= */}
        <section
          id="experience"
          className="border-t-2 border-[#0E292E] py-16 grid md:grid-cols-[minmax(13.5rem,0.72fr)_minmax(0,1.95fr)] gap-10 md:gap-[clamp(3rem,6.5vw,6.5rem)]"
        >
          <h2 className="text-[0.85rem] font-medium text-[#526468]">Experience</h2>

          <div className="space-y-12">
            <dl className="divide-y divide-[#E4ECEB]">
              {PROFILE.experience.map((exp) => (
                <div
                  key={exp.id}
                  className="py-5 first:pt-0 grid sm:grid-cols-[minmax(8.5rem,0.6fr)_2fr] gap-2 sm:gap-6"
                >
                  <dt className="text-[0.875rem] text-[#6B7E82] tabular-nums pt-0.5">
                    {exp.period}
                  </dt>
                  <dd>
                    <span className="font-semibold text-[1.08rem] tracking-[-0.015em] block">
                      {exp.company}
                    </span>
                    <span className="block text-[0.94rem] text-[#526468] mt-0.5">{exp.role}</span>
                  </dd>
                </div>
              ))}
            </dl>

            <div className="grid sm:grid-cols-[minmax(8.5rem,0.6fr)_2fr] gap-2 sm:gap-6 pt-5 border-t border-[#E4ECEB]">
              <span className="text-[0.875rem] text-[#6B7E82]">Education</span>
              <span className="text-[0.94rem] text-[#2B3D41]">
                BSCS (Virtual University) · GIKI AI Bootcamp (Grade A) · BS Biochemistry
              </span>
            </div>
          </div>
        </section>

        {/* ================================================================= */}
        {/* CLIENT REVIEWS                                                    */}
        {/* ================================================================= */}
        <section
          id="reviews"
          className="border-t-2 border-[#0E292E] py-16 grid md:grid-cols-[minmax(13.5rem,0.72fr)_minmax(0,1.95fr)] gap-10 md:gap-[clamp(3rem,6.5vw,6.5rem)]"
        >
          <div className="space-y-4">
            <h2 className="text-[0.85rem] font-medium text-[#526468]">Client reviews</h2>
            <div>
              <p className="text-[clamp(1.6rem,2.4vw,2.2rem)] font-semibold tracking-[-0.03em] leading-[1.15] text-[#0C1B1E]">
                What clients say
              </p>
              <p className="text-[0.86rem] text-[#526468] mt-3 leading-[1.5]">
                A selection from clients on Upwork, Freelancer.com, Fiverr and Etsy. The Etsy reviews are for my digital guidebook app for rental hosts, the product that led to Guestnix.
              </p>
            </div>
          </div>

          <div className="flex flex-col items-start gap-5">
            {(() => {
              const first = wpData.testimonials[0];
              const { name, role } = splitName(first.name);
              return (
                <figure className="m-0 w-full bg-[#0E292E] text-[#F4F8F7] p-7 sm:p-10 rounded-2xl">
                  <span aria-hidden className="block text-[4.5rem] leading-[0.6] text-[#7CF0C8]" style={{ fontFamily: SERIF }}>
                    &ldquo;
                  </span>
                  <blockquote
                    className="m-0 mt-4 text-[clamp(1.2rem,1.8vw,1.55rem)] leading-[1.45] text-white max-w-[48ch]"
                    style={{ fontFamily: SERIF }}
                  >
                    {first.text}
                  </blockquote>
                  <figcaption className="mt-7 pt-5 border-t border-white/15 flex flex-wrap items-center justify-between gap-3">
                    <span>
                      <span className="block font-semibold">{name}</span>
                      <span className="block text-[0.86rem] text-[#9AB6BB]">{role}</span>
                    </span>
                    <span className="text-[0.82rem] text-[#9AB6BB] flex items-center gap-2">
                      <Stars size={18} /> Verified · {first.source}
                    </span>
                  </figcaption>
                </figure>
              );
            })()}

            <div className="w-full grid sm:grid-cols-2 gap-5">
              {wpData.testimonials
                .slice(1, showAllReviews ? undefined : 5)
                .map((rev, i) => {
                  const { name, role } = splitName(rev.name);
                  return (
                    <figure
                      key={i}
                      className="m-0 flex flex-col border border-[#DCE4E3] bg-white p-6 rounded-2xl"
                    >
                      <Stars />
                      <blockquote
                        className={`m-0 mt-3 flex-1 text-[0.95rem] leading-[1.6] text-[#2B3D41] ${
                          showAllReviews ? "" : "line-clamp-6"
                        }`}
                      >
                        &ldquo;{tidy(rev.text)}&rdquo;
                      </blockquote>
                      <figcaption className="mt-5 pt-4 border-t border-[#E4ECEB] flex items-end justify-between gap-3">
                        <span>
                          <span className="block font-semibold text-[0.92rem] text-[#0C1B1E]">{name}</span>
                          {role && <span className="block text-[0.8rem] text-[#6B7E82]">{role}</span>}
                        </span>
                        <span className="text-[0.75rem] text-[#6B7E82] shrink-0">{rev.source}</span>
                      </figcaption>
                    </figure>
                  );
                })}
            </div>

            {wpData.testimonials.length > 5 && (
              <button
                type="button"
                onClick={() => setShowAllReviews((v) => !v)}
                className={`${BTN_GHOST} cursor-pointer bg-transparent`}
              >
                {showAllReviews
                  ? "Show fewer reviews"
                  : "Show more reviews"}
              </button>
            )}

            <div className="w-full pt-6 mt-2 border-t border-[#E4ECEB]">
              <p className="text-[0.84rem] text-[#526468] mb-4">Some of the clients I&rsquo;ve worked with</p>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
                {CLIENT_LOGOS.map((l) => (
                  <img
                    key={l.src}
                    src={l.src}
                    alt={l.alt}
                    loading="lazy"
                    className="w-full h-auto rounded-xl border border-[#E4ECEB]"
                  />
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================= */}
        {/* CONTACT                                                           */}
        {/* ================================================================= */}
        <section
          id="contact"
          className="border-t-2 border-[#0E292E] py-16 grid md:grid-cols-[minmax(13.5rem,0.72fr)_minmax(0,1.95fr)] gap-10 md:gap-[clamp(3rem,6.5vw,6.5rem)] items-baseline"
        >
          <h2 className="text-[0.85rem] font-medium text-[#526468]">Contact</h2>
          <div className="space-y-6">
            <EmailLink showAddress className="block w-fit break-all text-[clamp(1.5rem,3.2vw,3.1rem)] font-semibold leading-[1.08] tracking-[-0.035em] text-[#0C1B1E] hover:text-[#0E6B62] transition-colors">
              Let&rsquo;s work together &rarr;
            </EmailLink>
            <p className="max-w-[52ch] text-[1rem] leading-[1.55] text-[#2B3D41]">
              {PROFILE.availability}
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <EmailLink className={BTN_PRIMARY}>
                Email me
              </EmailLink>
              <a href={PROFILE.resumePath} target="_blank" rel="noopener noreferrer" className={BTN_GHOST}>
                Resume (PDF)
              </a>
              <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer" className={BTN_GHOST}>
                LinkedIn
              </a>
              <a href={PROFILE.guestnixUrl} target="_blank" rel="noopener noreferrer" className={BTN_LIVE}> guestnix.com
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="w-[min(90%,82rem)] mx-auto flex flex-wrap justify-between gap-4 border-t border-[#DCE4E3] py-6 text-[0.84rem] text-[#6B7E82]">
        <span>Faizul Hassan · Rawalpindi (UTC+5)</span>
        <a href="#top" className="hover:text-[#0C1B1E] transition-colors">
          Back to top
        </a>
      </footer>
    </div>
  );
}
