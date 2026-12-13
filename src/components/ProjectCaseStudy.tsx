import { Images } from "lucide-react";
import type { Block, Work, WorkSection } from "@/data/work";
import { headerArt } from "@/data/headers";
import { CaseTracker } from "@/components/case/CaseTracker";
import { StageHeader } from "@/components/case/StageHeader";
import { Figure, Gallery } from "@/components/case/Media";
import { CaseNav, CaseShell, Cards, Pull, Section, SectionHead, Stats, type NavProject } from "@/components/case/ui";

function BlockView({ b, dark }: { b: Block; dark: boolean }) {
  switch (b.type) {
    case "head":
      return <SectionHead eyebrow={b.eyebrow} title={b.title} intro={b.intro} dark={dark} />;
    case "text":
      return (
        <div className={`grid ${b.aside ? "md:grid-cols-[1.1fr_0.9fr]" : ""} gap-10 items-center`}>
          <div className="space-y-4 max-w-[62ch]">
            {b.paragraphs.map((p) => (
              <p key={p} className={`text-[1.02rem] leading-[1.75] ${dark ? "text-[#D6E4E1]" : "text-[#2B3D41]"}`}>
                {p}
              </p>
            ))}
          </div>
          {b.aside && <Figure item={b.aside} frame={b.asideFrame ?? "board"} className="max-w-[30rem] w-full justify-self-center" />}
        </div>
      );
    case "figure":
      return <Figure item={b.item} frame={b.frame} className={b.small ? "max-w-[24rem] mx-auto" : b.narrow ? "max-w-[44rem]" : ""} />;
    case "gallery":
      return <Gallery items={b.items} frame={b.frame} columns={b.columns} scroll={b.scroll} itemWidth={b.itemWidth} />;
    case "stats":
      return <Stats items={b.items} dark={dark} />;
    case "cards":
      return <Cards items={b.items} columns={b.columns} numbered={b.numbered} />;
    case "quote":
      return <Pull text={b.text} author={b.author} role={b.role} />;
    case "code":
      return (
        <figure className="m-0">
          <pre className="m-0 overflow-x-auto bg-[#071417] ring-1 ring-white/10 p-6 sm:p-8 text-[0.86rem] leading-[1.7] text-[#CFE7E1] font-mono">
            {b.code}
          </pre>
          {b.caption && <figcaption className={`text-[0.86rem] mt-3 ${dark ? "text-[#9AB6BB]" : "text-[#526468]"}`}>{b.caption}</figcaption>}
        </figure>
      );
    case "video":
      return (
        <div className="overflow-hidden border border-[#DCE4E3] bg-black aspect-video max-w-[56rem] rounded-2xl">
          <iframe
            src={b.src}
            title={b.title}
            loading="lazy"
            allow="accelerometer; encrypted-media; picture-in-picture"
            allowFullScreen
            className="block w-full h-full border-0"
          />
        </div>
      );
    case "longboard": {
      const n = b.preview ?? 2;
      const strip = (items: typeof b.items) => (
        <div className="max-w-[900px] mx-auto">
          {items.map((it) => (
            <img key={it.src} src={it.src} alt={it.alt} loading="lazy" className="block w-full h-auto" />
          ))}
        </div>
      );
      return (
        <div>
          <div className="flex items-center gap-2 text-[1.1rem] font-semibold tracking-[-0.015em]">
            <Images className="w-5 h-5 text-[var(--accent)]" aria-hidden /> {b.title}
          </div>
          <div className="mt-6 bg-white border border-[#DCE4E3] overflow-hidden rounded-2xl">
            {strip(b.items.slice(0, n))}
            <details className="group">
              <summary className="list-none cursor-pointer select-none border-t border-[#E3E9E8] px-6 py-4 text-center text-[0.95rem] font-medium text-[var(--accent)] hover:bg-[#F6F8F7] [&::-webkit-details-marker]:hidden">
                <span className="group-open:hidden">Show the rest ({b.items.length - n} more sections)</span>
                <span className="hidden group-open:inline">Show less</span>
              </summary>
              {strip(b.items.slice(n))}
            </details>
          </div>
        </div>
      );
    }
  }
}

/** Tracker step for a section, taken from its eyebrow. */
function stepOf(s: WorkSection) {
  const head = s.blocks.find((b) => b.type === "head");
  const label = head?.type === "head" ? (head.step ?? head.eyebrow) : s.blocks[0]?.type === "longboard" ? "Full case study" : undefined;
  return label ? { id: label.toLowerCase().replace(/[^a-z0-9]+/g, "-"), label } : undefined;
}

export function ProjectCaseStudy({ work, prev, next }: { work: Work; prev: NavProject; next: NavProject }) {
  const p = work.page!;
  const steps = p.sections.map(stepOf).filter((s) => !!s);
  return (
    <CaseShell accent={work.accent}>
      <StageHeader
        next={next}
        title={work.title}
        kicker={p.kicker}
        lead={p.lead}
        meta={p.meta}
        links={p.links}
        art={headerArt(work.cover)}
      />
      {steps.length > 2 && <CaseTracker steps={steps} next={next} />}
      <main>
        {p.sections.map((s, i) => (
          <Section key={i} tone={s.tone} id={stepOf(s)?.id}>
            <div className="space-y-12">
              {s.blocks.map((b, j) => (
                <BlockView key={j} b={b} dark={s.tone === "dark"} />
              ))}
            </div>
          </Section>
        ))}
        <div className="h-16" />
      </main>
      <CaseNav prev={prev} next={next} links={p.links} />
    </CaseShell>
  );
}

