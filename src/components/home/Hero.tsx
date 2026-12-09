"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll, useTransform } from "motion/react";
import { BeemaBuilding, BeemaStreet, LampPost, RoadSign, Skyline } from "./BeemaBuilding";
import { MediaFrame } from "@/components/media/MediaFrame";
import { WhatsAppIcon } from "@/components/icons";
import { site } from "@/content/site";
import { photos, videos } from "@/content/stock";
import { telUrl, whatsappUrl } from "@/lib/contact";
import { useIntroDone } from "@/lib/intro";
import { useFit } from "@/lib/use-fit";
import { useMedia } from "@/lib/use-media";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { useImmersive } from "@/lib/immersive";
import { useSceneMode, type SceneMode } from "@/lib/scene-mode";
import { cn } from "@/lib/cn";
import { atCentres } from "@/lib/where";

const ease = [0.16, 1, 0.3, 1] as const;
const INSIDE = videos.classroomTeam;

/** Offset of `el` inside `ancestor`, ignoring CSS transforms (so it can be measured mid-zoom). */
function offsetWithin(el: HTMLElement, ancestor: HTMLElement) {
  let x = 0;
  let y = 0;
  let n: HTMLElement | null = el;
  while (n && n !== ancestor) {
    x += n.offsetLeft;
    y += n.offsetTop;
    n = n.offsetParent as HTMLElement | null;
  }
  return { x, y };
}

/**
 * "Window on Beema Road". Act one: the building at night under a neon SKILASTRA sign, every
 * lit window playing someone coding. As you scroll, the camera dives into the middle window.
 * Act two: you're inside the classroom (full-screen footage), with the details, the buttons
 * (the first screen, HeroStart, comes before this). On a phone held upright the headline comes first, then the building pins
 * and the camera dives into the window the same way, and the rest of act two follows.
 * Reduced motion and phones held sideways get both acts stacked.
 */
export function Hero() {
  const mode = useSceneMode();
  return <HeroScene key={mode} mode={mode} />;
}

function HeroScene({ mode }: { mode: SceneMode }) {
  const section = useRef<HTMLElement>(null);
  const pinBox = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const world = useRef<HTMLDivElement>(null);
  const target = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const ready = useIntroDone();
  const go = ready && !reduce;
  const desktop = useMedia("(min-width: 1024px)");
  const animate = mode === "wide";
  const phone = mode === "phone";
  useImmersive(pinBox, phone);
  // Act two sits above the strip of tape that overlaps the bottom of the hero; on a very
  // short screen it's drawn a little smaller rather than slide under the tape.
  const actTwoBox = useRef<HTMLDivElement>(null);
  const actTwoCopy = useRef<HTMLDivElement>(null);
  const fit = useFit(actTwoBox, actTwoCopy, animate);
  const geo = useRef({ ox: 0, oy: 0, dx: 0, dy: 0, s: 8 });
  const [origin, setOrigin] = useState("50% 50%");
  const tel = telUrl();
  const wa = whatsappUrl(site.whatsappMessages.demo);
  
  // On a phone only the building is pinned, so its own container drives the camera.
  const { scrollYProgress: p } = useScroll({ target: phone ? pinBox : section, offset: ["start start", "end end"] });
  const z = useTransform(p, [0.1, 0.6], [0, 1]);
  const scale = useTransform(z, (v) => Math.pow(geo.current.s, v * v * (3 - 2 * v)));
  const x = useTransform(z, (v) => geo.current.dx * Math.min(1, v * 1.6));
  const y = useTransform(z, (v) => geo.current.dy * Math.min(1, v * 1.6));
  const actOne = useTransform(p, [0.05, 0.18], [1, 0]);
  const actOneVis = useTransform(p, (v) => (v < 0.2 ? "visible" : "hidden"));
  const inside = useTransform(p, [0.46, 0.6], [0, 1]);
  const actTwo = useTransform(p, [0.6, 0.72], [0, 1]);
  const actTwoY = useTransform(p, [0.6, 0.75], [40, 0]);
  const actTwoVis = useTransform(p, (v) => (v > 0.58 ? "visible" : "hidden"));
  const note = useTransform(p, [0, 0.12], [1, 0]);
  // While the camera moves, let the browser scale the building as one layer (no re-paint
  // per frame); at rest it's drawn crisp again.
  const willChange = useTransform(z, (v) => (v > 0.002 && v < 0.998 ? "transform" : "auto"));
  // The classroom footage only loads and plays once you're about to step inside.
  const [insideOn, setInsideOn] = useState(false);
  useMotionValueEvent(p, "change", (v) => setInsideOn(v > 0.34));

  // Measure where the target window sits so the zoom lands exactly on it.
  useEffect(() => {
    if (!animate && !phone) return;
    const measure = () => {
      const st = stage.current;
      const w = world.current;
      const t = target.current;
      if (!st || !w || !t) return;
      const o = offsetWithin(t, w);
      const ox = o.x + t.offsetWidth / 2;
      const oy = o.y + t.offsetHeight / 2;
      geo.current = {
        ox,
        oy,
        dx: st.clientWidth / 2 - ox,
        dy: st.clientHeight / 2 - oy,
        s: Math.max(st.clientWidth / t.offsetWidth, st.clientHeight / t.offsetHeight) * 1.15,
      };
      setOrigin(`${ox}px ${oy}px`);
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (stage.current) ro.observe(stage.current);
    return () => ro.disconnect();
  }, [animate, phone]);

  const show = (delay: number) =>
    reduce ? {} : { initial: { opacity: 0, y: 18 }, animate: go ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }, transition: { duration: 0.8, ease, delay } };

  /* ---------- Act one: the headline ---------- */
  // What happens here, in four verbs: write code, train AI, ship products, pitch startups.
  const headline = (
    <div className="max-w-[44rem]">
      <motion.p {...show(0)} className="flex items-start gap-3 text-[clamp(0.92rem,1.1vw,1.02rem)] font-semibold text-[#a9c1ff]">
        <motion.span
          aria-hidden
          className="mt-[0.72em] h-px w-10 shrink-0 origin-left bg-gradient-to-r from-[#a9c1ff] to-transparent"
          initial={reduce ? false : { scaleX: 0 }}
          animate={go || reduce ? { scaleX: 1 } : { scaleX: 0 }}
          transition={{ duration: 0.9, ease, delay: 0.15 }}
        />
        {/* The brand travels; this line says exactly where you can study today. */}
        <span>
          Coding, AI and startups. <span className="whitespace-nowrap">Offline, at {atCentres()}.</span>
        </span>
      </motion.p>
      <h2 id="scene-title" className="mt-5 font-display text-[clamp(2.8rem,min(5.7vw,9.5vh),5.9rem)] font-extrabold leading-[0.94] [font-stretch:80%] [@media(max-height:820px)]:mt-3">
        <span className="sr-only">
          Code it, train it, ship it, pitch it: learn coding and AI, build real products and pitch your startup at {site.name}, a tech, AI and marketing startup
          ecosystem for India&apos;s cities, with its first centre in {site.location.city}.
        </span>
        <span aria-hidden className="block">
          <CineLine text="Code it. Train it." run={go} still={reduce} delay={0.2} />
          <CineLine text="Ship it. Pitch it." run={go} still={reduce} delay={0.5} lit />
        </span>
      </h2>
      <motion.p {...show(0.9)} className="t-lead mt-7 max-w-[32rem] text-ink-soft [@media(max-height:820px)]:mt-5">
        Write real code, train AI models, ship real apps, and pitch your idea on stage at Skilastra Tank. Every concept explained properly first, then built with
        your own hands, with mentors in the room.
      </motion.p>
      <motion.div {...show(1.05)}>
        <Beats still={reduce} />
      </motion.div>
      <motion.div {...show(1.15)} className="mt-8 flex flex-wrap gap-3 [@media(max-height:820px)]:mt-6">
        <a href="#first-month" className="btn btn-primary !min-h-[3.3rem] !px-6">
          Book your demo
        </a>
        <Link href="/programs" className="btn btn-ghost !min-h-[3.3rem]">
          See cohorts and fees
        </Link>
      </motion.div>
      {/* The promise behind the button: try a demo first. */}
      <motion.p {...show(1.3)} className="mt-5 text-balance text-[0.95rem] text-ink-soft [@media(max-height:820px)]:mt-3">
        Demo classes are open. Book yours, then decide.
      </motion.p>
    </div>
  );

  const scrollHint = (
    <motion.p
      initial={reduce ? false : { opacity: 0 }}
      animate={go || reduce ? { opacity: 1 } : { opacity: 0 }}
      transition={{ delay: 1.6, duration: 0.6 }}
      className="hand mt-10 flex items-center gap-3 text-2xl text-[#a9c1ff] [@media(max-height:820px)]:hidden"
    >
      <svg aria-hidden viewBox="0 0 24 40" className="h-9 w-5 [animation:float_2.4s_ease-in-out_infinite]">
        <path d="M12 3v32m0 0-8-8m8 8 8-8" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      scroll to walk in
    </motion.p>
  );

  /* ---------- Act two: inside ---------- */
  const insideHead = (
    <>
      <p className="hand text-[clamp(1.5rem,2.4vw,2.1rem)] text-[#ffe36e]">{animate || phone ? "you're in." : "come on in."}</p>
      <h2 className="t-mega mt-2 max-w-[15ch] !text-[clamp(2.6rem,5.6vw,5.4rem)] short:!text-[clamp(2.4rem,min(4.6vw,8.6vh),4.6rem)]">Explained by a mentor. Built by you.</h2>
    </>
  );
  const insideText = (
    <>
      <p className="t-lead mt-6 max-w-[34rem] text-chalk/85 short:mt-4 short:text-[1.05rem]">
        Every class runs the same way: a short explanation on the board, then laptops open and you build it yourself while the mentor walks the room. Each module ends
        with a project you can show, and ideas worth building can go on stage at Skilastra Tank.
      </p>
      <div className="mt-8 flex flex-wrap items-center gap-3 short:mt-6">
        <Link href="/dewas#visit" className="btn btn-primary !min-h-[3.4rem] !px-6 text-[1.05rem]">
          Visit the centre
        </Link>
        {wa ? (
          <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn-wa !min-h-[3.4rem] !px-5 text-[1.05rem]">
            <WhatsAppIcon className="size-5" /> WhatsApp us
          </a>
        ) : null}
        <Link href="/programs" className="btn btn-ghost !min-h-[3.4rem] text-[1.05rem]">
          See cohorts and fees
        </Link>
      </div>
      {tel ? (
        <a href={tel} className="hand mt-5 inline-flex items-center gap-2 text-2xl text-chalk/85 hover:text-white short:mt-3">
          or just call {site.contact.phoneDisplay}
        </a>
      ) : null}
    </>
  );
  const insideCopy = (
    <div className="grid items-center gap-12 lg:grid-cols-12">
      <div className="lg:col-span-7">
        {insideHead}
        {insideText}
      </div>
    </div>
  );

  const noteEl = (
    <motion.span
      style={animate || phone ? { opacity: note } : undefined}
      className="hand pointer-events-none absolute bottom-[calc(100%+0.8cqw)] right-[62%] z-20 flex items-end whitespace-nowrap rounded-md bg-[#090c1d]/90 px-[1.4cqw] py-[0.5cqw] text-[3cqw] leading-none text-[#ffe36e] shadow-[0_6px_18px_rgba(0,0,0,0.5)]"
    >
      that&apos;s us
      <svg viewBox="0 0 40 30" className="-mb-[1.6cqw] ml-[0.6cqw] h-[3.4cqw] w-[4.4cqw] overflow-visible">
        <path d="M2 6c14 2 24 8 32 20m0 0-9-3m9 3 1-9" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </motion.span>
  );

  /* ---------- Phone: headline, then the building pins and the camera dives in ---------- */
  if (phone) {
    return (
      <section ref={section} aria-labelledby="scene-title" id="walk-in" className="grain relative isolate bg-[linear-gradient(180deg,#070b1f_0%,#141a45_55%,#2a1e52_100%)] pt-10">
        <div className="shell">{headline}</div>
        <div ref={pinBox} className="relative mt-6 h-[270vh]">
          <div ref={stage} className="stage overflow-hidden">
            <motion.div ref={world} className="absolute inset-0" style={{ scale, x, y, transformOrigin: origin, willChange }}>
              <div aria-hidden className="absolute inset-x-0 bottom-0 h-[55%] bg-[radial-gradient(70%_80%_at_50%_100%,rgba(210,60,255,0.2),transparent_70%)]" />
              <Skyline side="left" />
              <Skyline side="right" />
              <div className="absolute inset-x-0 bottom-[3.75rem] mx-auto w-[min(86vw,26rem,calc((100svh-var(--header-h)-5.25rem)*0.585))]">
                <BeemaBuilding ref={target} neonOn={ready} compact note={noteEl} />
              </div>
              <div className="absolute inset-x-0 bottom-0">
                <BeemaStreet />
              </div>
            </motion.div>
            <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_95%_at_50%_45%,transparent_55%,rgba(3,5,14,0.55)_100%)]" />
            <motion.div aria-hidden style={{ opacity: inside, willChange: "opacity" }} className="pointer-events-none absolute inset-0">
              <MediaFrame seed="hero-inside" src={photos.computerLab.url} video={insideOn ? INSIDE.base : undefined} alt="" reveal={false} className="absolute inset-0" sizes="100vw" />
              <div className="absolute inset-0 bg-gradient-to-b from-[#0e1430]/35 via-[#0e1430]/70 to-[#0e1430]/95" />
            </motion.div>
            <motion.div style={{ opacity: actTwo, y: actTwoY, visibility: actTwoVis }} className="absolute inset-x-0 bottom-0 top-0 flex items-end pb-[12%]">
              <div className="shell">{insideHead}</div>
            </motion.div>
            <p className="absolute right-4 top-3 text-xs text-white/45">Stock footage</p>
          </div>
        </div>
        <div className="relative pb-[clamp(6rem,10vw,9rem)] pt-4">
          <div aria-hidden className="absolute inset-0 -z-10 bg-[#0e1430]" />
          <div className="shell grid gap-14">
            <div>{insideText}</div>
          </div>
        </div>
      </section>
    );
  }

  /* ---------- Static layout: phones held sideways, reduced motion ---------- */
  if (!animate) {
    return (
      <section ref={section} aria-labelledby="scene-title" id="walk-in" className="grain relative isolate overflow-hidden bg-[linear-gradient(180deg,#070b1f_0%,#141a45_55%,#2a1e52_100%)] pt-10 md:pt-14">
        {desktop ? (
          // Reduced motion on a wide screen: headline beside the building, no camera move.
          <div className="relative">
            <Skyline side="left" />
            <Skyline side="right" />
            <div className="shell relative grid grid-cols-12 items-end gap-10">
              <div className="col-span-6 self-center pb-16">{headline}</div>
              <div className="col-span-6">
                <div className="ml-auto w-full max-w-[36rem]">
                  <BeemaBuilding ref={target} neonOn={ready} note={noteEl} />
                </div>
              </div>
            </div>
            <BeemaStreet />
          </div>
        ) : (
          <>
            <div className="shell">{headline}</div>
            <div className="relative mt-12">
              <Skyline side="left" />
              <Skyline side="right" />
              <div className="relative mx-auto w-[min(92vw,30rem)]">
                <BeemaBuilding ref={target} neonOn={ready} compact note={noteEl} />
              </div>
              <BeemaStreet />
            </div>
          </>
        )}
        <div className="relative pb-[clamp(6rem,10vw,9rem)] pt-16">
          <div className="absolute inset-0 -z-10">
            <MediaFrame seed="hero-inside-static" src={photos.computerLab.url} video={INSIDE.base} alt="" className="absolute inset-0" />
            <div className="absolute inset-0 bg-[#0e1430]/85" />
          </div>
          <div className="shell">{insideCopy}</div>
          <p className="shell mt-10 text-xs text-white/45">Stock footage</p>
        </div>
      </section>
    );
  }

  /* ---------- Pinned camera-dive layout: desktop ---------- */
  return (
    <section ref={section} aria-labelledby="scene-title" id="walk-in" className="relative h-[340vh]">
      <div ref={stage} className="stage grain overflow-hidden bg-[linear-gradient(180deg,#060a1c_0%,#10163d_55%,#271b4f_100%)]">
        {/* The world the camera moves through */}
        <motion.div ref={world} className="absolute inset-0" style={{ scale, x, y, transformOrigin: origin, willChange }}>
          <div aria-hidden className="absolute inset-x-0 bottom-0 h-[55%] bg-[radial-gradient(60%_80%_at_70%_100%,rgba(210,60,255,0.18),transparent_70%)]" />
          <Skyline side="left" />
          <Skyline side="right" />
          <div className="absolute bottom-[clamp(4.5rem,9vw,7.5rem)] right-[7%] w-[min(42vw,calc((100svh_-_var(--header-h)_-_13rem)/1.16))]">
            <BeemaBuilding ref={target} neonOn={ready} note={noteEl} />
          </div>
          <LampPost className="absolute bottom-[clamp(4.5rem,9vw,7.5rem)] right-[2%]" />
          <RoadSign className="absolute bottom-[clamp(4.5rem,9vw,7.5rem)] left-[44%] max-xl:hidden" />
          <div className="absolute inset-x-0 bottom-0">
            <BeemaStreet />
          </div>
        </motion.div>
        {/* a soft vignette, like a lens */}
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_95%_at_55%_45%,transparent_55%,rgba(3,5,14,0.55)_100%)]" />

        {/* Act one copy */}
        <motion.div aria-hidden style={{ opacity: actOne, willChange: "opacity" }} className="pointer-events-none absolute inset-y-0 left-0 w-[58%] bg-gradient-to-r from-[#060a1c]/85 via-[#060a1c]/55 to-transparent" />
        <motion.div style={{ opacity: actOne, visibility: actOneVis, willChange: "opacity" }} className="absolute inset-y-0 left-0 flex w-[46%] items-center [@media(max-height:820px)]:items-start [@media(max-height:820px)]:pt-[4vh]">
          <div className="shell !pr-0">
            {headline}
            {scrollHint}
          </div>
        </motion.div>

        {/* Inside the classroom: crisp full-screen footage takes over from the zoomed window */}
        <motion.div aria-hidden style={{ opacity: inside, willChange: "opacity" }} className="pointer-events-none absolute inset-0">
          <MediaFrame seed="hero-inside" src={photos.computerLab.url} video={insideOn ? INSIDE.base : undefined} alt="" reveal={false} className="absolute inset-0" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0e1430]/95 via-[#0e1430]/75 to-[#0e1430]/35" />
        </motion.div>

        {/* Act two copy */}
        <motion.div
          ref={actTwoBox}
          style={{ opacity: actTwo, y: actTwoY, visibility: actTwoVis, willChange: "opacity, transform" }}
          className="absolute inset-x-0 top-0 bottom-[calc(clamp(3rem,5vw,5rem)+4vw)] flex items-center pt-4"
        >
          <div ref={actTwoCopy} className="shell clear-float w-full" style={fit < 1 ? { scale: fit } : undefined}>
            {insideCopy}
          </div>
        </motion.div>
        <p className="absolute right-6 top-4 text-xs text-white/45">Stock footage</p>
      </div>
    </section>
  );
}

/**
 * One line of the hero headline, revealed word by word: each word rises out of its own mask
 * with a slight turn, like a title in a film. `lit` gives the line a soft blue-violet fill
 * with a slow light passing along it every few seconds (word by word, so it travels).
 */
function CineLine({ text, run, still, delay = 0, lit = false }: { text: string; run: boolean; still: boolean; delay?: number; lit?: boolean }) {
  const words = text.split(" ");
  return (
    <span className="block">
      {words.map((w, i) => (
        <span key={i}>
          <span className="inline-block overflow-hidden pb-[0.1em] -mb-[0.1em] align-bottom">
            <motion.span
              className={cn("inline-block origin-bottom-left", lit && "hero-lit")}
              style={lit ? { animationDelay: `${2.2 + delay + i * 0.14}s` } : undefined}
              initial={still ? false : { y: "108%", rotate: 6 }}
              animate={run || still ? { y: "0%", rotate: 0 } : { y: "108%", rotate: 6 }}
              transition={{ duration: 1, delay: delay + i * 0.085, ease: [0.16, 1, 0.3, 1] }}
            >
              {w}
            </motion.span>
          </span>
          {i < words.length - 1 ? " " : null}
        </span>
      ))}
    </span>
  );
}

/** How every class runs, in three beats (theory, then practice, then a project); a light moves from one to the next. */
const BEATS = ["Theory", "Practice", "Project"];

function Beats({ still }: { still: boolean }) {
  return (
    <ol aria-label="How every class works" className={cn("mt-7 flex flex-wrap items-center gap-x-3 gap-y-2 text-[0.98rem] font-semibold [@media(max-height:820px)]:mt-5", still && "beats-still")}>
      {BEATS.map((b, i) => (
        <li key={b} className="flex items-center gap-3">
          <span className="beat flex items-center gap-2" style={{ animationDelay: `${i * 1.4}s` }}>
            <span aria-hidden className="beat-dot size-2 shrink-0 rounded-full" style={{ animationDelay: `${i * 1.4}s` }} />
            {b}
          </span>
          {i < BEATS.length - 1 ? (
            <span aria-hidden className="relative block h-px w-8 shrink-0 overflow-hidden bg-white/15 max-[359px]:hidden sm:w-12">
              <span className="beat-run absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-[#ffe36e] to-transparent" style={{ animationDelay: `${i * 1.4 + 0.6}s` }} />
            </span>
          ) : null}
        </li>
      ))}
    </ol>
  );
}
