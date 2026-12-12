import { Bot, Code2, Layers, Target } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { EmailLink } from "@/components/EmailLink";
import { CaseTracker } from "@/components/case/CaseTracker";
import { StageHeader } from "@/components/case/StageHeader";
import { headerArt } from "@/data/headers";
import { CaseNav, CaseShell, Eyebrow, WRAP, type NavProject } from "@/components/case/ui";
import {
  GX,
  GX_AGENTS,
  GX_BUILD_LOG,
  GX_FEATURES,
  GX_LESSONS,
  GX_RULES,
  GX_SCREEN_GROUPS,
  gxAgent,
} from "@/data/guestnix";
import { GuestNixApprovalDemo } from "@/components/GuestNixApprovalDemo";
import { PhoneCarousel } from "@/components/case/PhoneCarousel";

const SERIF = 'var(--font-serif), Georgia, "Times New Roman", serif';

function Avatar({ id, size = 40 }: { id: string; size?: number }) {
  const a = gxAgent(id);
  return (
    <img
      src={`/images/guestnix/crew/${id}.svg`}
      alt={a.name}
      width={size}
      height={size}
      className="block shrink-0"
      style={{ width: size, height: size }}
    />
  );
}

function Shot({ src, alt }: { src: string; alt: string }) {
  return (
    <img
      src={src}
      alt={alt}
      className="block w-full h-auto border border-[#E2E8E6] bg-white"
    />
  );
}

function MorningBrief() {
  const rows = [
    { id: "blu", text: "9 arrivals today. All have check-in details." },
    { id: "ollie", text: "6 cleans scheduled; Loft 4 moved to 8:00 for an early arrival." },
    { id: "rosie", text: "14 guest messages answered overnight in 3 languages." },
    { id: "penny", text: "1 refund request waiting for you." },
  ];
  return (
    <div className=" bg-white border border-[#E2E8E6] p-6 sm:p-7 max-w-[30rem]">
      <div className="flex items-center gap-3">
        <Avatar id="nova" size={34} />
        <div>
          <div className="text-[0.95rem] font-semibold">Good morning.</div>
          <div className="text-[0.78rem] text-[#6B7E82]">Coordinator · your brief for today</div>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-3 mt-5">
        {[
          ["9", "Arrivals"],
          ["6", "Cleans"],
          ["3", "Need you"],
        ].map(([v, l]) => (
          <div key={l} className="bg-[#F3F6F5] px-3 py-3 rounded-2xl">
            <div className="text-[1.5rem] font-semibold tracking-[-0.03em] leading-none">{v}</div>
            <div className="text-[0.75rem] text-[#526468] mt-1.5">{l}</div>
          </div>
        ))}
      </div>
      <ul className="mt-5 space-y-3 list-none p-0 m-0">
        {rows.map((r) => (
          <li key={r.text} className="flex gap-3 items-start text-[0.88rem] leading-[1.45] text-[#2B3D41]">
            <Avatar id={r.id} size={22} />
            <span>{r.text}</span>
          </li>
        ))}
      </ul>
      <div className="mt-5 text-[0.72rem] text-[#8A9A9D]">Example brief, for illustration</div>
    </div>
  );
}

const NIGHT = [
  {
    time: "18:05",
    agent: "blu",
    title: "A stay is booked, just by asking",
    text: "Bookings arrive from Airbnb, Booking.com, Vrbo and Expedia through the channel manager. A manager can also ask in plain words, as here. Either way, the stay is blocked on every channel at once.",
    visual: "reservation" as const,
  },
  {
    time: "18:06",
    agent: "ollie",
    title: "The turnover is booked; the cleaner reminder waits for a yes",
    text: "This message reaches someone outside the company, so it asks first. The card shows what the agent checked, the draft, and one row of actions. “Send vendor messages like this on my own next time” turns a repeated yes into a rule.",
    visual: "vendor" as const,
  },
  {
    time: "22:40",
    agent: "rosie",
    title: "A guest asks to drop bags early",
    text: "The reply is drafted from the house guide, in the guest's language. The door code is never guessed: it stays a blank until a person fills it. Try it.",
    visual: "demo" as const,
  },
  {
    time: "06:30",
    agent: "nova",
    title: "The morning brief",
    text: "The Coordinator sums up the night and the day ahead, and lists only what needs a person.",
    visual: "brief" as const,
  },
  {
    time: "07:00",
    agent: null,
    title: "The manager approves from anywhere",
    text: "From the app, Slack or Telegram. Every action is recorded: who did it, what changed, and under which rule.",
    visual: "photo" as const,
  },
];

const STEPS = [
  { id: "product", label: "Product" },
  { id: "problem", label: "Problem" },
  { id: "how-it-works", label: "How it works" },
  { id: "team", label: "The team" },
  { id: "trust", label: "Trust" },
  { id: "interface", label: "Interface" },
  { id: "scope", label: "Scope" },
  { id: "build", label: "How I built it" },
];

export function GuestnixCaseStudy({
  prevProject,
  nextProject,
}: {
  prevProject: NavProject;
  nextProject: NavProject;
}) {
  return (
    <CaseShell accent="#0F766E">
      <StageHeader
        title="Guestnix"
        kicker={`Case study · AI product · ${GX.period}`}
        lead={GX.lead}
        art={headerArt("guestnix")}
        links={[{ href: GX.liveUrl, label: GX.liveDisplay }]}
        meta={[
          { icon: Target, label: GX.meta[0].label, value: GX.meta[0].value },
          { icon: Bot, label: GX.meta[1].label, value: GX.meta[1].value },
          { icon: Code2, label: GX.meta[2].label, value: GX.meta[2].value },
          { icon: Layers, label: GX.meta[3].label, value: GX.meta[3].value },
        ]}
      />

      <CaseTracker steps={STEPS} />

      <main>
        {/* ============================ SCREENS ============================ */}
        <section id="product" className="bg-[#0E292E] text-[#F4F8F7] py-20 sm:py-28">
          <div className={WRAP}>
            <Eyebrow dark>The product</Eyebrow>
            <h2 className="text-[clamp(2rem,4vw,3.25rem)] font-semibold tracking-[-0.04em] leading-[1.05] mt-4 max-w-[30ch]">
              A full back office, with a team built in.
            </h2>
          </div>

          <div className="mt-14 space-y-20">
            {GX_SCREEN_GROUPS.map((g) => (
              <div key={g.title}>
                <div className={WRAP}>
                  <h3 className="text-[1.5rem] font-semibold tracking-[-0.025em]">{g.title}</h3>
                  <p className="text-[1rem] leading-[1.6] text-[#B7CCD0] mt-1.5 max-w-[60ch]">{g.text}</p>
                </div>
                <div className="mt-8">
                  <PhoneCarousel
                    wide
                    label={`${g.title} screens`}
                    items={g.screens.map((s) => ({ src: s.image, alt: s.alt, title: s.title, caption: s.text }))}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className={WRAP}>
            <p className="text-[0.8rem] text-[#9AB6BB] mt-12">
              Screens rendered from the Guestnix design system, built with the app&rsquo;s own components and
              styles. Demo data.
            </p>
          </div>
        </section>

        {/* ============================ NUMBERS ============================ */}
        <section className={`${WRAP} py-12 sm:py-14 border-b border-[#DCE4E3]`}>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-x-6 gap-y-8">
            {GX.stats.map((s) => (
              <div key={s.label}>
                <div className="text-[clamp(1.9rem,3vw,2.6rem)] font-semibold tracking-[-0.04em] leading-none">
                  {s.value}
                </div>
                <div className="text-[0.82rem] text-[#526468] mt-2 leading-[1.4]">{s.label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* ============================ PROBLEM ============================ */}
        <section id="problem" className={`${WRAP} py-20 sm:py-28 grid md:grid-cols-[1.1fr_0.9fr] gap-12 md:gap-16 items-center`}>
          <div>
            <Eyebrow>The problem</Eyebrow>
            <h2 className="text-[clamp(2rem,4vw,3.25rem)] font-semibold tracking-[-0.04em] leading-[1.05] mt-4">
              Five tools, one tired manager.
            </h2>
            <div className="space-y-4 mt-6 text-[1.02rem] leading-[1.7] text-[#2B3D41] max-w-[52ch]">
              <p>
                A short-term rental manager runs a booking system, a channel manager, a messaging inbox, a
                cleaning scheduler and a stack of spreadsheets, and still answers guests at 2 AM.
              </p>
              <p>
                Most AI in this space bolts a chatbot onto that pile. The managers I worked with while
                selling my earlier guidebook product didn&rsquo;t want automation they couldn&rsquo;t see.
                They wanted the work done, and to stay in charge.
              </p>
              <p className="text-[#0C1B1E] font-medium">
                The bet: replace the pile with one system, staffed by specialists that each own an area,
                and make every action visible.
              </p>
            </div>
          </div>
          <img
            src={GX.images.hostMorning}
            alt="A property manager starting the day at a laptop"
            className="w-full h-auto block object-cover aspect-[4/5]"
          />
        </section>

        {/* ============================ ONE NIGHT ============================ */}
        <section id="how-it-works" className="bg-[#0E292E] text-[#F4F8F7] py-20 sm:py-28">
          <div className={WRAP}>
            <Eyebrow dark>How it works</Eyebrow>
            <h2 className="text-[clamp(2rem,4vw,3.25rem)] font-semibold tracking-[-0.04em] leading-[1.05] mt-4 max-w-[20ch]">
              One evening, handled.
            </h2>
            <p className="text-[1.02rem] leading-[1.65] text-[#B7CCD0] max-w-[56ch] mt-5">
              Five moments from an ordinary evening and morning. The screens are from the real app; names and
              numbers are demo data.
            </p>

            <ol className="list-none p-0 m-0 mt-14 space-y-16 sm:space-y-20">
              {NIGHT.map((step) => {
                const agent = step.agent ? gxAgent(step.agent) : null;
                return (
                  <li
                    key={step.time}
                    className="grid md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] gap-8 md:gap-14 items-start"
                  >
                    <div className="md:sticky md:top-10">
                      <div className="flex items-center gap-4">
                        <span className="text-[clamp(2.2rem,4vw,3.2rem)] font-semibold tracking-[-0.04em] tabular-nums leading-none text-white">
                          {step.time}
                        </span>
                        {agent ? (
                          <span className="inline-flex items-center gap-2 text-[0.85rem] text-[#B7CCD0]">
                            <Avatar id={agent.id} size={26} />
                            {agent.name}
                          </span>
                        ) : (
                          <span className="inline-flex items-center text-[0.85rem] text-[#B7CCD0]">
                            The manager
                          </span>
                        )}
                      </div>
                      <h3 className="text-[1.35rem] font-semibold tracking-[-0.02em] leading-[1.25] mt-5">
                        {step.title}
                      </h3>
                      <p className="text-[0.98rem] leading-[1.65] text-[#B7CCD0] mt-3 max-w-[46ch]">{step.text}</p>
                    </div>

                    <div className="min-w-0">
                      {step.visual === "reservation" && (
                        <div className="bg-[#F3F6F5] p-5 sm:p-8 rounded-2xl">
                          <Shot
                            src={GX.images.cardReservation}
                            alt="Guestnix: the Coordinator confirms a reservation added from a plain-language request"
                          />
                        </div>
                      )}
                      {step.visual === "vendor" && (
                        <div className="bg-[#F3F6F5] p-5 sm:p-8 rounded-2xl">
                          <Shot
                            src={GX.images.cardVendor}
                            alt="Guestnix approval card: a cleaner reminder with what the agent checked, the draft, and Send or Not now"
                          />
                        </div>
                      )}
                      {step.visual === "demo" && (
                        <div className="bg-[#F3F6F5] text-[#0C1B1E] p-3 sm:p-5 rounded-2xl">
                          <GuestNixApprovalDemo variant="studio-index" />
                        </div>
                      )}
                      {step.visual === "brief" && (
                        <div className="bg-[#F3F6F5] text-[#0C1B1E] p-5 sm:p-8 flex justify-center rounded-2xl">
                          <MorningBrief />
                        </div>
                      )}
                      {step.visual === "photo" && (
                        <img
                          src={GX.images.hostApproving}
                          alt="A manager approving an agent's draft from a phone"
                          className="w-full h-auto block object-cover aspect-[4/3]"
                        />
                      )}
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        </section>

        {/* ============================ TEAM ============================ */}
        <section id="team" className={`${WRAP} py-20 sm:py-28`}>
          <Eyebrow>The team</Eyebrow>
          <div className="grid md:grid-cols-[1fr_1fr] gap-6 items-end mt-4">
            <h2 className="text-[clamp(2rem,4vw,3.25rem)] font-semibold tracking-[-0.04em] leading-[1.05]">
              Eight specialists, one team thread.
            </h2>
            <p className="text-[1rem] leading-[1.65] text-[#526468] max-w-[46ch]">
              Each agent owns one area and has its own colour, so a manager can tell at a glance who did what.
              The rest of the interface stays black, white and grey.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-12">
            {GX_AGENTS.map((a) => (
              <article
                key={a.id}
                className=" border border-[#E2E8E6] p-5 flex flex-col"
                style={{ borderTop: `3px solid ${a.color}` }}
              >
                <Avatar id={a.id} size={56} />
                <h3 className="text-[1.08rem] font-semibold tracking-[-0.015em] mt-4">{a.name}</h3>
                <div className="text-[0.82rem] text-[#526468]">{a.job}</div>
                <p className="text-[0.86rem] leading-[1.55] text-[#2B3D41] mt-3">{a.handles}</p>
                <p className="text-[0.8rem] leading-[1.5] text-[#526468] mt-auto pt-4">
                  <span className="font-semibold text-[#0C1B1E]">Asks before: </span>
                  {a.asksBefore}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* ============================ TRUST RULES ============================ */}
        <section id="trust" className="bg-[#F3F6F5] py-20 sm:py-28">
          <div className={WRAP}>
            <Eyebrow>Trust by design</Eyebrow>
            <h2 className="text-[clamp(2rem,4vw,3.25rem)] font-semibold tracking-[-0.04em] leading-[1.05] mt-4 max-w-[22ch]">
              The agents can act. The rules decide when.
            </h2>

            <div className="grid sm:grid-cols-3 gap-4 mt-12">
              {[
                ["Act alone", "Work the manager trusts it with, such as scheduling a turnover clean.", "#0E6B62"],
                ["Ask first", "Anything the manager wants to see first. Money always asks first.", "#B7791F"],
                ["Never", "Actions a manager has switched off for that specialist.", "#B42318"],
              ].map(([t, d, c]) => (
                <div key={t} className="bg-white p-6 border border-[#DCE4E3] rounded-2xl">
                  <div className="flex items-center gap-2.5">
                    <span className="w-2.5 h-2.5 rounded-full" style={{ background: c }} />
                    <span className="font-semibold text-[1.02rem]">{t}</span>
                  </div>
                  <p className="text-[0.9rem] leading-[1.55] text-[#526468] mt-3">{d}</p>
                </div>
              ))}
            </div>

            <ol className="list-none p-0 m-0 grid md:grid-cols-2 gap-x-12 mt-14 border-t border-[#CFDAD8]">
              {GX_RULES.map((r, i) => (
                <li key={r.title} className="py-6 border-b border-[#CFDAD8] grid grid-cols-[2.5rem_1fr] gap-3">
                  <span className="text-[0.85rem] tabular-nums text-[var(--accent)] pt-0.5">0{i + 1}</span>
                  <div>
                    <h3 className="text-[1.05rem] font-semibold tracking-[-0.015em]">{r.title}</h3>
                    <p className="text-[0.92rem] leading-[1.6] text-[#526468] mt-1.5">{r.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ============================ DESIGN ============================ */}
        <section id="interface" className={`${WRAP} py-20 sm:py-28`}>
          <Eyebrow>Interface design</Eyebrow>
          <h2 className="text-[clamp(2rem,4vw,3.25rem)] font-semibold tracking-[-0.04em] leading-[1.05] mt-4 max-w-[22ch]">
            One clear decision at a time.
          </h2>
          <p className="text-[1rem] leading-[1.65] text-[#526468] max-w-[60ch] mt-5">
            Early agent cards were dense and confusing. Three rounds of redesign settled on a few rules: show
            the work as a sentence, ask one question at a time, and let people correct things where they are.
          </p>

          <div className="grid md:grid-cols-2 gap-10 mt-14 items-start">
            <figure className="m-0">
              <div className="bg-[#F3F6F5] p-5 sm:p-7 rounded-2xl">
                <Shot
                  src={GX.images.cardSentence}
                  alt="A booking shown as a fill-in sentence with one missing value highlighted"
                />
              </div>
              <figcaption className="mt-4">
                <div className="font-semibold text-[1rem]">Drafts as fill-in sentences</div>
                <p className="text-[0.9rem] leading-[1.6] text-[#526468] mt-1">
                  Every value is in the sentence and tappable. What the agent doesn&rsquo;t know is a visible
                  gap, never a guess.
                </p>
              </figcaption>
            </figure>
            <figure className="m-0">
              <div className="bg-[#F3F6F5] p-5 sm:p-7 rounded-2xl">
                <Shot
                  src={GX.images.cardQuestion}
                  alt="A property setup card asking one question: which time zone, with the agent's guess preselected"
                />
              </div>
              <figcaption className="mt-4">
                <div className="font-semibold text-[1rem]">One question at a time</div>
                <p className="text-[0.9rem] leading-[1.6] text-[#526468] mt-1">
                  The agent shows its guess and why (&ldquo;the lake touches Switzerland too&rdquo;), then asks
                  a single question with real controls.
                </p>
              </figcaption>
            </figure>
          </div>

          <figure className="m-0 mt-10 grid md:grid-cols-[1.2fr_0.8fr] gap-8 items-center">
            <div className="bg-[#F3F6F5] p-5 sm:p-7 rounded-2xl">
              <Shot
                src={GX.images.cardCorrection}
                alt="A completed agent message with a Send a correction button"
              />
            </div>
            <figcaption>
              <div className="font-semibold text-[1rem]">Done, in place, and correctable</div>
              <p className="text-[0.9rem] leading-[1.6] text-[#526468] mt-1">
                Finished work collapses to one quiet line with a way to send a correction. Failures are one
                line too; details open only on request.
              </p>
            </figcaption>
          </figure>
        </section>

        {/* ============================ FEATURES ============================ */}
        <section id="scope" className="bg-[#F3F6F5] py-20 sm:py-28">
          <div className={WRAP}>
            <Eyebrow>Scope</Eyebrow>
            <h2 className="text-[clamp(2rem,4vw,3.25rem)] font-semibold tracking-[-0.04em] leading-[1.05] mt-4 max-w-[22ch]">
              A full property management system, not an add-on.
            </h2>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-12">
              {GX_FEATURES.map((f) => (
                <div key={f.title} className="bg-white p-5 border border-[#DCE4E3] rounded-2xl">
                  <img src={f.image} alt="" className="w-20 h-20 object-contain block" />
                  <h3 className="text-[1rem] font-semibold tracking-[-0.015em] mt-3">{f.title}</h3>
                  <p className="text-[0.85rem] leading-[1.5] text-[#526468] mt-1.5">{f.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ============================ BUILD ============================ */}
        <section id="build" className={`${WRAP} py-20 sm:py-28 grid md:grid-cols-2 gap-14`}>
          <div>
            <Eyebrow>How I built it</Eyebrow>
            <h2 className="text-[clamp(2rem,4vw,3rem)] font-semibold tracking-[-0.04em] leading-[1.05] mt-4">
              Specs first. Agents build. Nothing counts until it&rsquo;s used.
            </h2>
            <p className="text-[1rem] leading-[1.65] text-[#2B3D41] mt-5 max-w-[50ch]">
              I wrote the requirements, architecture, data model, safety rules and screen specs, set the design
              direction, and decided what shipped and what was cut. AI coding agents (Claude Code, Codex) wrote
              and tested the code against those specs.
            </p>
            <ul className="list-none p-0 m-0 mt-8 divide-y divide-[#DCE4E3] border-y border-[#DCE4E3]">
              {[
                ["Requirements first", "24 written specs, from scope and data model to the agent harness and every screen."],
                ["Mock up, then build", "Every visible change was approved as a clickable mockup before the agents touched the app."],
                ["Done means used", "A feature counted as done only after I used it in the running app with real data."],
                ["No silent cuts", "Each phase listed what it would do and, afterwards, what was simplified."],
              ].map(([t, d]) => (
                <li key={t} className="py-4">
                  <div className="font-semibold text-[0.98rem]">{t}</div>
                  <p className="text-[0.9rem] leading-[1.55] text-[#526468] mt-1">{d}</p>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <Eyebrow>Build log, 2026</Eyebrow>
            <ol className="list-none p-0 m-0 mt-6 relative border-l border-[#CFDAD8] ml-1.5 space-y-7">
              {GX_BUILD_LOG.map((e) => (
                <li key={e.date} className="pl-6 relative">
                  <span className="absolute -left-[5px] top-1.5 w-[9px] h-[9px] rounded-full bg-[var(--accent)]" />
                  <div className="text-[0.82rem] font-semibold text-[var(--accent)] tabular-nums">{e.date}</div>
                  <p className="text-[0.95rem] leading-[1.55] text-[#2B3D41] mt-1">{e.text}</p>
                </li>
              ))}
            </ol>

            <div className="mt-12 bg-[#0E292E] text-[#F4F8F7] p-7 rounded-2xl">
              <div className="text-[0.8rem] text-[#9AB6BB]">What I learned</div>
              <ul className="list-none p-0 m-0 mt-4 space-y-5">
                {GX_LESSONS.map((l) => (
                  <li key={l.title}>
                    <div className="font-semibold">{l.title}</div>
                    <p className="text-[0.9rem] leading-[1.55] text-[#B7CCD0] mt-1">{l.text}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* ============================ CTA + NAV ============================ */}
        <section className={`${WRAP} pb-20`}>
          <div className="bg-[#F3F6F5] px-7 py-10 sm:px-12 sm:py-14 grid md:grid-cols-[1fr_auto] gap-6 items-center rounded-2xl">
            <div>
              <h2 className="text-[clamp(1.6rem,3vw,2.4rem)] font-semibold tracking-[-0.035em] leading-[1.1]">
                See the product site.
              </h2>
              <p className="text-[0.98rem] text-[#526468] mt-2">
                Or ask me for a walkthrough of the running app.
              </p>
            </div>
            <div className="flex flex-wrap gap-5 items-center text-[0.95rem]">
              <a
                href={GX.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center h-12 px-6 rounded-xl bg-[#0E6B62] text-white font-semibold hover:bg-[#0E292E] transition-colors"
              >
                {GX.liveDisplay}
              </a>
              <EmailLink
                subject="Guestnix walkthrough"
                className="inline-flex items-center h-12 px-6 rounded-xl border-[1.5px] border-[#0E292E] text-[#0E292E] font-semibold hover:bg-[#0E292E] hover:text-white transition-colors"
              >
                Ask for a walkthrough
              </EmailLink>
            </div>
          </div>


        </section>
      </main>
      <CaseNav prev={prevProject} next={nextProject} />
    </CaseShell>
  );
}
