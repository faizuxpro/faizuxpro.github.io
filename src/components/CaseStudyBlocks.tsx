"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, ExternalLink, X } from "lucide-react";

export type WpBlock =
  | { type: "heading"; text: string }
  | { type: "html"; html: string }
  | { type: "image"; src: string; alt: string }
  | { type: "gallery"; images: { src: string; alt: string }[] }
  | { type: "slider"; images: { src: string; alt: string }[] }
  | { type: "iconboxes"; items: { heading: string; description: string }[] }
  | { type: "testimonial"; quote: string; author: string; title: string }
  | { type: "button"; url: string; label: string }
  | { type: "iframe"; src: string; title: string; tall?: boolean }
  | { type: "autotype"; raw: string };

interface WpBlockRendererProps {
  blocks: WpBlock[];
  isDark?: boolean;
}

function ImageSlider({
  images,
  isDark,
}: {
  images: { src: string; alt: string }[];
  isDark?: boolean;
}) {
  const [idx, setIdx] = useState(0);
  const current = images[idx];

  return (
    <div className="space-y-4">
      <div
        className={`relative border rounded-xl overflow-hidden ${
          isDark ? "border-white/15 bg-black/40" : "border-black/10 bg-[#f4f4f6]"
        }`}
      >
        <div className="h-[460px] sm:h-[580px] flex items-center justify-center p-4 sm:p-8">
          <img
            src={current.src}
            alt={current.alt}
            className="max-h-full max-w-full object-contain rounded"
          />
        </div>

        <button
          type="button"
          onClick={() => setIdx((i) => (i - 1 + images.length) % images.length)}
          aria-label="Previous slide"
          className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/75 text-white flex items-center justify-center hover:bg-black cursor-pointer"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <button
          type="button"
          onClick={() => setIdx((i) => (i + 1) % images.length)}
          aria-label="Next slide"
          className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/75 text-white flex items-center justify-center hover:bg-black cursor-pointer"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        <div className="absolute bottom-3 right-3 px-2.5 py-1 rounded bg-black/75 text-white text-xs font-mono">
          {idx + 1} / {images.length}
        </div>
      </div>

      {/* Contact Sheet Grid of All Carousel/Slider Screens */}
      <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 lg:grid-cols-10 gap-2">
        {images.map((img, i) => (
          <button
            key={`${img.src}-${i}`}
            type="button"
            onClick={() => setIdx(i)}
            className={`aspect-square p-1 rounded border overflow-hidden cursor-pointer transition-all ${
              i === idx
                ? "border-[#ffd300] ring-2 ring-[#ffd300]"
                : isDark
                  ? "border-white/10 bg-white/5 hover:border-white/30"
                  : "border-black/10 bg-white hover:border-black/30"
            }`}
          >
            <img
              src={img.src}
              alt={img.alt}
              loading="lazy"
              className="w-full h-full object-contain"
            />
          </button>
        ))}
      </div>
    </div>
  );
}

export function WpBlockRenderer({ blocks, isDark }: WpBlockRendererProps) {
  const [zoomImg, setZoomImg] = useState<{ src: string; alt: string } | null>(null);

  return (
    <div className="space-y-10">
      {blocks.map((block, i) => {
        if (block.type === "heading") {
          return (
            <h2
              key={i}
              className="text-2xl sm:text-4xl font-bold tracking-tight text-center pt-8"
            >
              {block.text}
            </h2>
          );
        }

        if (block.type === "html") {
          return (
            <div
              key={i}
              className={`max-w-4xl mx-auto text-base sm:text-lg leading-relaxed space-y-4 [&_h1]:text-3xl [&_h1]:font-bold [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:mt-6 [&_h3]:text-xl [&_h3]:font-semibold [&_h4]:text-lg [&_h4]:font-semibold [&_h5]:text-sm [&_h5]:uppercase [&_h5]:tracking-wider [&_ul]:list-disc [&_ul]:pl-6 [&_ol]:list-decimal [&_ol]:pl-6 [&_a]:underline ${
                isDark ? "text-white/90" : "text-[#222222]"
              }`}
              dangerouslySetInnerHTML={{ __html: block.html }}
            />
          );
        }

        if (block.type === "iconboxes") {
          return (
            <div
              key={i}
              className="max-w-5xl mx-auto grid sm:grid-cols-2 lg:grid-cols-4 gap-5"
            >
              {block.items.map((item, idx) => (
                <div
                  key={idx}
                  className={`p-5 rounded-xl border space-y-2 ${
                    isDark
                      ? "bg-white/5 border-white/10"
                      : "bg-[#f8f8fa] border-black/10"
                  }`}
                >
                  {item.heading && <h3 className="font-bold text-base">{item.heading}</h3>}
                  {item.description && (
                    <p className={`text-sm leading-relaxed ${isDark ? "text-white/75" : "text-[#555]"}`}>
                      {item.description}
                    </p>
                  )}
                </div>
              ))}
            </div>
          );
        }

        if (block.type === "gallery") {
          return (
            <div key={i} className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {block.images.map((img, idx) => (
                <button
                  key={`${img.src}-${idx}`}
                  type="button"
                  onClick={() => setZoomImg(img)}
                  className={`rounded-lg overflow-hidden border cursor-pointer group ${
                    isDark ? "border-white/15 bg-black/30" : "border-black/10 bg-[#f7f7f7]"
                  }`}
                >
                  <img
                    src={img.src}
                    alt={img.alt}
                    loading="lazy"
                    className="w-full h-auto object-cover group-hover:scale-[1.02] transition-transform"
                  />
                </button>
              ))}
            </div>
          );
        }

        if (block.type === "image") {
          return (
            <figure key={i} className="max-w-5xl mx-auto">
              <button
                type="button"
                onClick={() => setZoomImg({ src: block.src, alt: block.alt })}
                className="w-full block cursor-zoom-in"
              >
                <img
                  src={block.src}
                  alt={block.alt}
                  loading="lazy"
                  className="w-full h-auto mx-auto rounded-lg shadow-sm"
                />
              </button>
            </figure>
          );
        }

        if (block.type === "slider") {
          return (
            <div key={i} className="max-w-5xl mx-auto">
              <ImageSlider images={block.images} isDark={isDark} />
            </div>
          );
        }

        if (block.type === "testimonial") {
          if (!block.quote && !block.author) return null;
          return (
            <blockquote
              key={i}
              className={`max-w-3xl mx-auto p-6 sm:p-8 rounded-2xl border space-y-3 text-center ${
                isDark
                  ? "bg-white/5 border-white/15 text-white"
                  : "bg-[#f8f8fa] border-black/10 text-[#111]"
              }`}
            >
              <p className="text-lg sm:text-xl italic leading-relaxed">&ldquo;{block.quote}&rdquo;</p>
              {(block.author || block.title) && (
                <footer className="text-xs font-mono opacity-75">
                  {block.author}
                  {block.title ? ` — ${block.title}` : ""}
                </footer>
              )}
            </blockquote>
          );
        }

        if (block.type === "button") {
          return (
            <div key={i} className="flex justify-center py-2">
              <a
                href={block.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#111111] text-white border border-white/15 font-semibold text-sm hover:bg-[#ffd300] hover:text-[#111111] transition-colors shadow-md"
              >
                <span>{block.label}</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          );
        }

        if (block.type === "iframe") {
          return (
            <div
              key={i}
              className="max-w-5xl mx-auto rounded-xl overflow-hidden border border-black/15 shadow-lg bg-black"
            >
              <div className={block.tall ? "h-[680px] sm:h-[800px] w-full" : "aspect-video w-full"}>
                <iframe
                  src={block.src}
                  title={block.title}
                  className="w-full h-full border-0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
              <div className="px-4 py-2 bg-[#141414] text-white/70 text-xs font-mono flex justify-between items-center gap-2">
                <span className="truncate">{block.title}</span>
                <a
                  href={block.src}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#ffd300] hover:underline shrink-0"
                >
                  Open in new tab ↗
                </a>
              </div>
            </div>
          );
        }

        return null;
      })}

      {/* Click-to-zoom Image Lightbox */}
      {zoomImg && (
        <div
          onClick={() => setZoomImg(null)}
          className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-6xl w-full bg-[#141416] border border-white/15 rounded-xl p-4 space-y-3"
          >
            <div className="flex items-center justify-between text-white text-xs font-mono">
              <span className="truncate">{zoomImg.alt}</span>
              <button
                type="button"
                onClick={() => setZoomImg(null)}
                className="p-1.5 rounded bg-white/10 hover:bg-white/20 cursor-pointer"
                aria-label="Close"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <img
              src={zoomImg.src}
              alt={zoomImg.alt}
              className="w-full max-h-[80vh] object-contain mx-auto rounded"
            />
          </div>
        </div>
      )}
    </div>
  );
}
