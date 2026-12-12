"use client";

/**
 * Numbered section tracker. Sits full size under the case header, then shrinks into a bar fixed to the top
 * once you scroll past it. Steps before the current one are filled, and each line fills as its section is read.
 * Above the fixed bar, a slim strip links to the home page and the next project.
 * Styles: .ct in globals.css.
 */
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { NavProject } from "@/components/case/ui";

export type Step = { id: string; label: string };

/** How far down the viewport a section has to reach to count as current. */
const READ_LINE = 0.35;

export function CaseTracker({ steps, next }: { steps: Step[]; next: NavProject }) {
  const root = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLOListElement>(null);
  const [stuck, setStuck] = useState(false);
  const [active, setActive] = useState(-1);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const box = root.current;
      const ol = list.current;
      if (!box || !ol) return;
      setStuck(box.getBoundingClientRect().top <= 0);

      const line = window.innerHeight * READ_LINE;
      const tops = steps.map((s) => document.getElementById(s.id)?.getBoundingClientRect().top ?? Infinity);
      let current = -1;
      tops.forEach((top, i) => {
        if (top <= line) current = i;
      });
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      if (atEnd) current = steps.length - 1;
      setActive(current);

      // Progress lines are written straight to the DOM so scrolling does not re-render on every frame.
      Array.from(ol.children).forEach((li, i) => {
        const span = (tops[i + 1] ?? 0) - tops[i];
        const read = i < current ? 1 : i === current && span > 0 ? Math.min(1, (line - tops[i]) / span) : 0;
        (li as HTMLElement).style.setProperty("--read", String(read));
      });
    };
    const request = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", request);
    };
  }, [steps]);

  // On narrow screens the bar scrolls sideways, so keep the current step in the middle.
  useEffect(() => {
    const ol = list.current;
    const li = ol?.children[Math.max(active, 0)] as HTMLElement | undefined;
    if (ol && li) ol.scrollTo({ left: li.offsetLeft - (ol.clientWidth - li.clientWidth) / 2, behavior: "smooth" });
  }, [active]);

  return (
    <div ref={root} className="ct">
      {stuck && (
        <nav aria-label="Projects" className="ct-strip">
          <div>
            <Link href="/" className="cs-link">
              <ArrowLeft aria-hidden /> Home
            </Link>
            <Link href={`/projects/${next.slug}`} className="cs-link">
              <span>
                Next project: <b>{next.title}</b>
              </span>
              <ArrowRight aria-hidden />
            </Link>
          </div>
        </nav>
      )}
      <nav aria-label="Case study sections" className="ct-bar" data-stuck={stuck || undefined}>
        <ol ref={list} className="ct-list" style={{ maxWidth: `${steps.length * 11}rem` }}>
          {steps.map((s, i) => (
            <li key={s.id} className="ct-step" data-state={i < active ? "done" : i === active ? "current" : undefined}>
              <a href={`#${s.id}`} aria-current={i === active ? "step" : undefined}>
                <span className="ct-num">{i + 1}</span>
                <span className="ct-label">{s.label}</span>
              </a>
            </li>
          ))}
        </ol>
      </nav>
    </div>
  );
}
