"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll, useTransform, type MotionValue } from "motion/react";
import { MediaFrame } from "@/components/media/MediaFrame";
import { WhatsAppIcon } from "@/components/icons";
import { tank } from "@/content/ecosystem";
import { site } from "@/content/site";
import { photos, videos, type PhotoKey, type VideoKey } from "@/content/stock";
import { whatsappUrl } from "@/lib/contact";
import { useFit } from "@/lib/use-fit";
import { PIN_MD, PIN_PHONE_SM } from "@/lib/use-media";
import { useImmersive } from "@/lib/immersive";
import { useSceneMode, type SceneMode } from "@/lib/scene-mode";
import { cn } from "@/lib/cn";

type Move = { scale: [number, number]; x?: [string, string] };

/**
 * The trailer's shots, one behind each title card: what's on screen, the stretch of the scroll
 * it holds (shots touch end to end, so every cut dips through black) and how the camera moves.
 */
const SHOTS: { photo: PhotoKey; video?: VideoKey; from: number; to: number; move: Move }[] = [
  { photo: "sticky", from: 0.02, to: 0.28, move: { scale: [1.03, 1.15] } },
  { photo: "projectorRoom", video: "presentation", from: 0.28, to: 0.52, move: { scale: [1.1, 1.15], x: ["-3%", "3%"] } },
  { photo: "whiteboard", from: 0.52, to: 0.76, move: { scale: [1.16, 1.04] } },
];
/** Each title card: starts fading in, fully in, starts fading out, gone. */
const CARDS = [
  [0.07, 0.11, 0.2, 0.24],
  [0.32, 0.36, 0.44, 0.48],
  [0.56, 0.6, 0.67, 0.71],
] as const;
/** The end card: the title tracks in, the line of light spreads, then the rest comes up. */
const LOCK = [0.73, 0.83] as const;
const LINE = [0.8, 0.88] as const;
const REST = [0.84, 0.92] as const;
const TITLE = tank.name.toUpperCase().split("");

/**
 * Skilastra Tank, cut like a film trailer. On a wide enough screen the section pins: black
 * bars close in to a widescreen frame, three title cards ("Your idea." "One stage." "Real
 * questions.") play over slow camera moves on stage footage, each cut dipping through black,
 * then the silver title tracks in letter by letter over a line of light, with the tagline,
 * the synopsis, the three steps set like a poster's credits, and the buttons. On a phone held
 * upright the trailer plays the same way up to the title, and the synopsis, steps and buttons
 * follow it like the lower half of a poster. Short windows and reduced motion get the end
 * card as a still film poster.
 */
export function TankStage() {
  const mode = useSceneMode(PIN_MD, PIN_PHONE_SM);
  return <Tank key={mode} mode={mode} />;
}

function Tank({ mode }: { mode: SceneMode }) {
  const ref = useRef<HTMLElement>(null);
  const pinBox = useRef<HTMLDivElement>(null);
  const endBox = useRef<HTMLDivElement>(null);
  const endCard = useRef<HTMLDivElement>(null);
  const animate = mode !== "static";
  const phone = mode === "phone";
  // On a short laptop screen the end card is drawn a little smaller rather than cut off.
  const fit = useFit(endBox, endCard, animate && !phone);
  // On a phone only the trailer is pinned, so its own container drives the scroll.
  const { scrollYProgress: p } = useScroll({ target: phone ? pinBox : ref, offset: ["start start", "end end"] });
  useImmersive(pinBox, phone);
  // The one clip only loads around its own shot; the light passes over the title once it locks.
  const [clip, setClip] = useState(false);
  const [locked, setLocked] = useState(false);
  useMotionValueEvent(p, "change", (v) => {
    setClip(v > 0.2 && v < 0.56);
    setLocked(v > LOCK[1] - 0.01);
  });

  const bars = useTransform(p, [0, 0.06], [0, 1]);
  const overline = useTransform(p, [LOCK[0] + 0.04, LOCK[1] + 0.02], [0, 1]);
  const line = useTransform(p, [...LINE], [0, 1]);
  const restO = useTransform(p, [...REST], [0, 1]);
  const restY = useTransform(p, [...REST], [26, 0]);
  // Until the end card is up, its buttons can't be clicked by accident through the cards.
  const restHit = useTransform(p, (v) => (v > REST[0] + 0.02 ? "auto" : "none"));
  const wa = whatsappUrl(site.whatsappMessages.tank);

  /** Keyboard users tabbing into the end card get taken to the point where it's on screen. */
  const toEnd = () => {
    const s = ref.current;
    if (!s) return;
    const y = s.getBoundingClientRect().top + window.scrollY + s.offsetHeight - window.innerHeight;
    if (window.scrollY >= y - 4) return;
    if (document.documentElement.classList.contains("lenis")) window.dispatchEvent(new CustomEvent("scroll-to", { detail: y }));
    else window.scrollTo({ top: y });
  };

  const tagline = <p className="font-display text-[0.8rem] font-semibold uppercase tracking-[0.34em] text-[#a9c1ff] sm:text-[0.86rem]">{tank.line}</p>;

  const synopsis = <p className="mx-auto max-w-2xl text-[1.02rem] leading-relaxed text-ink-soft md:text-[1.08rem]">{tank.body}</p>;

  // The three steps, set like the credits block at the foot of a film poster.
  const credits = (
    <ol className="mx-auto mt-8 grid max-w-4xl gap-6 border-t border-white/10 pt-6 text-center sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-white/10 short:mt-6">
      {tank.steps.map((s, i) => (
        <li key={s.title} className="sm:px-5">
          <span aria-hidden className="block font-display text-[0.8rem] font-semibold tracking-[0.24em] text-[#a9c1ff]">
            {String(i + 1).padStart(2, "0")}
          </span>
          <p className="mt-1.5 font-display text-[1.06rem] font-bold uppercase leading-tight tracking-[0.06em] text-chalk [font-stretch:80%]">
            <span className="sr-only">Step {i + 1}: </span>
            {s.title}
          </p>
          <p className="mt-1.5 text-sm leading-snug text-ink-soft">{s.body}</p>
        </li>
      ))}
    </ol>
  );

  const actions = (
    <div className="mt-8 flex flex-wrap justify-center gap-3 short:mt-6">
      {wa ? (
        <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn-wa">
          <WhatsAppIcon className="size-4" /> Register your idea
        </a>
      ) : null}
      <Link href="/events" className="btn btn-ghost">
        See events and workshops
      </Link>
    </div>
  );

  /* ---------- Still poster: phones, short windows, reduced motion ---------- */
  if (!animate) {
    return (
      <section ref={ref} id="tank" aria-labelledby="tank-title" className="grain relative isolate scroll-mt-0 overflow-hidden bg-[#030409] pb-[clamp(5rem,11vw,7.5rem)] pt-[clamp(4.5rem,10vw,7rem)]">
        <div aria-hidden className="absolute inset-0 -z-10 opacity-[0.24]">
          <MediaFrame seed="tank-poster" src={photos.projectorRoom.url} alt="" reveal={false} className="absolute inset-0" />
        </div>
        <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(90%_65%_at_50%_38%,rgba(3,4,9,0.3),#030409_82%)]" />
        <div className="shell text-center">
          {/* the trailer's three cards, as a poster's teaser lines */}
          <p className="font-display text-[clamp(1.9rem,7vw,3.4rem)] font-extrabold uppercase leading-[1.02] [font-stretch:72%]">
            {tank.cards.map((c) => (
              <span key={c} className="tank-silver block">
                {c}
              </span>
            ))}
          </p>
          <div className="mt-12">{tagline}</div>
          <h2 id="tank-title" className="mt-3 font-display text-[clamp(2.9rem,13vw,8.5rem)] font-extrabold uppercase leading-[0.88] tracking-[0.02em] [font-stretch:76%]">
            <span className="tank-silver [-webkit-box-decoration-break:clone] [box-decoration-break:clone]">{tank.name}</span>
          </h2>
          <LightLine />
          <div className="mt-7">{synopsis}</div>
          {credits}
          {actions}
        </div>
        <p className="absolute bottom-3 left-5 text-xs text-white/40">Stock footage</p>
      </section>
    );
  }

  /* ---------- Phone: the trailer to the title, then the poster's lower half ---------- */
  if (phone) {
    return (
      <section ref={ref} id="tank" aria-labelledby="tank-title" className="relative scroll-mt-0 bg-[#030409]">
        <h2 id="tank-title" className="sr-only">
          {tank.name}
        </h2>
        <p className="sr-only">{tank.cards.join(" ")}</p>
        <div ref={pinBox} className="relative h-[330vh]">
          <div className="stage grain overflow-hidden bg-[#030409]">
            {SHOTS.map((s, i) => (
              <Shot key={s.photo} shot={s} i={i} last={i === SHOTS.length - 1} p={p} clip={clip} />
            ))}
            <div aria-hidden className="absolute inset-0 bg-[radial-gradient(90%_60%_at_50%_50%,rgba(3,4,9,0.4),rgba(3,4,9,0.92)_100%)]" />
            {tank.cards.map((c, i) => (
              <Card key={c} text={c} w={CARDS[i]} p={p} />
            ))}
            <motion.div aria-hidden style={{ scaleY: bars }} className="absolute inset-x-0 top-0 z-20 h-[15%] origin-top bg-black" />
            <motion.div aria-hidden style={{ scaleY: bars }} className="absolute inset-x-0 bottom-0 z-20 h-[15%] origin-bottom bg-black" />
            <div aria-hidden className="absolute inset-0 z-30 flex flex-col items-center justify-center px-5 text-center">
              <motion.div style={{ opacity: overline }}>{tagline}</motion.div>
              <p className={cn("mt-3 flex justify-center whitespace-nowrap font-display text-[10.5vw] font-extrabold leading-[0.9] tracking-[0.02em] [font-stretch:76%]", locked && "tank-sheen")}>
                {TITLE.map((ch, i) => (
                  <Letter key={i} ch={ch} i={i} n={TITLE.length} p={p} />
                ))}
              </p>
              <LightLine progress={line} />
            </div>
            <p className="absolute bottom-3 left-5 z-40 text-xs text-white/40">Stock footage</p>
          </div>
        </div>
        <div className="shell relative pb-[clamp(5rem,11vw,7.5rem)] pt-10 text-center">
          {synopsis}
          {credits}
          {actions}
        </div>
      </section>
    );
  }

  /* ---------- The trailer: pinned ---------- */
  return (
    <section ref={ref} id="tank" aria-labelledby="tank-title" className="relative h-[400vh] scroll-mt-0 bg-[#030409]">
      <h2 id="tank-title" className="sr-only">
        {tank.name}
      </h2>
      <p className="sr-only">{tank.cards.join(" ")}</p>
      <div className="stage grain overflow-hidden bg-[#030409]">
        {SHOTS.map((s, i) => (
          <Shot key={s.photo} shot={s} i={i} last={i === SHOTS.length - 1} p={p} clip={clip} />
        ))}
        {/* the grade: the footage pulled down to a night look, deepest at the edges, so the white type reads on any shot */}
        <div aria-hidden className="absolute inset-0 bg-[radial-gradient(78%_72%_at_50%_50%,rgba(3,4,9,0.44),rgba(3,4,9,0.9)_100%)]" />

        {tank.cards.map((c, i) => (
          <Card key={c} text={c} w={CARDS[i]} p={p} />
        ))}

        {/* letterbox: black bars close in to a widescreen frame */}
        <motion.div aria-hidden style={{ scaleY: bars }} className="absolute inset-x-0 top-0 z-20 h-[clamp(8%,calc((100%-100vw/2.39)/2),16%)] origin-top bg-black" />
        <motion.div aria-hidden style={{ scaleY: bars }} className="absolute inset-x-0 bottom-0 z-20 h-[clamp(8%,calc((100%-100vw/2.39)/2),16%)] origin-bottom bg-black" />

        {/* the end card */}
        <div ref={endBox} onFocus={toEnd} className="absolute inset-0 z-30 flex items-center justify-center px-6 py-6">
          <div ref={endCard} style={fit < 1 ? { scale: fit } : undefined} className="w-[min(62rem,calc(100%-11rem))] text-center">
            <motion.div style={{ opacity: overline }}>{tagline}</motion.div>
            <p aria-hidden className={cn("mt-4 flex justify-center whitespace-nowrap font-display text-[clamp(2.8rem,min(10vw,15vh),10rem)] font-extrabold leading-[0.88] tracking-[0.02em] [font-stretch:76%] short:mt-3", locked && "tank-sheen")}>
              {TITLE.map((ch, i) => (
                <Letter key={i} ch={ch} i={i} n={TITLE.length} p={p} />
              ))}
            </p>
            <LightLine progress={line} />
            <motion.div style={{ opacity: restO, y: restY, pointerEvents: restHit }}>
              <div className="mt-7 short:mt-5">{synopsis}</div>
              {credits}
              {actions}
            </motion.div>
          </div>
        </div>
        <p className="absolute bottom-3 left-5 z-40 text-xs text-white/40">Stock footage</p>
      </div>
    </section>
  );
}

/** A shot: a full-frame still (or the clip, around its own stretch) with a slow camera move. */
function Shot({ shot, i, last, p, clip }: { shot: (typeof SHOTS)[number]; i: number; last: boolean; p: MotionValue<number>; clip: boolean }) {
  const { from, to, move } = shot;
  // The last shot doesn't go fully black: it stays faintly behind the end card.
  const opacity = useTransform(p, [from, from + 0.03, to - (last ? 0.06 : 0.03), to], [0, 1, 1, last ? 0.16 : 0]);
  const scale = useTransform(p, [from, to], move.scale);
  const x = useTransform(p, [from, to], move.x ?? ["0%", "0%"]);
  const v = shot.video && clip ? videos[shot.video].base : undefined;
  return (
    <motion.div aria-hidden style={{ opacity, scale, x, willChange: "transform, opacity" }} className="absolute inset-0">
      <MediaFrame seed={`tank-shot-${i}`} src={photos[shot.photo].url} video={v} alt="" reveal={false} className="absolute inset-0" sizes="100vw" />
    </motion.div>
  );
}

/** A title card: one line in silver, easing back a touch while it's on screen. */
function Card({ text, w, p }: { text: string; w: readonly [number, number, number, number]; p: MotionValue<number> }) {
  const opacity = useTransform(p, [...w], [0, 1, 1, 0]);
  const scale = useTransform(p, [w[0], w[3]], [1.08, 0.97]);
  return (
    <motion.p aria-hidden style={{ opacity, scale, willChange: "transform, opacity" }} className="absolute inset-0 z-10 grid place-items-center px-8 text-center">
      {/* a soft shadow pooled behind the words, so they stay crisp over the brightest shot */}
      <span className="absolute left-1/2 top-1/2 h-[46%] w-[min(80rem,94%)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(3,4,9,0.62),transparent)]" />
      <span className="tank-silver relative font-display text-[clamp(2.8rem,min(9vw,16vh),9rem)] font-extrabold uppercase leading-none tracking-[0.02em] [filter:drop-shadow(0_8px_30px_rgba(0,0,0,0.55))] [font-stretch:72%]">
        {text}
      </span>
    </motion.p>
  );
}

/** One letter of the title: they start spread wide and track in to the word. */
function Letter({ ch, i, n, p }: { ch: string; i: number; n: number; p: MotionValue<number> }) {
  const spread = i - (n - 1) / 2;
  const x = useTransform(p, [...LOCK], [`${spread * 0.42}em`, "0em"]);
  const opacity = useTransform(p, [LOCK[0], LOCK[0] + 0.05], [0, 1]);
  return (
    <motion.span style={{ x, opacity, willChange: "transform, opacity", animationDelay: `${i * 0.05}s` }} className="tank-letter inline-block">
      {ch === " " ? " " : ch}
    </motion.span>
  );
}

/** A line of light under the title, spreading from the centre, with a soft bloom. Still when no progress is given. */
function LightLine({ progress }: { progress?: MotionValue<number> }) {
  return (
    <div aria-hidden className="relative mx-auto mt-5 h-px w-[min(44rem,82%)] short:mt-4">
      <motion.span
        style={progress ? { scaleX: progress, opacity: progress } : undefined}
        className="absolute inset-0 origin-center bg-[linear-gradient(90deg,transparent,rgba(169,193,255,0.8)_24%,#ffffff_50%,rgba(169,193,255,0.8)_76%,transparent)]"
      />
      <motion.span
        style={progress ? { opacity: progress } : undefined}
        className="absolute left-1/2 top-1/2 h-14 w-[62%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(169,193,255,0.3),transparent)]"
      />
    </div>
  );
}
