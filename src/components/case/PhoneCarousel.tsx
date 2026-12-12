"use client";

/**
 * Edge-to-edge row of screens: phones, or large web screens with a title and caption (wide). Drag with the mouse, swipe, or use the arrows; click a screen to open it
 * full size. Scrolling is native, so touch and trackpads behave as usual. Styles: .pcar in globals.css.
 */
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Lightbox, useLightbox, type MediaItem } from "@/components/case/Media";

const DRAG_START = 6;

export function PhoneCarousel({ items, label, wide = false }: { items: (MediaItem & { title?: string })[]; label: string; wide?: boolean }) {
  const track = useRef<HTMLDivElement>(null);
  const drag = useRef({ down: false, moved: false, x: 0, left: 0, lastX: 0, lastT: 0, speed: 0 });
  const [dragging, setDragging] = useState(false);
  const [edge, setEdge] = useState({ start: true, end: true });
  const lb = useLightbox(items.length);

  const measure = useCallback(() => {
    const el = track.current;
    if (!el) return;
    const start = el.scrollLeft < 8;
    const end = el.scrollLeft > el.scrollWidth - el.clientWidth - 8;
    setEdge((e) => (e.start === start && e.end === end ? e : { start, end }));
  }, []);

  useEffect(() => {
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [measure]);

  const stepWidth = () => {
    const [a, b] = Array.from(track.current?.children ?? []) as HTMLElement[];
    return a && b ? b.offsetLeft - a.offsetLeft : 300;
  };
  const slideTo = (left: number) => {
    const el = track.current;
    if (!el) return;
    const w = stepWidth();
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({ left: Math.round(left / w) * w, behavior: calm ? "auto" : "smooth" });
  };
  const go = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const w = stepWidth();
    slideTo(el.scrollLeft + dir * w * Math.max(1, Math.floor(el.clientWidth / w / 2)));
  };

  const onDown = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || e.button !== 0 || !track.current) return;
    drag.current = { down: true, moved: false, x: e.clientX, left: track.current.scrollLeft, lastX: e.clientX, lastT: e.timeStamp, speed: 0 };
  };
  const onMove = (e: React.PointerEvent) => {
    const d = drag.current;
    const el = track.current;
    if (!d.down || !el) return;
    if (!d.moved && Math.abs(e.clientX - d.x) > DRAG_START) {
      d.moved = true;
      el.setPointerCapture(e.pointerId);
      setDragging(true);
    }
    if (!d.moved) return;
    el.scrollLeft = d.left - (e.clientX - d.x);
    const dt = e.timeStamp - d.lastT;
    if (dt > 0) d.speed = (e.clientX - d.lastX) / dt;
    d.lastX = e.clientX;
    d.lastT = e.timeStamp;
  };
  const onUp = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d.down) return;
    d.down = false;
    if (!d.moved || !track.current) return;
    setDragging(false);
    const glide = e.timeStamp - d.lastT < 60 ? d.speed * 220 : 0;
    slideTo(track.current.scrollLeft - glide);
  };

  return (
    <div className="pcar" data-wide={wide || undefined} role="group" aria-label={label}>
      <div
        ref={track}
        className="pcar-track"
        data-dragging={dragging || undefined}
        onScroll={measure}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
        onClickCapture={(e) => {
          // The click that ends a drag should not open the lightbox.
          if (!drag.current.moved) return;
          drag.current.moved = false;
          e.preventDefault();
          e.stopPropagation();
        }}
      >
        {items.map((it, i) => {
          const screen = (
            <button key={it.src} type="button" className="pcar-phone" onClick={() => lb.setOpen(i)} aria-label={`Open ${it.alt} full size`}>
              <img src={it.src} alt={it.alt} width={wide ? 2160 : 418} height={wide ? 1350 : 862} loading="lazy" draggable={false} />
            </button>
          );
          if (!wide) return screen;
          return (
            <figure key={it.src} className="pcar-wide">
              {screen}
              <figcaption>
                <strong>{it.title}</strong>
                {it.caption}
              </figcaption>
            </figure>
          );
        })}
      </div>
      {!edge.start && (
        <button type="button" className="pcar-arrow pcar-prev" onClick={() => go(-1)} aria-label="Previous screens">
          <ChevronLeft aria-hidden />
        </button>
      )}
      {!edge.end && (
        <button type="button" className="pcar-arrow pcar-next" onClick={() => go(1)} aria-label="Next screens">
          <ChevronRight aria-hidden />
        </button>
      )}
      {lb.open !== null && <Lightbox items={items} index={lb.open} onClose={lb.close} onMove={lb.move} />}
    </div>
  );
}
