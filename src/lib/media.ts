import { getImageProps } from "next/image";
import local from "@/content/stock-local.json";
import type { StockPhoto, StockVideo } from "@/content/stock";

/**
 * Media URL helpers. When `npm run media:photos` (or media:download) has been run, the
 * generated manifest maps remote URLs to files in /public/media/stock and those are used
 * instead: photos through Next's image optimiser, videos as they are.
 */
const map = local as Record<string, string>;

const isUnsplash = (u: string) => u.startsWith("https://images.unsplash.com/");

/** The downloaded copy of a stock photo, if there is one. */
export function localPhoto(src: string): string | null {
  const v = map[src];
  return v && !v.endsWith(".mp4") ? v : null;
}

export function imgUrl(src: string, w = 1200, h?: number) {
  const own = localPhoto(src);
  // getImageProps' src is the 2x candidate, so ask for half the width to get about `w`.
  if (own) return getImageProps({ src: own, alt: "", width: Math.ceil(w / 2), height: Math.ceil((h ?? w * 0.66) / 2) }).props.src;
  if (isUnsplash(src)) return `${src}?auto=format&fit=crop&w=${w}${h ? `&h=${h}` : ""}&q=72`;
  return src;
}

export function imgSrcSet(src: string, widths = [480, 800, 1200, 1600]) {
  if (map[src] || !isUnsplash(src)) return undefined;
  return widths.map((w) => `${imgUrl(src, w)} ${w}w`).join(", ");
}

/** Resolution-specific Mixkit file (360 or 720), local copy if downloaded. */
export function videoUrl(v: StockVideo | string, res: 360 | 720 = 720) {
  const base = typeof v === "string" ? v : v.base;
  if (!base.startsWith("https://assets.mixkit.co/")) return base;
  const remote = `${base}-${res}.mp4`;
  return map[remote] ?? remote;
}

export const photoSrc = (p: StockPhoto) => p.url;
