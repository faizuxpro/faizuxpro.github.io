import Link from "next/link";
import { PROFILE } from "@/data/profile";
import type { MetaItem } from "@/components/case/ui";

/** Case-study header in the portfolio's pine: title left, description right, an even row of screens, then the facts. */
export function StageHeader({
  title,
  kicker,
  lead,
  meta,
  screens,
}: {
  title: string;
  kicker: string;
  lead: string;
  meta: MetaItem[];
  /** Seven phone screens, left to right. The outer two run off the edges. */
  screens: string[];
}) {
  return (
    <header className="cs">
      <div className="w-[min(90%,78rem)] mx-auto py-5 flex items-center justify-between gap-4 text-[0.875rem]">
        <Link href="/#work" className="hover:underline underline-offset-4">
          Faizul Hassan
        </Link>
        <a
          href={PROFILE.resumePath}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center -my-2 h-10 px-5 rounded-xl bg-white text-[#0E292E] font-semibold hover:bg-[#7CF0C8] transition-colors"
        >
          Resume
        </a>
      </div>

      <div className="cs-text">
        <div>
          <div className="text-[0.85rem] text-[#9AB6BB]">{kicker}</div>
          <h1>{title}</h1>
        </div>
        <p>{lead}</p>
      </div>

      <div className="cs-shots" aria-hidden="true">
        {screens.map((src) => (
          <img key={src} src={src} alt="" width={418} height={862} />
        ))}
      </div>

      <div className="cs-facts">
        <dl>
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
