import { ArrowUpRight, Layers, MonitorSmartphone, PenTool, Rocket } from "lucide-react";
import { CaseTracker } from "@/components/case/CaseTracker";
import { Figure } from "@/components/case/Media";
import { PhoneCarousel } from "@/components/case/PhoneCarousel";
import { StageHeader } from "@/components/case/StageHeader";
import { CaseNav, CaseShell, Eyebrow, H2, type NavProject } from "@/components/case/ui";
import { headerArt } from "@/data/headers";
import { XP, XP_FLOWS, XP_PROCESS, xpScreen } from "@/data/xitplan";

const WRAP = "w-[min(90%,76rem)] mx-auto";
const BLUE = "#0E6B62";
const NAVY = "#0E292E";

const STEPS = [
  { id: "challenge", label: "Challenge" },
  { id: "idea", label: "Idea" },
  { id: "research", label: "Research" },
  { id: "people", label: "People" },
  { id: "structure", label: "Structure" },
  { id: "app", label: "The app" },
  { id: "visual-design", label: "Visual design" },
  { id: "prototype", label: "Prototype" },
  { id: "process", label: "Process" },
];

function Phone({ n, width = 200 }: { n: number; width?: number }) {
  return (
    <div
      className="min-w-0 max-w-full rounded-[26px] bg-white p-[6px] border border-[#DCE4E3] snap-start"
      style={{ width }}
    >
      <img
        src={xpScreen(n)}
        alt={`XitPlan screen ${n}`}
        className="block w-full h-auto"
        loading="lazy"
      />
    </div>
  );
}

function Board({ src, alt, caption }: { src: string; alt: string; caption?: string }) {
  return <Figure item={{ src, alt, caption }} frame="board" />;
}

export function XitPlanCaseStudy({
  prevProject,
  nextProject,
}: {
  prevProject: NavProject;
  nextProject: NavProject;
}) {
  return (
    <CaseShell accent={BLUE}>
      <StageHeader
        next={nextProject}
        title="XitPlan"
        kicker={`Case study · Fintech mobile app · ${XP.year} · Client project`}
        lead={XP.lead}
        art={headerArt("xitplan")}
        meta={[
          { icon: PenTool, label: XP.meta[0].label, value: XP.meta[0].value },
          { icon: Layers, label: XP.meta[1].label, value: XP.meta[1].value },
          { icon: MonitorSmartphone, label: XP.meta[2].label, value: XP.meta[2].value },
          { icon: Rocket, label: XP.meta[3].label, value: XP.meta[3].value },
        ]}
      />

      <CaseTracker steps={STEPS} next={nextProject} />

      <main>
        {/* ============================ CHALLENGE ============================ */}
        <section id="challenge" className={`${WRAP} py-20 sm:py-28 grid md:grid-cols-[1.15fr_0.85fr] gap-12 md:gap-16 items-start`}>
          <div>
            <Eyebrow>The challenge</Eyebrow>
            <p className="text-[clamp(1.6rem,3.2vw,2.6rem)] font-semibold tracking-[-0.035em] leading-[1.15] mt-5">
              {XP.hmw}
            </p>
          </div>
          <div className="space-y-4 text-[1.02rem] leading-[1.7] text-[#2B3D41] md:pt-10">
            {XP.problem.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </section>

        {/* ============================ SOLUTION PILLARS ============================ */}
        <section id="idea" className="bg-[#F3F6F5] py-20 sm:py-28">
          <div className={WRAP}>
            <Eyebrow>The idea</Eyebrow>
            <H2>Saving works better with someone in your corner.</H2>
            <div className="grid md:grid-cols-[1fr_0.9fr] gap-12 items-center mt-12">
              <div className="grid sm:grid-cols-2 gap-4">
                {XP.pillars.map((p, i) => (
                  <div key={p.title} className="bg-white p-6 border border-[#DCE4E3] rounded-2xl">
                    <div className="text-[0.8rem] font-semibold tabular-nums" style={{ color: BLUE }}>
                      0{i + 1}
                    </div>
                    <h3 className="text-[1.15rem] font-semibold tracking-[-0.02em] mt-2">{p.title}</h3>
                    <p className="text-[0.92rem] leading-[1.6] text-[#526468] mt-2">{p.text}</p>
                  </div>
                ))}
              </div>
              <div className="min-w-0 flex items-start justify-center gap-5">
                <div className="min-w-0 translate-y-6">
                  <Phone n={26} width={210} />
                </div>
                <Phone n={30} width={210} />
              </div>
            </div>
          </div>
        </section>

        {/* ============================ RESEARCH ============================ */}
        <section id="research" className={`${WRAP} py-20 sm:py-28`}>
          <Eyebrow>Research</Eyebrow>
          <H2>What the data said about money apps.</H2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-12">
            {XP.stats.map((s) => (
              <div key={s.value} className=" p-6 bg-[#0C1B1E] text-white">
                <div className="text-[clamp(2.2rem,4vw,3.2rem)] font-semibold tracking-[-0.04em] leading-none text-[#7FD4C1]">
                  {s.value}
                </div>
                <p className="text-[0.92rem] leading-[1.5] text-[#D6E4E1] mt-4">{s.text}</p>
              </div>
            ))}
          </div>
          <p className="text-[0.8rem] text-[#526468] mt-4">{XP.statsSource}</p>

          <div className="grid md:grid-cols-3 gap-8 mt-14 pt-10 border-t border-[#DCE4E3]">
            {XP.insights.map((ins) => (
              <div key={ins.title}>
                <h3 className="text-[1.1rem] font-semibold tracking-[-0.02em]">{ins.title}</h3>
                <p className="text-[0.95rem] leading-[1.65] text-[#526468] mt-2">{ins.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ============================ PEOPLE + BEHAVIOUR ============================ */}
        <section id="people" className="bg-[#F3F6F5] py-20 sm:py-28">
          <div className={WRAP}>
            <Eyebrow>People and behaviour</Eyebrow>
            <H2>Designing for someone, not everyone.</H2>
            <p className="text-[1rem] leading-[1.7] text-[#2B3D41] max-w-[60ch] mt-5">
              The audience was broad, so personas and empathy maps, built from user research and stakeholder
              interviews, decided which features made the cut, the app's tone of voice, and the interface.
            </p>
            <div className="mt-12">
              <Board src={XP.images.personas} alt="XitPlan personas and empathy maps" caption="Personas and empathy maps" />
            </div>

            <div className="grid md:grid-cols-[1fr_0.8fr] gap-12 items-center mt-16">
              <div>
                <h3 className="text-[1.5rem] font-semibold tracking-[-0.03em]">Nine principles behind the features</h3>
                <p className="text-[0.98rem] leading-[1.65] text-[#526468] mt-3 max-w-[50ch]">
                  A literature review on why people give up on money goals, and what helps them stick. Each
                  principle shows up in the app: partners for accountability and social proof, XP and badges for
                  the Hook Model's variable reward, daily goals as gentle nudges.
                </p>
                <p className="text-[0.92rem] leading-[1.8] text-[#2B3D41] mt-6">{XP.principles.join(" · ")}</p>
                <a
                  href="https://docs.google.com/document/d/1mWHXd2qAXbA9ySkSdDSibdSja49F8Oe2hqgzDg5sL7A/edit?usp=sharing"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center gap-2 h-10 px-4 rounded-full bg-white border border-[#C9D6D4] text-[#0E292E] text-[0.88rem] font-semibold hover:border-[#0E292E] transition-colors"
                >
                  Read the full principles doc
                  <ArrowUpRight className="w-4 h-4 text-[#6B7E82]" strokeWidth={2} aria-hidden />
                </a>
              </div>
              <div className="bg-white p-6 border border-[#DCE4E3] flex justify-center rounded-2xl">
                <img src={XP.images.hook} alt="The Hook Model: trigger, action, variable reward, investment" className="block w-full max-w-[22rem] h-auto" loading="lazy" />
              </div>
            </div>
          </div>
        </section>

        {/* ============================ STRUCTURE ============================ */}
        <section id="structure" className={`${WRAP} py-20 sm:py-28`}>
          <Eyebrow>Structure</Eyebrow>
          <H2>A feature-heavy app, sorted the way people think.</H2>
          <div className="grid md:grid-cols-2 gap-10 mt-12 items-start">
            <div>
              <Board src={XP.images.functionality} alt="XitPlan functionality priority mind map" caption="Feature priority, agreed with the client" />
              <p className="text-[0.95rem] leading-[1.65] text-[#2B3D41] mt-5">
                The client wanted every feature at launch. A priority matrix made the case for starting simple and
                testing with users first, and set what came first.
              </p>
            </div>
            <div>
              <Board src={XP.images.ia} alt="XitPlan information architecture" caption="Information architecture from closed card sorting" />
              <p className="text-[0.95rem] leading-[1.65] text-[#2B3D41] mt-5">
                Closed card sorting showed how people group the features. The navigation was rebuilt around those
                groups, with a proposal of changes for the client.
              </p>
            </div>
          </div>
          <div className="mt-14 space-y-12">
            <Board src={XP.images.userflow} alt="XitPlan user flow" caption="User flow" />
            <Board src={XP.images.wireframes} alt="XitPlan mid-fidelity wireframes" caption="Mid-fidelity wireframes, several rounds" />
          </div>
        </section>

        {/* ============================ FLOWS ============================ */}
        <section id="app" className="py-20 sm:py-28" style={{ background: NAVY }}>
          <div className={WRAP}>
            <Eyebrow dark>The app</Eyebrow>
            <H2 dark>Six flows, 47 screens.</H2>
            <p className="text-[1rem] leading-[1.7] text-[#B7CCD0] max-w-[58ch] mt-5">
              Drag each row sideways. Every flow keeps one main action per screen and shows progress, so saving
              feels like small wins instead of a spreadsheet.
            </p>
          </div>

          <div className="mt-14 space-y-20">
            {XP_FLOWS.map((f, i) => (
              <div key={f.title}>
                <div className={`${WRAP} grid md:grid-cols-[auto_1fr] gap-x-6 gap-y-1 items-baseline`}>
                  <span className="text-[0.85rem] tabular-nums text-[#7FD4C1]">0{i + 1}</span>
                  <h3 className="text-[1.35rem] font-semibold tracking-[-0.02em] text-white">{f.title}</h3>
                  <span />
                  <p className="text-[0.95rem] leading-[1.6] text-[#B7CCD0] max-w-[60ch]">{f.text}</p>
                </div>
                <div className="mt-9">
                  <PhoneCarousel
                    label={`${f.title} screens`}
                    items={f.screens.map((n) => ({ src: xpScreen(n), alt: `XitPlan: ${f.title}, screen ${n}` }))}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ============================ DESIGN SYSTEM ============================ */}
        <section id="visual-design" className={`${WRAP} py-20 sm:py-28`}>
          <Eyebrow>Visual design</Eyebrow>
          <H2>A calm, confident blue for a stressful subject.</H2>
          <p className="text-[1rem] leading-[1.7] text-[#2B3D41] max-w-[58ch] mt-5">
            Money makes people anxious, so the interface stays light and plain-spoken, with one strong blue for
            actions and warm illustrations and badges for progress. A style guide kept 47 screens consistent.
          </p>
          <div className="grid md:grid-cols-2 gap-8 mt-12 items-start">
            <Board src={XP.images.colors} alt="XitPlan colour styles" caption="Colour styles" />
            <Board src={XP.images.typography} alt="XitPlan typography system" caption="Typography" />
          </div>
          <div className="grid md:grid-cols-[1.4fr_0.6fr] gap-8 mt-8 items-center">
            <Board src={XP.images.components} alt="XitPlan component library" caption="Component library" />
            <img src={XP.images.reward} alt="A level-up reward for completing a first goal" className="block w-full h-auto" loading="lazy" />
          </div>
        </section>

        {/* ============================ PROTOTYPE ============================ */}
        <section id="prototype" className="bg-[#F3F6F5] py-20 sm:py-28">
          <div className={WRAP}>
            <Eyebrow>Prototype</Eyebrow>
            <H2>Try the clickable prototype.</H2>
            <p className="text-[1rem] leading-[1.7] text-[#2B3D41] max-w-[58ch] mt-5">
              The interactive Figma prototype used for testing and handover. It loads from Figma and may take a
              moment.
            </p>
            <div className="mt-10 bg-white border border-[#DCE4E3] overflow-hidden rounded-2xl">
              <iframe
                src={XP.prototype}
                title="XitPlan interactive Figma prototype"
                className="block w-full h-[min(80vh,860px)] border-0"
                loading="lazy"
                allowFullScreen
              />
            </div>
          </div>
        </section>

        {/* ============================ PROCESS ============================ */}
        <section id="process" className={`${WRAP} py-20 sm:py-28`}>
          <Eyebrow>Process</Eyebrow>
          <H2>From research to developer handover.</H2>
          <ol className="list-none p-0 m-0 mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {XP_PROCESS.map((p, i) => (
              <li key={p.title} className="border border-[#DCE4E3] p-6 rounded-2xl">
                <div className="flex items-baseline justify-between">
                  <span className="text-[0.78rem] font-semibold uppercase tracking-[0.06em]" style={{ color: BLUE }}>
                    {p.step}
                  </span>
                  <span className="text-[0.8rem] tabular-nums text-[#8A9A9D]">0{i + 1}</span>
                </div>
                <h3 className="text-[1.05rem] font-semibold tracking-[-0.015em] mt-3">{p.title}</h3>
                <p className="text-[0.9rem] leading-[1.6] text-[#526468] mt-2">{p.text}</p>
              </li>
            ))}
            <li className=" p-6 text-white" style={{ background: BLUE }}>
              <span className="text-[0.78rem] font-semibold uppercase tracking-[0.06em] text-white/80">Outcome</span>
              <h3 className="text-[1.05rem] font-semibold tracking-[-0.015em] mt-3">Ready to build</h3>
              <p className="text-[0.9rem] leading-[1.6] text-white/85 mt-2">
                Developer-ready flows for goals, nudges, accountability streaks and budgets, with a style guide and
                prototype.
              </p>
            </li>
          </ol>
          <p className="text-[0.84rem] text-[#526468] mt-10 max-w-[70ch]">{XP.nda}</p>


        </section>
      </main>
      <CaseNav prev={prevProject} next={nextProject} />
    </CaseShell>
  );
}
