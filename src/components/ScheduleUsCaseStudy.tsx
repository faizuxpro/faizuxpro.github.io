import { Layers, MonitorSmartphone, PenTool, Rocket } from "lucide-react";
import { CaseTracker } from "@/components/case/CaseTracker";
import { Figure } from "@/components/case/Media";
import { PhoneCarousel } from "@/components/case/PhoneCarousel";
import { StageHeader } from "@/components/case/StageHeader";
import { CaseNav, CaseShell, Eyebrow, H2, type NavProject } from "@/components/case/ui";
import { headerArt } from "@/data/headers";
import { SU, SU_MOBILE, su, suImg } from "@/data/scheduleus";

const WRAP = "w-[min(90%,76rem)] mx-auto";
const TEAL = "#0E6B62";
const NAVY = "#0E292E";

const STEPS = [
  { id: "challenge", label: "Challenge" },
  { id: "brand", label: "Brand" },
  { id: "website", label: "Website" },
  { id: "dashboard", label: "Dashboard" },
  { id: "scheduling", label: "Scheduling" },
  { id: "mobile", label: "Mobile" },
  { id: "tablet", label: "Tablet" },
  { id: "prototype", label: "Prototype" },
];

/** A plain phone screen in a light outline. With `full`, the whole page scrolls inside the phone. */
function Phone({ img, width = 220, full = false, alt }: { img: string; width?: number; full?: boolean; alt: string }) {
  return (
    <div className="min-w-0 max-w-full rounded-[26px] bg-white p-[6px] border border-[#DCE4E3]" style={{ width }}>
      {full ? (
        <div className="aspect-[360/742] overflow-y-auto rounded-[20px] [scrollbar-width:thin]" tabIndex={0} aria-label={`${alt}, scrolls`}>
          <img {...suImg(img)} alt={alt} className="block w-full h-auto" loading="lazy" />
        </div>
      ) : (
        <img {...suImg(img)} alt={alt} className="block w-full h-auto rounded-[20px]" loading="lazy" />
      )}
    </div>
  );
}

function Board({ img, alt, caption }: { img: string; alt: string; caption?: string }) {
  return <Figure item={{ ...suImg(img), alt, caption }} frame="board" />;
}

function Num({ n }: { n: number }) {
  return (
    <span className="text-[0.8rem] font-semibold tabular-nums" style={{ color: TEAL }}>
      {String(n).padStart(2, "0")}
    </span>
  );
}

export function ScheduleUsCaseStudy({ prevProject, nextProject }: { prevProject: NavProject; nextProject: NavProject }) {
  return (
    <CaseShell accent={TEAL}>
      <StageHeader
        next={nextProject}
        title="Schedule Us"
        kicker={`Case study · Web and mobile app · ${SU.year} · Rebrand`}
        lead={SU.lead}
        art={headerArt("schedule-us")}
        links={[{ href: SU.prototype, label: "Open the prototype" }]}
        meta={[
          { icon: PenTool, label: SU.meta[0].label, value: SU.meta[0].value },
          { icon: Layers, label: SU.meta[1].label, value: SU.meta[1].value },
          { icon: MonitorSmartphone, label: SU.meta[2].label, value: SU.meta[2].value },
          { icon: Rocket, label: SU.meta[3].label, value: SU.meta[3].value },
        ]}
      />

      <CaseTracker steps={STEPS} next={nextProject} />

      <main>
        {/* ============================ CHALLENGE ============================ */}
        <section id="challenge" className={`${WRAP} py-20 sm:py-28`}>
          <div className="grid md:grid-cols-[1.15fr_0.85fr] gap-12 md:gap-16 items-start">
            <div>
              <Eyebrow>The challenge</Eyebrow>
              <p className="text-[clamp(1.6rem,3.2vw,2.6rem)] font-semibold tracking-[-0.035em] leading-[1.15] mt-5">{SU.hmw}</p>
            </div>
            <div className="space-y-4 text-[1.02rem] leading-[1.7] text-[#2B3D41] md:pt-10">
              {SU.problem.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-14">
            {SU.scope.map((s, i) => (
              <div key={s.title} className="p-6 border border-[#DCE4E3] rounded-2xl">
                <Num n={i + 1} />
                <h3 className="text-[1.1rem] font-semibold tracking-[-0.02em] mt-2">{s.title}</h3>
                <p className="text-[0.92rem] leading-[1.6] text-[#526468] mt-2">{s.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ============================ BRAND ============================ */}
        <section id="brand" className="bg-[#F3F6F5] py-20 sm:py-28">
          <div className={WRAP}>
            <Eyebrow>Brand identity</Eyebrow>
            <H2>A logo made of friends getting together.</H2>
            <p className="text-[1rem] leading-[1.7] text-[#2B3D41] max-w-[60ch] mt-5">
              The old logo and app icon were too generic, so the brand was redrawn to stand out in a crowded app
              store. Full brand guidelines were part of the final handover.
            </p>

            <div className="grid md:grid-cols-2 gap-5 mt-12">
              <div className="bg-white border border-[#DCE4E3] rounded-2xl p-8 grid place-items-center">
                <img {...suImg("logo")} alt="Schedule Us logo" className="block w-full max-w-[16rem] h-auto" loading="lazy" />
                <span className="text-[0.84rem] text-[#526468] mt-4">Logo</span>
              </div>
              <div className="bg-white border border-[#DCE4E3] rounded-2xl p-8 grid place-items-center">
                <img {...suImg("app-icon")} alt="Schedule Us app icon on purple" className="block w-full max-w-[16rem] h-auto" loading="lazy" />
                <span className="text-[0.84rem] text-[#526468] mt-4">App icon</span>
              </div>
            </div>

            <div className="grid lg:grid-cols-[1fr_1.1fr] gap-10 items-center mt-14">
              <div>
                <h3 className="text-[1.5rem] font-semibold tracking-[-0.03em]">How the mark came together</h3>
                <ol className="list-none p-0 m-0 mt-6 grid sm:grid-cols-3 gap-4">
                  {SU.logoProcess.map((p, i) => (
                    <li key={p.title} className="border-t border-[#C9D5D3] pt-4">
                      <Num n={i + 1} />
                      <div className="font-semibold text-[0.98rem] mt-1">{p.title}</div>
                      <p className="text-[0.88rem] leading-[1.55] text-[#526468] mt-1">{p.text}</p>
                    </li>
                  ))}
                </ol>
              </div>
              <div className="bg-white border border-[#DCE4E3] rounded-2xl p-6">
                <img
                  {...suImg("logo-process")}
                  alt="Friends plus the brand initial S plus get together equals the Schedule Us mark"
                  className="block w-full h-auto"
                  loading="lazy"
                />
              </div>
            </div>

            <h3 className="text-[1.5rem] font-semibold tracking-[-0.03em] mt-16">Colour scheme</h3>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
              {SU.colors.map((c) => (
                <div key={c.hex} className="bg-white border border-[#DCE4E3] rounded-2xl overflow-hidden">
                  <div className="h-28" style={{ background: c.hex }} />
                  <dl className="p-5 m-0 text-[0.86rem] grid grid-cols-[auto_1fr] gap-x-4 gap-y-1">
                    <dt className="col-span-2 font-semibold text-[0.98rem] mb-1">{c.name}</dt>
                    <dt className="text-[#526468]">HEX</dt>
                    <dd className="m-0 tabular-nums">{c.hex}</dd>
                    <dt className="text-[#526468]">RGB</dt>
                    <dd className="m-0 tabular-nums">{c.rgb}</dd>
                    <dt className="text-[#526468]">CMYK</dt>
                    <dd className="m-0 tabular-nums">{c.cmyk}</dd>
                  </dl>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ============================ WEBSITE ============================ */}
        <section id="website" className={`${WRAP} py-20 sm:py-28`}>
          <Eyebrow>Website</Eyebrow>
          <H2>A landing page that explains the product.</H2>
          <p className="text-[1rem] leading-[1.7] text-[#2B3D41] max-w-[60ch] mt-5">
            Fully responsive across desktop, tablet and phone, and buildable as a hybrid app. The interactive
            prototype covers desktop; the key mobile and tablet screens are shown further down.
          </p>
          <div className="mt-12">
            <Board img="responsive" alt="Schedule Us landing page on a desktop, laptop, tablet and phone" caption="One design, every screen size" />
          </div>

          <div className="grid lg:grid-cols-[1fr_0.9fr] gap-12 items-start mt-16">
            <div className="lg:sticky lg:top-28">
              <h3 className="text-[1.5rem] font-semibold tracking-[-0.03em]">What changed on the home page</h3>
              <ol className="list-none p-0 m-0 mt-6 border-t border-[#DCE4E3]">
                {SU.landing.map((l, i) => (
                  <li key={l.title} className="py-4 border-b border-[#DCE4E3] grid grid-cols-[28px_minmax(0,1fr)] gap-3">
                    <Num n={i + 1} />
                    <div>
                      <div className="font-semibold text-[0.98rem]">{l.title}</div>
                      <p className="text-[0.9rem] leading-[1.6] text-[#526468] mt-1">{l.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
            <Figure
              item={{ ...suImg("landing"), alt: "The full Schedule Us landing page", caption: "The full landing page" }}
              frame="tile"
            />
          </div>

          <div className="mt-20">
            <h3 className="text-[1.5rem] font-semibold tracking-[-0.03em]">Sign up and log in</h3>
            <ul className="list-none p-0 m-0 mt-4 grid md:grid-cols-3 gap-6">
              {SU.auth.map((a) => (
                <li key={a} className="text-[0.95rem] leading-[1.65] text-[#2B3D41] border-t border-[#DCE4E3] pt-4">
                  {a}
                </li>
              ))}
            </ul>
            <div className="grid md:grid-cols-2 gap-8 mt-10 items-start">
              <Board img="register" alt="Create an account pop-up over the landing page" caption="Create an account, with a password checklist" />
              <Board img="signin" alt="Log in pop-up" caption="Log in" />
            </div>
          </div>
        </section>

        {/* ============================ DASHBOARD ============================ */}
        <section id="dashboard" className="bg-[#F3F6F5] py-20 sm:py-28">
          <div className={WRAP}>
            <Eyebrow>Dashboard</Eyebrow>
            <H2>Everything about your events in one place.</H2>
            <div className="grid lg:grid-cols-[0.75fr_1.25fr] gap-10 items-center mt-12">
              <p className="text-[1rem] leading-[1.7] text-[#2B3D41]">
                My Events is where a signed-in user checks on everything: events they're organising or attending,
                past events, and what's left in their plan. Each event is a card, so the layout reflows from a wide
                desktop grid to a single phone column.
              </p>
              <Board img="dashboard" alt="Events dashboard with counters and upcoming event cards" caption="Events dashboard" />
            </div>
            <div className="grid md:grid-cols-2 gap-8 mt-14 items-start">
              <div>
                <Board img="account" alt="My account page with tabs for basic info, calendar, groups and subscription" caption="My account" />
                <p className="text-[0.95rem] leading-[1.65] text-[#2B3D41] mt-5">
                  Settings are grouped into tabs, so it's quicker to jump between profile, calendar integration,
                  groups and subscription.
                </p>
              </div>
              <div>
                <Board img="upgrade" alt="Upgrade page comparing Basic, Premium and Professional plans" caption="Upgrade" />
                <p className="text-[0.95rem] leading-[1.65] text-[#2B3D41] mt-5">
                  Subscription plans became a side-by-side table of three tiers, so the differences are clear at a
                  glance.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ============================ SCHEDULING ============================ */}
        <section id="scheduling" className={`${WRAP} py-20 sm:py-28`}>
          <Eyebrow>Scheduling an event</Eyebrow>
          <H2>Five clear steps instead of one long form.</H2>
          <p className="text-[1rem] leading-[1.7] text-[#2B3D41] max-w-[60ch] mt-5">
            Creating an event is the core of the product, so it was split into five steps with a progress bar, and
            each step asks only for what it needs.
          </p>

          <ol className="list-none p-0 m-0 mt-14 space-y-16">
            {SU.steps.map((s) => (
              <li key={s.n} className="grid lg:grid-cols-[0.6fr_1.4fr] gap-8 lg:gap-12 items-center">
                <div>
                  <span className="text-[0.78rem] font-semibold uppercase tracking-[0.06em]" style={{ color: TEAL }}>
                    Step {s.n}
                  </span>
                  <h3 className="text-[1.4rem] font-semibold tracking-[-0.025em] mt-2">{s.title}</h3>
                  <p className="text-[0.98rem] leading-[1.65] text-[#526468] mt-3">{s.text}</p>
                </div>
                <Board img={s.img} alt={`Schedule event, step ${s.n}: ${s.title.toLowerCase()}`} />
              </li>
            ))}
          </ol>

          <div className="mt-20 grid lg:grid-cols-[0.6fr_1.4fr] gap-8 lg:gap-12 items-center">
            <div>
              <span className="text-[0.78rem] font-semibold uppercase tracking-[0.06em]" style={{ color: TEAL }}>
                Step 4, option two
              </span>
              <h3 className="text-[1.4rem] font-semibold tracking-[-0.025em] mt-2">Help me pick a time</h3>
              <p className="text-[0.98rem] leading-[1.65] text-[#526468] mt-3">
                Based on participants' calendars, Schedule Us shows an overview of who's free on which day, and can
                pick the best time. People who haven't connected a calendar are marked, and the organiser can add
                details by hand.
              </p>
            </div>
            <Board img="step-4-help" alt="Availability overview: participants against dates, with ticks where each person is free" />
          </div>

          <div className="mt-20 grid lg:grid-cols-[0.6fr_1.4fr] gap-8 lg:gap-12 items-center">
            <div>
              <span className="text-[0.78rem] font-semibold uppercase tracking-[0.06em]" style={{ color: TEAL }}>
                Done
              </span>
              <h3 className="text-[1.4rem] font-semibold tracking-[-0.025em] mt-2">Event scheduled</h3>
              <p className="text-[0.98rem] leading-[1.65] text-[#526468] mt-3">
                Schedule Us texts and emails the attendees, so the organiser doesn't have to send anything else. They
                get a message when everyone has responded, and can follow it all on the dashboard.
              </p>
            </div>
            <Board img="scheduled" alt="Event scheduled successfully message on a laptop" />
          </div>
        </section>

        {/* ============================ MOBILE ============================ */}
        <section id="mobile" className="py-20 sm:py-28" style={{ background: NAVY }}>
          <div className={WRAP}>
            <Eyebrow dark>Mobile</Eyebrow>
            <H2 dark>The whole product on the phone.</H2>
            <div className="grid lg:grid-cols-[1fr_auto] gap-12 items-center mt-5">
              <p className="text-[1rem] leading-[1.7] text-[#B7CCD0] max-w-[58ch]">
                The phone version keeps the same steps and cards, stacked into one column with a bottom bar on each
                event. Scroll the landing page inside the phone, and drag the rows below sideways.
              </p>
              <div className="justify-self-center">
                <Phone img="m-home-full" full width={250} alt="The full Schedule Us landing page on a phone" />
              </div>
            </div>
          </div>

          <div className="mt-16 space-y-20">
            {SU_MOBILE.map((f, i) => (
              <div key={f.title}>
                <div className={`${WRAP} grid md:grid-cols-[auto_1fr] gap-x-6 gap-y-1 items-baseline`}>
                  <span className="text-[0.85rem] tabular-nums text-[#7FD4C1]">0{i + 1}</span>
                  <h3 className="text-[1.35rem] font-semibold tracking-[-0.02em] text-white">{f.title}</h3>
                  <span />
                  <p className="text-[0.95rem] leading-[1.6] text-[#B7CCD0] max-w-[60ch]">{f.text}</p>
                </div>
                <div className="mt-9">
                  <PhoneCarousel label={`${f.title} screens`} items={f.screens.map((s) => ({ src: su(s.img), alt: `Schedule Us: ${s.alt}` }))} />
                </div>
              </div>
            ))}
          </div>

          <div className={`${WRAP} mt-20 grid md:grid-cols-2 gap-8 items-start`}>
            <Figure item={{ ...suImg("mobile-process"), alt: "The five scheduling steps on phone screens", caption: "Schedule event process on the phone" }} frame="tile" />
            <Figure item={{ ...suImg("mobile-hero"), alt: "Schedule Us phone screens in perspective", caption: "Key phone screens" }} frame="tile" />
          </div>
        </section>

        {/* ============================ TABLET ============================ */}
        <section id="tablet" className={`${WRAP} py-20 sm:py-28`}>
          <Eyebrow>Tablet</Eyebrow>
          <H2>Room for the sidebar on a tablet.</H2>
          <p className="text-[1rem] leading-[1.7] text-[#2B3D41] max-w-[60ch] mt-5">
            On a tablet the dashboard keeps its side navigation and two columns of event cards, while forms and
            pop-ups centre on the screen.
          </p>
          <div className="mt-12">
            <Board img="tablet-photo" alt="Schedule Us events dashboard on a tablet" />
          </div>
          <div className="mt-8">
            <Board img="tablet-screens" alt="Tablet screens: home page, dashboard, sign up, account settings and sign in" caption="Home page, dashboard, sign up, account settings and sign in" />
          </div>
        </section>

        {/* ============================ PROTOTYPE ============================ */}
        <section id="prototype" className="bg-[#F3F6F5] py-20 sm:py-28">
          <div className={WRAP}>
            <Eyebrow>Prototype</Eyebrow>
            <H2>Try it, or watch the demo.</H2>
            <p className="text-[1rem] leading-[1.7] text-[#2B3D41] max-w-[58ch] mt-5">
              The clickable desktop prototype, 31 screens in Adobe XD, opens in a new tab. The video walks through
              the main flows.
            </p>
            <a
              href={SU.prototype}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center mt-7 h-12 px-6 rounded-xl text-[0.95rem] font-semibold text-white transition-colors hover:opacity-90"
              style={{ background: TEAL }}
            >
              Open the prototype
            </a>
            <div className="mt-10 bg-white border border-[#DCE4E3] overflow-hidden rounded-2xl aspect-video">
              <iframe
                src={SU.video}
                title="Schedule Us video demo"
                className="block w-full h-full border-0"
                loading="lazy"
                allow="accelerometer; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        </section>
      </main>
      <CaseNav prev={prevProject} next={nextProject} />
    </CaseShell>
  );
}
