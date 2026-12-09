"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useSpring, useTransform, type MotionValue } from "motion/react";
import { MediaFrame } from "@/components/media/MediaFrame";
import { WhatsAppIcon } from "@/components/icons";
import { beyondClass, type BeyondItem } from "@/content/ecosystem";
import { site } from "@/content/site";
import { photos, videos } from "@/content/stock";
import { whatsappUrl } from "@/lib/contact";
import { useMedia } from "@/lib/use-media";
import { useImmersive } from "@/lib/immersive";
import { useSceneMode, type SceneMode } from "@/lib/scene-mode";
import { cn } from "@/lib/cn";

const TILT = [-2.5, 1.8, -1.2, 2.2, -1.8];

/**
 * "More than classes": hackathons, startup builds, pitching, real projects and contests as a
 * row of event posters. On desktop the section pins and the row slides sideways as you
 * scroll, each poster straightening as it reaches the middle. On laptop-height screens the
 * heading moves to a column on the left, so the posters get the full height of the screen
 * instead of being cut off at the top and bottom. On a phone held upright the heading comes
 * first and then the row pins and slides the same way; otherwise it's a swipeable row.
 */
export function BeyondPosters() {
  const mode = useSceneMode();
  return <Beyond key={mode} mode={mode} />;
}

function Beyond({ mode }: { mode: SceneMode }) {
  const section = useRef<HTMLElement>(null);
  const pinBox = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLUListElement>(null);
  const low = useMedia("(max-height: 900px)");
  const phone = mode === "phone";
  const animate = mode !== "static";
  const split = mode === "wide" && low;
  const [distance, setDistance] = useState(0);
  const { scrollYProgress: p } = useScroll({ target: phone ? pinBox : section, offset: ["start start", "end end"] });
  useImmersive(pinBox, phone);
  const smooth = useSpring(p, { stiffness: 140, damping: 30, restDelta: 0.0005 });
  const x = useTransform(smooth, [0.05, 0.95], [0, -distance]);
  const pen = useTransform(smooth, [0.05, 0.95], [0, 1]);
  const wa = whatsappUrl(site.whatsappMessages.build);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    // How far the row has to travel so the last item ends up on screen.
    const measure = () => setDistance(Math.max(0, el.scrollWidth - el.clientWidth + 48));
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [split, phone]);

  const penLine = (
    <svg viewBox="0 0 600 14" preserveAspectRatio="none" className="h-3 w-full max-w-md overflow-visible" aria-hidden>
      <path d="M2 9C120 4 240 6 330 7S500 10 598 5" fill="none" stroke="rgba(255,255,255,.12)" strokeWidth="3" strokeLinecap="round" />
      <motion.path d="M2 9C120 4 240 6 330 7S500 10 598 5" fill="none" stroke="#ffe36e" strokeWidth="3" strokeLinecap="round" style={{ pathLength: pen }} />
    </svg>
  );

  const posters = (
    <>
      {beyondClass.map((item, i) => (
        <Poster key={item.slug} item={item} index={i} progress={smooth} total={beyondClass.length} animate={animate} split={split} phone={phone} />
      ))}
      <li className="flex w-[min(22rem,78vw)] shrink-0 snap-start flex-col justify-center">
        <p className="hand text-[2rem] leading-tight text-[#ffe36e]">and the big one:</p>
        <a href="#tank" className="mt-2 font-display text-[clamp(2.4rem,4vw,3.6rem)] font-extrabold leading-[0.95] [font-stretch:80%] hover:underline hover:decoration-[#ffe36e] hover:decoration-4 hover:underline-offset-8">
          Skilastra Tank
        </a>
        <p className="mt-3 text-ink-soft">Our pitch event. Keep scrolling.</p>
      </li>
    </>
  );

  if (phone) {
    return (
      <section ref={section} aria-labelledby="beyond-title" className="relative bg-deep pt-20">
        <div className="shell">
          <h2 id="beyond-title" className="t-display">
            More than classes
          </h2>
          <p className="t-lead mt-4 text-ink-soft">Hackathons, startup builds, pitching, real projects and coding contests. This is where you use what you learn, with a deadline and an audience.</p>
          {wa ? (
            <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn-wa mt-6">
              <WhatsAppIcon className="size-4" /> Ask what&apos;s coming up
            </a>
          ) : null}
        </div>
        <div ref={pinBox} className="relative mt-4 h-[300vh]">
          <div className="stage flex flex-col justify-center overflow-hidden">
            <motion.ul ref={track} style={{ x, willChange: "transform" }} className="flex gap-5 px-[var(--gutter)]" aria-label="Practical learning at Skilastra">
              {posters}
            </motion.ul>
            <div className="shell mt-5">{penLine}</div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section ref={section} aria-labelledby="beyond-title" className={cn("relative bg-deep", animate ? "h-[330vh]" : "py-20")}>
      <div className={cn(animate && "stage overflow-hidden", animate && (split ? "flex items-center" : "flex flex-col justify-center"))}>
        <div
          className={cn(
            split
              ? "relative z-20 flex h-full w-[clamp(19rem,31vw,27rem)] shrink-0 flex-col justify-center gap-6 bg-deep py-8 pl-[var(--gutter)] pr-6"
              : "shell flex flex-wrap items-end justify-between gap-6",
          )}
        >
          {/* posters slide in under the heading's edge */}
          {split ? <div aria-hidden className="pointer-events-none absolute inset-y-0 left-full w-14 bg-gradient-to-r from-deep to-transparent" /> : null}
          <div className="max-w-2xl">
            <h2 id="beyond-title" className={cn("t-display", split && "!text-[clamp(2.3rem,4vw,3.6rem)]")}>
              More than classes
            </h2>
            <p className={cn("mt-4 text-ink-soft", split ? "text-[1.05rem] leading-relaxed" : "t-lead")}>
              Hackathons, startup builds, pitching, real projects and coding contests. This is where you use what you learn, with a deadline and an audience.
            </p>
          </div>
          {wa ? (
            <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn-wa self-start">
              <WhatsAppIcon className="size-4" /> Ask what&apos;s coming up
            </a>
          ) : null}
          {split ? <div className="pt-2">{penLine}</div> : null}
        </div>

        <motion.ul
          ref={track}
          style={animate ? { x, willChange: "transform" } : undefined}
          className={cn(
            "flex gap-6 lg:gap-10",
            split ? "min-w-0 flex-1 items-center pl-8 pr-[var(--gutter)]" : "mt-10 pl-[var(--gutter)] pr-[var(--gutter)] lg:mt-12",
            !animate && "no-scrollbar snap-x snap-mandatory overflow-x-auto pb-6",
          )}
          aria-label="Practical learning at Skilastra"
        >
          {posters}
        </motion.ul>

        {animate && !split ? <div className="shell mt-10">{penLine}</div> : null}
      </div>
    </section>
  );
}

function Poster({
  item,
  index: i,
  progress,
  total,
  animate,
  split,
  phone = false,
}: {
  item: BeyondItem;
  index: number;
  progress: MotionValue<number>;
  total: number;
  animate: boolean;
  split: boolean;
  phone?: boolean;
}) {
  // Each poster is straightest around the moment it passes the middle of the screen.
  const mid = 0.08 + (i / Math.max(1, total)) * 0.85;
  const rotate = useTransform(progress, [mid - 0.25, mid, mid + 0.25], [TILT[i % TILT.length] * 2, 0, -TILT[i % TILT.length]]);
  const mediaX = useTransform(progress, [0, 1], ["6%", "-6%"]);
  const p = photos[item.photo];
  const v = item.video ? videos[item.video] : null;

  // Pinned: a fixed height that fits the screen. Swipeable row: at least a poster's height,
  // taller if the words need it (all posters in the row match the tallest one).
  const size = animate
    ? phone
      ? "h-[min(34rem,calc(100svh-var(--header-h)-5.5rem))]"
      : split
        ? "h-[min(34rem,calc(100svh-var(--header-h)-3.5rem))]"
        : "h-[min(34rem,70svh)]"
    : "h-full min-h-[min(34rem,max(26rem,70svh))]";
  // Phones: a little smaller type, so a poster's words fit a short screen.
  const title = phone ? "text-[clamp(1.9rem,8.6vw,2.4rem)]" : "text-[clamp(2.4rem,3.6vw,3.4rem)]";
  const pad = phone ? "p-5 pt-8" : "p-7 pt-10";
  // The photo takes whatever height the words leave, so the words are never cut off.
  const base = cn("relative flex w-[min(26rem,82vw)] shrink-0 snap-start flex-col overflow-hidden", size);
  const lines = (
    <ul className="mt-4 flex flex-wrap gap-2">
      {item.bits.map((b) => (
        <li key={b} className={cn("rounded-full border px-3 py-1 text-sm", item.tone === "screen" ? "border-white/25 text-chalk" : "border-black/20 text-[#2b2a1f]")}>
          {b}
        </li>
      ))}
    </ul>
  );

  return (
    <motion.li style={animate ? { rotate, willChange: "transform" } : { rotate: TILT[i % TILT.length] * 0.5 }} className="shrink-0 snap-start py-4">
      {item.tone === "screen" ? (
        <article className={cn(base, "rounded-2xl border border-white/10 bg-[#070b1f] shadow-[0_40px_80px_-30px_rgba(0,0,0,0.85)]")}>
          <motion.div className="absolute -inset-x-[8%] inset-y-0" style={animate ? { x: mediaX, willChange: "transform" } : undefined}>
            <MediaFrame seed={`poster-${item.slug}`} src={p.url} video={v?.base} alt="" reveal={false} className="absolute inset-0" sizes="26rem" />
          </motion.div>
          <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#070b1f] via-[#070b1f]/70 to-[#070b1f]/10" />
          <div className={cn("relative mt-auto", pad)}>
            <p className="hand text-2xl text-[#ffe36e]">{item.line}</p>
            <h3 className={cn("mt-2 font-display font-extrabold leading-[0.92] [font-stretch:78%]", title)}>{item.title}</h3>
            <p className={cn("mt-3 text-ink-soft", phone && "text-[0.95rem] leading-snug")}>{item.body}</p>
            {lines}
          </div>
          <span className="absolute right-4 top-3 text-xs text-white/50">Stock footage</span>
        </article>
      ) : item.tone === "paper" ? (
        <article className={cn(base, "paper sheet-shadow rounded-md")}>
          <div className="paper-body flex h-full flex-col pb-7 pt-8">
            <p className="hand text-2xl text-[#d9302c]">{item.line}</p>
            <h3 className={cn("mt-1 font-display font-extrabold leading-[0.92] [font-stretch:78%]", title)}>{item.title}</h3>
            <figure className={cn("polaroid relative flex min-h-0 w-[72%] flex-1 rotate-3 flex-col !pb-8", phone ? "mt-4" : "mt-6")}>
              <span aria-hidden className="tape absolute -top-3 left-1/2 h-6 w-20 -translate-x-1/2 -rotate-2" />
              <div className={cn("relative flex-1 overflow-hidden bg-panel", phone ? "min-h-[2.75rem]" : "min-h-[4.5rem]")}>
                <MediaFrame seed={`poster-${item.slug}`} src={p.url} alt="" reveal={false} className="absolute inset-0" sizes="18rem" />
              </div>
              <figcaption className="hand absolute inset-x-0 bottom-1.5 text-center text-base text-[#2340c7]">stock photo</figcaption>
            </figure>
            <p className={cn("mt-6 text-ink-soft", phone && "mt-4 text-[0.95rem] leading-snug")}>{item.body}</p>
          </div>
        </article>
      ) : (
        <article className={cn(base, "sticky-note text-[#2b2a1f]", phone ? "p-5" : "p-7")}>
          <span aria-hidden className="tape absolute -top-2 left-8 h-7 w-24 rotate-3" />
          <p className="hand mt-4 text-2xl text-[#2340c7]">{item.line}</p>
          <h3 className={cn("mt-1 font-display font-extrabold leading-[0.92] [font-stretch:78%]", title)}>{item.title}</h3>
          <div className={cn("relative flex-1 -rotate-2 overflow-hidden rounded-md shadow-lg", phone ? "mt-4 min-h-[2.75rem]" : "mt-6 min-h-[4.5rem]")}>
            <MediaFrame seed={`poster-${item.slug}`} src={p.url} alt="" reveal={false} className="absolute inset-0" sizes="22rem" />
          </div>
          <p className={cn("mt-5 text-[#4a4632]", phone && "mt-4 text-[0.95rem] leading-snug")}>{item.body}</p>
          {lines}
        </article>
      )}
    </motion.li>
  );
}

/** Small link list for other pages. */
export function BeyondLinks() {
  return (
    <ul className="flex flex-wrap gap-2">
      {beyondClass.map((b) => (
        <li key={b.slug} className="rounded-full border border-line px-3.5 py-1.5 text-chalk">
          {b.title}
        </li>
      ))}
      <li>
        <Link href="/#tank" className="block rounded-full border border-[#ffe36e]/60 px-3.5 py-1.5 text-[#ffe36e]">
          Skilastra Tank
        </Link>
      </li>
    </ul>
  );
}
