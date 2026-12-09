"use client";

import { useEffect, useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useImmersive } from "@/lib/immersive";
import { useSceneMode, type SceneMode } from "@/lib/scene-mode";
import { cn } from "@/lib/cn";

type Node = { id: string; x: number; y: number; label: string; tone?: "yellow" | "pink" | "blue" };
type Edge = { from: string; to: string; at: number; dashed?: boolean };

const NODES: Node[] = [
  { id: "10", x: 70, y: 270, label: "10th" },
  { id: "12", x: 250, y: 200, label: "12th, maths", tone: "yellow" },
  { id: "any", x: 250, y: 400, label: "any stream", tone: "pink" },
  { id: "bca", x: 500, y: 90, label: "BCA" },
  { id: "btech", x: 500, y: 220, label: "BTech" },
  { id: "dip", x: 500, y: 340, label: "Diploma" },
  { id: "self", x: 500, y: 460, label: "self-taught", tone: "pink" },
  { id: "dev", x: 800, y: 70, label: "Developer", tone: "blue" },
  { id: "data", x: 800, y: 190, label: "Data & analytics", tone: "blue" },
  { id: "ai", x: 800, y: 310, label: "AI / ML", tone: "blue" },
  { id: "design", x: 800, y: 430, label: "Product & design", tone: "blue" },
  { id: "founder", x: 1100, y: 250, label: "Founder", tone: "yellow" },
];

const EDGES: Edge[] = [
  { from: "10", to: "12", at: 0.05 },
  { from: "10", to: "any", at: 0.08 },
  { from: "12", to: "bca", at: 0.18 },
  { from: "12", to: "btech", at: 0.2 },
  { from: "10", to: "dip", at: 0.22 },
  { from: "any", to: "bca", at: 0.26, dashed: true },
  { from: "any", to: "self", at: 0.28, dashed: true },
  { from: "bca", to: "dev", at: 0.38 },
  { from: "btech", to: "dev", at: 0.4 },
  { from: "btech", to: "ai", at: 0.42 },
  { from: "bca", to: "data", at: 0.44 },
  { from: "dip", to: "dev", at: 0.46 },
  { from: "self", to: "data", at: 0.48, dashed: true },
  { from: "self", to: "design", at: 0.5, dashed: true },
  { from: "dip", to: "design", at: 0.52 },
  { from: "dev", to: "founder", at: 0.62 },
  { from: "ai", to: "founder", at: 0.64 },
  { from: "data", to: "founder", at: 0.66 },
  { from: "design", to: "founder", at: 0.68 },
];

const byId = Object.fromEntries(NODES.map((n) => [n.id, n]));
const colour = (t?: Node["tone"]) => (t === "yellow" ? "#f5e27a" : t === "pink" ? "#f4a7c0" : t === "blue" ? "#a8d4f5" : "#f3f1e8");

/** Half-width of a node's chalk ellipse. */
const rx = (n: Node) => Math.max(70, n.label.length * 13 + 30) / 2;

/** Slightly wobbly chalk curve from the right edge of one node to the left edge of the next. */
function curve(a: Node, b: Node, i: number) {
  const x1 = a.x + rx(a) + 4;
  const x2 = b.x - rx(b) - 4;
  const mx = (x1 + x2) / 2;
  const wob = ((i * 37) % 11) - 5;
  return `M${x1} ${a.y} C${mx} ${a.y + wob}, ${mx} ${b.y - wob}, ${x2} ${b.y}`;
}

/**
 * "Where can tech take you?" A career map chalked onto the board as you scroll: from 10th,
 * through BCA / BTech / diploma (or no degree at all), to developer, data, AI, design and
 * founder. Dashed lines are the less obvious routes, which is half the point of the talk.
 * On a phone held upright the board is drawn at full height and the camera pans along it,
 * following the chalk from 10th to founder.
 */
export function CareerMap() {
  const mode = useSceneMode();
  return <Board key={mode} mode={mode} />;
}

/**
 * Phones: the left edge of the screen (in the map's own units) as the chalk moves right. The
 * board is drawn about 530 units wide on screen, so each hold frames two columns whole: 10th
 * and 12th, then 12th and the degrees, then the degrees and the jobs, then the jobs and
 * founder.
 */
const LOOK: [number[], number[]] = [
  [0, 0.14, 0.3, 0.4, 0.52, 0.62, 0.74, 1],
  [-30, -30, 140, 180, 400, 420, 660, 660],
];

function Board({ mode }: { mode: SceneMode }) {
  const ref = useRef<HTMLElement>(null);
  const pinBox = useRef<HTMLDivElement>(null);
  const view = useRef<HTMLDivElement>(null);
  const board = useRef<SVGSVGElement>(null);
  const geo = useRef({ scale: 1, max: 0, pad: 16 });
  const animate = mode === "wide";
  const phone = mode === "phone";
  const { scrollYProgress: raw } = useScroll({ target: phone ? pinBox : ref, offset: ["start start", "end end"] });
  // On a phone the board pins below its heading, so the first chalk is already up when it lands.
  const p = useTransform(raw, [0, 1], phone ? [0.08, 1] : [0, 1]);
  const noteOpacity = useTransform(p, [0.72, 0.85], [0, 1]);
  const look = useTransform(p, LOOK[0], LOOK[1]);
  const panX = useTransform(look, (c) => {
    const { scale, max, pad } = geo.current;
    return Math.min(0, Math.max(-max, -(pad + c * scale)));
  });
  useImmersive(pinBox, phone);

  useEffect(() => {
    if (!phone) return;
    const measure = () => {
      const v = view.current;
      const b = board.current;
      if (!v || !b?.parentElement) return;
      geo.current = {
        scale: b.getBoundingClientRect().height / 520,
        max: Math.max(0, b.parentElement.scrollWidth - v.clientWidth),
        pad: parseFloat(getComputedStyle(b.parentElement).paddingLeft) || 0,
      };
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (view.current) ro.observe(view.current);
    return () => ro.disconnect();
  }, [phone]);

  const lines = (draw: boolean) => (
    <>
      <defs>
        <filter id="chalky" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="2.2" />
        </filter>
      </defs>
      <g filter="url(#chalky)">
        {EDGES.map((e, i) => (
          <ChalkEdge key={`${e.from}-${e.to}`} d={curve(byId[e.from], byId[e.to], i)} at={e.at} dashed={e.dashed} progress={p} animate={draw} />
        ))}
        {NODES.map((n) => (
          <ChalkNode key={n.id} node={n} progress={p} animate={draw} />
        ))}
      </g>
    </>
  );

  if (phone) {
    return (
      <section ref={ref} aria-labelledby="map-title" className="chalkboard relative pt-20">
        <div className="shell">
          <h2 id="map-title" className="font-display text-[clamp(2.2rem,9vw,3rem)] font-extrabold leading-none text-[#f3f1e8] [font-stretch:82%]">
            Where can tech take you?
          </h2>
          <p className="chalk mt-2 text-[1.4rem] text-[#e6e3d6]/80">more places than most students are told</p>
          <p className="sr-only">
            From 10th, students can go through 12th with maths, any other stream, a diploma or teaching themselves; then BCA, BTech or a diploma; and from there into
            development, data and analytics, AI and machine learning, or product and design. Any of these can lead to starting your own company.
          </p>
        </div>
        <div ref={pinBox} className="relative h-[260vh]">
          <div className="stage flex flex-col justify-center gap-6 overflow-hidden py-6">
            <div ref={view} className="overflow-hidden">
              <motion.div style={{ x: panX, willChange: "transform" }} className="w-max px-[var(--gutter)]">
                {/* At most 98vw tall, so about 530 map units always fit across the screen. */}
                <svg ref={board} aria-hidden viewBox="0 0 1200 520" className="h-[min(30rem,calc(100svh-var(--header-h)-11rem),98vw)] w-auto">
                  {lines(true)}
                </svg>
              </motion.div>
            </div>
            <motion.p style={{ opacity: noteOpacity }} className="chalk chalk-yellow shell rotate-[-1deg] text-[1.3rem] leading-snug">
              dashed lines = routes nobody mentions in class. it&apos;s also never too late to switch.
            </motion.p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section ref={ref} aria-labelledby="map-title" className={cn("chalkboard relative", animate ? "h-[230vh]" : "py-20")}>
      <div className={cn(animate && "stage overflow-hidden")}>
        {/* Pinned: a column the height of the screen, where the map shrinks to whatever room the words leave. */}
        <div className={cn("shell", animate && "flex h-full flex-col justify-center py-[clamp(1rem,4vh,2.5rem)]")}>
          <h2
            id="map-title"
            className="shrink-0 font-display text-[clamp(2.2rem,4.6vw,4rem)] font-extrabold leading-none text-[#f3f1e8] [font-stretch:82%] short:text-[clamp(2rem,3.8vw,3.3rem)]"
          >
            Where can tech take you?
          </h2>
          <p className="chalk mt-2 shrink-0 text-[1.5rem] text-[#e6e3d6]/80 short:text-[1.3rem]">more places than most students are told</p>
          <p className="sr-only">
            From 10th, students can go through 12th with maths, any other stream, a diploma or teaching themselves; then BCA, BTech or a diploma; and from there into
            development, data and analytics, AI and machine learning, or product and design. Any of these can lead to starting your own company.
          </p>
          <div
            className={cn("no-scrollbar mt-6 overflow-x-auto", animate && "min-h-0 short:mt-4")}
            tabIndex={0}
            role="region"
            aria-label="Career map, scroll sideways on small screens"
          >
            <svg aria-hidden viewBox="0 0 1200 520" className={cn("w-full", animate ? "h-full" : "h-auto min-w-[56rem]")}>
              {lines(animate)}
            </svg>
          </div>
          <motion.p
            style={animate ? { opacity: noteOpacity } : undefined}
            className="chalk chalk-yellow mt-4 max-w-2xl shrink-0 rotate-[-1deg] text-[1.5rem] leading-snug lg:max-w-4xl short:text-[1.3rem]"
          >
            dashed lines = routes nobody mentions in class. it&apos;s also never too late to switch.
          </motion.p>
        </div>
      </div>
    </section>
  );
}

function ChalkEdge({ d, at, dashed, progress, animate }: { d: string; at: number; dashed?: boolean; progress: MotionValue<number>; animate: boolean }) {
  const len = useTransform(progress, [at, at + 0.1], [0, 1]);
  return (
    <motion.path
      d={d}
      fill="none"
      stroke={dashed ? "#f4a7c0" : "#f3f1e8"}
      strokeOpacity={dashed ? 0.85 : 0.75}
      strokeWidth={2.6}
      strokeLinecap="round"
      strokeDasharray={dashed ? "8 9" : undefined}
      style={animate ? (dashed ? { opacity: len } : { pathLength: len }) : undefined}
    />
  );
}

function ChalkNode({ node: n, progress, animate }: { node: Node; progress: MotionValue<number>; animate: boolean }) {
  // A node appears just before the first line leaves it, or as the line into it lands.
  const first = Math.min(...EDGES.filter((e) => e.from === n.id || e.to === n.id).map((e) => (e.to === n.id ? e.at + 0.08 : e.at - 0.02)));
  const opacity = useTransform(progress, [first, first + 0.05], [0, 1]);
  const c = colour(n.tone);
  const w = rx(n) * 2;
  return (
    <motion.g style={animate ? { opacity } : undefined}>
      <ellipse cx={n.x} cy={n.y} rx={w / 2} ry={26} fill="none" stroke={c} strokeOpacity={0.55} strokeWidth={2} transform={`rotate(-3 ${n.x} ${n.y})`} />
      <text x={n.x} y={n.y + 8} textAnchor="middle" fill={c} style={{ fontFamily: "var(--font-hand)", fontSize: 24 }}>
        {n.label}
      </text>
    </motion.g>
  );
}
