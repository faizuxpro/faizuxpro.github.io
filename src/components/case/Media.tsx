"use client";

/**
 * Images for case studies: one consistent set of frames (browser, phone, plain board, logo tile) and a
 * lightbox. Click any image to see it full size; arrows and Esc work in the lightbox.
 */
import { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";

export type Frame = "browser" | "phone" | "board" | "tile";
/** Give width and height for lazy images, so the page does not shift when they load. */
export type MediaItem = { src: string; alt: string; caption?: string; width?: number; height?: number };

function Framed({ item, frame }: { item: MediaItem; frame: Frame }) {
  if (frame === "phone")
    return (
      <div className="bg-white p-[5px] rounded-[22px] border border-[#DCE4E3]">
        <img src={item.src} alt={item.alt} width={item.width} height={item.height} loading="lazy" className="block w-full h-auto rounded-[18px]" />
      </div>
    );
  if (frame === "tile")
    return (
      <div className="bg-white border border-[#DCE4E3] rounded-2xl">
        <img src={item.src} alt={item.alt} width={item.width} height={item.height} loading="lazy" className="block w-full h-auto" />
      </div>
    );
  return (
    <div className="bg-[#F3F6F5] p-4 sm:p-6 rounded-2xl">
      <img
        src={item.src}
        alt={item.alt}
        width={item.width}
        height={item.height}
        loading="lazy"
        className="block w-full h-auto shadow-[0_18px_44px_-22px_rgba(12,27,30,0.2)] rounded-lg"
      />
    </div>
  );
}

export function Lightbox({
  items,
  index,
  onClose,
  onMove,
}: {
  items: MediaItem[];
  index: number;
  onClose: () => void;
  onMove: (d: number) => void;
}) {
  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onMove(1);
      if (e.key === "ArrowLeft") onMove(-1);
    };
    window.addEventListener("keydown", k);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", k);
      document.body.style.overflow = prev;
    };
  }, [onClose, onMove]);
  const it = items[index];
  const btn =
    "grid place-items-center w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/15 cursor-pointer";
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={it.alt}
      className="fixed inset-0 z-50 bg-[#071114]/92 backdrop-blur-sm flex flex-col"
      onClick={onClose}
    >
      <div className="flex items-center justify-between px-5 py-4 text-white/80 text-[0.85rem]" onClick={(e) => e.stopPropagation()}>
        <span className="tabular-nums">
          {index + 1} / {items.length}
        </span>
        <button type="button" aria-label="Close" className={btn} onClick={onClose}>
          <X className="w-5 h-5" />
        </button>
      </div>
      <div className="flex-1 min-h-0 flex items-center justify-center gap-3 px-3 pb-4">
        {items.length > 1 && (
          <button type="button" aria-label="Previous image" className={btn} onClick={(e) => (e.stopPropagation(), onMove(-1))}>
            <ChevronLeft className="w-5 h-5" />
          </button>
        )}
        <figure className="m-0 max-h-full max-w-[min(92vw,1600px)] flex flex-col items-center" onClick={(e) => e.stopPropagation()}>
          <img src={it.src} alt={it.alt} className="block max-h-[80vh] w-auto max-w-full rounded-[10px] bg-white" />
          {it.caption && <figcaption className="text-white/80 text-[0.9rem] mt-3 text-center">{it.caption}</figcaption>}
        </figure>
        {items.length > 1 && (
          <button type="button" aria-label="Next image" className={btn} onClick={(e) => (e.stopPropagation(), onMove(1))}>
            <ChevronRight className="w-5 h-5" />
          </button>
        )}
      </div>
    </div>
  );
}

export function useLightbox(count: number) {
  const [open, setOpen] = useState<number | null>(null);
  const close = useCallback(() => setOpen(null), []);
  const move = useCallback((d: number) => setOpen((i) => (i === null ? i : (i + d + count) % count)), [count]);
  return { open, setOpen, close, move };
}

function Opener({ onOpen, children, label }: { onOpen: () => void; children: React.ReactNode; label: string }) {
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label={`Open ${label} full size`}
      className="group relative block w-full text-left cursor-zoom-in bg-transparent border-0 p-0"
    >
      {children}
      <span className="absolute top-3 right-3 grid place-items-center w-9 h-9 bg-white/90 text-[#0C1B1E] opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity shadow">
        <Maximize2 className="w-4 h-4" aria-hidden />
      </span>
    </button>
  );
}

/** One image, framed, with caption, opening in the lightbox. */
export function Figure({ item, frame = "board", className = "" }: { item: MediaItem; frame?: Frame; className?: string }) {
  const lb = useLightbox(1);
  return (
    <figure className={`m-0 ${className}`}>
      <Opener onOpen={() => lb.setOpen(0)} label={item.alt}>
        <Framed item={item} frame={frame} />
      </Opener>
      {item.caption && <figcaption className="text-[0.86rem] text-[#526468] mt-3">{item.caption}</figcaption>}
      {lb.open !== null && <Lightbox items={[item]} index={0} onClose={lb.close} onMove={lb.move} />}
    </figure>
  );
}

/** A grid (or a sideways-scrolling row) of framed images that share one lightbox. */
export function Gallery({
  items,
  frame = "board",
  columns = 3,
  scroll = false,
  itemWidth = 200,
}: {
  items: MediaItem[];
  frame?: Frame;
  columns?: 2 | 3 | 4 | 6;
  scroll?: boolean;
  itemWidth?: number;
}) {
  const lb = useLightbox(items.length);
  const cols =
    columns === 2
      ? "sm:grid-cols-2"
      : columns === 4
        ? "grid-cols-2 lg:grid-cols-4"
        : columns === 6
          ? "grid-cols-2 sm:grid-cols-3 lg:grid-cols-6"
          : "sm:grid-cols-2 lg:grid-cols-3";
  const cells = items.map((it, i) => (
    <figure key={it.src} className="m-0" style={scroll ? { width: itemWidth } : undefined}>
      <Opener onOpen={() => lb.setOpen(i)} label={it.alt}>
        <Framed item={it} frame={frame} />
      </Opener>
      {it.caption && <figcaption className="text-[0.84rem] text-[#526468] mt-2.5 leading-[1.45]">{it.caption}</figcaption>}
    </figure>
  ));
  return (
    <>
      {scroll ? (
        <div className="overflow-x-auto pb-4 -mx-[5vw] px-[5vw]">
          <div className="flex gap-5 w-max">{cells}</div>
        </div>
      ) : (
        <div className={`grid ${cols} gap-5`}>{cells}</div>
      )}
      {lb.open !== null && <Lightbox items={items} index={lb.open} onClose={lb.close} onMove={lb.move} />}
    </>
  );
}
