"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { community } from "@/content/community";
import { useFit } from "@/lib/use-fit";
import { useMedia } from "@/lib/use-media";
import { useImmersive } from "@/lib/immersive";
import { useSceneMode, type SceneMode } from "@/lib/scene-mode";
import { cn } from "@/lib/cn";
import { NameTag } from "./NameTag";

/** Where each tag flies in from (vw / vh offsets) and the angle it settles at. */
const FROM = [
  [-60, -40, -40], [10, -70, 30], [70, -50, 50], [-70, 10, -60],
  [80, 20, 40], [-40, 70, 25], [30, 80, -35], [90, -10, -50],
  [-80, 50, 45], [0, -90, -30], [60, 70, 60], [-50, -80, 35],
];
const REST = [-4, 3, -2, 5, -3, 2, -5, 3, -2, 4, -3, 2];

/**
 * "Who's it for?": the name tags fly in from all sides and stick to the wall as you
 * scroll. On a short laptop screen the wall is drawn a little smaller so all twelve tags
 * fit. On a phone held upright the heading comes first and a 3 × 4 wall of smaller tags pins
 * and fills the same way. Reduced motion gets the finished wall.
 */
export function NameTagWall() {
  const mode = useSceneMode();
  return <Wall key={mode} mode={mode} />;
}

function Wall({ mode }: { mode: SceneMode }) {
  const ref = useRef<HTMLElement>(null);
  const pinBox = useRef<HTMLDivElement>(null);
  const animate = mode === "wide";
  const phone = mode === "phone";
  const roomy = useMedia("(min-width: 640px)");
  const box = useRef<HTMLDivElement>(null);
  const wall = useRef<HTMLUListElement>(null);
  const fit = useFit(box, wall, animate, 0.62);
  // Phone: the wall and the line under it are fitted to the screen together.
  const phoneContent = useRef<HTMLDivElement>(null);
  const phoneFit = useFit(box, phoneContent, phone, 0.62);
  const { scrollYProgress: p } = useScroll({ target: phone ? pinBox : ref, offset: ["start start", "end end"] });
  const promiseOpacity = useTransform(p, [0.78, 0.92], [0, 1]);
  useImmersive(pinBox, phone);

  if (phone) {
    return (
      <section ref={ref} aria-labelledby="who-title" className="relative bg-deep pt-20">
        <div className="shell">
          <h2 id="who-title" className="t-display">
            Who&apos;s it for?
          </h2>
          <p className="hand mt-3 -rotate-1 text-[1.6rem] text-[#ffe36e]">Bring your curiosity. Contribute what you can.</p>
        </div>
        <div ref={pinBox} className="relative h-[230vh]">
          <div ref={box} className="stage flex flex-col justify-center overflow-hidden px-[var(--gutter)] py-4">
            <div ref={phoneContent} style={phoneFit < 1 ? { scale: phoneFit } : undefined}>
              {/* data-overlap: tags cross over each other while they fly in, by design (read by the layout audit) */}
              {/* Tablets held upright have room for full-size tags. */}
              <ul data-overlap className={cn("grid grid-cols-3", roomy ? "gap-5" : "gap-x-2.5 gap-y-3")}>
                {community.tags.map((t, i) => (
                  <Tag key={t} text={t} i={i} progress={p} animate tiny={!roomy} />
                ))}
              </ul>
              <motion.p style={{ opacity: promiseOpacity }} className={cn("mt-6 leading-relaxed text-ink-soft", roomy ? "t-lead mt-10" : "text-[1.05rem]")}>
                {community.promise}
              </motion.p>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section ref={ref} aria-labelledby="who-title" className={cn("relative bg-deep", animate ? "h-[260vh]" : "py-20")}>
      <div ref={box} className={cn(animate ? "stage flex items-center overflow-hidden py-8" : "relative")}>
        <div className={cn("shell grid w-full items-center gap-12 lg:grid-cols-12", animate && "clear-float")}>
          <div className="lg:col-span-4">
            <h2 id="who-title" className="t-display">
              Who&apos;s it for?
            </h2>
            <p className="hand mt-3 -rotate-1 text-[1.8rem] text-[#ffe36e]">Bring your curiosity. Contribute what you can.</p>
            <motion.p style={animate ? { opacity: promiseOpacity } : undefined} className="t-lead mt-6 text-ink-soft">
              {community.promise}
            </motion.p>
          </div>
          {/* data-overlap: tags cross over each other while they fly in, by design (read by the layout audit) */}
          <ul
            ref={wall}
            data-overlap
            style={fit < 1 ? { scale: fit } : undefined}
            className="grid grid-cols-2 gap-x-4 gap-y-5 sm:grid-cols-3 lg:col-span-8 lg:grid-cols-4 lg:gap-x-5 lg:gap-y-6"
          >
            {community.tags.map((t, i) => (
              <Tag key={t} text={t} i={i} progress={p} animate={animate} />
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Tag({ text, i, progress, animate, tiny = false }: { text: string; i: number; progress: MotionValue<number>; animate: boolean; tiny?: boolean }) {
  const start = 0.04 + (i / 12) * 0.66;
  const end = start + 0.14;
  const [fx, fy, fr] = FROM[i % FROM.length];
  const x = useTransform(progress, [start, end], [`${fx}vw`, "0vw"]);
  const y = useTransform(progress, [start, end], [`${fy}vh`, "0vh"]);
  const rotate = useTransform(progress, [start, end], [fr, REST[i]]);
  const scale = useTransform(progress, [start, end - 0.02, end], [1.5, 1.06, 1]);
  const opacity = useTransform(progress, [start, start + 0.03], [0, 1]);
  return (
    <motion.li style={animate ? { x, y, rotate, scale, opacity } : { rotate: REST[i] }}>
      <NameTag text={text} tone={i} tiny={tiny} />
    </motion.li>
  );
}
