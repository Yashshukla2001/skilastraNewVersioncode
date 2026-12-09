"use client";

import { useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll, useTransform, type MotionValue } from "motion/react";
import { ExternalLink, Play } from "lucide-react";
import { MediaFrame } from "@/components/media/MediaFrame";
import { centreTour, hasCentreTour, type TourStop } from "@/content/centre-tour";
import { mapsUrl } from "@/lib/contact";
import { useImmersive } from "@/lib/immersive";
import { useSceneMode } from "@/lib/scene-mode";
import { cn } from "@/lib/cn";

const pad = (n: number) => String(n).padStart(2, "0");
/** Scroll offsets must stay within 0–1 (Motion hands them to the browser as keyframe offsets). */
const clamp = (v: number) => Math.min(1, Math.max(0, v));
const ease = [0.16, 1, 0.3, 1] as const;

/**
 * "Walk through the centre": the real Dewas centre, stop by stop. On a desktop the frame pins
 * and each stop pushes in like a camera walking from room to room, while a route line along
 * the bottom fills from the door to the last stop. Phones held upright get the same walk in a
 * taller frame, with the route as dots. Reduced motion, phones held sideways and a single
 * stop get the stops as a walking path down the page. Hidden until real photos are added
 * (content/centre-tour.ts).
 */
export function CentreTour() {
  const mode = useSceneMode();
  if (!hasCentreTour()) return null;
  const { stops, film, day } = centreTour;
  const pinned = mode !== "static" && stops.length >= 2;

  return (
    <section aria-labelledby="tour-title" className="relative bg-night">
      <div className="shell grid gap-6 pt-[var(--section-y)] lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-7">
          <p className="hand -rotate-1 text-[1.6rem] text-[#ffe36e]">{centreTour.note}</p>
          <h2 id="tour-title" className="t-h2 mt-1">
            {centreTour.title}
          </h2>
        </div>
        <p className="t-lead text-ink-soft lg:col-span-5">{centreTour.intro}</p>
      </div>

      {stops.length ? pinned ? <PinnedTour key={mode} stops={stops} phone={mode === "phone"} /> : <TourPath stops={stops} /> : null}

      {film ? (
        <div className="shell mt-[clamp(3.5rem,7vw,6rem)]">
          <figure className="mx-auto max-w-5xl">
            <div className="relative aspect-video overflow-hidden rounded-[1.4rem] border border-white/10 bg-panel">
              <video src={film.src} poster={film.poster} controls playsInline preload="none" className="absolute inset-0 h-full w-full object-cover" aria-label={film.title} />
            </div>
            <figcaption className="mt-3 flex items-center gap-2 text-sm text-muted">
              <Play className="size-4" aria-hidden /> {film.title}
              {film.duration ? <span>· {film.duration}</span> : null}
            </figcaption>
          </figure>
        </div>
      ) : null}

      {day.length ? (
        <div className="shell mt-[clamp(3.5rem,7vw,6rem)]">
          <h3 className="font-display text-[1.6rem] font-bold [font-stretch:90%]">A typical day at the centre</h3>
          <ol className="mt-6 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {day.map((d) => (
              <li key={d.time + d.what} className="bg-night p-5">
                <p className="font-display text-[1.8rem] font-extrabold leading-none text-[#ffe36e] [font-stretch:80%]">{d.time}</p>
                <p className="mt-2 text-chalk/90">{d.what}</p>
              </li>
            ))}
          </ol>
        </div>
      ) : null}

      <div className="shell flex flex-col gap-5 pb-[var(--section-y)] pt-[clamp(3rem,6vw,5rem)] sm:flex-row sm:items-center sm:justify-between">
        <p className="font-display text-[clamp(1.4rem,2.4vw,1.9rem)] font-bold leading-tight [font-stretch:90%]">That&apos;s the tour. The rest is better in person.</p>
        <div className="flex flex-wrap gap-3">
          <a href="#visit" className="btn btn-primary">
            Plan a visit
          </a>
          <a href={mapsUrl()} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
            Directions <ExternalLink className="size-4" aria-hidden />
          </a>
        </div>
      </div>
    </section>
  );
}

/** Phones, reduced motion, or a single stop: a walking path down the page. */
function TourPath({ stops }: { stops: TourStop[] }) {
  return (
    <div className="shell mt-12">
      <ol className="relative grid gap-14 pl-9 md:pl-12">
        <span aria-hidden className="absolute bottom-8 left-[5px] top-2 w-px bg-gradient-to-b from-[#ffe36e]/70 via-white/20 to-transparent" />
        {stops.map((s, i) => (
          <li key={s.photo} className="relative">
            <span aria-hidden className="absolute -left-9 top-1.5 size-[11px] rounded-full bg-[#ffe36e] shadow-[0_0_0_5px_var(--color-night)] md:-left-12" />
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#ffe36e]">
              <span className="sr-only">Stop {i + 1}: </span>
              <span aria-hidden>{pad(i + 1)} · </span>
              {s.name}
            </p>
            <h3 className="mt-2 font-display text-[clamp(1.6rem,4.4vw,2.2rem)] font-bold leading-tight [font-stretch:88%]">{s.title}</h3>
            <p className="mt-2 max-w-2xl text-chalk/85">{s.caption}</p>
            <div className="relative mt-5 aspect-[4/3] overflow-hidden rounded-2xl border border-white/10 md:aspect-[16/9]">
              <MediaFrame seed={`tour-${i}`} src={s.photo} video={s.video ?? null} alt={s.alt} className="absolute inset-0" sizes="(min-width: 768px) 88vw, 100vw" />
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

/** Desktop and phones held upright: the pinned walk-through. */
function PinnedTour({ stops, phone }: { stops: TourStop[]; phone: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const n = stops.length;
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });
  useImmersive(ref, phone);
  const [active, setActive] = useState(0);
  useMotionValueEvent(p, "change", (v) => setActive(Math.min(n - 1, Math.max(0, Math.floor(v * n * 0.999)))));
  // The route fills to stop i's dot as stop i comes into view.
  const fill = useTransform(
    p,
    stops.map((_, i) => (i === 0 ? 0 : i / n + 0.015)),
    stops.map((_, i) => i / (n - 1)),
  );

  return (
    <div ref={ref} className="relative mt-10" style={{ height: `${n * (phone ? 70 : 85) + 60}vh` }}>
      <div className={cn("stage flex flex-col overflow-hidden", phone ? "pb-4 pt-3" : "pb-5 pt-4")}>
        <div className={cn("shell flex min-h-0 w-full flex-1 flex-col", phone ? "gap-4" : "clear-float gap-5")}>
          <div className={cn("relative min-h-0 flex-1 overflow-hidden border border-white/10 bg-panel", phone ? "rounded-2xl" : "rounded-[1.6rem]")}>
            {stops.map((s, i) => (
              <Shot key={s.photo} s={s} i={i} n={n} p={p} />
            ))}
            <div aria-hidden className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,rgba(7,10,24,0.92),rgba(7,10,24,0.35)_42%,transparent_68%)]" />
            <div aria-hidden className="absolute left-[clamp(1.25rem,3vw,2.5rem)] top-5 flex items-baseline gap-2 font-display font-extrabold text-white [font-stretch:75%]">
              <motion.span key={active} initial={{ y: 18, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.45, ease }} className="text-[clamp(2.4rem,4vw,3.4rem)] leading-none">
                {pad(active + 1)}
              </motion.span>
              <span className="text-lg text-white/65">/ {pad(n)}</span>
            </div>
            <ol className="absolute inset-x-0 bottom-0 grid p-[clamp(1.25rem,3vw,2.5rem)]">
              {stops.map((s, i) => (
                <Caption key={s.photo} s={s} i={i} n={n} p={p} current={i === active} phone={phone} />
              ))}
            </ol>
          </div>

          {/* The route, door to last stop */}
          <div aria-hidden className="relative shrink-0">
            <div className="absolute top-[5px] h-px bg-white/15" style={{ left: `calc(100% / ${2 * n})`, right: `calc(100% / ${2 * n})` }}>
              <motion.div style={{ scaleX: fill }} className="absolute inset-0 origin-left bg-[#ffe36e]" />
            </div>
            <ul className="relative grid" style={{ gridTemplateColumns: `repeat(${n}, minmax(0, 1fr))` }}>
              {stops.map((s, i) => (
                <li key={s.photo} className="flex min-w-0 flex-col items-center px-1">
                  <span
                    className={cn(
                      "size-[11px] rounded-full border transition-[transform,background-color,border-color] duration-500",
                      i <= active ? "border-[#ffe36e] bg-[#ffe36e]" : "border-white/40 bg-night",
                      i === active && "scale-[1.45]",
                    )}
                  />
                  {/* Too narrow for every name on a phone: the caption above names the stop. */}
                  {phone ? null : (
                    <span className={cn("mt-2.5 max-w-full truncate text-[0.72rem] font-semibold uppercase tracking-[0.16em] transition-opacity duration-500", i === active ? "opacity-100" : "opacity-50")}>
                      {s.name}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

/** One stop's photo: fades in, pushes in and drifts a little, like walking into the room. */
function Shot({ s, i, n, p }: { s: TourStop; i: number; n: number; p: MotionValue<number> }) {
  const a = i / n;
  const b = (i + 1) / n;
  const opacity = useTransform(p, [clamp(a - 0.035), a + 0.015, b - 0.015, clamp(b + 0.035)], [i === 0 ? 1 : 0, 1, 1, i === n - 1 ? 1 : 0]);
  const scale = useTransform(p, [clamp(a - 0.05), clamp(b + 0.05)], [1.14, 1.04]);
  const x = useTransform(p, [clamp(a - 0.05), clamp(b + 0.05)], i % 2 ? ["-1.4%", "1.4%"] : ["1.4%", "-1.4%"]);
  return (
    <motion.div style={{ opacity, scale, x }} className="absolute inset-0">
      <MediaFrame seed={`tour-pin-${i}`} src={s.photo} video={s.video ?? null} alt={s.alt} reveal={false} className="absolute inset-0" sizes="(min-width: 1024px) 92vw, 100vw" />
    </motion.div>
  );
}

/** One stop's caption, in the same grid cell as the others so the block keeps one height. */
function Caption({ s, i, n, p, current, phone }: { s: TourStop; i: number; n: number; p: MotionValue<number>; current: boolean; phone: boolean }) {
  const a = i / n;
  const b = (i + 1) / n;
  const opacity = useTransform(p, [clamp(a - 0.03), a + 0.025, b - 0.025, clamp(b + 0.03)], [i === 0 ? 1 : 0, 1, 1, i === n - 1 ? 1 : 0]);
  const y = useTransform(p, [clamp(a - 0.03), a + 0.025], [i === 0 ? 0 : 26, 0]);
  return (
    <motion.li style={{ opacity, y }} aria-current={current ? "step" : undefined} className="max-w-3xl self-end [grid-area:1/1]">
      <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#ffe36e]">
        <span className="sr-only">Stop {i + 1}: </span>
        {s.name}
      </p>
      <h3 className={cn("mt-2 font-display font-extrabold leading-[0.95] text-white [font-stretch:84%]", phone ? "text-[clamp(1.7rem,7.4vw,2.2rem)]" : "text-[clamp(1.9rem,3.4vw,3.2rem)]")}>{s.title}</h3>
      <p className={cn("mt-3 max-w-2xl text-white/85", phone ? "text-[0.95rem] leading-snug" : "short:text-[0.95rem]")}>{s.caption}</p>
    </motion.li>
  );
}
