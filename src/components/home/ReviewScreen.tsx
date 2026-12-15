"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useScroll, useTransform, type MotionStyle } from "motion/react";
import { ChevronLeft, ChevronRight, Pause, Play, Volume2, VolumeX } from "lucide-react";
import { MediaFrame } from "@/components/media/MediaFrame";
import { SocialIcon, WhatsAppIcon } from "@/components/icons";
import { reviews, type Review } from "@/content/reviews";
import { site } from "@/content/site";
import { photos, videos } from "@/content/stock";
import { imgUrl, videoUrl } from "@/lib/media";
import { whatsappUrl } from "@/lib/contact";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { cn } from "@/lib/cn";

const ease = [0.16, 1, 0.3, 1] as const;
const CHUNK = 5;

/**
 * "In their own words": video reviews from real builders, played like a story. A vertical
 * screen tilts into place as you scroll in, the review plays with word-by-word captions and a
 * lower-third name tag, segmented progress at the top, and the whole section glows with the
 * colours of the clip. Beside it: their "before → now" in red pen and blue ink, and what's
 * up next. With no reviews yet it shows a camera viewfinder: "first reviews being recorded".
 */
export function ReviewScreen({ cohortNames = {} }: { cohortNames?: Record<string, string> }) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start end", "center center"] });
  const rotY = useTransform(p, [0, 1], [-28, 0]);
  const rotX = useTransform(p, [0, 1], [12, 0]);
  const lift = useTransform(p, [0, 1], [80, 0]);
  const tilt: MotionStyle | undefined = reduce ? undefined : { rotateY: rotY, rotateX: rotX, y: lift };
  const ig = site.social.find((s) => s.platform === "instagram");
  const record = whatsappUrl("Hi Skilastra, I'm a builder and I'd like to record a video review of my cohort.");
  const list = reviews.filter((r) => r.consent);

  const head = (
    <div>
      <p className="hand text-[clamp(1.4rem,2.2vw,1.9rem)] text-[#ffe36e]">in their own words</p>
      <h2 id="reviews-title" className="t-display mt-1">
        {list.length ? "Builder reviews" : "Hear from the people doing the work."}
      </h2>
      <p className="t-lead mt-4 max-w-xl text-chalk/80">
        {list.length
          ? "On camera, in their own words. Every review here is from a real builder, published with their name and permission."
          : `Soon, this is where builders tell you on camera what learning at ${site.name} is really like. Only real reviews, with their name and permission, nothing scripted. Our first cohorts are recording theirs.`}
      </p>
    </div>
  );

  const ctas = (
    <div className="mt-8 flex flex-wrap gap-3">
      {record ? (
        <a href={record} target="_blank" rel="noopener noreferrer" className="btn btn-wa">
          <WhatsAppIcon className="size-4" /> Already a builder? Record your review
        </a>
      ) : null}
      {ig ? (
        <a href={ig.href} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
          <SocialIcon platform="instagram" className="size-4" /> More on Instagram
        </a>
      ) : null}
    </div>
  );

  return (
    <section ref={ref} aria-labelledby="reviews-title" className="relative overflow-hidden bg-abyss py-[var(--section-y)]">
      {list.length ? <Player list={list} tilt={tilt} reduce={reduce} head={head} ctas={ctas} cohortNames={cohortNames} /> : <Waiting tilt={tilt} reduce={reduce} head={head} ctas={ctas} />}
    </section>
  );
}

type Tilt = MotionStyle | undefined;

/* ---------------- Real reviews ---------------- */

function Player({
  list,
  tilt,
  reduce,
  head,
  ctas,
  cohortNames,
}: {
  list: Review[];
  tilt: Tilt;
  reduce: boolean;
  head: React.ReactNode;
  ctas: React.ReactNode;
  cohortNames: Record<string, string>;
}) {
  const box = useRef<HTMLDivElement>(null);
  const vid = useRef<HTMLVideoElement>(null);
  const inView = useInView(box, { amount: 0.45 });
  const [i, setI] = useState(0);
  const [muted, setMuted] = useState(true);
  const [paused, setPaused] = useState(reduce);
  const [progress, setProgress] = useState(0);
  const r = list[i];
  const n = list.length;
  const go = (k: number) => {
    setProgress(0);
    setI(((k % n) + n) % n);
  };

  useEffect(() => {
    const v = vid.current;
    if (!v) return;
    if (inView && !paused) v.play().catch(() => setPaused(true));
    else v.pause();
  }, [inView, paused, i]);

  const words = r.quote ? r.quote.split(/\s+/) : [];
  const w = Math.min(words.length - 1, Math.floor(progress * words.length));
  const start = Math.floor(w / CHUNK) * CHUNK;
  const cohort = r.cohort && cohortNames[r.cohort] ? { slug: r.cohort, name: cohortNames[r.cohort] } : undefined;

  return (
    <>
      {/* Ambient glow from the current clip */}
      <AnimatePresence>
        <motion.div key={r.name} aria-hidden initial={{ opacity: 0 }} animate={{ opacity: 0.35 }} exit={{ opacity: 0 }} transition={{ duration: 1 }} className="pointer-events-none absolute inset-0 scale-125 blur-[80px]">
          {r.poster ? <MediaFrame seed={`ambient-${r.name}`} src={r.poster} alt="" reveal={false} animatedFallback={false} className="absolute inset-0" sizes="400px" /> : null}
        </motion.div>
      </AnimatePresence>
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,#070a1a_80%)]" />

      <div className="shell relative grid grid-cols-1 gap-x-12 gap-y-10 lg:grid-cols-12 lg:gap-y-8">
        <div className="lg:col-span-7 lg:col-start-6 lg:row-start-1 lg:self-end">{head}</div>
        <div className="lg:col-span-5 lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:self-center [perspective:1400px]">
          <motion.div ref={box} style={tilt} className="relative mx-auto w-full max-w-[22rem]">
            <div className="relative aspect-[9/16] overflow-hidden rounded-[1.8rem] bg-panel shadow-[0_60px_120px_-40px_rgba(0,0,0,0.9),0_0_0_1px_rgba(255,255,255,0.12)] [-webkit-mask-image:-webkit-radial-gradient(white,black)] [transform:translateZ(0)]">
              <video
                key={r.video}
                ref={vid}
                src={videoUrl(r.video)}
                poster={r.poster ? imgUrl(r.poster, 720) : undefined}
                muted={muted}
                playsInline
                preload="metadata"
                onTimeUpdate={(e) => setProgress(e.currentTarget.currentTime / (e.currentTarget.duration || 1))}
                onEnded={() => (n > 1 ? go(i + 1) : setPaused(true))}
                className="absolute inset-0 h-full w-full object-cover"
                aria-label={`Video review by ${r.name}`}
              />
              <div className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-black/60 to-transparent" />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />

              {/* segmented progress */}
              <div className="absolute inset-x-4 top-4 flex gap-1.5">
                {list.map((x, k) => (
                  <span key={x.name} className="h-1 flex-1 overflow-hidden rounded-full bg-white/30">
                    <span className="block h-full bg-white" style={{ width: `${k < i ? 100 : k === i ? progress * 100 : 0}%` }} />
                  </span>
                ))}
              </div>

              {/* controls */}
              <div className="absolute right-3 top-8 flex gap-2">
                <button type="button" onClick={() => setPaused((v) => !v)} aria-label={paused ? "Play review" : "Pause review"} className="grid size-10 place-items-center rounded-full bg-black/45 text-white backdrop-blur hover:bg-black/65">
                  {paused ? <Play className="size-4" /> : <Pause className="size-4" />}
                </button>
                <button type="button" onClick={() => setMuted((v) => !v)} aria-label={muted ? "Turn sound on" : "Mute"} className="grid size-10 place-items-center rounded-full bg-black/45 text-white backdrop-blur hover:bg-black/65">
                  {muted ? <VolumeX className="size-4" /> : <Volume2 className="size-4" />}
                </button>
              </div>
              {muted ? (
                <button type="button" onClick={() => setMuted(false)} className="absolute left-4 top-9 rounded-full bg-white/90 px-3 py-1.5 text-xs font-bold text-[#0e1430]">
                  Tap for sound
                </button>
              ) : null}

              {/* lower third */}
              <AnimatePresence mode="wait">
                <motion.div key={r.name} initial={{ x: -40, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: -40, opacity: 0 }} transition={{ duration: 0.45, ease }} className="absolute bottom-28 left-4 right-4">
                  <span className="inline-block bg-[#ffe36e] px-2.5 py-1 font-display text-lg font-extrabold leading-none text-[#0e1430] [font-stretch:85%]">{r.name}</span>
                  <span className="block w-fit bg-[#0e1430]/85 px-2.5 py-1 text-xs text-white">{[r.context, cohort?.name].filter(Boolean).join(" · ")}</span>
                </motion.div>
              </AnimatePresence>

              {/* captions */}
              {r.quote ? (
              <p aria-hidden className="absolute inset-x-4 bottom-6 text-center font-display text-[1.45rem] font-extrabold leading-tight text-white [font-stretch:85%] [text-shadow:0_2px_12px_rgba(0,0,0,0.7)]">
                {reduce
                  ? r.quote
                  : words.slice(start, start + CHUNK).map((word, k) => (
                      <span key={`${start}-${k}`} className={cn("mx-[0.12em] inline-block transition-[color,transform] duration-150", start + k === w ? "scale-110 text-[#ffe36e]" : start + k < w ? "text-white" : "text-white/55")}>
                        {word}
                      </span>
                    ))}
              </p>
              ) : null}
              <p className="sr-only">{r.quote ? `${r.name}: “${r.quote}”` : `Video review by ${r.name}, ${r.context}`}</p>
            </div>
            {n > 1 ? (
              <div className="mt-4 flex justify-center gap-3">
                <button type="button" onClick={() => go(i - 1)} aria-label="Previous review" className="grid size-11 place-items-center rounded-full border border-white/15 hover:border-white/40">
                  <ChevronLeft className="size-5" />
                </button>
                <button type="button" onClick={() => go(i + 1)} aria-label="Next review" className="grid size-11 place-items-center rounded-full border border-white/15 hover:border-white/40">
                  <ChevronRight className="size-5" />
                </button>
              </div>
            ) : null}
          </motion.div>
        </div>

        <div className="lg:col-span-7 lg:col-start-6 lg:row-start-2 lg:self-start">
          <AnimatePresence mode="wait">
            <motion.div key={r.name} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.4, ease }} className="paper sheet-shadow rounded-xl">
              <div className="paper-body py-7">
                {r.before ? (
                  <p className="text-lg leading-[var(--rule)] text-[#3d4560]">
                    Before: <Struck text={r.before} reduce={reduce} />
                  </p>
                ) : null}
                {r.after ? <p className="hand text-[1.6rem] leading-[var(--rule)] text-[#2340c7]">Now: {r.after}</p> : null}
                <p className="mt-2 text-sm leading-[var(--rule)] text-[#59617e]">
                  {r.name}, {r.context}
                  {cohort ? (
                    <>
                      {" · "}
                      <Link href={`/programs/${cohort.slug}`} className="font-semibold text-[#2340c7] underline underline-offset-4">
                        {cohort.name}
                      </Link>
                    </>
                  ) : null}
                  {r.reel ? (
                    <>
                      {" · "}
                      <a href={r.reel} target="_blank" rel="noopener noreferrer" className="font-semibold text-[#2340c7] underline underline-offset-4">
                        Watch on Instagram
                      </a>
                    </>
                  ) : null}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>

          {n > 1 ? (
            <div className="mt-8">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-muted">More reviews</p>
              <ul className="no-scrollbar mt-3 flex gap-3 overflow-x-auto pb-2">
                {list.map((x, k) => (
                  <li key={x.name} className="shrink-0">
                    <button
                      type="button"
                      onClick={() => go(k)}
                      aria-current={k === i ? "true" : undefined}
                      aria-label={`Play review by ${x.name}`}
                      className={cn("group relative block w-24 overflow-hidden rounded-xl border-2 transition-colors", k === i ? "border-[#ffe36e]" : "border-transparent hover:border-white/30")}
                    >
                      <span className="relative block aspect-[9/14] bg-panel">
                        {x.poster ? <MediaFrame seed={`thumb-${x.name}`} src={x.poster} alt="" reveal={false} className="absolute inset-0 transition-transform duration-500 group-hover:scale-105" sizes="96px" /> : null}
                        <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-2 text-left text-[11px] font-semibold leading-tight text-white">{x.name}</span>
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
          {ctas}
        </div>
      </div>
    </>
  );
}

/** Text crossed out in red pen; the stroke draws each time a new review comes up. */
function Struck({ text, reduce }: { text: string; reduce: boolean }) {
  return (
    <span className="relative inline-block">
      <span className="text-[#59617e]">{text}</span>
      <svg aria-hidden viewBox="0 0 300 20" preserveAspectRatio="none" className="absolute -left-[2%] top-1/2 h-[0.7em] w-[104%] -translate-y-1/2 overflow-visible">
        <motion.path d="M3 13C70 7 150 11 220 6S285 8 297 7" fill="none" stroke="#d9302c" strokeWidth="5" strokeLinecap="round" initial={reduce ? false : { pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.5, delay: 0.3 }} />
      </svg>
      <span className="sr-only"> (crossed out)</span>
    </span>
  );
}

/* ---------------- Before the first reviews ---------------- */

function Waiting({ tilt, reduce, head, ctas }: { tilt: Tilt; reduce: boolean; head: React.ReactNode; ctas: React.ReactNode }) {
  return (
    <>
      <div aria-hidden className="pointer-events-none absolute inset-0 opacity-30 blur-[70px]">
        <div className="absolute left-[10%] top-[20%] h-[50%] w-[40%] rounded-full bg-[#d9302c]/40" />
        <div className="absolute bottom-[10%] right-[10%] h-[50%] w-[40%] rounded-full bg-[#3157ff]/40" />
      </div>
      <div className="shell relative grid grid-cols-1 gap-x-12 gap-y-10 lg:grid-cols-12 lg:gap-y-8">
        <div className="lg:col-span-7 lg:col-start-6 lg:row-start-1 lg:self-end">{head}</div>
        <div className="lg:col-span-5 lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:self-center [perspective:1400px]">
          <motion.div aria-hidden style={tilt} className="relative mx-auto w-full max-w-[22rem]">
            <div className="relative aspect-[9/16] overflow-hidden rounded-[1.8rem] bg-panel shadow-[0_60px_120px_-40px_rgba(0,0,0,0.9),0_0_0_1px_rgba(255,255,255,0.12)] [-webkit-mask-image:-webkit-radial-gradient(white,black)] [transform:translateZ(0)]">
              <MediaFrame seed="reviews-waiting" src={photos.classroomLaptop.url} video={videos.studying.base} alt="" reveal={false} className="absolute inset-0" imgClassName="blur-[6px] scale-110" />
              <div className="absolute inset-0 bg-[#070a1a]/55" />
              <Viewfinder reduce={reduce} />
              <p className="hand absolute inset-x-6 top-1/2 -translate-y-1/2 text-center text-[1.9rem] leading-tight text-white [text-shadow:0_2px_14px_rgba(0,0,0,0.8)]">
                first reviews are being recorded
              </p>
            </div>
          </motion.div>
        </div>
        <div className="lg:col-span-7 lg:col-start-6 lg:row-start-2 lg:self-start">
          <ul className="grid grid-cols-3 gap-3 sm:max-w-md">
            {[1, 2, 3].map((k) => (
              <li key={k} className="grid aspect-[9/14] place-items-center rounded-xl border-2 border-dashed border-white/15 p-2 text-center">
                <span>
                  <span className="block font-display text-sm font-bold text-white/70">Review {String(k).padStart(2, "0")}</span>
                  <span className="hand mt-1 block text-[1.05rem] leading-tight text-[#a9c1ff]">reserved for a builder</span>
                </span>
              </li>
            ))}
          </ul>
          {ctas}
        </div>
      </div>
    </>
  );
}

function Viewfinder({ reduce }: { reduce: boolean }) {
  const [t, setT] = useState(0);
  useEffect(() => {
    if (reduce) return;
    const id = window.setInterval(() => setT((x) => x + 1), 1000 / 25);
    return () => window.clearInterval(id);
  }, [reduce]);
  const f = t % 25;
  const s = Math.floor(t / 25);
  const tc = `00:${String(Math.floor(s / 60) % 60).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}:${String(f).padStart(2, "0")}`;
  const corner = "absolute size-8 border-white/85";
  return (
    <div className="absolute inset-0 font-mono text-[11px] text-white">
      <span className={`${corner} left-5 top-5 border-l-2 border-t-2`} />
      <span className={`${corner} right-5 top-5 border-r-2 border-t-2`} />
      <span className={`${corner} bottom-5 left-5 border-b-2 border-l-2`} />
      <span className={`${corner} bottom-5 right-5 border-b-2 border-r-2`} />
      <span className="absolute left-8 top-8 flex items-center gap-1.5 font-bold">
        <span className={cn("size-2.5 rounded-full bg-[#ff3b3b]", !reduce && "animate-pulse")} /> REC
      </span>
      <span className="absolute right-8 top-8">{tc}</span>
      <span className="absolute bottom-8 left-8">4K · 30 fps</span>
      <span className="absolute bottom-8 right-8 flex items-center gap-1">
        <span className="h-2.5 w-5 rounded-[2px] border border-white/85 p-[1px]">
          <span className="block h-full w-3/4 bg-white/85" />
        </span>
      </span>
      <span className="absolute left-1/2 top-1/2 size-14 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/40" />
    </div>
  );
}
