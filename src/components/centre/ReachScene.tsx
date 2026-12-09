"use client";

import Link from "next/link";
import { useRef } from "react";
import { motion, useMotionValue, useScroll, useTransform, type MotionValue } from "motion/react";
import { reach as R } from "@/content/reach";
import { useFit } from "@/lib/use-fit";
import { useImmersive } from "@/lib/immersive";
import { useSceneMode, type SceneMode } from "@/lib/scene-mode";
import { cn } from "@/lib/cn";

/** Where Dewas sits in the picture, and the empty places around it (all in % of the picture). */
const HOME = { x: 46, y: 52 };
const PLACES: { x: number; y: number }[] = [
  { x: 16, y: 24 },
  { x: 30, y: 9 },
  { x: 66, y: 12 },
  { x: 88, y: 32 },
  { x: 90, y: 64 },
  { x: 28, y: 78 },
  { x: 10, y: 56 },
];
/** The one place that lights up at the end. */
const YOURS = { x: 72, y: 80 };

/** Scroll timeline (0 to 1): rings from Dewas, then lines to the places, then "your city?". */
const PHASES = [
  [0, 0.3],
  [0.3, 0.72],
  [0.72, 1],
] as const;
const LINE_FROM = 0.32;
const LINE_STEP = 0.045;
const YOURS_AT = 0.74;

/** Bluish-white used for everything lit; the one yellow is kept for "your city?". */
const LIT = "#8fa2ff";

/**
 * "Started in Dewas. Built to travel." Dewas glows in the middle of the picture, rings spread
 * out from it, then lines draw out to empty places, and the last one lights up as "your
 * city?". On a laptop it pins with the words beside it; on a phone held upright the heading
 * comes first and the same thing plays in a pinned stack. Reduced motion, phones held sideways
 * and very short screens get the finished picture, still. It's an illustration and says so;
 * it has no outline of India, no other centres and no numbers (content/reach.ts).
 */
export function ReachScene() {
  const mode = useSceneMode();
  return <Scene key={mode} mode={mode} />;
}

function Scene({ mode }: { mode: SceneMode }) {
  const ref = useRef<HTMLElement>(null);
  const pinBox = useRef<HTMLDivElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  const phone = mode === "phone";
  const wide = mode === "wide";
  const raw = useScroll({ target: phone ? pinBox : ref, offset: ["start start", "end end"] }).scrollYProgress;
  // The last few percent of the pin hold the finished picture still.
  const live = useTransform(raw, [0, 0.93], [0, 1]);
  const still = useMotionValue(1);
  const p = mode === "static" ? still : live;
  useImmersive(pinBox, phone);
  // A short screen draws the block a little smaller rather than cutting it.
  const fit = useFit(box, inner, wide || phone, 0.6);

  const copy = (
    <div>
      <p className="hand -rotate-1 text-[1.6rem] text-[#ffe36e]">{R.note}</p>
      <h2 id="reach-title" className={cn("mt-1", wide ? "t-h2" : "t-display")}>
        {R.title}
      </h2>
      <p className={cn("mt-5 text-ink-soft", wide ? "text-[1.02rem] leading-relaxed" : "t-lead")}>{R.intro}</p>
    </div>
  );
  const cta = (
    <Link href={R.cta.href} className="btn btn-ghost mt-7">
      {R.cta.label}
    </Link>
  );
  const note = <p className="mt-4 text-sm text-muted">{R.figure}</p>;
  const summary = <p className="sr-only">{R.summary}</p>;

  if (phone) {
    return (
      <section ref={ref} id="reach" aria-labelledby="reach-title" className="relative bg-night pt-[calc(var(--section-y)*0.8)]">
        <div className="shell">
          {copy}
          {summary}
        </div>
        <div ref={pinBox} className="relative mt-8 h-[260vh]">
          <div ref={box} className="stage flex flex-col justify-center overflow-hidden px-[var(--gutter)] py-3">
            <div ref={inner} style={fit < 1 ? { scale: fit } : undefined} className="flex flex-col gap-3">
              <Picture p={p} phone />
              <PhaseChips p={p} />
              <div className="flex flex-col items-center">
                {cta}
                {note}
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (!wide) {
    return (
      <section ref={ref} id="reach" aria-labelledby="reach-title" className="section relative bg-night">
        <div className="shell grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-4">
            {copy}
            {summary}
            <Rail p={p} className="mt-8" />
            {cta}
          </div>
          <div className="lg:col-span-8">
            <Picture p={p} />
            {note}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section ref={ref} id="reach" aria-labelledby="reach-title" className="relative h-[300vh] bg-night">
      <div ref={box} className="stage flex items-center overflow-hidden py-6">
        <div className="shell clear-float grid w-full items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div ref={inner} style={fit < 1 ? { scale: fit, transformOrigin: "left center" } : undefined}>
              {copy}
              {summary}
              <Rail p={p} className="mt-7" />
              {cta}
              {note}
            </div>
          </div>
          <div className="lg:col-span-8">
            <Picture p={p} />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------- the picture ------------------------------------- */

/** A curve from Dewas to a place, bowed a little to one side, in the picture's own units. */
function route(to: { x: number; y: number }, i: number, h: number) {
  const x1 = HOME.x;
  const y1 = (HOME.y * h) / 100;
  const x2 = to.x;
  const y2 = (to.y * h) / 100;
  const dx = x2 - x1;
  const dy = y2 - y1;
  const bow = (i % 2 ? 1 : -1) * 0.14;
  const cx = (x1 + x2) / 2 - dy * bow;
  const cy = (y1 + y2) / 2 + dx * bow;
  return `M${x1} ${y1} Q${cx.toFixed(2)} ${cy.toFixed(2)} ${x2} ${y2}`;
}

function Picture({ p, phone = false }: { p: MotionValue<number>; phone?: boolean }) {
  // The picture is taller on a phone, so the places have room; its units are % wide by `h` tall.
  const h = phone ? 88 : 62;
  return (
    <div
      aria-hidden
      className={cn(
        "relative overflow-hidden rounded-2xl border border-white/10 bg-[#0b1030]",
        phone ? "aspect-[100/88] w-full" : "mx-auto aspect-[100/62] w-[min(100%,calc((100svh-var(--header-h)-3rem)*1.6129))]",
      )}
    >
      {/* A field of faint dots that fades out towards the edges: no outline, no borders. */}
      <div className="absolute inset-0 [background-image:radial-gradient(rgba(143,162,255,0.3)_1px,transparent_1.6px)] [background-size:22px_22px]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_46%_52%,transparent_6%,#0b1030_86%)]" />

      <svg viewBox={`0 0 100 ${h}`} preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
        {PLACES.map((pl, i) => (
          <Line key={i} p={p} d={route(pl, i, h)} from={LINE_FROM + i * LINE_STEP} width={phone ? 0.4 : 0.3} color={LIT} />
        ))}
        <Line p={p} d={route(YOURS, 7, h)} from={YOURS_AT} width={phone ? 0.5 : 0.38} color="#ffe36e" />
      </svg>

      {/* A faint ring that's always there, and the three that spread out from Dewas first. */}
      <span
        className="absolute aspect-square w-[22%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#8fa2ff]/25"
        style={{ left: `${HOME.x}%`, top: `${HOME.y}%` }}
      />
      {[0, 1, 2].map((k) => (
        <Ring key={k} p={p} k={k} />
      ))}

      {PLACES.map((pl, i) => (
        <Place key={i} p={p} at={LINE_FROM + i * LINE_STEP + 0.08} x={pl.x} y={pl.y} />
      ))}
      <Yours p={p} />

      <div className="absolute z-10" style={{ left: `${HOME.x}%`, top: `${HOME.y}%` }}>
        <span className="absolute left-0 top-0 aspect-square w-[min(12rem,30vw)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(143,162,255,0.4),transparent)]" />
        <span className="absolute left-0 top-0 size-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow-[0_0_0_5px_rgba(143,162,255,0.35)]" />
        <span className="absolute left-4 top-0 -translate-y-1/2 whitespace-nowrap rounded-md bg-[#0b1030]/85 px-2 py-1">
          <span className="block font-display text-[clamp(0.95rem,2vw,1.3rem)] font-bold leading-none [font-stretch:90%]">{R.home.name}</span>
          <span className="mt-1 block text-[0.68rem] leading-none text-ink-soft sm:text-xs">{R.home.sub}</span>
        </span>
      </div>
    </div>
  );
}

function Line({ p, d, from, width, color }: { p: MotionValue<number>; d: string; from: number; width: number; color: string }) {
  const len = useTransform(p, [from, from + 0.12], [0, 1]);
  return <motion.path d={d} fill="none" stroke={color} strokeOpacity={0.8} strokeWidth={width} strokeLinecap="round" style={{ pathLength: len }} />;
}

/** A ring that spreads out from Dewas and fades, one after another. */
function Ring({ p, k }: { p: MotionValue<number>; k: number }) {
  const a = 0.03 + k * 0.09;
  const scale = useTransform(p, [a, a + 0.21], [0.25, 2.6]);
  const opacity = useTransform(p, [a, a + 0.05, a + 0.21], [0, 0.7, 0]);
  return (
    <motion.span
      style={{ scale, opacity, x: "-50%", y: "-50%", left: `${HOME.x}%`, top: `${HOME.y}%` }}
      className="absolute aspect-square w-[40%] rounded-full border border-[#8fa2ff]"
    />
  );
}

/** An empty place: a hollow dot that fills in once the line reaches it. */
function Place({ p, at, x, y }: { p: MotionValue<number>; at: number; x: number; y: number }) {
  const lit = useTransform(p, [at, at + 0.05], [0, 1]);
  return (
    <span className="absolute size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#8fa2ff]/55 bg-[#0b1030]" style={{ left: `${x}%`, top: `${y}%` }}>
      <motion.span style={{ opacity: lit }} className="absolute -inset-px rounded-full bg-[#8fa2ff]" />
    </span>
  );
}

/** The last place: it pulses once as the line arrives and wears the label "your city?". */
function Yours({ p }: { p: MotionValue<number> }) {
  const lit = useTransform(p, [YOURS_AT + 0.1, YOURS_AT + 0.15], [0, 1]);
  const pulse = useTransform(p, [YOURS_AT + 0.1, YOURS_AT + 0.24], [1, 3]);
  const pulseOp = useTransform(p, [YOURS_AT + 0.1, YOURS_AT + 0.14, YOURS_AT + 0.24], [0, 0.7, 0]);
  const label = useTransform(p, [YOURS_AT + 0.08, YOURS_AT + 0.14], [0, 1]);
  return (
    <div className="absolute z-10" style={{ left: `${YOURS.x}%`, top: `${YOURS.y}%` }}>
      <motion.span style={{ scale: pulse, opacity: pulseOp }} className="absolute left-0 top-0 size-4 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#ffe36e]" />
      <span className="absolute left-0 top-0 size-4 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#ffe36e]/60 bg-[#0b1030]">
        <motion.span style={{ opacity: lit }} className="absolute -inset-px rounded-full bg-[#ffe36e]" />
      </span>
      <motion.span style={{ opacity: label }} className="hand absolute bottom-3 left-0 -translate-x-1/2 -rotate-3 whitespace-nowrap text-[1.2rem] text-[#ffe36e] sm:text-[1.45rem]">
        {R.yours}
      </motion.span>
    </div>
  );
}

/* ------------------------------- the three beats ------------------------------- */

/** Side rail (laptops, and the still layout): the three beats, lighting up in turn. */
function Rail({ p, className }: { p: MotionValue<number>; className?: string }) {
  return (
    <ol aria-label="From Dewas outwards" className={cn("flex flex-col gap-4", className)}>
      {R.beats.map((b, i) => (
        <RailItem key={b.name} p={p} i={i} name={b.name} line={b.line} />
      ))}
    </ol>
  );
}

function RailItem({ p, i, name, line }: { p: MotionValue<number>; i: number; name: string; line: string }) {
  const [from, to] = PHASES[i];
  // Beats still ahead stay readable; the one in play is at full strength with its bar filling.
  const op = useTransform(p, i === 0 ? [0, 0.04] : [from - 0.03, from], i === 0 ? [1, 1] : [0.7, 1]);
  const fill = useTransform(p, [from, to], [0, 1]);
  return (
    <motion.li style={{ opacity: op }} className="flex gap-4">
      <span aria-hidden className="relative mt-1 w-0.5 shrink-0 self-stretch overflow-hidden rounded-full bg-white/15">
        <motion.span style={{ scaleY: fill }} className="absolute inset-0 origin-top bg-[#ffe36e]" />
      </span>
      <div>
        <p className="font-display text-[1.15rem] font-bold [font-stretch:90%]">
          <span aria-hidden className="mr-2 text-[#ffe36e]">
            {String(i + 1).padStart(2, "0")}
          </span>
          {name}
        </p>
        <p className="mt-0.5 text-[0.95rem] leading-snug text-ink-soft">{line}</p>
      </div>
    </motion.li>
  );
}

/** Phones: the three beats as chips under the picture, with the current one's line beneath. */
function PhaseChips({ p }: { p: MotionValue<number> }) {
  return (
    <div>
      <ol aria-label="From Dewas outwards" className="grid grid-cols-3 gap-2">
        {R.beats.map((b, i) => (
          <Chip key={b.name} p={p} i={i} name={b.name} />
        ))}
      </ol>
      <div aria-hidden className="relative mt-2.5 grid">
        {R.beats.map((b, i) => (
          <PhaseLine key={b.name} p={p} i={i} line={b.line} />
        ))}
      </div>
    </div>
  );
}

function Chip({ p, i, name }: { p: MotionValue<number>; i: number; name: string }) {
  const [from, to] = PHASES[i];
  const op = useTransform(p, i === 0 ? [0, 0.04] : [from - 0.03, from], i === 0 ? [1, 1] : [0.7, 1]);
  const fill = useTransform(p, [from, to], [0, 1]);
  return (
    <motion.li style={{ opacity: op }} className="text-center">
      <span className="block text-[0.92rem] font-semibold">{name}</span>
      <span aria-hidden className="relative mt-1 block h-0.5 overflow-hidden rounded-full bg-white/15">
        <motion.span style={{ scaleX: fill }} className="absolute inset-0 origin-left bg-[#ffe36e]" />
      </span>
    </motion.li>
  );
}

function PhaseLine({ p, i, line }: { p: MotionValue<number>; i: number; line: string }) {
  const op = useTransform(
    p,
    i === 0 ? [0, 0.27, 0.3] : i === 1 ? [0.27, 0.3, 0.69, 0.72] : [0.69, 0.72, 1],
    i === 0 ? [1, 1, 0] : i === 1 ? [0, 1, 1, 0] : [0, 1, 1],
  );
  return (
    <motion.p style={{ opacity: op }} className="text-center text-[0.95rem] leading-snug text-ink-soft [grid-area:1/1]">
      {line}
    </motion.p>
  );
}
