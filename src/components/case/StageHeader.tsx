import Link from "next/link";
import { PROFILE } from "@/data/profile";
import type { MetaItem } from "@/components/case/ui";

/** Light case-study header: centred title on the project's own tint, flanked by the two outer screens. */
export function StageHeader({
  title,
  kicker,
  lead,
  meta,
  tint,
  screens,
}: {
  title: string;
  kicker: string;
  lead: string;
  meta: MetaItem[];
  tint: string;
  /** Five phone screens, left to right. The outer two rise beside the title. */
  screens: string[];
}) {
  return (
    <>
      <header className="cs" style={{ background: tint }}>
        <div className="w-[min(90%,78rem)] mx-auto py-5 flex items-center justify-between gap-4 text-[0.875rem]">
          <Link href="/#work" className="hover:underline underline-offset-4">
            Faizul Hassan
          </Link>
          <a
            href={PROFILE.resumePath}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center -my-2 h-10 px-5 rounded-xl bg-[#0E292E] text-white font-semibold hover:bg-[#0E6B62] transition-colors"
          >
            Resume
          </a>
        </div>
        <div className="cs-text">
          <div className="text-[0.85rem] text-[#3B5257]">{kicker}</div>
          <h1>{title}</h1>
          <p>{lead}</p>
        </div>
        <div className="cs-fan" aria-hidden="true">
          {screens.map((src) => (
            <img key={src} src={src} alt="" width={418} height={862} />
          ))}
        </div>
      </header>
      <dl className="w-[min(90%,78rem)] mx-auto py-9 grid grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-6 border-b border-[#DCE4E3]">
        {meta.map((m) => (
          <div key={m.label}>
            <dt className="text-[0.8rem] text-[#526468]">{m.label}</dt>
            <dd className="m-0 mt-1 text-[0.92rem] leading-[1.45]">{m.value}</dd>
          </div>
        ))}
      </dl>
    </>
  );
}
