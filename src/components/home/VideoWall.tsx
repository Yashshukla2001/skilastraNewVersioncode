"use client";

import { useRef } from "react";
import { PIN_MD, PIN_PHONE_SM, useMedia } from "@/lib/use-media";
import { useImmersive } from "@/lib/immersive";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { MediaFrame } from "@/components/media/MediaFrame";
import { photos, videos, type PhotoKey, type VideoKey } from "@/content/stock";
import { cn } from "@/lib/cn";
import { useReducedMotion } from "@/lib/use-reduced-motion";

type Tile = { caption: string; photo: PhotoKey; video?: VideoKey };

/** 3 × 3 wall. Videos on alternate tiles keep it moving without loading nine clips. */
const TILES: Tile[] = [
  { caption: "building in pairs", photo: "vPairLaptop", video: "pairLaptop" },
  { caption: "code, line by line", photo: "javaMonitor" },
  { caption: "an AI agent plan", photo: "vAiAgents", video: "aiAgents" },
  { caption: "pair debugging", photo: "pairCoding" },
  { caption: "", photo: "vBoard", video: "codeScreen" },
  { caption: "the whole cohort", photo: "batchGroup" },
  { caption: "presenting the work", photo: "vPresenting", video: "presenting" },
  { caption: "walking through the design", photo: "aiAgentsTalk" },
  { caption: "writing the code", photo: "macbookCode", video: "powerProgrammer" },
];

/**
 * Scroll-driven wall of screens. It opens out of a small window into the full screen,
 * the tilted wall flattens, then the camera dives into the centre screen. Phones held upright
 * get the same scene with a tighter 3 × 3 wall; reduced motion gets the grid.
 */
export function VideoWall() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const pin = useMedia(PIN_MD);
  const phone = useMedia(PIN_PHONE_SM);
  const animate = (pin || phone) && !reduce;
  useImmersive(ref, animate && phone);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });

  const clip = useTransform(p, [0, 0.16], ["inset(26% 28% 12% 28% round 1.5rem)", "inset(0% 0% 0% 0% round 0rem)"]);
  const rotateX = useTransform(p, [0.08, 0.42], [48, 0]);
  const rotateZ = useTransform(p, [0.08, 0.42], [-14, 0]);
  const scale = useTransform(p, [0.08, 0.42, 0.78], [0.78, 1, 4.2]);
  const introOpacity = useTransform(p, [0.1, 0.24], [1, 0]);
  const outroOpacity = useTransform(p, [0.64, 0.78], [0, 1]);
  const outroY = useTransform(p, [0.64, 0.8], [40, 0]);
  // Composite the wall while it tilts and dives; at rest it's drawn crisp.
  const wallWill = useTransform(p, (v) => (v > 0.04 && v < 0.82 ? "transform" : "auto"));

  return (
    <section ref={ref} aria-labelledby="wall-title" className={cn("relative bg-deep", animate ? (phone ? "h-[280vh]" : "h-[320vh]") : "py-20")}>
      <div className={cn(animate ? "stage overflow-hidden" : "relative")}>
        <motion.div
          style={animate ? { opacity: introOpacity } : undefined}
          className={cn("shell relative z-20 text-center", animate ? "pointer-events-none absolute inset-x-0 top-[3.5%]" : "mb-10")}
        >
          <h2 id="wall-title" className="t-display mx-auto max-w-[18ch] !text-[clamp(2rem,3.6vw,3.2rem)]">
            Put your skills to work
          </h2>
          {animate ? <p className="hand mx-auto mt-1 text-2xl text-[#a9c1ff]">keep scrolling</p> : null}
        </motion.div>

        <motion.div style={animate ? { clipPath: clip } : undefined} className={cn("bg-[#070b1f]", animate ? "absolute inset-0" : "relative py-6")}>
          <div className={cn("grid place-items-center", animate && "absolute inset-0 [perspective:1400px]")}>
            <motion.ul
              style={animate ? { rotateX, rotateZ, scale, willChange: wallWill } : undefined}
              className={cn(
                "grid gap-3 md:grid-cols-3 md:gap-4",
                animate ? "grid-cols-3 gap-2 [transform-style:preserve-3d]" : "grid-cols-2 shell",
                animate && (phone ? "w-[94vw]" : "w-[min(78vw,1100px,calc((100svh-var(--header-h)-5rem)*1.6+2rem))]"),
              )}
            >
              {TILES.map((t, i) => (
                <WallTile key={t.photo} tile={t} center={i === 4} progress={p} animate={animate} small={phone} />
              ))}
            </motion.ul>
          </div>

          {animate ? (
            <motion.div
              style={{ opacity: outroOpacity, y: outroY }}
              className="pointer-events-none absolute inset-0 z-10 grid place-items-center bg-[#070b1f]/55 px-6 text-center"
            >
              <div>
                <p className="t-mega max-w-[13ch]">Real classes. Not a staged show.</p>
                <p className="hand mt-5 text-[1.7rem] text-[#ffe36e]">see them for yourself at your demo</p>
              </div>
            </motion.div>
          ) : null}
          <p
            className={cn(
              "z-10 text-xs text-white/55",
              animate ? (phone ? "absolute inset-x-4 bottom-4 text-center" : "absolute right-6 top-5 text-right") : "mt-4 text-center",
            )}
          >
            Filmed at the Skilastra centre in Dewas.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

function WallTile({
  tile,
  center,
  progress,
  animate,
  small,
}: {
  tile: Tile;
  center: boolean;
  progress: MotionValue<number>;
  animate: boolean;
  small: boolean;
}) {
  const p = photos[tile.photo];
  const v = tile.video ? videos[tile.video] : null;
  const opacity = useTransform(progress, [0.45, 0.7], [1, center ? 1 : 0]);
  // Captions bow out before the camera dives, so no words get carried off the edge of the screen.
  const words = useTransform(progress, [0.42, 0.48], [1, 0]);
  return (
    <motion.li
      style={animate ? { opacity } : undefined}
      className={cn(
        "relative aspect-[16/10] overflow-hidden border border-white/10 bg-panel",
        small ? "rounded-lg" : "rounded-xl",
        center && "md:border-white/25",
      )}
    >
      <MediaFrame
        seed={`wall-${tile.photo}`}
        src={p.url}
        video={v?.base}
        alt={v?.title ?? p.alt}
        reveal={false}
        className="absolute inset-0"
        sizes="(max-width:768px) 50vw, 30vw"
      />
      {tile.caption ? (
        <>
          <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
          <motion.span
            style={animate ? { opacity: words } : undefined}
            className={cn("hand absolute text-white/90", small ? "inset-x-1.5 bottom-1 text-[0.82rem] leading-tight" : "bottom-2 left-3 text-lg")}
          >
            {tile.caption}
          </motion.span>
        </>
      ) : null}
    </motion.li>
  );
}
