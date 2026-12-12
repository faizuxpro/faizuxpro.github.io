import { Layers, MonitorSmartphone, PenTool, Rocket } from "lucide-react";
import { CaseTracker } from "@/components/case/CaseTracker";
import { Figure } from "@/components/case/Media";
import { PhoneCarousel } from "@/components/case/PhoneCarousel";
import { StageHeader } from "@/components/case/StageHeader";
import { CaseNav, CaseShell, Eyebrow, H2, type NavProject } from "@/components/case/ui";
import { headerArt } from "@/data/headers";
import { LA, LA_FLOWS, LA_PROCESS, laPhone, laScreen } from "@/data/locart";

const WRAP = "w-[min(90%,76rem)] mx-auto";
const TEAL = "#0E6B62";
const NAVY = "#0E292E";

const STEPS = [
  { id: "challenge", label: "Challenge" },
  { id: "idea", label: "Idea" },
  { id: "booking", label: "Booking" },
  { id: "rewards", label: "Rewards" },
  { id: "app", label: "The app" },
  { id: "studio", label: "Studio side" },
  { id: "visual-design", label: "Visual design" },
  { id: "process", label: "Process" },
];

/** A plain screen in a light outline, cut to one screen height. With `full`, the whole page scrolls inside the phone. */
function Phone({ n, width = 200, full = false, alt }: { n: number; width?: number; full?: boolean; alt: string }) {
  return (
    <div className="min-w-0 max-w-full rounded-[26px] bg-white p-[6px] border border-[#DCE4E3]" style={{ width }}>
      {full ? (
        <div className="aspect-[390/844] overflow-y-auto rounded-[20px] [scrollbar-width:thin]" tabIndex={0} aria-label={`${alt}, scrolls`}>
          <img src={laScreen(n)} alt={alt} className="block w-full h-auto" loading="lazy" />
        </div>
      ) : (
        <img src={laPhone(n)} alt={alt} className="block w-full h-auto rounded-[20px]" loading="lazy" />
      )}
    </div>
  );
}

function Points({ items, columns = 3 }: { items: { title: string; text: string }[]; columns?: 2 | 3 }) {
  return (
    <div className={`grid sm:grid-cols-2 ${columns === 3 ? "lg:grid-cols-3" : ""} gap-4`}>
      {items.map((p, i) => (
        <div key={p.title} className="bg-white p-6 border border-[#DCE4E3] rounded-2xl">
          <div className="text-[0.8rem] font-semibold tabular-nums" style={{ color: TEAL }}>
            0{i + 1}
          </div>
          <h3 className="text-[1.08rem] font-semibold tracking-[-0.02em] mt-2">{p.title}</h3>
          <p className="text-[0.92rem] leading-[1.6] text-[#526468] mt-2">{p.text}</p>
        </div>
      ))}
    </div>
  );
}

export function LocArtCaseStudy({ prevProject, nextProject }: { prevProject: NavProject; nextProject: NavProject }) {
  return (
    <CaseShell accent={TEAL}>
      <StageHeader
        next={nextProject}
        title="LocArt Stylist"
        kicker={`Case study · Salon booking app · ${LA.year} · Client project`}
        lead={LA.lead}
        art={headerArt("locart")}
        meta={[
          { icon: PenTool, label: LA.meta[0].label, value: LA.meta[0].value },
          { icon: Layers, label: LA.meta[1].label, value: LA.meta[1].value },
          { icon: MonitorSmartphone, label: LA.meta[2].label, value: LA.meta[2].value },
          { icon: Rocket, label: LA.meta[3].label, value: LA.meta[3].value },
        ]}
      />

      <CaseTracker steps={STEPS} next={nextProject} />

      <main>
        {/* ============================ CHALLENGE ============================ */}
        <section id="challenge" className={`${WRAP} py-20 sm:py-28 grid md:grid-cols-[1.15fr_0.85fr] gap-12 md:gap-16 items-start`}>
          <div>
            <Eyebrow>The challenge</Eyebrow>
            <p className="text-[clamp(1.6rem,3.2vw,2.6rem)] font-semibold tracking-[-0.035em] leading-[1.15] mt-5">{LA.hmw}</p>
          </div>
          <div className="space-y-4 text-[1.02rem] leading-[1.7] text-[#2B3D41] md:pt-10">
            {LA.problem.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </section>

        {/* ============================ IDEA ============================ */}
        <section id="idea" className="bg-[#F3F6F5] py-20 sm:py-28">
          <div className={WRAP}>
            <Eyebrow>The idea</Eyebrow>
            <H2>Six areas, three pillars, one short home screen.</H2>
            <div className="grid md:grid-cols-[1fr_0.9fr] gap-12 items-center mt-12">
              <div className="space-y-4">
                <p className="text-[1rem] leading-[1.7] text-[#2B3D41] max-w-[52ch]">
                  Instead of a long menu, the home screen groups everything the business does into three labelled
                  pairs. Booking stays one tap away, and the rewards club gets the banner slot above them.
                </p>
                <div className="grid gap-4 pt-2">
                  {LA.pillars.map((p, i) => (
                    <div key={p.title} className="bg-white p-6 border border-[#DCE4E3] rounded-2xl">
                      <div className="text-[0.8rem] font-semibold tabular-nums" style={{ color: TEAL }}>
                        0{i + 1}
                      </div>
                      <h3 className="text-[1.15rem] font-semibold tracking-[-0.02em] mt-2">{p.title}</h3>
                      <p className="text-[0.92rem] leading-[1.6] text-[#526468] mt-2">{p.text}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="min-w-0 flex items-start justify-center gap-5">
                <div className="min-w-0 translate-y-6">
                  <Phone n={4} width={230} alt="LocArt home screen with three pillars and a rewards banner" />
                </div>
                <Phone n={5} width={230} alt="LocArt Salons section with a booking call to action and tiles" />
              </div>
            </div>
          </div>
        </section>

        {/* ============================ BOOKING ============================ */}
        <section id="booking" className={`${WRAP} py-20 sm:py-28`}>
          <Eyebrow>Booking</Eyebrow>
          <H2>Long, multi-service appointments, booked in a few taps.</H2>
          <p className="text-[1rem] leading-[1.7] text-[#2B3D41] max-w-[60ch] mt-5">
            A loc appointment can run for hours and mix several services. The flow keeps the maths visible, so
            clients always know the total price and time before they commit.
          </p>
          <div className="grid lg:grid-cols-[0.8fr_1.2fr] gap-12 items-start mt-12">
            <div className="min-w-0 flex items-start justify-center gap-5 lg:sticky lg:top-28">
              <Phone n={12} width={230} alt="Select services with a running total and a consultation warning" />
              <div className="min-w-0 translate-y-10">
                <Phone n={13} width={230} alt="Select date, time slot and loctician" />
              </div>
            </div>
            <Points items={LA.booking} columns={2} />
          </div>
        </section>

        {/* ============================ REWARDS ============================ */}
        <section id="rewards" className="bg-[#F3F6F5] py-20 sm:py-28">
          <div className={WRAP}>
            <Eyebrow>Rewards club</Eyebrow>
            <H2>A membership that pays for itself, shown where it matters.</H2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-12">
              {LA.rewards.map((s) => (
                <div key={s.value} className="p-6 bg-[#0C1B1E] text-white">
                  <div className="text-[clamp(2.2rem,4vw,3.2rem)] font-semibold tracking-[-0.04em] leading-none text-[#7FD4C1]">
                    {s.value}
                  </div>
                  <p className="text-[0.92rem] leading-[1.5] text-[#D6E4E1] mt-4">{s.text}</p>
                </div>
              ))}
            </div>
            <div className="grid md:grid-cols-[1.3fr_0.7fr] gap-10 items-center mt-14">
              <div>
                <Figure
                  item={{ src: LA.images.banners, alt: "Six promotional banner variations around the home screen", caption: "Promotional banner variations for the home carousel" }}
                  frame="board"
                />
              </div>
              <div className="space-y-5">
                <p className="text-[0.98rem] leading-[1.7] text-[#2B3D41]">
                  The club appears in three places: the home banner, the second welcome slide, and checkout, where
                  free appointments left can be redeemed in one tap. Members then spend points on tiered offers in
                  their profile.
                </p>
                <div className="flex gap-4">
                  <Phone n={16} width={170} alt="Unlock exclusive rewards offer before payment" />
                  <Phone n={29} width={170} alt="Loyalty rewards with points offers" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ============================ FLOWS ============================ */}
        <section id="app" className="py-20 sm:py-28" style={{ background: NAVY }}>
          <div className={WRAP}>
            <Eyebrow dark>The app</Eyebrow>
            <H2 dark>Six flows, 41 screens.</H2>
            <p className="text-[1rem] leading-[1.7] text-[#B7CCD0] max-w-[58ch] mt-5">
              Drag each row sideways, or click a screen to open it. Salon, education and merch share one template,
              so each new area costs little to design and build.
            </p>
          </div>

          <div className="mt-14 space-y-20">
            {LA_FLOWS.map((f, i) => (
              <div key={f.title} id={i === LA_FLOWS.length - 1 ? "studio" : undefined} className="scroll-mt-24">
                <div className={`${WRAP} grid md:grid-cols-[auto_1fr] gap-x-6 gap-y-1 items-baseline`}>
                  <span className="text-[0.85rem] tabular-nums text-[#7FD4C1]">0{i + 1}</span>
                  <h3 className="text-[1.35rem] font-semibold tracking-[-0.02em] text-white">{f.title}</h3>
                  <span />
                  <p className="text-[0.95rem] leading-[1.6] text-[#B7CCD0] max-w-[60ch]">{f.text}</p>
                </div>
                {i === LA_FLOWS.length - 1 && (
                  <div className={`${WRAP} grid sm:grid-cols-2 lg:grid-cols-5 gap-4 mt-8`}>
                    {LA.studio.map((s) => (
                      <div key={s.title} className="border border-white/15 p-5 rounded-2xl">
                        <h4 className="text-[0.98rem] font-semibold text-white">{s.title}</h4>
                        <p className="text-[0.86rem] leading-[1.55] text-[#B7CCD0] mt-2">{s.text}</p>
                      </div>
                    ))}
                  </div>
                )}
                <div className="mt-9">
                  <PhoneCarousel
                    label={`${f.title} screens`}
                    items={f.screens.map((n) => ({ src: laPhone(n), alt: `LocArt: ${f.title}, screen ${n}` }))}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ============================ VISUAL DESIGN ============================ */}
        <section id="visual-design" className={`${WRAP} py-20 sm:py-28`}>
          <Eyebrow>Visual design</Eyebrow>
          <H2>Teal from the logo, real hair from the studio.</H2>
          <p className="text-[1rem] leading-[1.7] text-[#2B3D41] max-w-[60ch] mt-5">
            The interface stays white and quiet so the studio&apos;s own photography carries the brand. Teal from the
            logo marks every action, flat illustrations give each section a recognisable header, and a dark tab bar
            with the logo at its centre anchors navigation. I gave the client two splash directions: soft welcome
            slides, or a full-bleed team photo.
          </p>
          <div className="mt-12 flex flex-wrap justify-center gap-5 sm:gap-8">
            <Phone n={1} width={220} alt="Splash option 1, first welcome slide" />
            <Phone n={2} width={220} alt="Splash option 1, rewards welcome slide" />
            <Phone n={3} width={220} alt="Splash option 2, full-bleed team photo" />
          </div>
          <div className="mt-16 grid md:grid-cols-[0.9fr_1.1fr] gap-12 items-center">
            <div className="flex justify-center gap-5">
              <Phone n={7} width={210} full alt="Loc Team page, full length" />
              <div className="min-w-0 hidden sm:block translate-y-10">
                <Phone n={26} width={210} full alt="About LocArt Studio page, full length" />
              </div>
            </div>
            <div>
              <h3 className="text-[1.5rem] font-semibold tracking-[-0.03em]">Content pages that read like a magazine</h3>
              <p className="text-[0.98rem] leading-[1.7] text-[#526468] mt-3 max-w-[50ch]">
                Locticians are the reason clients choose a salon, so each gets a profile with ratings, specialities,
                experience and a story. Studio info, directions and booking buttons sit at the end of every long page. Scroll inside the phones to read them.
              </p>
            </div>
          </div>
        </section>

        {/* ============================ PROCESS ============================ */}
        <section id="process" className="bg-[#F3F6F5] py-20 sm:py-28">
          <div className={WRAP}>
            <Eyebrow>Process</Eyebrow>
            <H2>From a blank file to the developers&apos; flow map.</H2>
            <ol className="list-none p-0 m-0 mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {LA_PROCESS.map((p, i) => (
                <li key={p.title} className="bg-white border border-[#DCE4E3] p-6 rounded-2xl">
                  <div className="flex items-baseline justify-between">
                    <span className="text-[0.78rem] font-semibold uppercase tracking-[0.06em]" style={{ color: TEAL }}>
                      {p.step}
                    </span>
                    <span className="text-[0.8rem] tabular-nums text-[#8A9A9D]">0{i + 1}</span>
                  </div>
                  <h3 className="text-[1.05rem] font-semibold tracking-[-0.015em] mt-3">{p.title}</h3>
                  <p className="text-[0.9rem] leading-[1.6] text-[#526468] mt-2">{p.text}</p>
                </li>
              ))}
              <li className="p-6 text-white rounded-2xl" style={{ background: TEAL }}>
                <span className="text-[0.78rem] font-semibold uppercase tracking-[0.06em] text-white/80">Outcome</span>
                <h3 className="text-[1.05rem] font-semibold tracking-[-0.015em] mt-3">Built into an Android app</h3>
                <p className="text-[0.9rem] leading-[1.6] text-white/85 mt-2">
                  The client&apos;s software agency built the app from the handover: client booking, rewards, education,
                  merch and the studio tools.
                </p>
              </li>
            </ol>
            <p className="text-[0.84rem] text-[#526468] mt-10 max-w-[70ch]">{LA.note}</p>
          </div>
        </section>
      </main>
      <CaseNav prev={prevProject} next={nextProject} />
    </CaseShell>
  );
}
