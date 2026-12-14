"use client";

import { useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { MediaFrame } from "@/components/media/MediaFrame";
import { partner } from "@/content/partner";
import { photos, videos, type PhotoKey, type VideoKey } from "@/content/stock";
import { cn } from "@/lib/cn";
import { useFit } from "@/lib/use-fit";
import { useImmersive } from "@/lib/immersive";
import { useSceneMode, type SceneMode } from "@/lib/scene-mode";

type Slide = { group: string; title: string; body: string; photo: PhotoKey; video?: VideoKey };

const SLIDES: Slide[] = [
  ...partner.city.map((c, i) => ({
    group: "What your city gets",
    title: c.big,
    body: c.body,
    ...([
      { photo: "classroomLaptop", video: "studying" },
      { photo: "laptopsRoom", video: "presentation" },
      { photo: "campusGroup", video: "campusWalk" },
    ] as const)[i],
  })),
  ...partner.business.map((b, i) => ({
    group: "Why it works for you",
    title: b.title,
    body: b.body,
    ...([{ photo: "computerLab", video: "classroomTeam" }, { photo: "projectorRoom" }, { photo: "whiteboard" }, { photo: "socialSigns" }] as const)[i],
  })),
  { group: "The terms", title: "Plain terms, in writing", body: partner.honest, photo: "handsIn" },
];
const N = SLIDES.length;
const pad = (n: number) => String(n).padStart(2, "0");
const ease = [0.16, 1, 0.3, 1] as const;

/**
 * "The case for your city", presented like a deck: on desktop the section pins and each
 * scroll step moves to the next slide. The words change in place and the picture wipes
 * across to the next one. On a phone held upright the picture sits above the words and the
 * deck plays the same way. Reduced motion gets the slides as a simple list.
 */
export function PartnerDeck() {
  const mode = useSceneMode();
  return <Deck key={mode} mode={mode} />;
}

function Deck({ mode }: { mode: SceneMode }) {
  const ref = useRef<HTMLElement>(null);
  const pinBox = useRef<HTMLDivElement>(null);
  const animate = mode === "wide";
  const phone = mode === "phone";
  // Phone: the words get the height the picture leaves, smaller if the screen is short.
  const textBox = useRef<HTMLDivElement>(null);
  const text = useRef<HTMLDivElement>(null);
  const fit = useFit(textBox, text, phone);
  const { scrollYProgress: p } = useScroll({ target: phone ? pinBox : ref, offset: ["start start", "end end"] });
  useImmersive(pinBox, phone);
  const [active, setActive] = useState(0);
  useMotionValueEvent(p, "change", (v) => setActive(Math.min(N - 1, Math.max(0, Math.floor(v * N * 0.999)))));

  const head = (
    <h2 id="deck-title" className="t-h2">
      The case for your city
    </h2>
  );

  if (!animate && !phone) {
    return (
      <section ref={ref} aria-labelledby="deck-title" data-deck="The case" className="section bg-[#060912]">
        <div className="shell">
          {head}
          <ol className="mt-10 grid gap-x-8 gap-y-12 md:grid-cols-2">
            {SLIDES.map((s, i) => (
              <li key={s.title} className="min-w-0">
                <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-white/10">
                  <MediaFrame seed={`deck-${i}`} src={photos[s.photo].url} video={s.video ? videos[s.video].base : undefined} alt="" className="absolute inset-0" sizes="(max-width: 768px) 100vw, 50vw" />
                  {!s.video && photos[s.photo].credit.source !== "Skilastra" ? <span className="absolute bottom-3 right-3 rounded-full bg-black/45 px-2 py-0.5 text-[10px] text-white/75">Stock photo</span> : null}
                </div>
                <p className="mt-5 text-sm font-semibold text-[#9db7ff]">
                  {pad(i + 1)} · {s.group}
                </p>
                <h3 className="mt-1.5 font-display text-[1.7rem] font-extrabold leading-tight [font-stretch:85%]">{s.title}</h3>
                <p className="mt-2 max-w-lg leading-relaxed text-chalk/70">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    );
  }

  const s = SLIDES[active];

  const pictures = (sizes: string): ReactNode =>
    SLIDES.map((sl, i) => {
      const shownNow = i <= active;
      return (
        <div
          key={sl.title}
          aria-hidden
          className="absolute inset-0 transition-[clip-path] duration-[950ms] ease-[cubic-bezier(0.7,0,0.2,1)]"
          style={{ zIndex: i, clipPath: shownNow ? "inset(0 0 0 0)" : "inset(0 0 0 100%)" }}
        >
          <div className={cn("absolute inset-0 transition-transform duration-[1600ms] ease-out", i === active ? "scale-100" : "scale-[1.08]")}>
            <MediaFrame
              seed={`deck-${i}`}
              src={photos[sl.photo].url}
              video={sl.video && Math.abs(i - active) <= 1 ? videos[sl.video].base : undefined}
              alt=""
              reveal={false}
              eager={Math.abs(i - active) <= 1}
              className="absolute inset-0"
              sizes={sizes}
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#060912]/70 via-transparent to-transparent" />
        </div>
      );
    });

  const progress = (
    <div aria-hidden className="flex items-center gap-4">
      <div className="flex flex-1 gap-1.5">
        {SLIDES.map((_, i) => (
          <span key={i} className="h-[3px] flex-1 overflow-hidden rounded-full bg-white/10">
            <span className={cn("block h-full origin-left rounded-full bg-[#5b8cff] transition-transform duration-500", i <= active ? "scale-x-100" : "scale-x-0")} />
          </span>
        ))}
      </div>
      <span className="font-display text-sm font-bold tabular-nums text-white/55">
        {pad(active + 1)} / {pad(N)}
      </span>
    </div>
  );

  const srDeck = (
    <ol className="sr-only">
      {SLIDES.map((sl) => (
        <li key={sl.title}>
          <h3>{sl.title}</h3>
          <p>{sl.body}</p>
        </li>
      ))}
    </ol>
  );

  if (phone) {
    return (
      <section ref={ref} aria-labelledby="deck-title" data-deck="The case" className="relative bg-[#060912] pt-20">
        <div className="shell">{head}</div>
        {srDeck}
        <div ref={pinBox} className="relative" style={{ height: `${N * 50 + 80}vh` }}>
          <div className="stage flex flex-col gap-4 overflow-hidden px-[var(--gutter)] pb-5 pt-3">
            <div className="relative aspect-[16/10] shrink-0 overflow-hidden rounded-2xl border border-white/10 bg-[#0a0f20]">
              {pictures("100vw")}
              {!s.video && photos[s.photo].credit.source !== "Skilastra" ? <span className="absolute bottom-3 right-3 z-[20] rounded-full bg-black/45 px-2 py-0.5 text-[10px] text-white/75">Stock photo</span> : null}
            </div>
            {progress}
            <div ref={textBox} aria-hidden className="min-h-0 flex-1">
              <div ref={text} style={fit < 1 ? { scale: fit, transformOrigin: "0% 0%" } : undefined}>
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div key={active} initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -14 }} transition={{ duration: 0.4, ease }}>
                    <p className="text-sm font-semibold text-[#9db7ff]">{s.group}</p>
                    <h3 className="mt-1.5 font-display text-[1.8rem] font-extrabold leading-[1] [font-stretch:85%]">{s.title}</h3>
                    <p className="mt-3 text-[1.02rem] leading-relaxed text-chalk/70">{s.body}</p>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section ref={ref} aria-labelledby="deck-title" data-deck="The case" className="relative bg-[#060912]" style={{ height: `${N * 55 + 100}vh` }}>
      <div className="stage overflow-hidden">
        <div className="shell clear-float grid h-full grid-cols-12 items-center gap-12 pb-8 pt-4">
          <div className="col-span-5 flex h-[min(calc(100svh_-_var(--header-h)_-_4rem),42rem)] flex-col">
            {head}
            <div className="relative mt-auto">
              <p aria-hidden className="font-display text-[clamp(6rem,11vw,10rem)] font-extrabold leading-[0.8] tabular-nums text-transparent [-webkit-text-stroke:1px_rgba(157,183,255,0.35)] [font-stretch:80%]">
                {pad(active + 1)}
              </p>
              <div aria-hidden className="mt-6 min-h-[13rem]">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div key={active} initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -18 }} transition={{ duration: 0.45, ease }}>
                    <p className="text-sm font-semibold text-[#9db7ff]">{s.group}</p>
                    <h3 className="mt-2 font-display text-[clamp(2rem,3.3vw,3rem)] font-extrabold leading-[1] [font-stretch:85%]">{s.title}</h3>
                    <p className="mt-4 max-w-md text-lg leading-relaxed text-chalk/70">{s.body}</p>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
            {/* the full deck for screen readers; the animated slide above is visual only */}
            {srDeck}
            {/* slide progress */}
            <div className="mt-8">{progress}</div>
          </div>

          <div className="relative col-span-7 h-[min(calc(100svh_-_var(--header-h)_-_4rem),42rem)] overflow-hidden rounded-[1.75rem] border border-white/10 bg-[#0a0f20]">
            {pictures("60vw")}
            {!s.video && photos[s.photo].credit.source !== "Skilastra" ? <span className="absolute bottom-4 right-4 z-[20] rounded-full bg-black/45 px-2 py-0.5 text-[10px] text-white/75">Stock photo</span> : null}
          </div>
        </div>
      </div>
    </section>
  );
}
