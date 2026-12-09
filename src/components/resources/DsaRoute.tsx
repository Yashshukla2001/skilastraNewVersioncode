"use client";

import { useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { MediaFrame } from "@/components/media/MediaFrame";
import { dsaSheet } from "@/content/dsa-sheet";
import { photos, videos } from "@/content/stock";
import { useProgress } from "@/lib/dsa-progress";
import { useMedia } from "@/lib/use-media";
import { useImmersive } from "@/lib/immersive";
import { useSceneMode, type SceneMode } from "@/lib/scene-mode";
import { cn } from "@/lib/cn";

const STEP_W = 340; // px per station on the desktop track
const STEP_W_PHONE = 250;

/**
 * The sheet's 23 steps as a metro line. On desktop the section pins and the line rides
 * sideways as you scroll, drawing itself from station to station, with your progress on each
 * stop. Each station opens that step in the sheet below. On a phone held upright the heading
 * comes first and a slightly smaller line rides the same way. Reduced motion gets a vertical
 * line.
 */
export function DsaRoute() {
  const mode = useSceneMode();
  return <Route key={mode} mode={mode} />;
}

function Route({ mode }: { mode: SceneMode }) {
  const ref = useRef<HTMLElement>(null);
  const pinBox = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const dist = useRef(0);
  const phone = mode === "phone";
  // Too short for the heading above the 500px line: it rides at the start of the line instead.
  const low = useMedia("(max-height: 760px)");
  const animate = mode !== "static";
  const inline = mode === "wide" && low;
  const { done } = useProgress();
  const { scrollYProgress: p } = useScroll({
    target: phone ? pinBox : ref,
    offset: ["start start", "end end"],
  });
  useImmersive(pinBox, phone);
  const x = useTransform(p, (v) => -v * dist.current);
  const draw = useTransform(p, [0, 0.95], [0.02, 1]);

  useEffect(() => {
    if (!animate) return;
    const measure = () => {
      if (track.current) dist.current = Math.max(0, track.current.scrollWidth - window.innerWidth + 96);
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (track.current) ro.observe(track.current);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [animate, inline, phone]);

  const stations = dsaSheet.map((t, i) => {
    const solved = t.problems.filter((x) => done.has(x.id)).length;
    return {
      t,
      i,
      solved,
      must: t.problems.filter((x) => x.must).length,
      frac: solved / t.problems.length,
    };
  });

  const head = (
    <div>
      <p className="hand text-[1.6rem] text-[#ffe36e]">{dsaSheet.length} stops, in the order we teach them</p>
      <h2 id="route-title" className="t-display mt-1">
        The route
      </h2>
    </div>
  );

  if (!animate) {
    return (
      <section ref={ref} id="route" aria-labelledby="route-title" className="section bg-night">
        <div className="shell">
          {head}
          <ol className="relative mt-10 border-l-2 border-dashed border-white/15 pl-8">
            {stations.map(({ t, i, solved, frac }) => (
              <li key={t.id} className="relative py-3">
                <span
                  aria-hidden
                  className={cn(
                    "absolute -left-[2.6rem] top-4 grid size-8 place-items-center rounded-full border-2 font-display text-xs font-bold",
                    frac === 1 ? "border-[#ffe36e] bg-[#ffe36e] text-[#0e1430]" : "border-white/30 bg-night text-chalk",
                  )}
                >
                  {i + 1}
                </span>
                <a href={`#step-${t.id}`} className="group block">
                  <span className="block font-display text-lg font-semibold group-hover:text-accent">{t.title}</span>
                  <span className="block text-sm text-muted">
                    {t.problems.length} problems
                    {solved ? ` · ${solved} solved` : ""}
                  </span>
                </a>
              </li>
            ))}
          </ol>
        </div>
      </section>
    );
  }

  // Phones: narrower stations on a 440px line, so the whole line fits a short screen.
  const sw = phone ? STEP_W_PHONE : STEP_W;
  const th = phone ? 440 : 500;
  const w = dsaSheet.length * sw;
  const dotY = (i: number) => (phone ? (i % 2 ? 250 : 190) : i % 2 ? 290 : 230);
  // A gentle wave through every station.
  const pts = stations.map((_, i) => [i * sw + sw / 2, dotY(i)] as const);
  const d = pts.reduce((acc, [px, py], i) => {
    if (i === 0) return `M0 ${py} L${px} ${py}`;
    const [qx, qy] = pts[i - 1];
    const mx = (qx + px) / 2;
    return `${acc} C${mx} ${qy}, ${mx} ${py}, ${px} ${py}`;
  }, "");
  const pad = "max(1rem,calc((100vw - 80rem) / 2 + 1.5rem))";

  const line = (
    <motion.div ref={track} style={{ x, paddingLeft: pad, paddingRight: phone ? 48 : 96, height: th }} className={cn("relative flex w-max", !inline && !phone && "mt-4")}>
      {inline ? <div className="relative flex w-[clamp(17rem,26vw,22rem)] shrink-0 flex-col justify-center pr-10">{head}</div> : null}
      <div className="relative">
        <svg aria-hidden viewBox={`0 0 ${w} ${th}`} width={w} height={th} className="absolute left-0 top-0 overflow-visible">
          <path d={d} fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="6" strokeLinecap="round" />
          <motion.path d={d} fill="none" stroke="#ffe36e" strokeWidth="6" strokeLinecap="round" style={{ pathLength: draw }} />
        </svg>
        <ol className="relative flex">
          {stations.map(({ t, i, solved, must, frac }) => (
            <li key={t.id} style={{ width: sw, height: th }} className="relative shrink-0">
              <a
                href={`#step-${t.id}`}
                style={i % 2 ? { top: dotY(i) + 30 } : { bottom: th - dotY(i) + 30 }}
                className={cn("group absolute block rounded-2xl border border-white/10 bg-deep/95 transition-colors hover:border-[#ffe36e]/50", phone ? "inset-x-2 p-4" : "inset-x-3 p-5")}
              >
                <span className="flex items-center justify-between font-display text-sm font-bold text-[#ffe36e]">
                  Stop {String(i + 1).padStart(2, "0")}
                  {frac === 1 ? <span className="rounded-full bg-[#ffe36e] px-2 py-0.5 text-[10px] uppercase tracking-wider text-[#0e1430]">done</span> : null}
                </span>
                <span className={cn("mt-2 block font-display font-bold leading-tight [font-stretch:88%] group-hover:text-white", phone ? "text-lg" : "text-xl")}>{t.title}</span>
                <span className={cn("mt-1 block text-muted", phone ? "text-[0.82rem] leading-snug" : "text-sm")}>{t.goal}</span>
                <span className="mt-3 block text-xs text-ink-soft">
                  {t.problems.length} problems · {must} must-do
                  {solved ? ` · ${solved} solved` : ""}
                </span>
                <span aria-hidden className="mt-2 block h-1 overflow-hidden rounded-full bg-white/10">
                  <span className="block h-full rounded-full bg-[#ffe36e] transition-[width] duration-700" style={{ width: `${frac * 100}%` }} />
                </span>
              </a>
              <span
                aria-hidden
                className={cn(
                  "absolute left-1/2 grid size-10 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-[3px] font-display text-sm font-bold",
                  frac === 1 ? "border-[#ffe36e] bg-[#ffe36e] text-[#0e1430]" : "border-[#ffe36e] bg-night text-chalk",
                )}
                style={{ top: dotY(i) }}
              >
                {i + 1}
              </span>
            </li>
          ))}
        </ol>
      </div>
    </motion.div>
  );

  const backdrop = (
    <>
      <div aria-hidden className="absolute inset-0 opacity-[0.14]">
        <MediaFrame seed="dsa-route" src={photos.codeText.url} video={videos.codeScreen.base} alt="" reveal={false} className="absolute inset-0" imgClassName="grayscale" />
      </div>
      <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-night via-night/40 to-night" />
    </>
  );

  if (phone) {
    return (
      <section ref={ref} id="route" aria-labelledby="route-title" className="relative bg-night pt-20">
        <div className="shell">{head}</div>
        <div ref={pinBox} className="relative h-[460vh]">
          <div className="stage flex flex-col justify-center overflow-hidden">
            {backdrop}
            {line}
            <p className="absolute right-4 top-3 text-xs text-white/45">Stock footage</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section ref={ref} id="route" aria-labelledby="route-title" className="relative h-[380vh] bg-night">
      <div className="stage flex flex-col justify-center overflow-hidden">
        {backdrop}
        {inline ? null : <div className="shell relative">{head}</div>}
        {line}
        <p className="absolute right-4 top-3 text-xs text-white/45">Stock footage</p>
      </div>
    </section>
  );
}
