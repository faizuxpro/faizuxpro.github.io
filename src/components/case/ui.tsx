/**
 * Shared case-study pieces, styled to match the original portfolio design: dark pine header,
 * hairline rules, square corners, teal labels, light grey image panels. No cards, glows or pills.
 */
import Link from "next/link";
import { ArrowLeft, ArrowRight, House } from "lucide-react";
import type { LucideIcon } from "lucide-react";

export const WRAP = "w-[min(90%,72rem)] mx-auto";
export const INK = "#0C1B1E";
export const PINE = "#0E292E";
export const TEAL = "#0E6B62";
export const SERIF = 'var(--font-serif), Georgia, "Times New Roman", serif';

export type NavProject = { slug: string; title: string; kind?: string };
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

/** Closing band: the project's own links (if any), then the next case study, large, then previous and home. */
export function CaseNav({
  prev,
  next,
  links = [],
}: {
  prev: NavProject;
  next: NavProject;
  /** Same links as the header, repeated here so readers don't scroll back up for them. */
  links?: { href: string; label: string }[];
}) {
  return (
    <>
      {links.length > 0 && (
        <section aria-label="Project links" className="cn-try">
          <div className={`${WRAP} flex flex-wrap items-center justify-between gap-6`}>
            <h2 className="text-[clamp(1.5rem,2.6vw,2.1rem)] font-semibold tracking-[-0.03em] text-[#0C1B1E]">See it for yourself</h2>
            <div className="flex flex-wrap gap-3">
              {links.map((l, i) => (
                <a
                  key={l.href}
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center h-12 px-6 rounded-xl text-[0.95rem] font-semibold transition-colors ${
                    i === 0
                      ? "bg-[#0E6B62] text-white hover:bg-[#0E292E]"
                      : "border-[1.5px] border-[#0E292E] text-[#0E292E] hover:bg-[#0E292E] hover:text-white"
                  }`}
                >
                  {l.label}
                </a>
              ))}
            </div>
          </div>
        </section>
      )}
    <nav aria-label="More projects" className="cn">
      <div className={WRAP}>
        <Link href={`/projects/${next.slug}`} className="cn-next">
          <span className="cn-kicker">Next case study</span>
          <span className="cn-title">{next.title}</span>
          {next.kind && <span className="cn-kind">{next.kind}</span>}
          <span className="cn-arrow">
            <ArrowRight aria-hidden />
          </span>
        </Link>
        <div className="cn-row">
          <Link href={`/projects/${prev.slug}`} className="cs-link">
            <ArrowLeft aria-hidden /> Previous: {prev.title}
          </Link>
          <Link href="/" className="cs-link">
            <House aria-hidden /> Back to home
          </Link>
        </div>
      </div>
    </nav>
    </>
  );
}
