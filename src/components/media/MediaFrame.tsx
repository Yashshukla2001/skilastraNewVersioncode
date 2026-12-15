"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { Plate } from "@/components/ui/Plate";
import { imgSrcSet, imgUrl, localPhoto, videoUrl } from "@/lib/media";
import { cn } from "@/lib/cn";
import { useReducedMotion } from "@/lib/use-reduced-motion";

const positioned = (c?: string) => /(^|\s)(absolute|fixed|sticky)(\s|$)/.test(c ?? "");

/* ---------- Video budget ----------
 * Only the videos taking up the most of the screen play at once (two on desktop, one on
 * phones); every other clip rests on its poster frame until it becomes one of the biggest.
 * Decoding many clips together was the main reason scrolling felt heavy. */
const playing = new Map<HTMLVideoElement, number>(); // video → visible area in px²
/** Videos the page has put in focus (e.g. the reel in the spotlight): they play before bigger ones. */
const preferred = new Set<HTMLVideoElement>();
const weight = (v: HTMLVideoElement, area: number) => (preferred.has(v) ? 1e12 : 0) + area;
let queued = false;
const budget = () => (typeof window !== "undefined" && window.matchMedia("(max-width: 767px), (pointer: coarse)").matches ? 1 : 2);

function rebalance() {
  queued = false;
  const hidden = typeof document !== "undefined" && document.hidden;
  const keep = new Set(
    [...playing.entries()]
      .filter(([, area]) => area > 0 && !hidden)
      .sort((a, b) => weight(b[0], b[1]) - weight(a[0], a[1]))
      .slice(0, budget())
      .map(([v]) => v),
  );
  for (const v of playing.keys()) {
    if (keep.has(v)) {
      if (v.paused) v.play().catch(() => {});
    } else if (!v.paused) v.pause();
  }
}
function schedule() {
  if (queued) return;
  queued = true;
  requestAnimationFrame(rebalance);
}
if (typeof document !== "undefined") document.addEventListener("visibilitychange", schedule);

const THRESHOLDS = Array.from({ length: 11 }, (_, i) => i / 10);

/**
 * Image / muted looping video / generative fallback, in that order.
 * - Remote stock photos get a responsive srcset; local files use next/image.
 * - Videos only download when near the viewport, play only while they're among the biggest
 *   on screen (see the budget above), never play audio, and fall back to the poster (then a
 *   plate) if they fail to load.
 * - Scroll parallax is opt-in (`parallax`), so frames without it don't track the scroll.
 */
export function MediaFrame({
  seed,
  hue,
  src,
  video,
  alt,
  className,
  imgClassName,
  sizes = "(max-width: 768px) 100vw, 50vw",
  priority,
  animatedFallback = true,
  variant,
  eager,
  reveal = true,
  parallax = 0,
  playFirst = false,
}: {
  seed: string;
  hue?: number;
  src?: string | null;
  video?: string | null;
  alt: string;
  className?: string;
  imgClassName?: string;
  sizes?: string;
  priority?: boolean;
  animatedFallback?: boolean;
  variant?: "orbit" | "code" | "interface";
  /** Start loading the video immediately (above-the-fold). */
  eager?: boolean;
  /** Clip-path wipe when scrolled into view (skipped for priority/eager media). */
  reveal?: boolean;
  /** Scroll parallax travel in px (0 = off). */
  parallax?: number;
  /** Play this clip before bigger ones on screen (it's the one in focus). */
  playFirst?: boolean;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [near, setNear] = useState(Boolean(eager));
  const [videoFailed, setVideoFailed] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);
  const doReveal = reveal && !priority && !eager;
  const [shown, setShown] = useState(!doReveal);
  const wrap = cn("overflow-hidden bg-panel", positioned(className) ? "" : "relative", className);

  useEffect(() => {
    const el = box.current;
    if (!el || shown) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [shown]);

  const revealAttr = doReveal ? { "data-reveal": shown ? "in" : "out" } : {};
  const useParallax = parallax > 0 && !reduce;
  /** Wraps the media layer so it can move independently of the frame. */
  const layer = (child: React.ReactNode) =>
    useParallax ? (
      <ParallaxLayer target={box} travel={parallax}>
        {child}
      </ParallaxLayer>
    ) : (
      <div className="mf-media absolute inset-0">{child}</div>
    );

  // Load when near the viewport; take part in the play budget while on screen.
  useEffect(() => {
    const el = ref.current;
    if (!el || !video) return;
    const nearIo = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setNear(true);
      },
      { rootMargin: "300px" },
    );
    nearIo.observe(el);
    if (reduce) {
      el.pause();
      return () => nearIo.disconnect();
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        const r = entry.intersectionRect;
        playing.set(el, entry.isIntersecting ? r.width * r.height : 0);
        schedule();
      },
      { threshold: THRESHOLDS },
    );
    io.observe(el);
    return () => {
      nearIo.disconnect();
      io.disconnect();
      playing.delete(el);
      el.pause();
      schedule();
    };
  }, [video, reduce]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (playFirst) preferred.add(el);
    else preferred.delete(el);
    schedule();
    return () => {
      preferred.delete(el);
    };
  }, [playFirst, video]);

  const poster = src && !imgFailed ? imgUrl(src, 1200) : undefined;

  if (video && !videoFailed) {
    const url = video.endsWith(".mp4") ? video : videoUrl(video, 720);
    return (
      <div ref={box} className={wrap} {...revealAttr}>
        {layer(
          <video
            ref={ref}
            className={cn("absolute inset-0 h-full w-full object-cover", imgClassName)}
            muted
            loop
            playsInline
            preload={near ? "auto" : "none"}
            poster={poster}
            aria-label={alt}
            onCanPlay={schedule}
            onError={() => setVideoFailed(true)}
          >
            {near ? <source src={url} type="video/mp4" onError={() => setVideoFailed(true)} /> : null}
          </video>,
        )}
      </div>
    );
  }
  if (src && !imgFailed) {
    // Our own files, including stock photos saved by `npm run media:photos`, go through
    // next/image: resized per screen and served as AVIF/WebP.
    const own = src.startsWith("/") ? src : localPhoto(src);
    if (own) {
      return (
        <div ref={box} className={wrap} {...revealAttr}>
          {layer(<Image src={own} alt={alt} fill sizes={sizes} className={cn("object-cover", imgClassName)} priority={priority} onError={() => setImgFailed(true)} />)}
        </div>
      );
    }
    return (
      <div ref={box} className={wrap} {...revealAttr}>
        {layer(
          // eslint-disable-next-line @next/next/no-img-element -- remote stock CDN with its own resizing
          <img
            src={imgUrl(src, 1200)}
            srcSet={imgSrcSet(src)}
            sizes={sizes}
            alt={alt}
            loading={priority ? "eager" : "lazy"}
            decoding="async"
            onError={() => setImgFailed(true)}
            className={cn("absolute inset-0 h-full w-full object-cover", imgClassName)}
          />,
        )}
      </div>
    );
  }
  return <Plate seed={seed} hue={hue} variant={variant} animated={animatedFallback && !reduce} className={className} label={alt} />;
}

/** The scroll-tracking part of a parallax frame, mounted only for frames that use it. */
function ParallaxLayer({ target, travel, children }: { target: React.RefObject<HTMLDivElement | null>; travel: number; children: React.ReactNode }) {
  const { scrollYProgress } = useScroll({ target, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [-travel, travel]);
  return (
    <motion.div className="mf-media absolute -inset-y-[12%] inset-x-0" style={{ y }}>
      {children}
    </motion.div>
  );
}
