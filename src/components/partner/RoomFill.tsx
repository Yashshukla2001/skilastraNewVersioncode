"use client";

import { createContext, useContext, useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll, useSpring, useMotionValue, useTransform, type MotionValue } from "motion/react";
import { TechSky } from "@/components/partner/Tech";
import { partner } from "@/content/partner";
import { site } from "@/content/site";
import { usePartnerCity } from "@/lib/partner-city";
import { useFit } from "@/lib/use-fit";
import { useMedia } from "@/lib/use-media";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { useImmersive } from "@/lib/immersive";
import { useSceneMode, type SceneMode } from "@/lib/scene-mode";
import { cn } from "@/lib/cn";

const STEPS = partner.room;
const N = STEPS.length;
const at = (k: number) => 0.04 + k * 0.115;
const pad = (n: number) => String(n).padStart(2, "0");
/** Steps 0..YOU_STEPS are the partner's (the space, then furniture and systems). */
const YOU_STEPS = 1;

/**
 * "From an empty room to a working centre", drawn as a blueprint: each part of the centre is
 * first sketched in cyan line, then fills in with colour and comes alive (dust in the light,
 * builders at their systems, the mentor at the board, bunting in the breeze, enquiries
 * arriving on the wall screen). The partner's part is the space, the furniture and the
 * systems; everything after that is Skilastra's. Desktop pins and builds it as you scroll;
 * on a phone held upright the room pins above the current step and builds the same way.
 * Reduced motion sees the finished room.
 */
export function RoomFill() {
  const mode = useSceneMode();
  return <RoomScene key={mode} mode={mode} />;
}

function RoomScene({ mode }: { mode: SceneMode }) {
  const ref = useRef<HTMLElement>(null);
  const pinBox = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const fine = useMedia("(hover: hover) and (pointer: fine)");
  const animate = mode === "wide";
  const phone = mode === "phone";
  // Whether the room builds itself with the scroll (either pinned version).
  const moving = animate || phone;
  useImmersive(pinBox, phone);
  // On a short laptop screen the step list is drawn a little smaller so the longest note fits.
  const box = useRef<HTMLDivElement>(null);
  const side = useRef<HTMLDivElement>(null);
  const fit = useFit(box, side, animate);
  const city = usePartnerCity();
  const { scrollYProgress: p } = useScroll({ target: phone ? pinBox : ref, offset: ["start start", "end end"] });
  const [active, setActive] = useState(0);
  useMotionValueEvent(p, "change", (v) => {
    let k = 0;
    for (let i = 0; i < N; i++) if (v >= at(i) - 0.02) k = i;
    setActive(k);
  });

  // Gentle tilt towards the mouse.
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotY = useSpring(useTransform(mx, (v) => v * 5), { stiffness: 60, damping: 18 });
  const rotX = useSpring(useTransform(my, (v) => v * -4), { stiffness: 60, damping: 18 });
  const zoom = useTransform(p, [0, 0.14], [1.06, 1]);
  const bar = useTransform(p, [0.02, at(N - 1) + 0.06], [0, 1]);
  const live = !moving || active === N - 1;
  const where = city || "your city";

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!fine || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onLeave = () => {
    mx.set(0);
    my.set(0);
  };

  const list = (
    <ol className={cn("mt-8 grid gap-1", !animate && "sm:grid-cols-2 sm:gap-x-6", animate && "short:mt-5")}>
      {STEPS.map((s, i) => {
        const done = !animate || i <= active;
        const now = animate && i === active;
        return (
          <li
            key={s.label}
            aria-current={now ? "step" : undefined}
            className={cn(
              "relative flex items-center gap-3 rounded-xl px-3 py-2 transition-[background-color,box-shadow] duration-500 short:py-1.5",
              now && "bg-white/[0.05] shadow-[inset_0_0_0_1px_rgba(246,227,161,0.14)]",
            )}
          >
            <span aria-hidden className={cn("absolute inset-y-2 left-0 w-[2px] rounded-full bg-gradient-to-b from-[#38d6ff] to-[#5b8cff] transition-opacity duration-500", now ? "opacity-100" : "opacity-0")} />
            <span aria-hidden className={cn("w-8 shrink-0 font-display text-sm font-bold tabular-nums leading-none transition-colors duration-500", done ? "text-[#7f9cff]" : "text-white/25")}>
              {pad(i + 1)}
            </span>
            <span className={cn("flex-1 font-display text-lg font-bold leading-tight transition-colors duration-500 [font-stretch:90%]", done ? "text-chalk" : "text-white/40")}>{s.label}</span>
            <span
              className={cn(
                "rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider",
                i <= YOU_STEPS ? "border border-white/40 text-chalk" : "border border-[#5b8cff]/50 bg-[#3157ff]/15 text-[#9db7ff]",
              )}
            >
              {i <= YOU_STEPS ? "You" : "Us"}
            </span>
          </li>
        );
      })}
    </ol>
  );

  const head = (
    <div>
      <h2 id="room-title" className="t-h2">
        Plan the centre before opening the doors.
      </h2>
    </div>
  );

  const frame = (
    <motion.div style={animate && fine ? { rotateX: rotX, rotateY: rotY } : undefined} className="tx-glass tx-edge relative rounded-[1.6rem] p-2.5 sm:p-3.5">
      <div className="relative overflow-hidden rounded-[1.1rem] border border-white/[0.08] bg-[#0a1130]">
        <motion.div style={moving ? { scale: zoom, willChange: "transform" } : undefined}>
          <Room p={moving ? p : null} city={city} still={reduce} />
        </motion.div>
        {/* drafting rulers */}
        <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-2.5 bg-[repeating-linear-gradient(90deg,rgba(246,227,161,0.45)_0_1px,transparent_1px_12px)] opacity-60 [mask-image:linear-gradient(to_bottom,#000,transparent)]" />
        <div aria-hidden className="pointer-events-none absolute inset-y-0 left-0 w-2.5 bg-[repeating-linear-gradient(180deg,rgba(246,227,161,0.45)_0_1px,transparent_1px_12px)] opacity-60 [mask-image:linear-gradient(to_right,#000,transparent)]" />
      </div>
      <div className="mt-3 flex items-center gap-4 px-2">
        {moving ? (
          <div aria-hidden className="h-px flex-1 overflow-hidden rounded-full bg-white/10">
            <motion.div style={{ scaleX: bar }} className="h-full origin-left bg-gradient-to-r from-[#3157ff] via-[#5b8cff] to-[#38d6ff]" />
          </div>
        ) : null}
        {/* LIVE once the centre is complete */}
        <div
          aria-hidden
          className={cn(
            "flex min-w-0 items-center gap-2 rounded-2xl border border-white/15 bg-[#05070f]/75 px-3 py-1 font-display text-sm font-bold text-chalk transition-[opacity,transform] duration-700",
            live ? "translate-y-0 opacity-100" : "translate-y-1 opacity-0",
          )}
        >
          <span className="relative flex size-2 shrink-0">
            <span className="absolute inset-0 animate-ping rounded-full bg-[#34d399] opacity-70" />
            <span className="relative size-2 rounded-full bg-[#34d399]" />
          </span>
          <span className="min-w-0 break-words leading-tight">
            Live <span className="font-semibold text-[#9db7ff]">· {site.name} {where}</span>
          </span>
        </div>
      </div>
    </motion.div>
  );

  if (phone) {
    const s = STEPS[active];
    return (
      <section ref={ref} aria-labelledby="room-title" data-deck="The room" className="relative bg-[#060912] pt-20">
        <div className="shell relative">{head}</div>
        <ol className="sr-only">
          {STEPS.map((st, i) => (
            <li key={st.label}>
              {st.label} ({i <= YOU_STEPS ? "you" : "us"}): {st.note}
            </li>
          ))}
        </ol>
        <div ref={pinBox} className="relative h-[330vh]">
          <div className="stage isolate flex flex-col justify-center gap-6 overflow-hidden px-[var(--gutter)] py-5">
            <TechSky runs={false} className="tx-fade-y" />
            <div className="relative">{frame}</div>
            <div aria-hidden className="relative">
              <div className="flex items-center gap-3">
                <span className="font-display text-sm font-bold tabular-nums text-[#7f9cff]">
                  {pad(active + 1)} / {pad(N)}
                </span>
                <span className="flex-1 font-display text-xl font-bold leading-tight [font-stretch:90%]">{s.label}</span>
                <span
                  className={cn(
                    "rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider",
                    active <= YOU_STEPS ? "border border-white/40 text-chalk" : "border border-[#5b8cff]/50 bg-[#3157ff]/15 text-[#9db7ff]",
                  )}
                >
                  {active <= YOU_STEPS ? "You" : "Us"}
                </span>
              </div>
              <p className="mt-3 min-h-[3rem] border-l border-[#38d6ff]/50 pl-3 text-[1rem] leading-snug text-chalk/80">{s.note}</p>
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (!animate) {
    return (
      <section ref={ref} aria-labelledby="room-title" data-deck="The room" className="section relative isolate overflow-hidden bg-[#060912]">
        <TechSky runs={false} className="tx-fade-y" />
        <div className="shell relative">
          {head}
          <div className="mt-8">{frame}</div>
          {list}
        </div>
      </section>
    );
  }

  return (
    <section ref={ref} aria-labelledby="room-title" data-deck="The room" className="relative h-[400vh] bg-[#060912]">
      <div ref={box} onPointerMove={onMove} onPointerLeave={onLeave} className="stage isolate flex items-center overflow-hidden py-6">
        <TechSky runs={false} className="tx-fade-y" />
        <div className="shell clear-float relative grid w-full items-center gap-10 lg:grid-cols-12">
          <div ref={side} className="lg:col-span-4" style={fit < 1 ? { scale: fit, transformOrigin: "0% 50%" } : undefined}>
            {head}
            {list}
            <p aria-live="polite" className="mt-5 min-h-[3rem] border-l border-[#38d6ff]/50 pl-3 text-[1.05rem] leading-snug text-chalk/80">
              {STEPS[active].note}
            </p>
          </div>
          <div className="lg:col-span-8 [perspective:1600px]">{frame}</div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Ink: every shape renders twice, as line art and as the coloured fill ---------- */

const LINE = "#7cc8ff";
const Ink = createContext<{ line: boolean; draw?: MotionValue<number> }>({ line: false });

const SHAPES = { rect: motion.rect, circle: motion.circle, ellipse: motion.ellipse, path: motion.path, line: motion.line, polygon: motion.polygon };
type ShapeProps = { t: keyof typeof SHAPES; noline?: boolean; children?: React.ReactNode } & Omit<React.SVGAttributes<SVGElement>, "style"> & { style?: React.CSSProperties };

/** A shape that draws itself as a line (line pass) or shows its colours (fill pass). */
function S({ t, noline, children, style, ...rest }: ShapeProps) {
  const { line, draw } = useContext(Ink);
  const M = SHAPES[t] as unknown as React.ComponentType<Record<string, unknown>>;
  if (!line) {
    return (
      <M {...rest} style={style}>
        {children}
      </M>
    );
  }
  if (noline) return null;
  const op = rest.opacity !== undefined ? Math.max(Number(rest.opacity), 0.55) : undefined;
  return <M {...rest} opacity={op} fill="none" stroke={LINE} strokeWidth={1.7} filter={undefined} style={draw ? { ...style, pathLength: draw } : style} />;
}

/** Text appears in the fill pass only. */
function Tx(props: React.SVGProps<SVGTextElement>) {
  const { line } = useContext(Ink);
  return line ? null : <text {...props} />;
}

/** Blueprint annotation: line pass only. */
function Note({ children }: { children: React.ReactNode }) {
  const { line } = useContext(Ink);
  return line ? <>{children}</> : null;
}

/**
 * One part of the room. Its outline draws in at its step, then the colours drop into the
 * outline, and the outline settles to a faint edge. Static when p is null.
 */
function Layer({ p, k, fillAt, children, drop = 14, rest = 0.3 }: { p: MotionValue<number> | null; k: number; fillAt?: number; children: React.ReactNode; drop?: number; rest?: number }) {
  const s = at(k);
  const f = fillAt ?? s + 0.035;
  const fallback = useTransform(() => 1);
  const src = p ?? fallback;
  const draw = useTransform(src, [s - 0.025, s + 0.035], [0, 1]);
  const lineOp = useTransform(src, [s - 0.03, s - 0.02, f + 0.02, f + 0.06], [0, 1, 1, rest]);
  const fillOp = useTransform(src, [f, f + 0.04], [0, 1]);
  const y = useTransform(src, [f, f + 0.05], [-drop, 0]);
  if (!p) {
    return (
      <>
        <Ink.Provider value={{ line: false }}>{children}</Ink.Provider>
        <g opacity={rest}>
          <Ink.Provider value={{ line: true }}>{children}</Ink.Provider>
        </g>
      </>
    );
  }
  return (
    <>
      <motion.g style={{ opacity: fillOp, y }}>
        <Ink.Provider value={{ line: false }}>{children}</Ink.Provider>
      </motion.g>
      <motion.g style={{ opacity: lineOp }}>
        <Ink.Provider value={{ line: true, draw }}>{children}</Ink.Provider>
      </motion.g>
    </>
  );
}

const SKIN = ["#e9b98f", "#c98f63", "#f1c7a0", "#a8724c", "#d9a678", "#b57d55"];
const SHIRTS = ["#ff8fb3", "#ffe36e", "#a9c1ff", "#7ee0b5", "#f59e6b", "#c4a7ff"];
const SEATS = [240, 360, 540, 660, 840, 960];
const LAMPS = [300, 600, 900];
const DUST = LAMPS.flatMap((x, j) => [0, 1, 2, 3].map((i) => ({ x: x - 26 + ((i * 37 + j * 13) % 52), y: 90 + ((i * 71 + j * 29) % 200), d: (i * 1.7 + j * 0.9) % 7 })));
const note = { fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 13, letterSpacing: 3 } as const;

function Room({ p, city, still = false }: { p: MotionValue<number> | null; city: string; still?: boolean }) {
  const vp = { x: 600, y: 380 };
  const floorLines = [-600, -300, 0, 300, 600, 900, 1200, 1500, 1800].map((b) => ({ x1: vp.x + (b - vp.x) * ((500 - vp.y) / (700 - vp.y)), x2: b }));
  const label = city || "your city";
  const lit = at(0) + 0.07; // the space takes its colours once its outline is drawn

  return (
    <svg viewBox="0 0 1200 700" role="img" aria-label={`Illustration: an empty room becoming a ${site.name} centre${city ? ` in ${city}` : ""}`} className="block h-auto w-full">
      <defs>
        <pattern id="bp-grid" width="40" height="40" patternUnits="userSpaceOnUse">
          <path d="M40 0H0V40" fill="none" stroke="#4f6dff" strokeOpacity=".22" strokeWidth="1" />
        </pattern>
        <pattern id="bp-grid-lg" width="200" height="200" patternUnits="userSpaceOnUse">
          <rect width="200" height="200" fill="url(#bp-grid)" />
          <path d="M200 0H0V200" fill="none" stroke="#7d95ff" strokeOpacity=".3" strokeWidth="1.5" />
        </pattern>
        <linearGradient id="rf-wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1f2858" />
          <stop offset="1" stopColor="#151c44" />
        </linearGradient>
        <linearGradient id="rf-brand" x1="0" x2="1">
          <stop stopColor="#2f6bff" />
          <stop offset=".5" stopColor="#7b3dff" />
          <stop offset="1" stopColor="#d23cff" />
        </linearGradient>
        <linearGradient id="rf-edge" x1="0" x2="1">
          <stop stopColor="#3157ff" />
          <stop offset=".5" stopColor="#38d6ff" />
          <stop offset="1" stopColor="#7b3dff" />
        </linearGradient>
        <linearGradient id="rf-reel" x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#dd2a7b" />
          <stop offset="1" stopColor="#8134af" />
        </linearGradient>
        <radialGradient id="rf-glow">
          <stop stopColor="#ffd27a" stopOpacity=".55" />
          <stop offset="1" stopColor="#ffd27a" stopOpacity="0" />
        </radialGradient>
        <clipPath id="rf-tv">
          <rect x="706" y="186" width="188" height="112" rx="4" />
        </clipPath>
        <filter id="rf-neon" x="-20%" y="-50%" width="140%" height="200%">
          <feGaussianBlur stdDeviation="4" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* the blueprint sheet */}
      <rect width="1200" height="700" fill="#0a1130" />
      <rect width="1200" height="700" fill="url(#bp-grid-lg)" />

      {/* 0 · the empty room: drawn first, coloured when the lights come on */}
      <Layer p={p} k={0} fillAt={lit} drop={0} rest={0.22}>
        <S t="rect" width="1200" height="500" fill="url(#rf-wall)" noline />
        <S t="polygon" points="0,500 1200,500 1200,700 0,700" fill="#10163a" noline />
        {floorLines.map((l) => (
          <S t="line" key={l.x2} x1={l.x1} y1="500" x2={l.x2} y2="700" stroke="#1d2550" strokeWidth="2" />
        ))}
        {[540, 590, 650].map((y) => (
          <S t="line" key={y} x1="0" y1={y} x2="1200" y2={y} stroke="#1a2148" strokeWidth="2" />
        ))}
        <S t="rect" y="492" width="1200" height="8" fill="#252e60" />
        <S t="rect" x="40" y="250" width="100" height="250" rx="4" fill="#1a2149" stroke="#2d376b" strokeWidth="4" />
        <S t="circle" cx="122" cy="380" r="5" fill="#8a8fa3" />
        <S t="rect" x="930" y="110" width="200" height="190" rx="6" fill="#0a0f2a" stroke="#2d376b" strokeWidth="6" />
        <S t="line" x1="1030" y1="110" x2="1030" y2="300" stroke="#2d376b" strokeWidth="5" />
        <S t="circle" cx="1090" cy="150" r="14" fill="#f3f1e8" opacity=".8" />
        {[
          [960, 140],
          [1000, 210],
          [970, 260],
          [1060, 240],
          [1110, 200],
        ].map(([x, y]) => (
          <S t="circle" key={`${x}-${y}`} cx={x} cy={y} r="2" fill="#fff" opacity=".7" noline />
        ))}
        <Note>
          {/* dimension line across the floor */}
          <path d="M24 684 H1176 M24 676 V692 M1176 676 V692" fill="none" stroke={LINE} strokeWidth="1.4" />
          <rect x="520" y="674" width="160" height="20" fill="#0a1130" />
          <text x="600" y="689" textAnchor="middle" fill={LINE} style={note}>
            YOUR SPACE
          </text>
          <text x="40" y="238" fill={LINE} style={note}>
            ENTRY
          </text>
          <text x="930" y="98" fill={LINE} style={note}>
            WINDOW
          </text>
        </Note>
      </Layer>

      {/* 2 · brand, sign and lights */}
      <Layer p={p} k={2} drop={10}>
        <S t="rect" y="470" width="1200" height="22" fill="url(#rf-brand)" opacity=".85" />
        {LAMPS.map((x) => (
          <g key={x}>
            <S t="polygon" points={`${x - 150},700 ${x + 150},700 ${x + 22},62 ${x - 22},62`} fill="#ffd27a" opacity=".06" noline />
            <S t="ellipse" cx={x} cy="640" rx="170" ry="38" fill="url(#rf-glow)" opacity=".5" noline />
            <S t="line" x1={x} y1="0" x2={x} y2="40" stroke="#3a4066" strokeWidth="3" />
            <S t="path" d={`M${x - 22} 62 L${x - 12} 40 L${x + 12} 40 L${x + 22} 62 Z`} fill="#ffe3a3" />
          </g>
        ))}
        {DUST.map((d, i) => (
          <S t="circle" key={i} cx={d.x} cy={d.y} r="2" fill="#fff1c6" className="bp-dust" style={{ animationDelay: `${d.d}s` }} noline />
        ))}
        <S t="rect" x="400" y="70" width="400" height="86" rx="10" fill="#090c1d" stroke="url(#rf-edge)" strokeWidth="2.5" />
        <g className={still ? undefined : "bp-flicker"}>
          <S t="path" d="M426 134 L446 96 L466 134 Z" fill="none" stroke="url(#rf-brand)" strokeWidth="5" strokeLinejoin="round" filter="url(#rf-neon)" />
          <Tx
            x="628"
            y="127"
            textLength="290"
            lengthAdjust="spacingAndGlyphs"
            textAnchor="middle"
            fill="url(#rf-brand)"
            filter="url(#rf-neon)"
            style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 40, letterSpacing: 5 }}
          >
            {site.wordmark}
          </Tx>
        </g>
      </Layer>

      {/* 3 · whiteboard and mentor (painted behind the desks) */}
      <Layer p={p} k={3}>
        <S t="rect" x="250" y="170" width="230" height="150" rx="6" fill="#f3f1e8" stroke="#c3c8d4" strokeWidth="6" />
        {[195, 215, 235].map((y, i) => (
          <S t="rect" key={y} x={270 + i * 10} y={y} width={110 - i * 25} height="7" rx="3" fill="#2340c7" opacity=".75" />
        ))}
        <S t="circle" cx="430" cy="210" r="10" fill="none" stroke="#d9302c" strokeWidth="3" />
        <S t="circle" cx="410" cy="250" r="10" fill="none" stroke="#d9302c" strokeWidth="3" />
        <S t="circle" cx="450" cy="250" r="10" fill="none" stroke="#d9302c" strokeWidth="3" />
        <S t="path" d="M424 218 L414 242 M436 218 L446 242" stroke="#d9302c" strokeWidth="3" />
        <S t="rect" x="270" y="270" width="80" height="7" rx="3" fill="#2340c7" opacity=".5" />
        <S t="rect" x="245" y="320" width="240" height="8" rx="3" fill="#c3c8d4" />
        <S t="rect" x="508" y="420" width="12" height="80" rx="5" fill="#1d2a7a" />
        <S t="rect" x="524" y="420" width="12" height="80" rx="5" fill="#1d2a7a" />
        <S t="rect" x="496" y="330" width="52" height="100" rx="20" fill="#3157ff" />
        <g className="bp-point">
          <S t="path" d="M504 350 L462 300" stroke="#3157ff" strokeWidth="13" strokeLinecap="round" />
          <S t="circle" cx="460" cy="297" r="7" fill="#e9b98f" />
        </g>
        <g className="bp-bob" style={{ animationDelay: "-1.1s" }}>
          <S t="circle" cx="522" cy="306" r="22" fill="#e9b98f" />
          <S t="path" d="M500 302 a22 22 0 0 1 44 0 q-10 -10 -22 -8 q-12 2 -22 8z" fill="#2b1d14" />
        </g>
      </Layer>

      {/* 4 · builders, seated */}
      <Layer p={p} k={4}>
        {SEATS.map((x, i) => (
          <g key={x}>
            <S t="rect" x={x - 30} y="500" width="60" height="64" rx="26" fill={SHIRTS[i]} />
            <g className="bp-bob" style={{ animationDelay: `${-i * 0.55}s` }}>
              <S t="circle" cx={x} cy="486" r="17" fill={SKIN[i]} />
              <S t="path" d={`M${x - 17} 482 a17 17 0 0 1 34 0 q-8 -8 -17 -6 q-9 2 -17 6z`} fill={i % 2 ? "#1a120c" : "#3a2616"} />
            </g>
          </g>
        ))}
      </Layer>

      {/* 1 · the partner's furniture and systems: desks and computers */}
      <Layer p={p} k={1}>
        {LAMPS.map((c) => (
          <g key={c}>
            <S t="polygon" points={`${c - 135},556 ${c + 135},556 ${c + 155},582 ${c - 155},582`} fill="#3b3f6e" />
            <S t="rect" x={c - 155} y="582" width="310" height="8" fill="#2a2e57" />
            <S t="rect" x={c - 140} y="590" width="10" height="80" fill="#2a2e57" />
            <S t="rect" x={c + 130} y="590" width="10" height="80" fill="#2a2e57" />
          </g>
        ))}
        {SEATS.map((x, i) => (
          <g key={x}>
            {/* laptop lid seen from behind, with a glowing mark */}
            <S t="rect" x={x - 34} y="512" width="68" height="44" rx="5" fill="#b9c0d8" stroke="#8e96b4" strokeWidth="2" />
            <g className="bp-glow" style={{ animationDelay: `${-i * 0.6}s` }}>
              <S t="path" d={`M${x - 9} 541 L${x} 524 L${x + 9} 541 Z`} fill="none" stroke="url(#rf-brand)" strokeWidth="3" strokeLinejoin="round" filter="url(#rf-neon)" />
            </g>
            <S t="polygon" points={`${x - 40},556 ${x + 40},556 ${x + 45},561 ${x - 45},561`} fill="#9aa3c4" />
          </g>
        ))}
      </Layer>

      {/* 5 · reels: phone on a tripod with a ring light */}
      <Layer p={p} k={5}>
        <g className="bp-glow">
          <S t="circle" cx="1080" cy="425" r="62" fill="none" stroke="#ffe9f2" strokeWidth="7" opacity=".75" filter="url(#rf-neon)" />
        </g>
        <S t="path" d="M1080 470 L1040 610 M1080 470 L1120 610 M1080 470 L1080 620" stroke="#8a8fa3" strokeWidth="5" strokeLinecap="round" />
        <S t="rect" x="1056" y="380" width="48" height="90" rx="8" fill="#05070f" stroke="#ff8fb3" strokeWidth="3" />
        <S t="rect" x="1060" y="386" width="40" height="78" rx="5" fill="url(#rf-reel)" />
        <S t="circle" cx="1070" cy="396" r="4" fill="#ff3b3b" noline>
          {still ? null : <animate attributeName="opacity" values="1;0.2;1" dur="1.2s" repeatCount="indefinite" />}
        </S>
        <Tx x="1077" y="399" fill="#fff" style={{ fontFamily: "var(--font-sans)", fontWeight: 700, fontSize: 8 }}>
          REC
        </Tx>
      </Layer>

      {/* 6 · events: bunting and a Tank standee */}
      <Layer p={p} k={6} drop={30}>
        <S t="path" d="M0 18 Q300 70 600 30 T1200 22" fill="none" stroke="#c3c8d4" strokeWidth="2" />
        {Array.from({ length: 16 }, (_, i) => {
          const x = 20 + i * 75;
          const y = 18 + Math.sin((i / 15) * Math.PI) * 26 + (i > 8 ? -6 : 0);
          return (
            <S
              t="polygon"
              key={i}
              points={`${x - 16},${y} ${x + 16},${y} ${x},${y + 30}`}
              fill={["#ffe36e", "#ff8fb3", "#3157ff", "#a9c1ff"][i % 4]}
              className="bp-sway"
              style={{ animationDelay: `${-i * 0.35}s` }}
            />
          );
        })}
        <S t="rect" x="155" y="330" width="70" height="170" rx="6" fill="#3157ff" stroke="url(#rf-edge)" strokeWidth="2" />
        <Tx x="190" y="415" textAnchor="middle" fill="#ffe36e" transform="rotate(-90 190 415)" style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 30, letterSpacing: 3 }}>
          TANK
        </Tx>
      </Layer>

      {/* 7 · the city's page with enquiries coming in */}
      <Layer p={p} k={7}>
        <S t="rect" x="700" y="180" width="200" height="124" rx="8" fill="#05070f" stroke="#2d376b" strokeWidth="6" />
        <g clipPath="url(#rf-tv)">
          <S t="rect" x="708" y="188" width="184" height="16" fill="#162049" noline />
          <Tx x="716" y="200" fill="#a9c1ff" style={{ fontFamily: "var(--font-sans)", fontWeight: 700, fontSize: 10 }}>
            {`${site.name.toLowerCase()} · ${label.toLowerCase()}`}
          </Tx>
          <Tx x="716" y="226" fill="#eef1fb" style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 15 }}>
            {`${site.name}, ${label}`}
          </Tx>
          <S t="rect" x="716" y="234" width="90" height="5" rx="2" fill="#59617e" />
          <S t="rect" x="716" y="244" width="70" height="5" rx="2" fill="#59617e" />
        </g>
        {still ? (
          <g>
            <S t="rect" x="790" y="262" width="100" height="16" rx="8" fill="#25d366" noline />
            <Tx x="840" y="274" textAnchor="middle" fill="#05301a" style={{ fontFamily: "var(--font-sans)", fontWeight: 700, fontSize: 9 }}>
              New enquiry
            </Tx>
          </g>
        ) : (
          [0, 1, 2].map((i) => (
            <g key={i}>
              <S t="rect" x="790" y="252" width="100" height="16" rx="8" fill="#25d366" opacity="0" noline>
                <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.15;0.8;1" dur="4.5s" begin={`${i * 1.5}s`} repeatCount="indefinite" />
                <animate attributeName="y" values="282;262;252;246" keyTimes="0;0.15;0.8;1" dur="4.5s" begin={`${i * 1.5}s`} repeatCount="indefinite" />
              </S>
              <Tx x="840" y="264" textAnchor="middle" fill="#05301a" opacity="0" style={{ fontFamily: "var(--font-sans)", fontWeight: 700, fontSize: 9 }}>
                New enquiry
                <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.15;0.8;1" dur="4.5s" begin={`${i * 1.5}s`} repeatCount="indefinite" />
                <animate attributeName="y" values="294;274;264;258" keyTimes="0;0.15;0.8;1" dur="4.5s" begin={`${i * 1.5}s`} repeatCount="indefinite" />
              </Tx>
            </g>
          ))
        )}
      </Layer>

      {/* faint drafting grid over everything, so it always reads as a plan */}
      <rect width="1200" height="700" fill="url(#bp-grid)" opacity=".3" pointerEvents="none" />
    </svg>
  );
}
