import { Brain, Code2, Globe, LayoutGrid, Rocket, Search, Target, Type } from "lucide-react";
import { CaseTracker } from "@/components/case/CaseTracker";
import { Figure } from "@/components/case/Media";
import { PhoneCarousel } from "@/components/case/PhoneCarousel";
import { StageHeader } from "@/components/case/StageHeader";
import { CaseNav, CaseShell, Eyebrow, H2, type NavProject } from "@/components/case/ui";
import { headerArt } from "@/data/headers";
import { MW } from "@/data/musawwir";

const WRAP = "w-[min(90%,76rem)] mx-auto";
const TEAL = "#0E6B62";
const NAVY = "#0E292E";

const STEPS = [
  { id: "origin", label: "Origin" },
  { id: "problem", label: "Problem" },
  { id: "product", label: "Product" },
  { id: "pipeline", label: "How it works" },
  { id: "designs", label: "Designs" },
  { id: "decisions", label: "Decisions" },
  { id: "claude", label: "In Claude" },
  { id: "lessons", label: "Lessons" },
];

const DECISION_ICONS = [Brain, Type, LayoutGrid, Search];

function Num({ n, light = false }: { n: number; light?: boolean }) {
  return (
    <span className="text-[0.8rem] font-semibold tabular-nums" style={{ color: light ? "#7FD4C1" : TEAL }}>
      {String(n).padStart(2, "0")}
    </span>
  );
}

export function MusawwirCaseStudy({ prevProject, nextProject }: { prevProject: NavProject; nextProject: NavProject }) {
  return (
    <CaseShell accent={TEAL}>
      <StageHeader
        next={nextProject}
        title="Musawwir AI"
        kicker={`Case study · AI product · ${MW.year} · Solo founder`}
        lead={MW.lead}
        art={headerArt("musawwir")}
        links={MW.links}
        meta={[
          { icon: Target, ...MW.meta[0] },
          { icon: Globe, ...MW.meta[1] },
          { icon: Code2, ...MW.meta[2] },
          { icon: Rocket, ...MW.meta[3] },
        ]}
      />

      <CaseTracker steps={STEPS} next={nextProject} />

      <main>
        {/* ============================ ORIGIN ============================ */}
        <section id="origin" className={`${WRAP} py-20 sm:py-28`}>
          <div className="grid md:grid-cols-[1.15fr_0.85fr] gap-12 md:gap-16 items-start">
            <div>
              <Eyebrow>Where it started</Eyebrow>
              <p className="text-[clamp(1.6rem,3.2vw,2.6rem)] font-semibold tracking-[-0.035em] leading-[1.15] mt-5">
                UrduCanvas had thousands of users. Almost none of them paid.
              </p>
            </div>
            <div className="space-y-4 text-[1.02rem] leading-[1.7] text-[#2B3D41] md:pt-10">
              <p>
                In 2023 I designed and launched UrduCanvas, a browser editor for Urdu posters and social posts, with
                Nastaliq fonts, templates and layers. It reached 2,500–3,000 sign-ups in its first year, all from
                search. When I tested a paid plan, almost no one upgraded, so I shut it down rather than keep building
                for people who wouldn&rsquo;t pay.
              </p>
              <p>
                In 2026, for my GIKI applied-AI capstone, I tried teaching a small 3B model to write editable layouts as
                data. It finished only 13 of 75 test runs. Two lessons came out of it: the work belongs in the system
                around the model, and Arabic opens the idea up to businesses across the Gulf.
              </p>
            </div>
          </div>

          <div className="mt-14">
            <Figure
              item={{ src: MW.urducanvas.image, alt: MW.urducanvas.alt, caption: "UrduCanvas, 2023: Pakistan's first browser design tool for Urdu, in public beta." }}
              frame="browser"
            />
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-14">
            {MW.stats.map((s) => (
              <div key={s.value} className="p-6 bg-[#0C1B1E] text-white rounded-2xl">
                <div className="text-[clamp(2rem,3.6vw,2.9rem)] font-semibold tracking-[-0.04em] leading-none text-[#7FD4C1]">
                  {s.value}
                </div>
                <p className="text-[0.92rem] leading-[1.5] text-[#D6E4E1] mt-4">{s.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ============================ PROBLEM ============================ */}
        <section id="problem" className="bg-[#F3F6F5] py-20 sm:py-28">
          <div className={WRAP}>
            <Eyebrow>The problem</Eyebrow>
            <H2>AI image tools can&rsquo;t write Arabic.</H2>
            <div className="grid md:grid-cols-2 gap-10 md:gap-16 mt-10">
              <div className="space-y-4 text-[1.02rem] leading-[1.7] text-[#2B3D41]">
                <p>
                  Ask an image model for an Arabic poster and the letters come out broken, because Arabic is joined and
                  written right to left. Even when it looks right, the result is a flat picture, so changing a price or
                  a date means starting over.
                </p>
                <p>
                  Small businesses in the Gulf post in Arabic every week. They need something faster than a designer and
                  better than a template, in their own brand.
                </p>
              </div>
              <div className="bg-white p-7 border border-[#DCE4E3] rounded-2xl">
                <h3 className="text-[1.15rem] font-semibold tracking-[-0.02em]">My approach</h3>
                <p className="text-[0.98rem] leading-[1.65] text-[#526468] mt-3">
                  Let AI make the judgement calls: the idea, the copy, the photo and the layout plan. Let code handle
                  what has to be exact: setting Arabic type and measuring whether it fits. The output is a document with
                  real text layers, not a picture.
                </p>
                <div className="grid grid-cols-2 gap-3 mt-6 text-[0.9rem]">
                  <div className="rounded-xl bg-[#F3F6F5] p-4">
                    <div className="font-semibold">AI decides</div>
                    <div className="text-[#526468] mt-1">Idea · copy · photos · layout plan · critique</div>
                  </div>
                  <div className="rounded-xl bg-[#F3F6F5] p-4">
                    <div className="font-semibold">Code guarantees</div>
                    <div className="text-[#526468] mt-1">Arabic shaping · fit · spacing · export</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ============================ PRODUCT (web screens) ============================ */}
        <section id="product" className="py-20 sm:py-28" style={{ background: NAVY }}>
          <div className={WRAP}>
            <Eyebrow dark>The product</Eyebrow>
            <H2 dark>From one sentence to a post you can edit.</H2>
            <p className="text-[1rem] leading-[1.7] text-[#B7CCD0] max-w-[60ch] mt-5">
              Describe a post, or a campaign of matching posts. Musawwir writes, art-directs, makes the photos and sets
              it in your brand, then hands you a full editor. Drag the row sideways.
            </p>
          </div>
          <div className="mt-12">
            <PhoneCarousel wide label="Musawwir screens" items={MW.screens} />
          </div>
        </section>

        {/* ============================ PIPELINE ============================ */}
        <section id="pipeline" className={`${WRAP} py-20 sm:py-28`}>
          <Eyebrow>How it works</Eyebrow>
          <H2>A team of agents, and a critic that checks the render.</H2>
          <ol className="list-none p-0 m-0 mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {MW.agents.map((a, i) => (
              <li key={a.title} className="border border-[#DCE4E3] p-6 rounded-2xl">
                <Num n={i + 1} />
                <h3 className="text-[1.1rem] font-semibold tracking-[-0.02em] mt-2">{a.title}</h3>
                <p className="text-[0.92rem] leading-[1.6] text-[#526468] mt-2">{a.text}</p>
              </li>
            ))}
          </ol>

          <div className="grid md:grid-cols-[0.8fr_1.2fr] gap-10 md:gap-14 items-center mt-16">
            <div>
              <h3 className="text-[1.5rem] font-semibold tracking-[-0.03em]">You see every step</h3>
              <p className="text-[0.98rem] leading-[1.65] text-[#526468] mt-3">
                While it works, each step appears in a side panel: the idea it picked, the photos it made, the one it
                rejected and why. People trust a result more when they can see how it got there, and it made debugging
                far faster for me.
              </p>
            </div>
            <Figure item={{ src: "/images/musawwir/agent-timeline-top.jpg", alt: "Agent steps listed in the studio panel", caption: "A real run, step by step." }} frame="board" className="max-w-[26rem] md:justify-self-end w-full" />
          </div>

          <div className="mt-16">
            <Figure
              item={{
                src: "/images/musawwir/draft-vs-polished.jpg",
                alt: "First draft scored 6 out of 10 next to the revised version scored 8 out of 10",
                caption:
                  "A real run for a Riyadh restaurant's iftar offer. The first render scored 6/10: the text overflowed and the photo got lost. After seeing its own render and the critic's notes, the art director redid it for 8/10. A redo only replaces the draft if it scores higher.",
              }}
              frame="board"
            />
          </div>
        </section>

        {/* ============================ DESIGNS ============================ */}
        <section id="designs" className="py-20 sm:py-28" style={{ background: NAVY }}>
          <div className={WRAP}>
            <Eyebrow dark>Designs</Eyebrow>
            <H2 dark>What comes out of it.</H2>
            <p className="text-[1rem] leading-[1.7] text-[#B7CCD0] max-w-[60ch] mt-5">
              Every design below is a layered Musawwir file with live Arabic text, not a picture. Drag each row
              sideways, or click a design to see it full size.
            </p>
          </div>

          <div className="mt-14 space-y-20">
            <div>
              <div className={`${WRAP} grid md:grid-cols-[auto_1fr] gap-x-6 gap-y-1 items-baseline`}>
                <Num n={1} light />
                <h3 className="text-[1.35rem] font-semibold tracking-[-0.02em] text-white">Ready-made designs</h3>
                <span />
                <p className="text-[0.95rem] leading-[1.6] text-[#B7CCD0] max-w-[60ch]">
                  More than fifty originals across food, health, fashion, travel, business and occasions like Eid and
                  Founding Day. Start from one and the agents rewrite it for your brand.
                </p>
              </div>
              <div className="mt-9 mw-posts">
                <PhoneCarousel label="Ready-made Musawwir designs" items={MW.templates} />
              </div>
            </div>

            <div>
              <div className={`${WRAP} grid md:grid-cols-[auto_1fr] gap-x-6 gap-y-1 items-baseline`}>
                <Num n={2} light />
                <h3 className="text-[1.35rem] font-semibold tracking-[-0.02em] text-white">One brief, every format</h3>
                <span />
                <p className="text-[0.95rem] leading-[1.6] text-[#B7CCD0] max-w-[60ch]">
                  The same juice-bar brief as a story, a post and a square, plus the next post in its campaign. The
                  layout is rebuilt for each shape, not stretched.
                </p>
              </div>
              <div className={`${WRAP} mt-9 overflow-x-auto [scrollbar-width:none] pb-2`}>
                <div className="grid grid-cols-[0.8fr_1fr_1fr_1fr] gap-4 sm:gap-6 items-end min-w-[42rem]">
                  {MW.formats.map((f) => (
                    <figure key={f.src} className="m-0">
                      <img src={f.src} alt={f.alt} className="block w-full h-auto rounded-xl" loading="lazy" />
                      <figcaption className="text-[0.85rem] text-[#B7CCD0] mt-3">{f.label}</figcaption>
                    </figure>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <div className={`${WRAP} grid md:grid-cols-[auto_1fr] gap-x-6 gap-y-1 items-baseline`}>
                <Num n={3} light />
                <h3 className="text-[1.35rem] font-semibold tracking-[-0.02em] text-white">From a single sentence</h3>
                <span />
                <p className="text-[0.95rem] leading-[1.6] text-[#B7CCD0] max-w-[60ch]">
                  Posts the agents made from scratch, one plain-language brief each: a coffee launch, a Ramadan
                  greeting, a Saudi fintech app, an oud perfume.
                </p>
              </div>
              <div className="mt-9 mw-posts">
                <PhoneCarousel label="Posts generated from one-sentence briefs" items={MW.outputs} />
              </div>
            </div>
          </div>
        </section>

        {/* ============================ DECISIONS ============================ */}
        <section id="decisions" className={`${WRAP} py-20 sm:py-28`}>
          <Eyebrow>Decisions</Eyebrow>
          <H2>What I chose, and why.</H2>
          <div className="grid sm:grid-cols-2 gap-4 mt-12">
            {MW.decisions.map((d, i) => {
              const Icon = DECISION_ICONS[i];
              return (
                <div key={d.title} className="border border-[#DCE4E3] p-7 rounded-2xl">
                  <Icon className="w-6 h-6" style={{ color: TEAL }} aria-hidden />
                  <h3 className="text-[1.15rem] font-semibold tracking-[-0.02em] mt-4">{d.title}</h3>
                  <p className="text-[0.95rem] leading-[1.6] text-[#526468] mt-2">{d.text}</p>
                </div>
              );
            })}
          </div>
          <div className="mt-12 p-7 sm:p-9 rounded-2xl bg-[#F3F6F5] grid md:grid-cols-[auto_1fr] gap-4 md:gap-10 items-baseline">
            <div className="text-[0.85rem] font-semibold" style={{ color: TEAL }}>
              What changed my pitch
            </div>
            <p className="text-[1.02rem] leading-[1.7] text-[#2B3D41]">
              I gave Canva&rsquo;s AI the same brief for a Saudi fintech brand. It put a Dubai skyline on a Saudi brand,
              but its output was editable too. So editable layers alone weren&rsquo;t a selling point. I now lead with
              Arabic quality and the self-check.
            </p>
          </div>
        </section>

        {/* ============================ CLAUDE ============================ */}
        <section id="claude" className="bg-[#F3F6F5] py-20 sm:py-28">
          <div className={`${WRAP} grid md:grid-cols-[0.9fr_1.1fr] gap-12 md:gap-16 items-center`}>
            <div>
              <Eyebrow>Musawwir in Claude</Eyebrow>
              <H2>An MCP connector, so Claude can design in it.</H2>
              <div className="space-y-4 text-[1rem] leading-[1.7] text-[#2B3D41] mt-6">
                <p>
                  Musawwir is also an MCP server with 12 tools. Ask Claude for a design in plain words and you get an
                  editable Musawwir file back. Claude can read the design guide, search 3,000 ornaments, make photos,
                  build and edit layers, and export.
                </p>
                <p>
                  The most useful tool is render_preview. It tells the model exactly what&rsquo;s wrong, like text running
                  outside its box, so it can fix the layout before showing you. Claude only gets access after you sign
                  in and approve it.
                </p>
              </div>
              <a
                href="https://musawwir.app/claude"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center h-11 px-5 mt-7 rounded-xl text-white text-[0.95rem] font-semibold"
                style={{ background: TEAL }}
              >
                How to connect it
              </a>
            </div>
            <Figure
              item={{ src: "/images/musawwir/claude-chat.jpg", alt: "Claude designing a Ramadan greeting with Musawwir tools", caption: "Claude builds the design, checks the render, then gives the headline more room before showing it." }}
              frame="browser"
            />
          </div>
        </section>

        {/* ============================ LESSONS ============================ */}
        <section id="lessons" className={`${WRAP} py-20 sm:py-28`}>
          <Eyebrow>What I learned</Eyebrow>
          <H2>Three tries at the same problem taught me this.</H2>
          <ol className="list-none p-0 m-0 mt-12 grid md:grid-cols-3 gap-4">
            {MW.lessons.map((l, i) => (
              <li key={l.title} className="border border-[#DCE4E3] p-6 rounded-2xl">
                <Num n={i + 1} />
                <h3 className="text-[1.1rem] font-semibold tracking-[-0.02em] mt-2">{l.title}</h3>
                <p className="text-[0.92rem] leading-[1.6] text-[#526468] mt-2">{l.text}</p>
              </li>
            ))}
          </ol>
        </section>
      </main>
      <CaseNav prev={prevProject} next={nextProject} />
    </CaseShell>
  );
}
