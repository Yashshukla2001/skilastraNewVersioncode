"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { MediaFrame } from "@/components/media/MediaFrame";
import { photos, videos, type PhotoKey, type VideoKey } from "@/content/stock";
import { cn } from "@/lib/cn";
import { useReducedMotion } from "@/lib/use-reduced-motion";

type Step = { title: string; body: string; note: string; photo: PhotoKey; video?: VideoKey; tone: "navy" | "paper" };

const STEPS: Step[] = [
  {
    title: "A short explanation on the board",
    body: "One idea at a time, with a small example you can see working. Not a two-hour lecture you have to sit through.",
    note: "Hinglish mein, jaise samajh aaye",
    photo: "whiteboard",
    tone: "navy",
  },
  {
    title: "You write the code yourself",
    body: "Laptops open. You type it, break it and fix it, while the mentor walks round the room and helps whoever is stuck.",
    note: "copy-paste se kuch nahi seekhte",
    photo: "codeChris",
    video: "devScreen",
    tone: "paper",
  },
  {
    title: "Doubts get answered in the room",
    body: "Ask the moment you get stuck. Nobody waits for a doubt session next week, or types a question into a comment box and hopes.",
    note: "no question is too basic",
    photo: "pairCoding",
    tone: "navy",
  },
  {
    title: "Each module ends with a project",
    body: "A small app, a dashboard or a model you built and can explain. It goes on your GitHub, and you show it to the batch.",
    note: "this is what you show in interviews",
    photo: "laptopsRoom",
    video: "presentation",
    tone: "paper",
  },
];

/**
 * How a class runs, as cards that pile up: each step pins near the top and the next one
 * slides over it, while the one underneath shrinks back slightly.
 */
export function ClassSteps() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  return (
    <section aria-labelledby="class-title" className="relative bg-deep pb-[var(--section-y)] pt-[calc(var(--section-y)*0.8)]">
      <div className="shell">
        <div className="grid gap-6 md:grid-cols-12 md:items-end">
          <h2 id="class-title" className="t-display md:col-span-7">
            What happens in a class
          </h2>
          <p className="t-lead text-ink-soft md:col-span-5">Same pattern in every cohort, from C to machine learning. Most batches meet for about two hours.</p>
        </div>

        <div ref={ref} className="mt-14">
          <ol>
            {STEPS.map((s, i) => (
              <StepCard key={s.title} step={s} index={i} total={STEPS.length} progress={scrollYProgress} />
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

function StepCard({ step: s, index: i, total, progress }: { step: Step; index: number; total: number; progress: MotionValue<number> }) {
  const reduce = useReducedMotion();
  // Once the next card starts covering this one, shrink and dim it a little.
  const start = (i + 0.5) / total;
  const scale = useTransform(progress, [start, Math.min(1, start + 1 / total)], [1, i === total - 1 ? 1 : 0.93]);
  const dim = useTransform(progress, [start, Math.min(1, start + 1 / total)], [0, i === total - 1 ? 0 : 0.45]);
  const paper = s.tone === "paper";
  const p = photos[s.photo];
  const v = s.video ? videos[s.video] : null;

  return (
    <li className="sticky mb-8 last:mb-0" style={{ top: `calc(var(--header-h) + 1.5rem + ${i * 1.1}rem)` }}>
      <motion.article
        style={reduce ? undefined : { scale, willChange: "transform" }}
        className={cn(
          "relative grid origin-top overflow-hidden rounded-[1.6rem] md:min-h-[26rem] md:grid-cols-2",
          // (no tilt: a rotated sticky card was the most expensive thing to draw on the page)
          paper ? "paper" : "border border-line bg-panel",
        )}
      >
        <div className={cn("relative flex flex-col justify-between gap-8 p-7 md:p-10", paper && "paper-body !pl-[calc(var(--margin-x)+1.5rem)]")}>
          <div>
            <span aria-hidden className={cn("hand block text-[4.5rem] font-bold leading-none", paper ? "text-[#d9302c]" : "text-[#ffe36e]")}>
              {i + 1}
            </span>
            <h3 className="mt-4 font-display text-[clamp(1.7rem,3vw,2.5rem)] font-bold leading-[1.02] [font-stretch:85%]">
              <span className="sr-only">Step {i + 1}: </span>
              {s.title}
            </h3>
            <p className="mt-4 max-w-md text-[1.1rem] text-ink-soft">{s.body}</p>
          </div>
          <p className={cn("hand -rotate-2 text-[1.45rem]", paper ? "text-[#2340c7]" : "text-[#a9c1ff]")}>{s.note}</p>
        </div>
        <div className="relative min-h-[15rem] md:min-h-0">
          <MediaFrame seed={`step-${i}`} src={p.url} video={v?.base} alt="" className="absolute inset-0" sizes="(max-width:768px) 100vw, 45vw" />
        </div>
        {!reduce ? <motion.div aria-hidden style={{ opacity: dim, willChange: "opacity" }} className="pointer-events-none absolute inset-0 bg-[#060918]" /> : null}
      </motion.article>
    </li>
  );
}
