"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { MediaFrame } from "@/components/media/MediaFrame";
import { heroReel, photos, videos, type PhotoKey, type VideoKey } from "@/content/stock";
import { useReducedMotion } from "@/lib/use-reduced-motion";

/** Stable index from a string so each page keeps "its" clip. */
function pick(seed: string) {
  let h = 0;
  for (let i = 0; i < seed.length; i++) h = (h * 31 + seed.charCodeAt(i)) >>> 0;
  return heroReel[h % heroReel.length];
}

/**
 * Coding footage behind an inner-page header, cut on a diagonal at the bottom.
 * On scroll it zooms, drifts and dims; reduced motion keeps it still.
 */
export function HeroBackdrop({ seed, video, photo }: { seed: string; video?: VideoKey; photo?: PhotoKey }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const fallback = pick(seed);
  const v = videos[video ?? fallback.video];
  const p = photos[photo ?? fallback.photo];
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 1], [1.04, 1.22]);
  const y = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const opacity = useTransform(scrollYProgress, [0, 0.9], [1, 0.25]);

  return (
    <div ref={ref} aria-hidden className="cut-diag absolute inset-0 -z-10 overflow-hidden bg-night [--cut:6vw]">
      <motion.div className="absolute inset-0" style={reduce ? undefined : { scale, y, opacity, willChange: "transform, opacity" }}>
        <MediaFrame seed={seed} src={p.url} video={v.base} alt="" eager className="absolute inset-0" imgClassName="opacity-60" />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-r from-deep via-deep/85 to-deep/35" />
      <div className="absolute inset-x-0 top-0 h-56 bg-gradient-to-b from-deep to-transparent" />
      <p className="absolute right-5 top-4 hidden text-xs text-white/50 sm:block">Stock footage</p>
    </div>
  );
}
