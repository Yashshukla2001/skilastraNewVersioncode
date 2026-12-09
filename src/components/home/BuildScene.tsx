"use client";

import { useRef } from "react";
import { motion, useMotionValue, useScroll, useTransform, type MotionValue } from "motion/react";
import { buildScene as B, type CodeKind } from "@/content/build-scene";
import { useFit } from "@/lib/use-fit";
import { useImmersive } from "@/lib/immersive";
import { useSceneMode, type SceneMode } from "@/lib/scene-mode";
import { cn } from "@/lib/cn";

/* ---------------------------------------------------------------------------------------
   Layout of the code: every character gets a position in one running count, so the typing,
   the highlighted line and the moment each part of the app fills in all come from the same
   number.
------------------------------------------------------------------------------------------ */
const KIND_COLOR: Record<CodeKind, string> = { kw: "#c9aaff", fn: "#8fd0ff", str: "#8ee3b0", tag: "#a6bcff", cm: "#8c97c4", txt: "#dfe4fa" };

type Tok = { t: string; kind: CodeKind; start: number; last: boolean };
type Line = { toks: Tok[]; start: number; end: number };

const { lines: LINES, total: TOTAL } = (() => {
  let i = 0;
  const lines: Line[] = B.code.map((row) => {
    const start = i;
    const toks = row.map(([t, kind], k) => {
      const tok: Tok = { t, kind, start: i, last: k === row.length - 1 };
      i += t.length;
      return tok;
    });
    const line = { toks, start, end: i };
    i += 1; // the line break
    return line;
  });
  return { lines, total: i - 1 };
})();

/** Characters typed by the end of "Theory" (the plan in plain words). */
const PLAN = LINES[B.commentLines].start;

/* Scroll timeline (0 to 1). The plan types during Theory, the code during Practice, and the app
   is ticked off and run during Project. */
const PLAN_FROM = 0.07;
const PLAN_TO = 0.24;
const CODE_FROM = 0.29;
const CODE_TO = 0.72;
const PHASES = [
  [0, 0.27],
  [0.27, 0.74],
  [0.74, 1],
] as const;

/** The scroll position at which character `c` has been typed. */
const pAt = (c: number) => (c <= PLAN ? PLAN_FROM + (c / PLAN) * (PLAN_TO - PLAN_FROM) : CODE_FROM + ((c - PLAN) / (TOTAL - PLAN)) * (CODE_TO - CODE_FROM));
/** …and when a whole line has been typed. */
const lineDone = (i: number) => pAt(LINES[i].end + 1);
const lineAt = (c: number) => LINES.reduce((k, l, i) => (c >= l.start ? i : k), 0);

const CARD_AT = lineDone(B.marks.card);
const ROWS_AT = lineDone(B.marks.rows);
const ADD_AT = lineDone(B.marks.add);
const TICKS = [0.77, 0.82, 0.87];

/** Phone code window: how many lines show, and the type size (px) its scrolling is worked out from. */
const PHONE_LINES = 7;
const PHONE_FS = 11.5;
const LH = 1.65;

/**
 * "From a blank screen to an app that runs": a small project goes through theory, practice
 * and project as you scroll. On a laptop it pins, the plan and then the code type themselves
 * out on the left while the app takes shape beside them: dashed wireframe first, each part
 * filling in as the line that makes it is typed, then the tasks tick off and the app runs. On
 * a phone held upright the heading comes first and the same thing plays in a pinned stack
 * (the code scrolls as it types). Reduced motion, phones held sideways and very short screens
 * get the finished state, still. Content: src/content/build-scene.ts. It's an illustration and
 * is labelled as one; it carries no numbers.
 */
export function BuildScene() {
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
  // The last few percent of the pin hold the finished app still.
  const live = useTransform(raw, [0, 0.93], [0, 1]);
  const still = useMotionValue(1);
  const p = mode === "static" ? still : live;
  useImmersive(pinBox, phone);
  // A short screen draws the block a little smaller rather than cutting it.
  const fit = useFit(box, inner, wide || phone, phone ? 0.6 : 0.72);

  const copy = (
    <div>
      <p className="hand -rotate-1 text-[1.6rem] text-[#ffe36e]">{B.note}</p>
      <h2 id="build-title" className={cn("mt-1", wide ? "t-h2" : "t-display")}>
        {B.title}
      </h2>
      <p className={cn("mt-5 text-ink-soft", wide ? "text-[1.02rem] leading-relaxed" : "t-lead")}>{B.intro}</p>
    </div>
  );
  const note = <p className="mt-4 text-sm text-muted">{B.figure}</p>;
  const summary = <p className="sr-only">{B.summary}</p>;

  if (phone) {
    return (
      <section ref={ref} id="build" aria-labelledby="build-title" className="relative bg-night pt-[calc(var(--section-y)*0.8)]">
        <div className="shell">
          {copy}
          {summary}
        </div>
        <div ref={pinBox} className="relative mt-8 h-[300vh]">
          <div ref={box} className="stage flex flex-col justify-center overflow-hidden px-[var(--gutter)] py-3">
            <div ref={inner} style={fit < 1 ? { scale: fit } : undefined} className="flex flex-col gap-3">
              <Visual p={p} phone />
              <PhaseChips p={p} />
              <p className="text-center text-xs text-muted">{B.figure}</p>
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (!wide) {
    return (
      <section ref={ref} id="build" aria-labelledby="build-title" className="section relative bg-night">
        <div className="shell grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-4">
            {copy}
            {summary}
            <Rail p={p} className="mt-8" />
          </div>
          <div className="lg:col-span-8">
            <Visual p={p} />
            {note}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section ref={ref} id="build" aria-labelledby="build-title" className="relative h-[340vh] bg-night">
      <div ref={box} className="stage flex items-center overflow-hidden py-6">
        <div className="shell clear-float grid w-full items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div ref={inner} style={fit < 1 ? { scale: fit, transformOrigin: "left center" } : undefined}>
              {copy}
              {summary}
              <Rail p={p} className="mt-7" />
              {note}
            </div>
          </div>
          <div className="lg:col-span-8">
            <Visual p={p} tall />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ----------------------------------- the two windows ----------------------------------- */

function Visual({ p, phone = false, tall = false }: { p: MotionValue<number>; phone?: boolean; tall?: boolean }) {
  const n = useTransform(p, [PLAN_FROM, PLAN_TO, CODE_FROM, CODE_TO], [0, PLAN, PLAN, TOTAL]);
  return (
    <div aria-hidden className={cn("grid gap-3 sm:gap-4", phone ? "grid-cols-1" : "sm:grid-cols-[1.25fr_1fr]", tall && "h-[min(26rem,calc(100svh-var(--header-h)-3rem))]")}>
      <Editor n={n} phone={phone} />
      <Preview p={p} phone={phone} />
    </div>
  );
}

function Dots() {
  return (
    <span className="flex gap-1.5">
      {[0, 1, 2].map((i) => (
        <span key={i} className="size-2 rounded-full bg-white/20" />
      ))}
    </span>
  );
}

function Editor({ n, phone }: { n: MotionValue<number>; phone: boolean }) {
  // On a phone only a few lines fit, so the code scrolls up as it's typed.
  const y = useTransform(n, (c) => (phone ? -Math.max(0, lineAt(c) - (PHONE_LINES - 1)) * LH * PHONE_FS : 0));
  return (
    <div className="flex min-h-0 flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0b1030]">
      <div className="flex items-center gap-2 border-b border-white/10 px-3 py-2">
        <Dots />
        <span className="ml-2 rounded-md bg-white/[0.07] px-2 py-0.5 text-xs text-ink-soft">{B.file}</span>
      </div>
      <div className={cn("relative min-h-0 overflow-hidden px-3 py-3", phone ? "flex-none" : "flex-1")} style={phone ? { height: PHONE_LINES * LH * PHONE_FS + 24 } : undefined}>
        <motion.div style={{ y, fontSize: phone ? PHONE_FS : undefined }} className="font-mono text-[12px] sm:text-[12.5px]">
          {LINES.map((l, i) => (
            <CodeLine key={i} line={l} no={i + 1} n={n} />
          ))}
        </motion.div>
      </div>
    </div>
  );
}

function CodeLine({ line, no, n }: { line: Line; no: number; n: MotionValue<number> }) {
  // The line being typed is lightly highlighted.
  const on = useTransform(n, (c) => (c >= line.start && c <= line.end + 0.999 && c < TOTAL ? 1 : 0));
  return (
    <div className="relative flex h-[1.65em] items-center whitespace-pre">
      <motion.span style={{ opacity: on }} className="absolute -inset-x-3 inset-y-0 bg-white/[0.06]" />
      <span className="relative w-7 shrink-0 select-none pr-3 text-right text-[#8a94bd]">{no}</span>
      {line.toks.map((t) => (
        <Token key={t.start} n={n} tok={t} />
      ))}
    </div>
  );
}

function Token({ n, tok }: { n: MotionValue<number>; tok: Tok }) {
  const len = tok.t.length;
  // The text typed so far, plus a caret while the typing is inside this token. Motion writes the
  // string straight into the page, so typing never re-renders React.
  const text = useTransform(n, (c) => {
    const at = Math.floor(c);
    const k = Math.max(0, Math.min(len, at - tok.start));
    const caret = c > 0 && c < TOTAL && at >= tok.start && at < tok.start + len + (tok.last ? 1 : 0);
    return tok.t.slice(0, k) + (caret ? "|" : "");
  });
  return (
    <motion.span style={{ color: KIND_COLOR[tok.kind] }} className="relative">
      {text}
    </motion.span>
  );
}

/* ------------------------------------- the app ------------------------------------- */

/** A piece of the app: first a dashed wireframe, then the real thing fades in over it. */
function Part({ p, draw, fill, className, children }: { p: MotionValue<number>; draw: number; fill: number; className?: string; children: React.ReactNode }) {
  const wire = useTransform(p, [draw, draw + 0.03, fill, fill + 0.05], [0, 1, 1, 0]);
  const solid = useTransform(p, [fill, fill + 0.05], [0, 1]);
  const lift = useTransform(p, [fill, fill + 0.05], [8, 0]);
  return (
    <div className={cn("relative", className)}>
      <motion.span style={{ opacity: wire }} className="absolute inset-0 rounded-lg border border-dashed border-[#8fa2ff]/60" />
      <motion.div style={{ opacity: solid, y: lift }}>{children}</motion.div>
    </div>
  );
}

function Task({ p, label, tickAt }: { p: MotionValue<number>; label: string; tickAt?: number }) {
  const t = tickAt ?? 2;
  const tick = useTransform(p, [t, t + 0.035], [0, 1]);
  const strike = useTransform(p, [t, t + 0.05], [0, 1]);
  return (
    <div className="flex items-center gap-3 rounded-lg bg-white/[0.06] px-3 py-2 text-[0.9rem] text-chalk sm:py-2.5">
      <span className="relative grid size-[18px] shrink-0 place-items-center rounded-[5px] border border-white/40">
        <motion.span style={{ opacity: tick, scale: tick }} className="absolute -inset-px grid place-items-center rounded-[5px] bg-[#7fe0a6]">
          <svg viewBox="0 0 12 12" className="size-3" fill="none" stroke="#0b2a17" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="m2.5 6.2 2.4 2.4 4.6-5" />
          </svg>
        </motion.span>
      </span>
      <span className="relative">
        {label}
        <motion.i style={{ scaleX: strike }} className="absolute inset-x-0 top-1/2 h-px origin-left bg-white/60" />
      </span>
    </div>
  );
}

function Preview({ p, phone }: { p: MotionValue<number>; phone: boolean }) {
  const chromeOp = useTransform(p, [0.02, 0.06], [0, 1]);
  const frameWire = useTransform(p, [0.07, 0.1, CARD_AT, CARD_AT + 0.05], [0, 1, 1, 0]);
  const frameFill = useTransform(p, [CARD_AT, CARD_AT + 0.05], [0, 1]);
  const ring = useTransform(p, [0.8, 0.88], [0, 1]);
  const live = useTransform(p, [0.78, 0.82], [0, 1]);
  const press = useTransform(p, [0.88, 0.9, 0.92], [1, 0.96, 1]);
  const addedOp = useTransform(p, [0.91, 0.95], [0, 1]);
  const addedY = useTransform(p, [0.91, 0.95], [10, 0]);
  return (
    <div className="flex min-h-0 flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0b1030]">
      <div className="flex items-center gap-2 border-b border-white/10 px-3 py-2">
        <Dots />
        <span className="ml-2 rounded-md bg-white/[0.07] px-2 py-0.5 text-xs text-ink-soft">{B.app.url}</span>
        <motion.span style={{ opacity: live }} className="ml-auto flex items-center gap-1.5 text-xs font-semibold text-[#7fe0a6]">
          <span className="size-1.5 rounded-full bg-[#7fe0a6]" />
          {B.app.live}
        </motion.span>
      </div>
      <motion.div style={{ opacity: chromeOp }} className={cn("flex flex-1 items-center", phone ? "p-3" : "p-4")}>
        <div className="relative w-full rounded-xl p-3">
          <motion.span style={{ opacity: frameWire }} className="absolute inset-0 rounded-xl border border-dashed border-[#8fa2ff]/60" />
          <motion.span style={{ opacity: frameFill }} className="absolute inset-0 rounded-xl border border-white/10 bg-[#141d4a]" />
          <motion.span
            style={{ opacity: ring }}
            className="absolute -inset-px rounded-xl shadow-[0_0_0_1.5px_rgba(143,162,255,0.8),0_0_46px_-8px_rgba(91,140,255,0.7)]"
          />
          <div className={cn("relative flex flex-col", phone ? "gap-1.5" : "gap-2")}>
            <Part p={p} draw={0.1} fill={CARD_AT}>
              <div className="flex items-center justify-between px-1 pb-1 pt-0.5">
                <span className="font-display text-[1.05rem] font-bold [font-stretch:90%]">{B.app.title}</span>
                <span className="rounded-full border border-white/20 px-2 py-0.5 text-xs text-ink-soft">{B.app.chip}</span>
              </div>
            </Part>
            {B.tasks.map((label, i) => (
              <Part key={label} p={p} draw={0.13 + i * 0.03} fill={ROWS_AT + i * 0.018}>
                <Task p={p} label={label} tickAt={TICKS[i]} />
              </Part>
            ))}
            <motion.div style={{ opacity: addedOp, y: addedY }}>
              <Task p={p} label={B.added} />
            </motion.div>
            <Part p={p} draw={0.22} fill={ADD_AT}>
              <motion.div style={{ scale: press }} className="rounded-lg border border-[#8fa2ff]/50 bg-[#3157ff]/25 py-2 text-center text-sm font-semibold text-[#d3dcff]">
                + {B.app.add}
              </motion.div>
            </Part>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

/* ------------------------------- the three beats ------------------------------- */

/** Side rail (laptops, and the still layout): theory, practice, project, lighting up in turn. */
function Rail({ p, className }: { p: MotionValue<number>; className?: string }) {
  return (
    <ol aria-label="The three beats of a module" className={cn("flex flex-col gap-4", className)}>
      {B.phases.map((ph, i) => (
        <RailItem key={ph.name} p={p} i={i} name={ph.name} line={ph.line} />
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
      <ol aria-label="The three beats of a module" className="grid grid-cols-3 gap-2">
        {B.phases.map((ph, i) => (
          <Chip key={ph.name} p={p} i={i} name={ph.name} />
        ))}
      </ol>
      <div aria-hidden className="relative mt-2.5 grid">
        {B.phases.map((ph, i) => (
          <PhaseLine key={ph.name} p={p} i={i} line={ph.line} />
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
    i === 0 ? [0, 0.26, 0.29] : i === 1 ? [0.26, 0.29, 0.72, 0.75] : [0.72, 0.75, 1],
    i === 0 ? [1, 1, 0] : i === 1 ? [0, 1, 1, 0] : [0, 1, 1],
  );
  return (
    <motion.p style={{ opacity: op }} className="text-center text-[0.95rem] leading-snug text-ink-soft [grid-area:1/1]">
      {line}
    </motion.p>
  );
}
