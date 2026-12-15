"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring, useTransform, type MotionValue } from "motion/react";
import { BookOpen, Bookmark, Camera, Heart, MessageCircle, PenLine, Play, Send, Upload, Video, X } from "lucide-react";
import { MediaFrame } from "@/components/media/MediaFrame";
import { SocialIcon, WhatsAppIcon } from "@/components/icons";
import { reels, reelSteps, type Reel } from "@/content/reels";
import { site } from "@/content/site";
import { photos, videos } from "@/content/stock";
import { whatsappUrl } from "@/lib/contact";
import { useFit } from "@/lib/use-fit";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { useImmersive } from "@/lib/immersive";
import { useSceneMode, type SceneMode } from "@/lib/scene-mode";
import { cn } from "@/lib/cn";

const STEP_ICONS = [BookOpen, PenLine, Video, Upload];
const ease = [0.16, 1, 0.3, 1] as const;

const media = (r: Reel) => ({
  video: r.video ?? (r.stockVideo ? videos[r.stockVideo].base : undefined),
  poster: r.poster ?? (r.stockPhoto ? photos[r.stockPhoto].url : undefined),
});

/**
 * "Our builders, on camera": builders teach what they've learned in Instagram reels. On desktop
 * the section pins: a deck of phones fans out into a hand as you scroll, then the spotlight moves
 * from phone to phone, each one playing its reel. On a phone held upright the words come
 * first, then the hand of phones pins and fans out the same way. Otherwise a swipeable row.
 */
export function ReelRoom() {
  const mode = useSceneMode();
  return <Reels key={mode} mode={mode} />;
}

function Reels({ mode }: { mode: SceneMode }) {
  const list = reels.filter((r) => !r.sample || site.flags.showSampleContent).slice(0, 5);
  const ref = useRef<HTMLElement>(null);
  const pinBox = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const phone = mode === "phone";
  const animate = mode === "wide";
  // On a short laptop screen the copy beside the phones is drawn a little smaller to fit.
  const box = useRef<HTMLDivElement>(null);
  const copyBox = useRef<HTMLDivElement>(null);
  const fit = useFit(box, copyBox, animate);
  const n = list.length;
  const mid = Math.floor((n - 1) / 2);
  const [active, setActive] = useState(mid);
  const [watching, setWatching] = useState<Reel | null>(null);
  const { scrollYProgress: p } = useScroll({ target: phone ? pinBox : ref, offset: ["start start", "end end"] });
  useImmersive(pinBox, phone);
  const fanRaw = useTransform(p, [0.04, 0.34], [0, 1]);
  const fan = useSpring(fanRaw, { stiffness: 120, damping: 24 });
  const wordX = useTransform(p, [0, 1], ["8%", "-38%"]);
  useMotionValueEvent(p, "change", (v) => {
    const a = v < 0.38 ? mid : Math.min(n - 1, Math.floor(((v - 0.38) / 0.58) * n));
    setActive(a);
  });
  const ig = site.social.find((s) => s.platform === "instagram");
  const wa = whatsappUrl("Hi Skilastra, I'd like to know how builders get featured in your reels.");
  if (!n) return null;
  const current = list[active] ?? list[0];

  const intro = (
    <div>
      <p className="hand text-[clamp(1.4rem,2.2vw,1.9rem)] text-[#ff8fb3]">filmed at the centre</p>
      <h2 id="reels-title" className="t-display mt-1 short:lg:!text-[clamp(2.2rem,3.8vw,3.4rem)]">
        The person behind the project matters.
      </h2>
      <p className="t-lead mt-5 max-w-xl text-chalk/85 short:lg:mt-3 short:lg:text-[1.02rem] short:lg:leading-relaxed">
        Meet the people learning and building at {site.name}. Watch them explain a problem, demonstrate a project and describe their contribution. We publish
        approved student work with credit and consent.
      </p>
    </div>
  );

  const extra = (
    <div>
      <ol className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-2 short:lg:mt-5">
        {reelSteps.map((s, i) => {
          const Icon = STEP_ICONS[i];
          return (
            <li key={s.title} className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 short:lg:p-3">
              <span className="flex items-center gap-2 font-display text-sm font-bold text-[#ff8fb3]">
                <Icon aria-hidden className="size-4" /> {String(i + 1).padStart(2, "0")}
              </span>
              <span className="mt-2 block font-display text-lg font-bold leading-tight [font-stretch:90%]">{s.title}</span>
              <span className="mt-1 block text-sm leading-snug text-muted">{s.body}</span>
            </li>
          );
        })}
      </ol>
      <div className="mt-8 flex flex-wrap gap-3 short:lg:mt-5">
        {ig ? (
          <a
            href={ig.href}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary !bg-[linear-gradient(135deg,#f58529,#dd2a7b_45%,#8134af_80%)] !shadow-[0_4px_0_#5a1e78]"
          >
            <SocialIcon platform="instagram" className="size-4" /> Follow us on Instagram
          </a>
        ) : null}
        <Link href="/programs" className={cn("btn", ig ? "btn-ghost" : "btn-primary")}>
          Choose your mission
        </Link>
        {!ig && wa ? (
          <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
            <WhatsAppIcon className="size-4" /> How do builders get featured?
          </a>
        ) : null}
      </div>
    </div>
  );

  const copy = (
    <div>
      {intro}
      {extra}
    </div>
  );

  const player = watching ? createPortal(<ReelPlayer reel={watching} onClose={() => setWatching(null)} />, document.body) : null;

  const srList = (
    <ul className="sr-only">
      {list.map((r) => (
        <li key={r.caption}>
          Reel: {r.caption} ({r.topic}){r.builder ? `, by ${r.builder}` : ""}
          {r.sample ? ". Sample reel using stock footage." : ""}
        </li>
      ))}
    </ul>
  );

  const hand = (
    <>
      {/* sized by the screen's height too, leaving room above for the playing phone's lift */}
      {/* On a phone the hand drifts toward the reel that's playing, so it's never off the edge. */}
      <motion.div
        aria-hidden
        animate={{ x: phone ? -(active - (n - 1) / 2) * 23 : 0 }}
        transition={{ type: "spring", stiffness: 140, damping: 24 }}
        className="relative mx-auto h-[min(29rem,54svh)] @container/fan"
      >
        {list.map((r, i) => (
          <FanPhone key={r.caption} reel={r} i={i} k={i - (n - 1) / 2} fan={fan} active={i === active} n={n} tight={phone} />
        ))}
      </motion.div>
      {/* What's playing */}
      <div aria-live="polite" className="relative mx-auto mt-6 h-28 max-w-md text-center">
        <AnimatePresence mode="wait">
          <motion.div key={current.caption} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.3, ease }}>
            <span className="rounded-full bg-[#ff8fb3]/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#ff8fb3]">{current.topic}</span>
            <p className="mt-2 font-display text-xl font-bold leading-tight [font-stretch:90%]">{current.caption}</p>
            <p className="mt-1 text-xs text-muted">{current.sample ? "Sample reel · stock footage" : current.builder ? `by ${current.builder}` : ""}</p>
            {current.full ? (
              <button type="button" onClick={() => setWatching(current)} className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-sm font-bold text-[#0e1430] hover:bg-[#ffe36e]">
                <Play className="size-3.5 fill-current" aria-hidden /> Watch with sound
              </button>
            ) : null}
          </motion.div>
        </AnimatePresence>
      </div>
    </>
  );

  if (phone) {
    return (
      // overflow-x-clip, not overflow-hidden: a hidden overflow would stop the stage from sticking.
      <section ref={ref} aria-labelledby="reels-title" className="relative overflow-x-clip bg-night pt-[var(--section-y)]">
        <Glow />
        <div className="shell relative">{intro}</div>
        {srList}
        {player}
        <div ref={pinBox} className="relative mt-4 h-[260vh]">
          <div className="stage flex flex-col justify-center overflow-hidden">
            <motion.p
              aria-hidden
              style={{ x: wordX }}
              className="pointer-events-none absolute -bottom-[2%] left-0 whitespace-nowrap font-display text-[30vw] font-extrabold leading-none text-transparent [-webkit-text-stroke:1.5px_rgba(255,143,179,0.12)] [font-stretch:75%]"
            >
              ON CAMERA · ON CAMERA ·
            </motion.p>
            <div className="relative px-[var(--gutter)]">{hand}</div>
          </div>
        </div>
        <div className="shell relative pb-[var(--section-y)]">{extra}</div>
      </section>
    );
  }

  if (!animate) {
    return (
      <section ref={ref} aria-labelledby="reels-title" className="relative overflow-hidden bg-night py-[var(--section-y)]">
        <Glow />
        <div className="shell relative">{intro}</div>
        {srList}
        {player}
        <div className="no-scrollbar relative mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto px-[var(--gutter)] pb-6 lg:justify-center">
          {list.map((r, i) => (
            <div key={r.caption} className="w-[min(62vw,15rem)] shrink-0 snap-center lg:w-[12.5rem]">
              <Phone reel={r} active={i === 0} still={reduce} />
              {r.full ? (
                <button type="button" onClick={() => setWatching(r)} className="mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-sm font-bold text-[#0e1430] hover:bg-[#ffe36e]">
                  <Play className="size-3.5 fill-current" aria-hidden /> Watch with sound
                </button>
              ) : null}
            </div>
          ))}
        </div>
        <div className="shell relative mt-6">{extra}</div>
      </section>
    );
  }

  return (
    <section ref={ref} aria-labelledby="reels-title" className="relative h-[320vh] bg-night">
      <div ref={box} className="stage flex items-center overflow-hidden py-6">
        <Glow />
        <motion.p
          aria-hidden
          style={{ x: wordX }}
          className="pointer-events-none absolute -bottom-[3%] left-0 whitespace-nowrap font-display text-[16vw] font-extrabold leading-none text-transparent [-webkit-text-stroke:1.5px_rgba(255,143,179,0.1)] [font-stretch:75%]"
        >
          ON CAMERA · ON CAMERA ·
        </motion.p>
        <div className="shell clear-float relative grid w-full items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div ref={copyBox} style={fit < 1 ? { scale: fit, transformOrigin: "0% 50%" } : undefined}>
              {copy}
            </div>
          </div>
          <div className="relative lg:col-span-7">
            {srList}
        {player}
            {hand}
          </div>
        </div>
      </div>
    </section>
  );
}

/** The full reel, with sound and controls, over the page. Esc or the close button shuts it. */
function ReelPlayer({ reel, onClose }: { reel: Reel; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);
  return (
    <div role="dialog" aria-modal="true" aria-label={reel.caption} className="fixed inset-0 z-[200] grid place-items-center bg-black/85 p-4 backdrop-blur-sm" onClick={onClose}>
      <div className="relative h-[min(88svh,52rem)] aspect-[9/16] max-w-full" onClick={(e) => e.stopPropagation()}>
        <video src={reel.full} poster={reel.poster} controls autoPlay playsInline className="h-full w-full rounded-2xl bg-black object-contain" />
        <button type="button" onClick={onClose} aria-label="Close" autoFocus className="absolute -right-2 -top-2 grid size-10 place-items-center rounded-full bg-white text-[#0e1430] shadow-lg hover:bg-[#ffe36e]">
          <X className="size-5" aria-hidden />
        </button>
      </div>
    </div>
  );
}

function Glow() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0">
      <div className="absolute -right-[10%] top-[10%] h-[60%] w-[55%] rounded-full bg-[radial-gradient(closest-side,rgba(221,42,123,0.22),transparent)]" />
      <div className="absolute -left-[10%] bottom-0 h-[50%] w-[45%] rounded-full bg-[radial-gradient(closest-side,rgba(129,52,175,0.22),transparent)]" />
    </div>
  );
}

function FanPhone({ reel, i, k, fan, active, n, tight }: { reel: Reel; i: number; k: number; fan: MotionValue<number>; active: boolean; n: number; tight: boolean }) {
  // Deck → hand: spread sideways (in % of the phone's own width), rotate, and drop the outer ones on an arc.
  // On a phone the hand is held tighter, so the outer phones stay on the screen.
  const spread = tight ? 33 : 44;
  const turn = tight ? 4 : 6;
  const x = useTransform(fan, (v) => `${k * (6 + spread * v)}%`);
  const y = useTransform(fan, (v) => `${k * k * 3.2 * v}%`);
  const rotate = useTransform(fan, (v) => k * (2.5 + turn * v));
  const [fanned, setFanned] = useState(false);
  useMotionValueEvent(fan, "change", (v) => setFanned(v > 0.9));
  return (
    <motion.div
      style={{ x, y, rotate, willChange: "transform", zIndex: active ? 30 : 20 - Math.abs(Math.round(k * 2)) - (i > n / 2 ? 1 : 0) }}
      className="absolute left-1/2 top-0 -ml-[calc(clamp(7.5rem,min(13vw,24cqw,22.5svh),13rem)/2)] w-[clamp(7.5rem,min(13vw,24cqw,22.5svh),13rem)] origin-bottom"
    >
      <motion.div
        animate={{
          scale: active ? 1.1 : fanned ? 0.93 : 1,
          y: active && fanned ? -18 : 0,
          opacity: !fanned || active ? 1 : 0.6,
        }}
        transition={{ type: "spring", stiffness: 220, damping: 26 }}
      >
        <Phone reel={reel} active={active} />
      </motion.div>
    </motion.div>
  );
}

/** A phone playing a reel, with an Instagram-style overlay (no counts). Purely visual. */
function Phone({ reel, active, still = false }: { reel: Reel; active: boolean; still?: boolean }) {
  const m = media(reel);
  return (
    <div className="@container">
      <div className="relative aspect-[9/19] rounded-[13cqw] bg-[#05070f] p-[3cqw] shadow-[0_40px_80px_-30px_rgba(0,0,0,0.9),inset_0_0_0_1.5px_rgba(255,255,255,0.14)]">
        <div className="relative h-full overflow-hidden rounded-[10.5cqw] bg-panel">
          {m.video || m.poster ? (
            <MediaFrame seed={`reel-${reel.caption}`} src={m.poster} video={m.video} alt="" reveal={false} playFirst={active} className="absolute inset-0" sizes="15rem" />
          ) : null}
          <div className="absolute inset-x-0 top-0 h-[30%] bg-gradient-to-b from-black/60 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-[45%] bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
          <span className="absolute left-1/2 top-[2.5cqw] h-[6cqw] w-[26cqw] -translate-x-1/2 rounded-full bg-black/90" />
          {/* progress */}
          <span className="absolute inset-x-[5cqw] top-[11cqw] h-[1.2cqw] overflow-hidden rounded-full bg-white/30">
            {active && !still ? (
              <motion.span
                className="block h-full bg-white"
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 6, ease: "linear", repeat: Infinity }}
              />
            ) : null}
          </span>
          <span className="absolute inset-x-[5cqw] top-[16cqw] flex items-center justify-between text-white">
            <span className="font-display text-[7cqw] font-bold">Reels</span>
            <Camera className="size-[7cqw]" />
          </span>
          {reel.sample ? (
            <span className="absolute right-[5cqw] top-[26cqw] rounded bg-black/50 px-[2cqw] py-[0.6cqw] text-[4cqw] text-white/80">Sample · stock</span>
          ) : null}
          {/* right rail */}
          <span className="absolute bottom-[34cqw] right-[4cqw] flex flex-col items-center gap-[6cqw] text-white">
            <Heart className={cn("size-[9cqw]", active && "fill-[#ff3b6b] text-[#ff3b6b]")} />
            <MessageCircle className="size-[9cqw]" />
            <Send className="size-[9cqw]" />
            <Bookmark className="size-[9cqw]" />
          </span>
          {/* bottom */}
          <span className="absolute inset-x-[5cqw] bottom-[6cqw] block pr-[16cqw] text-white">
            <span className="flex items-center gap-[2.5cqw]">
              <span className="grid size-[11cqw] place-items-center rounded-full bg-[conic-gradient(#f58529,#dd2a7b,#8134af,#f58529)] p-[0.8cqw]">
                <span className="grid size-full place-items-center rounded-full bg-[#0e1430]">
                  <Image src={site.media.logo ?? "/media/brand/skilastra-mark.png"} alt="" width={32} height={32} className="size-[6cqw]" />
                </span>
              </span>
              <span className="font-display text-[5.6cqw] font-bold">{site.name}</span>
              <span className="rounded-[1.5cqw] border border-white/60 px-[2cqw] py-[0.4cqw] text-[4.2cqw] font-semibold">Follow</span>
            </span>
            <span className="mt-[2.5cqw] line-clamp-2 block text-[5cqw] leading-snug">{reel.caption}</span>
            <span className="mt-[2.5cqw] inline-block rounded-full bg-black/40 px-[3cqw] py-[0.8cqw] text-[4.2cqw] font-semibold">
              #{reel.topic.replace(/\s+/g, "")}
            </span>
          </span>
        </div>
      </div>
    </div>
  );
}
