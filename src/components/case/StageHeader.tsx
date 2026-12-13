import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { PROFILE } from "@/data/profile";
import type { HeaderArt } from "@/data/headers";
import type { MetaItem, NavProject } from "@/components/case/ui";

/** Case-study header: title and description left, project images right, facts in a strip below. Styles: .cs in globals.css. */
export function StageHeader({
  title,
  kicker,
  lead,
  meta,
  links = [],
  clip,
  art,
  next,
}: {
  title: string;
  kicker: string;
  lead: string;
  meta: MetaItem[];
  links?: { href: string; label: string }[];
  /** Looping clip on a black background, shown under the links and blended into the header. */
  clip?: { src: string; poster: string };
  art: HeaderArt;
  next: NavProject;
}) {
  const size = title.length <= 8 ? "short" : title.length <= 12 ? "medium" : "long";
  return (
    <header className="cs">
      <div className="w-[min(90%,78rem)] mx-auto py-5 flex items-center justify-between gap-4 text-[0.875rem]">
        <Link href="/" className="cs-link">
          <ArrowLeft aria-hidden /> Home
        </Link>
        <Link href={`/projects/${next.slug}`} className="cs-link ml-auto mr-2 sm:mr-4" aria-label={`Next project: ${next.title}`}>
          <span>
            Next<span className="hidden sm:inline">: {next.title}</span>
          </span>
          <ArrowRight aria-hidden />
        </Link>
        <span className="max-sm:hidden mr-4">
          <a href={PROFILE.resumePath} target="_blank" rel="noopener noreferrer" className="cs-link">
            Resume
          </a>
        </span>
        <a href={PROFILE.processPath} target="_blank" rel="noopener noreferrer" title="How I design AI products (PDF)" className="lnk lnk-hi -my-2">
          <span aria-hidden className="rounded-[3px] bg-[#0E292E] px-1.5 py-[3px] text-[0.66rem] font-bold leading-none tracking-[0.05em] text-[#7CF0C8]">PDF</span>
          <span className="sm:hidden">My process</span>
          <span className="max-sm:hidden">How I design AI products</span>
          <span className="sr-only"> (PDF)</span>
        </a>
      </div>

      <div className="cs-main" data-art={art.kind}>
        <div className="cs-text">
          <div className="text-[0.85rem] text-[#9AB6BB]">{kicker}</div>
          <h1 data-size={size}>{title}</h1>
          {size !== "long" && <p>{lead}</p>}
          {links.length > 0 && (
            <div className="flex flex-wrap gap-3 mt-7">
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
          {clip && <video src={clip.src} poster={clip.poster} className="cs-clip" autoPlay muted loop playsInline aria-hidden />}
        </div>
        <div className="cs-art" data-count={art.shots.length} aria-hidden="true">
          {art.shots.map((src) => (
            <img key={src} src={src} alt="" />
          ))}
        </div>
      </div>

      <div className="cs-facts">
        {size === "long" && (
          <p className="cs-facts-lead">
            <span>{lead}</span>
          </p>
        )}
        <dl style={{ ["--cols" as string]: meta.length }}>
          {meta.map((m) => (
            <div key={m.label}>
              <dt>{m.label}</dt>
              <dd>{m.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </header>
  );
}
