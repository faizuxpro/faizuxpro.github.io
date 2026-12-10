"use client";

import { useState } from "react";
import { GX_SCREENS } from "@/data/guestnix";

export function GuestnixScreens() {
  const [active, setActive] = useState(0);
  const s = GX_SCREENS[active];
  return (
    <div>
      <div className="flex flex-wrap gap-x-6 gap-y-2 text-[0.9rem]" role="tablist" aria-label="Guestnix screens">
        {GX_SCREENS.map((x, i) => (
          <button
            key={x.id}
            type="button"
            role="tab"
            aria-selected={i === active}
            onClick={() => setActive(i)}
            className={`bg-transparent border-0 p-0 cursor-pointer underline-offset-4 ${i === active ? "font-semibold text-[#0C1B1E] underline" : "text-[#526468] hover:text-[#0C1B1E]"}`}
          >
            {x.label}
          </button>
        ))}
      </div>

      <figure className="m-0 mt-6">
        <div className="overflow-hidden bg-white border border-[#DCE4E3] rounded-2xl">
          <div className="flex items-center gap-1.5 px-4 py-2.5 bg-[#F3F5F4] border-b border-black/5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#E2E6E5]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#E2E6E5]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#E2E6E5]" />
            <span className="ml-3 text-[0.75rem] text-[#7C8C8F]">app.guestnix.com/{s.id}</span>
          </div>
          <img src={s.image} alt={s.alt} className="block w-full h-auto aspect-[16/10] object-cover object-top" />
        </div>
        <figcaption className="grid md:grid-cols-[minmax(0,0.35fr)_minmax(0,1fr)] gap-2 md:gap-8 mt-5">
          <div className="font-semibold text-[1.05rem] tracking-[-0.015em]">{s.title}</div>
          <p className="text-[0.95rem] leading-[1.6] text-[#526468] m-0">{s.text}</p>
        </figcaption>
      </figure>
    </div>
  );
}
