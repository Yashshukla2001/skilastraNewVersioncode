"use client";

import { useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll, useTransform, type MotionValue } from "motion/react";
import { MediaFrame } from "@/components/media/MediaFrame";
import { parents } from "@/content/parents";
import { photos, videos } from "@/content/stock";
import { useFit } from "@/lib/use-fit";
import { useImmersive } from "@/lib/immersive";
import { useSceneMode, type SceneMode } from "@/lib/scene-mode";
import { cn } from "@/lib/cn";

const STEPS = parents.steps.items;
const N = STEPS.length;

/**
 * "From the first visit to the certificate" as a pinned scroll story (desktop): a cinema-style
 * screen on the left opens up and cross-fades to a new clip for each step, while the steps on
 * the right light up one at a time with a progress rail. On a phone held upright the screen
 * sits above the steps and both play the same way. Reduced motion gets the four steps as
 * stacked cards, each with its clip.
 */
export function ParentStory() {
  const mode = useSceneMode();
  return <Story key={mode} mode={mode} />;
}

function Story({ mode }: { mode: SceneMode }) {
  const ref = useRef<HTMLElement>(null);
  const pinBox = useRef<HTMLDivElement>(null);
  const animate = mode === "wide";
  const phone = mode === "phone";
  // On a short laptop screen the steps column is drawn a little smaller so the open step fits.
  const box = useRef<HTMLDivElement>(null);
  const stepsBox = useRef<HTMLDivElement>(null);
  const fit = useFit(box, stepsBox, animate);
  // Phone: the steps get whatever height the screen leaves under the picture.
  const stepsWrap = useRef<HTMLDivElement>(null);
  const phoneFit = useFit(stepsWrap, stepsBox, phone);
  const { scrollYProgress: p } = useScroll({ target: phone ? pinBox : ref, offset: ["start start", "end end"] });
  useImmersive(pinBox, phone);
  const [active, setActive] = useState(0);
  useMotionValueEvent(p, "change", (v) => setActive(Math.min(N - 1, Math.max(0, Math.floor(v * N * 0.999)))));

  // The screen opens from a letterbox into a full frame, then settles.
  const clip = useTransform(p, [0, 0.12], ["inset(18% 8% 18% 8% round 28px)", "inset(0% 0% 0% 0% round 20px)"]);
  const scale = useTransform(p, [0, 0.12, 1], [0.92, 1, 1.04]);
  const railY = useTransform(p, [0.02, 0.98], [0, 1]);

  const rail = (
    <div className="relative pl-8">
      <div aria-hidden className="absolute bottom-2 left-0 top-2 w-[3px] rounded-full bg-white/10">
        <motion.div style={{ scaleY: railY }} className="h-full w-full origin-top rounded-full bg-[#ffe36e]" />
      </div>
      <ol className={phone ? "flex flex-col gap-4" : "flex flex-col gap-7"}>
        {STEPS.map((s, i) => (
          <li key={s.title} aria-current={i === active ? "step" : undefined} className={cn("transition-opacity duration-500", i === active ? "opacity-100" : "opacity-50")}>
            <h3 className={cn("font-display font-bold leading-tight [font-stretch:90%]", phone ? "text-[1.2rem]" : "text-[1.45rem]")}>
              <span className="mr-3 text-[#ffe36e]">{String(i + 1).padStart(2, "0")}</span>
              {s.title}
            </h3>
            <motion.div initial={false} animate={{ height: i === active ? "auto" : 0, opacity: i === active ? 1 : 0 }} transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }} className="overflow-hidden">
              <p className={cn("pt-2 leading-relaxed text-chalk/85", phone && "text-[0.98rem] leading-snug")}>{s.body}</p>
            </motion.div>
          </li>
        ))}
      </ol>
    </div>
  );

  if (phone) {
    return (
      <section ref={ref} aria-labelledby="steps-title" className="relative bg-deep pt-[var(--section-y)]">
        <div className="shell">
          <p className="hand text-[1.5rem] text-[#ffe36e]">how it works, step by step</p>
          <h2 id="steps-title" className="t-h2 mt-1">
            {parents.steps.title}
          </h2>
        </div>
        <div ref={pinBox} className="relative mt-6" style={{ height: `${N * 75 + 60}vh` }}>
          <div className="stage flex flex-col gap-5 overflow-hidden px-[var(--gutter)] pb-5 pt-3">
            <motion.div style={{ clipPath: clip, scale }} className="relative aspect-[16/10] shrink-0 overflow-hidden bg-panel">
              {STEPS.map((s, i) => (
                <Clip key={s.title} i={i} p={p} s={s} />
              ))}
              <div aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0e1430]/80 via-transparent to-transparent" />
              <div aria-hidden className="absolute bottom-3 left-4 flex items-end gap-2">
                <motion.span key={active} initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }} className="font-display text-[3.2rem] font-extrabold leading-[0.8] text-white [font-stretch:75%]">
                  {String(active + 1).padStart(2, "0")}
                </motion.span>
                <span className="mb-1 font-display text-base font-bold text-white/70">/ {String(N).padStart(2, "0")}</span>
              </div>
              <span className="absolute bottom-2 right-3 text-[10px] text-white/70">Stock footage</span>
            </motion.div>
            <div ref={stepsWrap} className="min-h-0 flex-1">
              <div ref={stepsBox} style={phoneFit < 1 ? { scale: phoneFit, transformOrigin: "0% 0%" } : undefined}>
                {rail}
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (!animate) {
    return (
      <section ref={ref} aria-labelledby="steps-title" className="section bg-deep">
        <div className="shell">
          <h2 id="steps-title" className="t-h2 max-w-3xl">
            {parents.steps.title}
          </h2>
          <ol className="mt-12 grid gap-10 md:grid-cols-2">
            {STEPS.map((s, i) => (
              <li key={s.title}>
                <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-white/10">
                  <MediaFrame seed={`parent-step-${i}`} src={photos[s.photo].url} video={videos[s.video].base} alt="" className="absolute inset-0" />
                  <span aria-hidden className="absolute left-4 top-3 font-display text-5xl font-extrabold text-white/90 [font-stretch:75%] [text-shadow:0_4px_24px_rgba(0,0,0,0.6)]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="absolute bottom-2 right-3 text-xs text-white/70">Stock footage</span>
                </div>
                <h3 className="mt-5 font-display text-[1.6rem] font-bold leading-tight [font-stretch:90%]">
                  <span className="sr-only">Step {i + 1}: </span>
                  {s.title}
                </h3>
                <p className="mt-2 leading-relaxed text-chalk/85">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    );
  }

  return (
    <section ref={ref} aria-labelledby="steps-title" className="relative h-[420vh] bg-deep">
      <div ref={box} className="stage flex items-center overflow-hidden py-6">
        <div className="shell clear-float grid w-full items-center gap-14 lg:grid-cols-12">
          {/* The screen */}
          <motion.div style={{ clipPath: clip, scale }} className="relative aspect-[16/10] overflow-hidden bg-panel lg:col-span-7">
            {STEPS.map((s, i) => (
              <Clip key={s.title} i={i} p={p} s={s} />
            ))}
            <div aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0e1430]/80 via-transparent to-transparent" />
            <div aria-hidden className="absolute bottom-6 left-7 flex items-end gap-4">
              <motion.span key={active} initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }} className="font-display text-[6rem] font-extrabold leading-[0.8] text-white [font-stretch:75%]">
                {String(active + 1).padStart(2, "0")}
              </motion.span>
              <span className="mb-2 font-display text-lg font-bold text-white/70">/ {String(N).padStart(2, "0")}</span>
            </div>
            <span className="absolute bottom-3 right-4 text-xs text-white/70">Stock footage</span>
          </motion.div>

          {/* The steps */}
          <div ref={stepsBox} className="lg:col-span-5" style={fit < 1 ? { scale: fit, transformOrigin: "0% 50%" } : undefined}>
            <p className="hand text-[1.6rem] text-[#ffe36e]">how it works, step by step</p>
            <h2 id="steps-title" className="t-h2 mt-1">
              {parents.steps.title}
            </h2>
            <div className="mt-10">{rail}</div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Clip({ i, p, s }: { i: number; p: MotionValue<number>; s: (typeof STEPS)[number] }) {
  const a = i / N;
  const b = (i + 1) / N;
  // Fade in over the end of the previous step and out over the start of the next; the first
  // clip is visible from the start and the last stays to the end.
  const opacity = useTransform(p, [Math.max(0, a - 0.04), a + 0.02, b - 0.02, Math.min(1, b + 0.04)], [i === 0 ? 1 : 0, 1, 1, i === N - 1 ? 1 : 0]);
  const zoom = useTransform(p, [a, b], [1.08, 1]);
  return (
    <motion.div style={{ opacity, scale: zoom }} className="absolute inset-0">
      <MediaFrame seed={`parent-story-${i}`} src={photos[s.photo].url} video={videos[s.video].base} alt="" reveal={false} className="absolute inset-0" sizes="(max-width: 1024px) 100vw, 60vw" />
    </motion.div>
  );
}
