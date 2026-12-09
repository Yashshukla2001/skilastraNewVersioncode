"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useMotionValueEvent, useScroll, useTransform } from "motion/react";
import { partner } from "@/content/partner";
import { cn } from "@/lib/cn";
import { useImmersive } from "@/lib/immersive";
import { useSceneMode, type SceneMode } from "@/lib/scene-mode";

const pad = (n: number) => String(n).padStart(2, "0");
const STEPS = partner.steps;
const N = STEPS.length;
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

// Phones: each card holds still for a while, then the next one slides in, so a step is
// never read half off the screen.
const HOLD = 0.3 / (N - 1);
const STOP_AT = Array.from({ length: N }, (_, k) => [clamp01(k / (N - 1) - HOLD), clamp01(k / (N - 1) + HOLD)]).flat();
const STOP_TO = Array.from({ length: N }, (_, k) => [k, k]).flat();

/**
 * From application to opening day. On desktop the section pins and the eight steps travel
 * sideways past you like a sequence of slides, with a rail that fills as you go and the
 * current step's number lighting up. Each step says who does it. On a phone held upright
 * the heading comes first and the steps travel past the same way, one card at a time.
 * Reduced motion gets a plain list.
 */
export function PartnerSteps() {
  const mode = useSceneMode();
  return <Steps key={mode} mode={mode} />;
}

function Steps({ mode }: { mode: SceneMode }) {
  const ref = useRef<HTMLElement>(null);
  const pinBox = useRef<HTMLDivElement>(null);
  const viewRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLOListElement>(null);
  const phone = mode === "phone";
  const animate = mode !== "static";
  const { scrollYProgress: p } = useScroll({ target: phone ? pinBox : ref, offset: ["start start", "end end"] });
  useImmersive(pinBox, phone);
  const dist = useMotionValue(0);
  const step = useMotionValue(0);
  const prog = useTransform(() => clamp01((p.get() - 0.04) / 0.9));
  const card = useTransform(prog, STOP_AT, STOP_TO);
  const x = useTransform(() => (phone ? -step.get() * card.get() : -dist.get() * prog.get()));
  const [active, setActive] = useState(0);
  useMotionValueEvent(prog, "change", (v) => setActive(Math.min(N - 1, Math.round(v * (N - 1)))));

  useEffect(() => {
    if (!animate) return;
    const measure = () => {
      const t = trackRef.current;
      if (!t || !viewRef.current) return;
      dist.set(Math.max(0, t.scrollWidth - viewRef.current.clientWidth));
      const [a, b] = t.children as unknown as HTMLElement[];
      if (a && b) step.set(b.offsetLeft - a.offsetLeft);
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (trackRef.current) ro.observe(trackRef.current);
    if (viewRef.current) ro.observe(viewRef.current);
    return () => ro.disconnect();
  }, [animate, dist, step]);

  const head = (
    <h2 id="how-title" className="t-display">
      From application to opening day
    </h2>
  );

  const body = (s: (typeof STEPS)[number], i: number, on: boolean) => (
    <>
      <p
        aria-hidden
        className={cn(
          "font-display font-extrabold leading-[0.85] tabular-nums transition-colors duration-500 [font-stretch:80%]",
          phone ? "text-[clamp(5.5rem,24vw,7.5rem)]" : "text-[clamp(4.5rem,7vw,6.5rem)]",
          on ? "text-[#9db7ff]" : "text-transparent [-webkit-text-stroke:1px_rgba(157,183,255,0.4)]",
        )}
      >
        {pad(i + 1)}
      </p>
      <h3 className={cn("mt-5 font-display font-bold leading-tight [font-stretch:90%]", phone ? "text-[clamp(1.8rem,8vw,2.2rem)]" : "text-[1.6rem]")}>
        <span className="sr-only">Step {i + 1}: </span>
        {s.title}
      </h3>
      <p className={cn("mt-2 leading-relaxed text-chalk/65", phone && "text-[1.05rem]")}>{s.body}</p>
      <p className={cn("mt-6 inline-flex rounded-full border px-3 py-1 text-xs font-semibold", s.who === "Skilastra" ? "border-[#5b8cff]/50 text-[#9db7ff]" : s.who === "You" ? "border-white/40 text-chalk" : "border-white/20 text-chalk/70")}>
        {s.who === "Together" ? "You and us" : s.who === "You" ? "You" : "Us"}
      </p>
    </>
  );

  const track = (
    <div ref={viewRef} className={cn("overflow-hidden", phone ? "mt-8 pl-[var(--gutter)]" : "mt-14 pl-[max(var(--gutter),calc((100vw-88rem)/2+var(--gutter)))]")}>
      <motion.ol ref={trackRef} style={{ x, willChange: "transform" }} className={cn("flex w-max", phone ? "gap-5 pr-[15vw]" : "gap-6 pr-[30vw]")}>
        {STEPS.map((s, i) => {
          const reached = i <= active;
          return (
            <li key={s.title} className={cn("relative shrink-0 pt-10", phone ? "w-[min(78vw,28rem)]" : "w-[min(23rem,30vw)]")}>
              {/* rail */}
              <span aria-hidden className="absolute left-0 right-[-1.5rem] top-[11px] h-px bg-white/12">
                <span className={cn("block h-full origin-left bg-[#5b8cff] transition-transform duration-700", i < active ? "scale-x-100" : "scale-x-0")} />
              </span>
              <span
                aria-hidden
                className={cn("absolute left-0 top-1 size-[15px] rounded-full border-2 transition-colors duration-500", reached ? "border-[#5b8cff] bg-[#5b8cff] shadow-[0_0_0_5px_rgba(91,140,255,0.18)]" : "border-white/30 bg-[#060912]")}
              />
              {/* Steps still ahead keep full-strength words (readable at any point); only the dot, rail and number show progress. */}
              <div>{body(s, i, i === active)}</div>
            </li>
          );
        })}
      </motion.ol>
    </div>
  );

  if (phone) {
    return (
      <section ref={ref} id="how" aria-labelledby="how-title" data-deck="How it works" className="relative scroll-mt-20 bg-[#060912] pt-20">
        <div className="shell">{head}</div>
        <div ref={pinBox} className="relative h-[300vh]">
          <div className="stage flex flex-col justify-center overflow-hidden">
            <p aria-hidden className="shell font-display text-lg font-bold tabular-nums text-white/55">
              Step {pad(active + 1)} of {pad(N)}
            </p>
            {track}
          </div>
        </div>
      </section>
    );
  }

  if (!animate) {
    return (
      <section ref={ref} id="how" aria-labelledby="how-title" data-deck="How it works" className="section scroll-mt-20 bg-[#060912]">
        <div className="shell">
          {head}
          <ol className="mt-12 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((s, i) => (
              <li key={s.title} className="border-t border-white/15 py-8">
                {body(s, i, true)}
              </li>
            ))}
          </ol>
        </div>
      </section>
    );
  }

  return (
    <section ref={ref} id="how" aria-labelledby="how-title" data-deck="How it works" className="relative h-[320vh] scroll-mt-20 bg-[#060912]">
      <div className="stage flex flex-col justify-center overflow-hidden">
        <div className="shell flex items-end justify-between gap-8">
          {head}
          <p aria-hidden className="shrink-0 pb-2 font-display text-lg font-bold tabular-nums text-white/55">
            Step {pad(active + 1)} of {pad(N)}
          </p>
        </div>

        {track}
      </div>
    </section>
  );
}
