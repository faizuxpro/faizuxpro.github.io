/**
 * Shared case-study pieces, styled to match the original portfolio design: dark pine header,
 * hairline rules, square corners, teal labels, light grey image panels. No cards, glows or pills.
 */
import Link from "next/link";
import { ProjectCover } from "@/components/ProjectCover";
import type { CoverId } from "@/data/covers";
import type { LucideIcon } from "lucide-react";
import { PROFILE } from "@/data/profile";

export const WRAP = "w-[min(90%,72rem)] mx-auto";
export const INK = "#0C1B1E";
export const PINE = "#0E292E";
export const TEAL = "#0E6B62";
export const SERIF = 'var(--font-serif), Georgia, "Times New Roman", serif';

export type NavProject = { slug: string; title: string };
export type MetaItem = { icon?: LucideIcon; label: string; value: string };

/** The accent is the original teal on every page, so the portfolio reads as one piece. */
export function CaseShell({ children }: { accent?: string; children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-white text-[#0C1B1E]" style={{ ["--accent" as string]: TEAL }}>
      {children}
    </div>
  );
}

export function Eyebrow({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <div className={`text-[0.85rem] font-semibold ${dark ? "text-[#9AB6BB]" : "text-[#0E6B62]"}`}>{children}</div>
  );
}

export function H2({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <h2
      className={`text-[clamp(1.6rem,3vw,2.4rem)] font-bold tracking-[-0.035em] leading-[1.1] mt-3 max-w-[26ch] ${
        dark ? "text-white" : "text-[#0C1B1E]"
      }`}
    >
      {children}
    </h2>
  );
}

export function SectionHead({
  eyebrow,
  title,
  intro,
  dark = false,
}: {
  eyebrow: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  dark?: boolean;
}) {
  return (
    <div>
      <Eyebrow dark={dark}>{eyebrow}</Eyebrow>
      <H2 dark={dark}>{title}</H2>
      {intro && (
        <p className={`text-[1rem] leading-[1.7] max-w-[60ch] mt-4 ${dark ? "text-[#B7CCD0]" : "text-[#2B3D41]"}`}>
          {intro}
        </p>
      )}
    </div>
  );
}

export function Section({
  tone = "white",
  children,
  id,
}: {
  tone?: "white" | "soft" | "dark";
  children: React.ReactNode;
  id?: string;
}) {
  const bg = tone === "dark" ? "bg-[#0E292E] text-[#F4F8F7]" : tone === "soft" ? "bg-[#F3F6F5]" : "bg-white";
  return (
    <section id={id} className={`${bg} py-16 sm:py-20 ${tone === "white" ? "border-t border-[#DCE4E3]" : ""}`}>
      <div className={WRAP}>{children}</div>
    </section>
  );
}

export function CaseHeader({
  title,
  kicker,
  lead,
  meta,
  links = [],
  cover,
  wall,
}: {
  title: string;
  kicker: string;
  lead: string;
  meta: MetaItem[];
  links?: { href: string; label: string }[];
  cover: CoverId;
  /** Columns of phone screens for the tilted wall. When set, it replaces the cover below the header. */
  wall?: string[][];
}) {
  return (
    <>
      <header className={`bg-[#0E292E] text-[#F4F8F7] ${wall ? "cw" : ""}`}>
        <div
          className={`w-[min(90%,78rem)] mx-auto py-5 flex items-center justify-between gap-4 text-[0.875rem] ${
            wall ? "cw-bar" : "border-b border-white/15"
          }`}>
          <Link href="/#work" className="inline-flex items-center gap-2 hover:underline underline-offset-4">
            <span>Faizul Hassan</span>
          </Link>
          <a
            href={PROFILE.resumePath}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center -my-2 h-10 px-5 rounded-xl font-semibold transition-colors ${
              wall
                ? "bg-[#0E6B62] text-white ring-4 ring-[#0E292E] hover:bg-[#0B574F]"
                : "bg-white text-[#0E292E] hover:bg-[#7CF0C8]"
            }`}
          >
            Resume
          </a>
        </div>

        <div className={wall ? "cw-body" : "w-[min(90%,78rem)] mx-auto py-12 sm:py-16"}>
          <div className={`space-y-5 ${wall ? "cw-text" : ""}`}>
          <div className="text-[0.85rem] text-[#9AB6BB]">{kicker}</div>
          <h1 className="text-[clamp(2.25rem,5.5vw,4.5rem)] font-bold tracking-[-0.04em] leading-[1.02]">{title}</h1>
          <p className="text-[clamp(1.05rem,1.6vw,1.35rem)] leading-[1.45] text-[#B7CCD0] max-w-[54ch]">{lead}</p>
          <dl
            className={`grid grid-cols-2 gap-x-8 gap-y-5 pt-6 border-t border-white/15 ${wall ? "" : "lg:grid-cols-4"}`}
          >
            {meta.map((m) => (
              <div key={m.label}>
                <dt className="text-[0.8rem] text-[#9AB6BB]">{m.label}</dt>
                <dd className="m-0 mt-1 text-[0.9rem] leading-[1.45] text-[#F4F8F7]">{m.value}</dd>
              </div>
            ))}
          </dl>
          {links.length > 0 && (
            <div className="flex flex-wrap gap-3 pt-2">
              {links.map((l, i) => (
                <a
                  key={l.href}
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center h-12 px-6 rounded-xl text-[0.95rem] font-semibold transition-colors ${
                    i === 0
                      ? "bg-[#7CF0C8] text-[#0E292E] hover:bg-white"
                      : "border-[1.5px] border-white/70 text-white hover:bg-white hover:text-[#0E292E]"
                  }`}
                >
                  {l.label}
                </a>
              ))}
            </div>
          )}
          </div>
        </div>

        {wall && (
          <div className="cw-wall" aria-hidden="true">
            <div className="cw-cols">
              {wall.map((column, i) => (
                <div key={i} className="cw-col">
                  {column.map((src) => (
                    <img key={src} src={src} alt="" width={418} height={862} />
                  ))}
                </div>
              ))}
            </div>
          </div>
        )}
      </header>

      {!wall && (
        <div className={`${WRAP} pt-12 sm:pt-16 pb-4`}>
          <figure className="m-0">
            <div className="bg-[#F3F6F5] p-5 sm:p-8 rounded-2xl">
              <ProjectCover id={cover} />
            </div>
          </figure>
        </div>
      )}
    </>
  );
}

export function Stats({ items, dark = false }: { items: { value: string; label: string }[]; dark?: boolean }) {
  return (
    <div
      className={`grid gap-6 py-7 border-y ${dark ? "border-white/15" : "border-[#DCE4E3]"} ${
        items.length >= 6
          ? "grid-cols-2 md:grid-cols-3 lg:grid-cols-6"
          : items.length === 4
            ? "grid-cols-2 sm:grid-cols-4"
            : items.length === 3
              ? "grid-cols-1 sm:grid-cols-3"
              : "grid-cols-2"
      }`}
    >
      {items.map((s) => (
        <div key={s.label}>
          <div className={`text-2xl sm:text-3xl font-semibold tracking-[-0.03em] ${dark ? "text-white" : ""}`}>{s.value}</div>
          <div className={`text-[0.84rem] mt-1 ${dark ? "text-[#B7CCD0]" : "text-[#526468]"}`}>{s.label}</div>
        </div>
      ))}
    </div>
  );
}

/** Hairline list in columns, numbered in teal, like the original "Execution" list. */
export function Cards({
  items,
  columns = 3,
}: {
  items: { title: string; text: string; icon?: LucideIcon }[];
  columns?: 2 | 3 | 4;
  numbered?: boolean;
}) {
  const cols = columns === 2 ? "md:grid-cols-2" : columns === 4 ? "sm:grid-cols-2 lg:grid-cols-4" : "md:grid-cols-3";
  return (
    <div className={`grid ${cols} gap-x-10 border-t border-[#DCE4E3]`}>
      {items.map((c, i) => (
        <div key={c.title} className="py-5 border-b border-[#DCE4E3] grid grid-cols-[28px_minmax(0,1fr)] gap-3">
          <span className="text-[0.82rem] tabular-nums text-[#0E6B62]">{String(i + 1).padStart(2, "0")}</span>
          <div>
            <div className="font-semibold text-[0.95rem]">{c.title}</div>
            <p className="text-[0.9rem] mt-1 leading-[1.6] text-[#526468]">{c.text}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

export function Pull({ text, author, role }: { text: string; author: string; role?: string }) {
  return (
    <figure className="m-0 max-w-[46rem] border-l-2 border-[#0E6B62] pl-6">
      <blockquote className="m-0 text-[clamp(1.2rem,2.2vw,1.6rem)] leading-[1.4]" style={{ fontFamily: SERIF }}>
        &ldquo;{text}&rdquo;
      </blockquote>
      <figcaption className="mt-3 text-[0.88rem] text-[#526468]">
        {author}
        {role ? ` · ${role}` : ""}
      </figcaption>
    </figure>
  );
}

export function CaseNav({ prev, next }: { prev: NavProject; next: NavProject }) {
  return (
    <div className={`${WRAP} pb-20`}>
      <nav className="pt-10 border-t border-[#DCE4E3] grid sm:grid-cols-2 gap-6">
        <Link href={`/projects/${prev.slug}`} className="group space-y-1">
          <div className="text-[0.82rem] text-[#526468] flex items-center gap-1.5">
            Previous project
          </div>
          <div className="text-xl font-semibold tracking-[-0.02em] group-hover:underline underline-offset-4">{prev.title}</div>
        </Link>
        <Link href={`/projects/${next.slug}`} className="group sm:text-right space-y-1">
          <div className="text-[0.82rem] text-[#526468] flex items-center sm:justify-end gap-1.5">
            Next project
          </div>
          <div className="text-xl font-semibold tracking-[-0.02em] group-hover:underline underline-offset-4">{next.title}</div>
        </Link>
      </nav>
    </div>
  );
}
