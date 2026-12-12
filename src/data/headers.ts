import { COVERS, type CoverId } from "@/data/covers";

/**
 * Images beside the title in each case-study header. Different from the home page cover wherever the
 * project has enough material.
 */
export type HeaderArt = {
  /**
   * phones: two phone screens that already include their outline. framed: two plain phone screens, outlined here.
   * posts: two portrait images. window: one or two wide screenshots running off the right edge.
   * tiles: a grid of logos. small: one low-resolution screenshot, never enlarged much.
   */
  kind: "phones" | "framed" | "posts" | "window" | "tiles" | "small";
  shots: string[];
};

const HEADERS: Partial<Record<CoverId, HeaderArt>> = {
  xitplan: { kind: "phones", shots: [6, 35].map((n) => `/images/xitplan/screens/${n}.webp`) },
  guestnix: { kind: "window", shots: ["/images/guestnix/screens/overview.webp", "/images/guestnix/screens/autopilot.webp"] },
  musawwir: { kind: "posts", shots: ["/images/musawwir/tpl-desert-perfume.webp", "/images/musawwir/tpl-music-night.webp"] },
  gameplan: { kind: "window", shots: ["/images/gameplan/screen-3.webp"] },
  locart: { kind: "framed", shots: [4, 12].map((n) => `/images/locart/screens/${n}.webp`) },
  "schedule-us": { kind: "framed", shots: ["/images/schedule-us/phone-home.webp", "/images/schedule-us/phone-events.webp"] },
  innervrse: { kind: "window", shots: ["/images/innervrse/cover.webp"] },
  identity: {
    kind: "tiles",
    shots: ["FOF-logo", "delmy", "SKYLOCK-01", "nwpa-01", "dream-realsestat-1", "Global-Star"].map((n) => `/images/identity/tiles/${n}.webp`),
  },
};

export const headerArt = (id: CoverId): HeaderArt => HEADERS[id] ?? { kind: "small", shots: COVERS[id].shots.slice(0, 1) };
