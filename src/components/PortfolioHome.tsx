"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, BookOpen, Menu, X } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { ProjectCover } from "@/components/ProjectCover";
import type { CoverId } from "@/data/covers";
import { EmailLink } from "@/components/EmailLink";
import wpData from "@/data/pre-ai-content.json";

/** Client reviews first, then the Etsy reviews for the guidebook app. */
const REVIEWS = [...wpData.testimonials].sort((a, b) => Number(a.source === "etsy.com") - Number(b.source === "etsy.com"));

type ExhibitId = string;

// Buttons — soft, solid, clearly clickable
const BTN =
  "inline-flex items-center justify-center gap-2.5 h-12 px-6 rounded-xl text-[0.95rem] font-semibold tracking-[-0.01em] transition-colors no-underline";
const BTN_GHOST = `${BTN} border-[1.5px] border-[#0E292E] text-[#0E292E] hover:bg-[#0E292E] hover:text-white`;


function splitName(raw: string) {
  const [name, role = ""] = raw.split(/\s+-\s+/).map((s) => s.replace(/\s+/g, " ").trim());
  return { name, role };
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

/** Top navigation in the poster header. On phones it folds behind a menu button. */
function SiteNav() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  const item = "hover:text-white transition-colors max-sm:w-full max-sm:py-3 max-sm:text-[1.1rem] max-sm:border-b max-sm:border-white/10";
  return (
    <>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="site-nav"
        aria-label={open ? "Close menu" : "Open menu"}
        className="sm:hidden -my-2 -mr-2 grid place-items-center w-10 h-10 rounded-lg text-white hover:bg-white/10 transition-colors"
      >
        {open ? <X className="w-6 h-6" strokeWidth={2} aria-hidden /> : <Menu className="w-6 h-6" strokeWidth={2} aria-hidden />}
      </button>
      <nav
        id="site-nav"
        aria-label="Main navigation"
        className={`${open ? "flex" : "max-sm:hidden flex"} max-sm:w-full max-sm:flex-col max-sm:items-start flex-wrap items-center gap-x-9 gap-y-3 max-sm:gap-0 text-white/75`}
      >
        <a href="#work" onClick={close} className={item}>Work</a>
        <a href="#experience" onClick={close} className={item}>Experience</a>
        <a href="#reviews" onClick={close} className={item}>Reviews</a>
        <a href="#contact" onClick={close} className={item}>Contact</a>
        <a href={PROFILE.resumePath} target="_blank" rel="noopener noreferrer" onClick={close} className={item}>Resume</a>
        <span aria-hidden className="max-sm:hidden h-4 w-px bg-white/20" />
        <a href={PROFILE.processPath} target="_blank" rel="noopener noreferrer" onClick={close} title="How I design AI products (PDF)" className="lnk lnk-hi max-sm:mt-5 max-sm:mb-1 max-sm:text-[1.05rem]">
          <span aria-hidden className="rounded-[3px] bg-[#0E292E] px-1.5 py-[3px] text-[0.66rem] font-bold leading-none tracking-[0.05em] text-[#7CF0C8]">PDF</span>
          How I design AI products<span className="sr-only"> (PDF)</span>
        </a>
      </nav>
    </>
  );
}
const SERIF = 'var(--font-serif), Georgia, "Times New Roman", serif';

const CLIENT_LOGOS = [
  { src: "/images/wp/home/Group-25596.png", alt: "Technology for the Future" },
  { src: "/images/wp/home/Group-25597.png", alt: "Eschoola" },
  { src: "/images/wp/home/Group-25598.png", alt: "MedicalMime" },
  { src: "/images/wp/home/Group-25599.png", alt: "Sensorex" },
  { src: "/images/wp/home/Group-25600.png", alt: "AlbumSaver" },
];

const MAIN_ITEMS = [
  { id: "guestnix", label: "Guestnix", year: "2025–now", note: "AI property manager for short-term rentals" },
  { id: "musawwir", label: "Musawwir AI", year: "2023–26", note: "AI design studio for Arabic social posts" },
];

type PreAiProject = {
  id: string;
  title: string;
  year: string;
  kind: string;
  summary: string;
  cover?: CoverId;
  href: string;
  live?: { href: string; label: string };
  /** Later fixes to an older project, shown as a small star and date beside the original year. */
  updated?: { date: string; year: string; note: string };
};

const PRE_AI_PROJECTS: PreAiProject[] = [
  { id: "xitplan", title: "XitPlan", year: "2022", kind: "Fintech app", summary: "", cover: "xitplan", href: "/projects/xitplan" },
  { id: "locart-stylist", title: "LocArt Stylist", year: "2021–24", kind: "Mobile app", summary: "Booking, classes, merch and a rewards club for a loc salon, plus a studio app for the team. Built into an Android app by the client's agency.", cover: "locart", href: "/projects/locart-stylist" },
  { id: "tff", title: "Technology for the Future", year: "2021", kind: "Gamified mentoring app", summary: "WUV, a mentoring app where young people earn keys to open doors to mentors. I designed the reward system and the flows across about 175 mobile and desktop screens.", cover: "tff", href: "/projects/technology-for-the-future" },
  { id: "innervrse", title: "InnerVRse", year: "2022", updated: { date: "Dec 2026", year: "2026", note: "library upgrades, fixes and minor tweaks" }, kind: "Web VR", summary: "A browser-based VR relaxation experience with 11 calming 360° landscapes, ambient sound you mix yourself and guided breathing. Built in 2022, finished and put online in 2026.", cover: "innervrse", href: "/projects/innervrse", live: { href: "https://faizux.github.io/innerverse/", label: "Live demo" } },
  { id: "gameplan", title: "Gameplan", year: "2022", kind: "B2B software", summary: "Production-planning software for manufacturers, using a digital twin and gamification. Visual design of the UI, icons and presentations.", cover: "gameplan", href: "/projects/gameplan-soft" },
  { id: "schedule-us", title: "Schedule Us", year: "2020", kind: "Mobile and web", summary: "Group availability and event scheduling for mobile and web.", cover: "schedule-us", href: "/projects/responsive-webapp" },
  { id: "mehna", title: "Mehna", year: "2022", kind: "Arabic app concept", summary: "", href: "" },
  { id: "identity", title: "Identity Systems", year: "2016–19", kind: "Branding", summary: "55+ brand marks and visual identities for clients worldwide.", cover: "identity", href: "/projects/logoidentity_design" },
  { id: "family-platform", title: "Family platform (NDA)", year: "2023–25", kind: "Family management platform", summary: "A platform for organising large, multi-household families: members and households, roles, shared plans and the everyday admin of a big family. My largest project, covered by an NDA, so no client name or screens here. Happy to walk through it on a call.", href: "" },
];

function UpdatedMark({ updated, short, className }: { updated: NonNullable<PreAiProject["updated"]>; short?: boolean; className: string }) {
  return (
    <span className={`inline-flex items-center gap-1 whitespace-nowrap ${className}`} title={`Updated ${updated.date}: ${updated.note}`}>
      <svg viewBox="0 0 12 12" className="w-2.5 h-2.5 shrink-0" fill="currentColor" aria-hidden>
        <path d="M6 0c.5 3.6 2.4 5.5 6 6-3.6.5-5.5 2.4-6 6-.5-3.6-2.4-5.5-6-6 3.6-.5 5.5-2.4 6-6Z" />
      </svg>
      {short ? (
        <>
          <span className="sr-only">updated </span>
          {updated.year}
        </>
      ) : (
        `Updated ${updated.date}`
      )}
    </span>
  );
}

function ProjectCard({
  meta,
  updated,
  title,
  summary,
  cover,
  href,
  facts,
  live,
  origin,
}: {
  meta: string[];
  updated?: PreAiProject["updated"];
  title: string;
  summary: string;
  cover: CoverId;
  href: string;
  facts?: { label: string; value: string }[];
  live?: { href: string; label: string; logo?: string };
  origin?: { image: string; text: string };
}) {
  return (
    <article>
      <figure className="m-0 border border-[#DCE4E3] bg-white rounded-2xl overflow-hidden">
        <figcaption className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-5 py-3 border-b border-[#DCE4E3]">
          <span className="flex flex-wrap gap-x-2 text-[0.82rem] font-medium text-[#526468]">
            {meta.map((m, i) => (
              <span key={m}>
                {i > 0 && <span aria-hidden className="mr-2 text-[#B8C6C4]">·</span>}
                {m}
              </span>
            ))}
            {updated && <UpdatedMark updated={updated} className="ml-1 text-[#0E6B62]" />}
          </span>
          <span className="flex flex-wrap gap-2">
            <Link
              href={href}
              className="group/btn inline-flex items-center gap-2.5 h-10 pl-1.5 pr-4 rounded-full bg-[#0E292E] text-white text-[0.88rem] font-semibold hover:bg-[#0E6B62] transition-colors"
            >
              <span className="grid place-items-center w-7 h-7 rounded-full bg-white/12 group-hover/btn:bg-white/20">
                <BookOpen className="w-4 h-4" strokeWidth={2} aria-hidden />
              </span>
              Case study
            </Link>
            {live && (
              <a
                href={live.href}
                target={live.href.startsWith("/") ? undefined : "_blank"}
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 h-10 pl-1.5 pr-3.5 rounded-full bg-white border border-[#C9D6D4] text-[#0E292E] text-[0.88rem] font-semibold hover:border-[#0E292E] transition-colors"
              >
                {live.logo ? <img src={live.logo} alt="" className="w-7 h-7 rounded-full bg-[#F3F6F5] p-1" /> : <span className="w-2" />}
                {live.label}
                <ArrowUpRight className="w-4 h-4 text-[#6B7E82]" strokeWidth={2} aria-hidden />
              </a>
            )}
          </span>
        </figcaption>
        <Link href={href} className="block bg-[#F3F6F5] p-3 sm:p-4 group" aria-label={`Read the ${title} case study`}>
          <div className="rounded-lg shadow-[0_18px_44px_-22px_rgba(12,27,30,0.22)] transition-transform duration-300 group-hover:-translate-y-1">
            <ProjectCover id={cover} />
          </div>
        </Link>
      </figure>

      <p className="mt-6 max-w-[62ch] text-[1.04rem] leading-[1.65] text-[#2B3D41]">{summary}</p>

      {facts && facts.length > 0 && (
      <dl className="mt-6 grid sm:grid-cols-3 gap-x-8 gap-y-4 border-t border-[#DCE4E3] pt-5">
        {facts.map((f) => (
          <div key={f.label}>
            <dt className="text-[0.78rem] font-medium text-[#6B7E82]">{f.label}</dt>
            <dd className="m-0 mt-1 text-[0.93rem] leading-[1.5] text-[#0C1B1E]">{f.value}</dd>
          </div>
        ))}
      </dl>
      )}

      {origin && (
        <div className="mt-6 flex items-center gap-4 rounded-2xl border border-[#DCE4E3] p-3 pr-5">
          <img src={origin.image} alt="UrduCanvas homepage" className="w-32 sm:w-44 h-auto rounded-lg shrink-0" />
          <p className="text-[0.9rem] leading-[1.5] text-[#2B3D41]">{origin.text}</p>
        </div>
      )}
    </article>
  );
}

/* ------------------------------------------------------------------ */
/* Phones: every project as a swipeable card, with name chips to jump. */
/* ------------------------------------------------------------------ */
type MobileItem = { id: string; title: string; meta: string; summary: string; cover?: CoverId; image?: string; href: string; live?: { href: string; label: string } };

const MOBILE_ITEMS: MobileItem[] = [
  { id: "guestnix", title: "Guestnix", meta: "AI product · 2025–now · Private beta", summary: "Eight AI agents handle guest messages, cleaning schedules and maintenance. Anything that matters waits for the manager to approve it.", cover: "guestnix", href: "/projects/guestnix", live: { href: PROFILE.guestnixUrl, label: "guestnix.com" } },
  { id: "musawwir", title: "Musawwir AI", meta: "AI product · 2023–26 · Live beta", summary: "Type one sentence and a team of AI agents writes the Arabic copy, makes the photos and lays out a post you can edit layer by layer.", cover: "musawwir", href: "/projects/musawwir-ai", live: { href: "https://musawwir.app", label: "musawwir.app" } },
  ...PRE_AI_PROJECTS.map((p) => ({
    id: p.id,
    title: p.title,
    meta: `${p.kind} · ${p.year}`,
    summary:
      p.id === "xitplan"
        ? "End-to-end product design for a fintech savings startup: research, card sorting, wireframes, a style guide and a Figma prototype."
        : p.id === "family-platform"
          ? "My largest project: a platform for large, multi-household families. Under NDA, so no screens here. Happy to walk through it on a call."
          : p.id === "mehna"
          ? "Home screens for an Arabic marketplace for home services and courses, designed right to left from the start."
          : p.summary,
    cover: p.cover,
    image: p.id === "mehna" ? "/images/mehna/mockup.webp" : undefined,
    href: p.href,
    live: p.live,
  })),
];

/** Cover for the NDA project: type only, no client screens. */
function NdaTile({ large = false }: { large?: boolean }) {
  return (
    <div className={`relative aspect-[1.6] overflow-hidden ${large ? "rounded-2xl" : "rounded-lg"} bg-[#0E292E] text-white`}>
      <svg aria-hidden viewBox="0 0 400 250" className="absolute inset-0 w-full h-full opacity-[0.14]" fill="none" stroke="#7CF0C8" strokeWidth="1.5">
        <circle cx="300" cy="70" r="16" /><circle cx="250" cy="140" r="12" /><circle cx="350" cy="140" r="12" />
        <circle cx="220" cy="205" r="9" /><circle cx="280" cy="205" r="9" /><circle cx="330" cy="205" r="9" /><circle cx="375" cy="205" r="9" />
        <path d="M300 86v22M250 108h100M250 108v20M350 108v20M250 152v20M220 172h60M220 172v24M280 172v24M350 152v20M330 172h45M330 172v24M375 172v24" />
      </svg>
      <div className={`absolute inset-0 flex flex-col justify-end ${large ? "p-[6%]" : "p-[7%]"}`}>
        <span className={`inline-flex w-fit items-center rounded-full border border-[#7CF0C8]/50 px-2.5 py-0.5 font-semibold text-[#7CF0C8] ${large ? "text-[0.85rem]" : "text-[0.62rem]"}`}>Under NDA</span>
        <span className={`mt-3 font-semibold tracking-[-0.03em] leading-[1.05] ${large ? "text-[clamp(1.8rem,3.4vw,3rem)]" : "text-[1.15rem]"}`}>
          Big families,
          <br />
          organised.
        </span>
        {large && <span className="mt-2 text-[1rem] text-[#B7CCD0]">Multi-household family management · 2023–25</span>}
      </div>
    </div>
  );
}

/** The desktop (landscape) cover, drawn at 560px and scaled down to the card, so phone cards stay short. */
function ScaledCover({ id }: { id: CoverId }) {
  const box = useRef<HTMLDivElement>(null);
  const [k, setK] = useState(0.5);
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setK(el.clientWidth / 560));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return (
    <div ref={box} className="relative aspect-[1.6] overflow-hidden rounded-lg">
      <div className="absolute left-0 top-0 w-[560px] origin-top-left" style={{ transform: `scale(${k})` }}>
        <ProjectCover id={id} />
      </div>
    </div>
  );
}

function MobileWork() {
  const track = useRef<HTMLDivElement>(null);
  const chips = useRef<HTMLDivElement>(null);
  const [at, setAt] = useState(0);
  const last = MOBILE_ITEMS.length - 1;

  const onScroll = () => {
    const el = track.current;
    const first = el?.children[0] as HTMLElement | undefined;
    if (!el || !first) return;
    const step = first.offsetWidth + 12;
    setAt(Math.max(0, Math.min(last, Math.round(el.scrollLeft / step))));
  };
  const go = (n: number) => {
    const el = track.current;
    const card = el?.children[Math.max(0, Math.min(last, n))] as HTMLElement | undefined;
    if (el && card) el.scrollTo({ left: card.offsetLeft - parseFloat(getComputedStyle(el).paddingLeft), behavior: "smooth" });
  };
  // Keep the current chip in view.
  useEffect(() => {
    const row = chips.current;
    const chip = row?.children[at] as HTMLElement | undefined;
    if (row && chip) row.scrollTo({ left: chip.offsetLeft - row.clientWidth / 2 + chip.offsetWidth / 2, behavior: "smooth" });
  }, [at]);

  const arrow = "grid place-items-center w-10 h-10 rounded-full border border-[#C9D6D4] text-[#0E292E] disabled:opacity-30 transition-opacity";
  return (
    <div className="md:hidden min-w-0">
      <div className="flex items-center justify-between gap-4">
        <h2 className="text-[0.85rem] font-medium text-[#526468]">Selected work</h2>
        <div className="flex items-center gap-2">
          <span className="text-[0.8rem] tabular-nums text-[#6B7E82] mr-1" aria-live="polite">
            {at + 1} / {last + 1}
          </span>
          <button type="button" className={arrow} onClick={() => go(at - 1)} disabled={at === 0} aria-label="Previous project">
            <ArrowUpRight className="w-4 h-4 -rotate-[135deg]" strokeWidth={2.2} aria-hidden />
          </button>
          <button type="button" className={arrow} onClick={() => go(at + 1)} disabled={at === last} aria-label="Next project">
            <ArrowUpRight className="w-4 h-4 rotate-45" strokeWidth={2.2} aria-hidden />
          </button>
        </div>
      </div>

      <div ref={chips} className="relative mt-4 -mx-[5.6vw] px-[5.6vw] flex gap-2 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {MOBILE_ITEMS.map((m, i) => (
          <button
            key={m.id}
            type="button"
            onClick={() => go(i)}
            aria-current={i === at ? "true" : undefined}
            className={`shrink-0 h-9 px-3.5 rounded-full text-[0.85rem] whitespace-nowrap border transition-colors ${
              i === at ? "bg-[#0E292E] border-[#0E292E] text-white font-semibold" : "border-[#DCE4E3] text-[#2B3D41]"
            }`}
          >
            {m.title}
          </button>
        ))}
      </div>

      <div
        ref={track}
        onScroll={onScroll}
        className="relative mt-4 -mx-[5.6vw] px-[5.6vw] scroll-px-[5.6vw] flex gap-3 overflow-x-auto snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {MOBILE_ITEMS.map((m) => (
          <article key={m.id} className="snap-start shrink-0 w-[86%] flex flex-col border border-[#DCE4E3] bg-white rounded-2xl overflow-hidden">
            <div className="bg-[#F3F6F5] p-2.5">
              {m.id === "family-platform" ? (
                <NdaTile />
              ) : m.cover ? (
                <ScaledCover id={m.cover} />
              ) : (
                <img src={m.image} alt="" loading="lazy" className="block w-full aspect-[1.6] object-cover rounded-lg" />
              )}
            </div>
            <div className="flex-1 flex flex-col p-4">
              <div className="text-[0.78rem] font-medium text-[#6B7E82]">{m.meta}</div>
              <h3 className="mt-1 text-[1.3rem] font-semibold tracking-[-0.025em] leading-tight">{m.title}</h3>
              <p className="mt-2 text-[0.9rem] leading-[1.55] text-[#2B3D41] line-clamp-4">{m.summary}</p>
              <div className="mt-auto pt-4 flex flex-wrap gap-2">
                {m.href && (
                  <Link href={m.href} className="inline-flex items-center gap-2 h-10 pl-1.5 pr-4 rounded-full bg-[#0E292E] text-white text-[0.86rem] font-semibold">
                    <span className="grid place-items-center w-7 h-7 rounded-full bg-white/12">
                      <BookOpen className="w-4 h-4" strokeWidth={2} aria-hidden />
                    </span>
                    Case study
                  </Link>
                )}
                {m.live && (
                  <a
                    href={m.live.href}
                    target={m.live.href.startsWith("/") ? undefined : "_blank"}
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 h-10 px-3.5 rounded-full border border-[#C9D6D4] text-[#0E292E] text-[0.86rem] font-semibold"
                  >
                    {m.live.label}
                    <ArrowUpRight className="w-4 h-4 text-[#6B7E82]" strokeWidth={2} aria-hidden />
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

export function PortfolioHome() {
  const [activeId, setActiveId] = useState<ExhibitId>("guestnix");
  const [preAiOpen, setPreAiOpen] = useState(false);
  const indexRef = useRef<HTMLDivElement>(null);
  const [indexTop, setIndexTop] = useState<number | undefined>(undefined);
  const [indexH, setIndexH] = useState(0);
  /*
   * A sticky index taller than the window slides with the page, so when it is too tall it is pinned by its bottom edge.
   * Its height is also kept as the project column's minimum, so a short project never changes the section's height
   * and the menu does not get pushed around when switching.
   */
  useEffect(() => {
    const el = indexRef.current;
    if (!el) return;
    const fit = () => {
      const gap = 40;
      const over = el.offsetHeight + gap * 2 - window.innerHeight;
      setIndexTop(over > 0 ? gap - over : undefined);
      setIndexH(el.offsetHeight);
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    window.addEventListener("resize", fit);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", fit);
    };
  }, []);
  const stageRef = useRef<HTMLDivElement>(null);
  /** Where the menu sat on screen when a project was picked, and whether the reader was scrolled into the old project. */
  const pick = useRef<{ menuTop: number; scrolledIn: boolean } | null>(null);
  /** Switch project without moving the menu. The new project starts level with the menu if the reader had scrolled into the old one. */
  const selectProject = (id: ExhibitId) => {
    const menu = indexRef.current?.getBoundingClientRect().top;
    const stage = stageRef.current?.getBoundingClientRect().top;
    if (menu !== undefined && stage !== undefined) pick.current = { menuTop: menu, scrolledIn: stage < menu - 1 };
    setActiveId(id);
  };
  useLayoutEffect(() => {
    const p = pick.current;
    pick.current = null;
    const menu = indexRef.current;
    const stage = stageRef.current;
    if (!p || !menu || !stage) return;
    const jump = (by: number) => window.scrollTo({ top: window.scrollY + by, behavior: "instant" });
    if (p.scrolledIn) jump(stage.getBoundingClientRect().top - p.menuTop);
    // If the new project changed how far the menu is pushed, scroll it back to where it was.
    for (let i = 0; i < 3; i++) {
      const d = menu.getBoundingClientRect().top - p.menuTop;
      if (Math.abs(d) < 1) break;
      jump(d);
    }
  }, [activeId]);
  const activePreAi = PRE_AI_PROJECTS.find((p) => p.id === activeId && p.id !== "xitplan" && p.id !== "mehna" && p.id !== "family-platform");

  // Client reviews expansion
  const [showAllReviews, setShowAllReviews] = useState(false);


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
          <div className="flex flex-wrap justify-between items-center gap-x-8 gap-y-4 py-5 border-b border-white/15 text-[0.875rem]">
            <a href="/" className="font-semibold text-[0.95rem] tracking-[-0.01em] text-white hover:text-[#7CF0C8] transition-colors">
              ship<span className="text-[#7CF0C8]">ai</span>with.me
            </a>
            <SiteNav />
          </div>

          {/* The name runs the full width of the header, edge to edge. */}
          <div className="[container-type:inline-size]">
            <h1 className="font-bold text-[16cqw] leading-[0.9] tracking-[-0.045em] whitespace-nowrap pt-[clamp(1.5rem,3.2vw,3rem)] pb-[clamp(1.25rem,2.6vw,2.5rem)] -ml-[0.04em]">
              Faizul Hassan
            </h1>
          </div>

          <div className="flex flex-wrap justify-between items-end gap-x-10 gap-y-4 border-t border-white/15 pt-5 pb-9">
            <p className="font-medium text-[clamp(1.15rem,1.7vw,1.5rem)] leading-[1.2] tracking-[-0.02em]">
              AI Product Designer
              <br />
              &amp; Design Engineer
            </p>
            <p className="max-w-[44ch] text-[clamp(0.98rem,1.2vw,1.12rem)] leading-[1.5] text-[#B7CCD0] md:text-right">
              Ten years of product and visual craft. Now building software where AI agents handle
              routine operations and people make the final call.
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
          <MobileWork />
          <div ref={indexRef} className="max-md:hidden md:sticky transition-[top] duration-300" style={{ top: indexTop !== undefined ? indexTop : "2.5rem" }}>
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
                    onClick={() => selectProject(item.id)}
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
                      Designed by hand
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
                    Client work before AI tools · 2016–25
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
                            onClick={() => selectProject(p.id)}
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
                              {p.updated && <UpdatedMark updated={p.updated} short className={`ml-1.5 ${isCurrent ? "text-[#7CF0C8]" : "text-[#0E6B62]"}`} />}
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

          {/* Right Live Exhibit Stage — One Focal Point at a Time. Min height stops the page shrinking under the reader when a shorter project is picked. */}
          <div ref={stageRef} className="max-md:hidden min-w-0 md:min-h-[var(--index-h)] [overflow-anchor:none]" style={{ "--index-h": `${indexH}px` } as React.CSSProperties}>
            {/* 1. GUESTNIX */}
            {activeId === "guestnix" && (
              <ProjectCard
                meta={["AI product", "Short-term rentals", "Since 2025", "Private beta"]}
                title="An AI property manager for short-term rentals"
                summary="Eight AI agents handle guest messages, cleaning schedules and maintenance. Anything that matters, like a refund or a door code, waits for the manager to approve it."
                cover="guestnix"
                href="/projects/guestnix"
                facts={[
                  { label: "My role", value: "Founder and designer: specs, UX, guardrails, built with AI coding agents" },
                  { label: "Proof", value: "1,100+ automated tests, 78+ agent eval cases, two security audits" },
                  { label: "Status", value: "Private beta, looking for first pilot properties. Product site live at guestnix.com" },
                ]}
                live={{ href: PROFILE.guestnixUrl, label: "guestnix.com", logo: "/images/guestnix/mark-ink.svg" }}
              />
            )}

            {/* 2. MUSAWWIR AI (grew out of UrduCanvas) */}
            {activeId === "musawwir" && (
              <ProjectCard
                meta={["AI product", "Arabic design", "2023–26", "Live beta"]}
                title="An AI design studio for Arabic social posts"
                summary="Type one sentence and a team of AI agents writes the Arabic copy, makes the photos and lays out a post you can edit layer by layer. It also works inside Claude as a connector."
                cover="musawwir"
                href="/projects/musawwir-ai"
                facts={[
                  { label: "My role", value: "Founder and designer: product, AI pipeline, design and build" },
                  { label: "Proof", value: "Live beta, 12-tool MCP connector, critic that scores every design" },
                  { label: "Status", value: "Live beta at musawwir.app" },
                ]}
                live={{ href: "https://musawwir.app", label: "musawwir.app", logo: "/images/musawwir/mark.svg" }}
                origin={{
                  image: "/images/musawwir/urducanvas-thumb.jpg",
                  text: "Started as UrduCanvas (2023–24), a browser editor for Urdu posters. It grew to 2,500–3,000 users from search, but nobody paid, so I rebuilt the idea as Musawwir.",
                }}
              />
            )}

            {/* 3. XITPLAN */}
            {activeId === "xitplan" && (
              <ProjectCard
                meta={["Fintech app", "Research to prototype", "2022"]}
                title="XitPlan"
                summary="End-to-end product design for a fintech savings startup: research, personas, card sorting for the information architecture, wireframes, a style guide and an interactive Figma prototype."
                cover="xitplan"
                href="/projects/xitplan"
                facts={[
                  { label: "My role", value: "Product designer: research, IA, UI and prototype" },
                  { label: "Output", value: "47 screens and a clickable Figma prototype" },
                  { label: "Client", value: "Fintech startup" },
                ]}
                live={{ href: "/projects/xitplan#prototype", label: "Figma prototype" }}
              />
            )}

            {/* MEHNA (Arabic RTL concept, a visual tile with no case study) */}
            {activeId === "family-platform" && (
              <article>
                <div className="flex flex-wrap gap-x-2 text-[0.82rem] font-medium text-[#526468] border border-[#DCE4E3] rounded-2xl px-4 sm:px-5 py-3">
                  <span>Family management platform</span>
                  <span aria-hidden className="text-[#B8C6C4]">·</span>
                  <span>2023–25</span>
                  <span aria-hidden className="text-[#B8C6C4]">·</span>
                  <span>Under NDA</span>
                </div>
                <div className="mt-6 rounded-2xl overflow-hidden">
                  <NdaTile large />
                </div>
                <p className="mt-6 max-w-[62ch] text-[1.04rem] leading-[1.65] text-[#2B3D41]">
                  {PRE_AI_PROJECTS.find((p) => p.id === "family-platform")!.summary}
                </p>
              </article>
            )}

            {activeId === "mehna" && (
              <article>
                <div className="flex flex-wrap gap-x-2 text-[0.82rem] font-medium text-[#526468] border border-[#DCE4E3] rounded-2xl px-4 sm:px-5 py-3">
                  <span>Arabic app concept</span>
                  <span aria-hidden className="text-[#B8C6C4]">·</span>
                  <span>Right to left</span>
                  <span aria-hidden className="text-[#B8C6C4]">·</span>
                  <span>2022</span>
                </div>
                <img src="/images/mehna/mockup.webp" alt="Mehna Arabic home screens on three phones" width={1600} height={1200} loading="lazy" className="mt-6 block w-full h-auto rounded-2xl" />
                <p className="mt-6 max-w-[62ch] text-[1.04rem] leading-[1.65] text-[#2B3D41]">
                  Home screens for Mehna, an Arabic marketplace for home services and courses. Three right-to-left directions, with Arabic type, service categories and pro profiles laid out for an Arabic reader from the start.
                </p>
                <div dir="rtl" className="mt-6 grid grid-cols-3 gap-3 sm:gap-5 rounded-2xl bg-[#F3F6F5] p-4 sm:p-6">
                  {["home-1", "home-2", "home-3"].map((n, i) => (
                    <img key={n} src={`/images/mehna/${n}.webp`} alt={`Mehna home screen, direction ${i + 1}`} width={375} height={812} loading="lazy" className="block w-full h-auto rounded-[1.1rem] border border-[#DCE4E3] bg-white" />
                  ))}
                </div>
              </article>
            )}

            {/* 5. OTHER PRE-AI PROJECTS */}
            {activePreAi && (
              <ProjectCard
                meta={[activePreAi.kind, activePreAi.year, ...(activePreAi.live ? ["Live"] : [])]}
                updated={activePreAi.updated}
                title={activePreAi.title}
                summary={activePreAi.summary}
                cover={activePreAi.cover!}
                href={activePreAi.href}
                live={activePreAi.live}
              />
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
              const first = REVIEWS[0];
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
                    {tidy(first.text)}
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
              {REVIEWS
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

            {REVIEWS.length > 5 && (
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
            <div className="flex flex-wrap gap-x-7 gap-y-3 pt-3">
              <EmailLink className="lnk lnk-go">
                Email me
              </EmailLink>
              <a href={PROFILE.resumePath} target="_blank" rel="noopener noreferrer" className="lnk">
                Resume (PDF)
              </a>
              <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer" className="lnk">
                LinkedIn
              </a>
              <a href={PROFILE.github} target="_blank" rel="noopener noreferrer" className="lnk">
                GitHub
              </a>
              <a href={PROFILE.guestnixUrl} target="_blank" rel="noopener noreferrer" className="lnk">
                guestnix.com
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
