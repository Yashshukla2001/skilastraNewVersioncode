"use client";

import Image from "next/image";
import { AnimatePresence, motion, useMotionValue, useTransform } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { site } from "@/content/site";
import { INTRO_EVENT, INTRO_KEY } from "@/lib/intro-keys";
import { cn } from "@/lib/cn";

const split = [0.76, 0, 0.24, 1] as const;
const settle = [0.16, 1, 0.3, 1] as const;
const MIN_MS = 1900;
const MAX_MS = 3600;

/**
 * Intro loader, once per browser session. Clean and technical: a dark screen with a fine grid
 * and one slow scan line, corner brackets like a viewfinder, the mark inside a ring that fills
 * as the page loads, SKILASTRA rising in letter by letter with one light passing across, a
 * segmented bar and a 000–100 count.
 * - When loading finishes the content fades, a line of light draws across the middle and the
 *   screen splits open along it (top half up, bottom half down), so the page appears from the middle.
 * - An inline <head> script decides before paint whether to show it (no flash on revisits).
 * - Progress follows window load + fonts: at least MIN_MS, at most MAX_MS. It runs on a
 *   motion value, so the loader doesn't re-render React on every frame while the page loads.
 * - Only transforms and opacity move (plus the ring's stroke, on one small element).
 * - Click, tap, Esc, Enter or Space skips it. No-JS never sees it.
 */
export function Loader() {
  const [active, setActive] = useState(true);
  const [exiting, setExiting] = useState(false);
  const progress = useMotionValue(0);
  const count = useTransform(progress, (v) => String(Math.round(v * 100)).padStart(3, "0"));
  const done = useRef(false);

  const finish = useCallback(() => {
    if (done.current) return;
    done.current = true;
    progress.set(1);
    setExiting(true);
    try {
      sessionStorage.setItem(INTRO_KEY, "1");
    } catch {
      /* private mode: it just plays again next time */
    }
    // Hand over to the page as the screen starts to open, so its entrance plays underneath.
    window.setTimeout(() => {
      document.documentElement.classList.remove("sk-loading");
      window.dispatchEvent(new CustomEvent("scroll-lock", { detail: false }));
      window.dispatchEvent(new Event(INTRO_EVENT));
    }, 420);
    window.setTimeout(() => setActive(false), 1300);
  }, [progress]);

  useEffect(() => {
    const html = document.documentElement;
    if (!html.classList.contains("sk-loading")) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- head script already decided to skip
      setActive(false);
      return;
    }
    window.dispatchEvent(new CustomEvent("scroll-lock", { detail: true }));

    const t0 = performance.now();
    let ready = document.readyState === "complete";
    const onLoad = () => (ready = true);
    window.addEventListener("load", onLoad);
    let fontsReady = false;
    document.fonts?.ready.then(() => (fontsReady = true)).catch(() => (fontsReady = true));

    let raf = 0;
    let shown = 0;
    const tick = () => {
      const t = performance.now() - t0;
      const target = ready && fontsReady && t > MIN_MS ? 1 : Math.min(0.9, (t / MIN_MS) * 0.9);
      shown += (target - shown) * 0.12;
      progress.set(Math.min(1, shown + 0.004));
      if (shown > 0.995 || t > MAX_MS) return finish();
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" || e.key === "Enter" || e.key === " ") finish();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("load", onLoad);
      window.removeEventListener("keydown", onKey);
    };
  }, [finish, progress]);

  const letters = site.wordmark.split("");
  const half = (dir: -1 | 1) => ({
    initial: false as const,
    animate: exiting ? { y: `${dir * 100}%` } : { y: "0%" },
    transition: { duration: 0.9, ease: split, delay: exiting ? 0.3 : 0 },
  });
  const corner = "absolute size-5 border-[#7f9bff]/55 sm:size-7";

  return (
    <AnimatePresence>
      {active ? (
        <motion.div
          id="sk-loader"
          key="sk-loader"
          className="fixed inset-0 z-[100] cursor-pointer overflow-hidden"
          onClick={finish}
          role="status"
          aria-live="polite"
        >
          <span className="sr-only">Loading {site.name}. Press Escape to skip.</span>

          {/* ---- Two curtains: the dark screen, which splits open at the end ---- */}
          <motion.div aria-hidden {...half(-1)} className="absolute inset-x-0 top-0 h-[calc(50%+1px)] bg-[#04060e]" />
          <motion.div aria-hidden {...half(1)} className="absolute inset-x-0 bottom-0 h-[calc(50%+1px)] bg-[#04060e]" />

          {/* ---- Everything you see while loading (fades just before the split) ---- */}
          <motion.div
            aria-hidden
            className="absolute inset-0"
            initial={false}
            animate={exiting ? { opacity: 0, scale: 1.03 } : { opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          >
            <div className="ld-grid absolute inset-0" />
            <div className="absolute inset-0 bg-[radial-gradient(60%_55%_at_50%_46%,transparent_0%,rgba(4,6,14,0.55)_55%,#04060e_100%)]" />
            <div className="absolute inset-0 bg-[radial-gradient(40%_34%_at_50%_44%,rgba(70,100,255,0.2),transparent_72%)]" />
            <div className="ld-scan absolute inset-x-0 top-0 h-24" />

            {/* viewfinder corners */}
            <motion.div className="absolute inset-[var(--gutter)] sm:inset-8" initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1, ease: settle, delay: 0.1 }}>
              <span className={cn(corner, "left-0 top-0 border-l border-t")} />
              <span className={cn(corner, "right-0 top-0 border-r border-t")} />
              <span className={cn(corner, "bottom-0 left-0 border-b border-l")} />
              <span className={cn(corner, "bottom-0 right-0 border-b border-r")} />
            </motion.div>

            <motion.div
              className="absolute inset-x-0 top-0 flex items-start justify-between gap-4 px-[calc(var(--gutter)+1.6rem)] pt-[calc(var(--gutter)+1.4rem)] whitespace-nowrap text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-white/40 sm:px-14 sm:text-[0.68rem] sm:tracking-[0.3em] sm:pt-14"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.7 }}
            >
              <span>Powered by {site.poweredBy}</span>
              <span className="text-right">
                Started in {site.location.city}
                <span className="max-sm:hidden">, {site.location.regionShort}</span>
              </span>
            </motion.div>

            {/* the centre: ring + mark, title, bar, tagline */}
            <div className="absolute inset-0 flex flex-col items-center justify-center px-4">
              <motion.div initial={{ opacity: 0, scale: 0.88 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1, ease: settle, delay: 0.15 }} className="relative grid size-[7.5rem] place-items-center sm:size-36">
                <svg viewBox="0 0 120 120" className="absolute inset-0 size-full -rotate-90">
                  <circle cx="60" cy="60" r="56" fill="none" stroke="rgba(143,170,255,0.16)" strokeWidth="1" />
                  <motion.circle cx="60" cy="60" r="56" fill="none" stroke="url(#ldg)" strokeWidth="1.6" strokeLinecap="round" style={{ pathLength: progress }} />
                  <defs>
                    <linearGradient id="ldg" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0" stopColor="#38d6ff" />
                      <stop offset="0.55" stopColor="#5b8cff" />
                      <stop offset="1" stopColor="#c23cff" />
                    </linearGradient>
                  </defs>
                </svg>
                <span className="ld-orbit absolute inset-[7%] rounded-full border border-dashed border-[#8fa8ff]/25" />
                <span className="loader-glow absolute inset-[12%] rounded-full bg-[radial-gradient(closest-side,rgba(91,140,255,0.4),transparent)]" />
                <Image src={site.media.logo ?? "/media/brand/skilastra-mark.png"} alt="" width={96} height={96} className="relative size-11 sm:size-14" />
              </motion.div>

              <p className="mt-[clamp(1.4rem,4vh,2.4rem)] flex whitespace-nowrap font-display text-[clamp(2.2rem,9.4vw,5.6rem)] font-extrabold leading-[0.9] tracking-[0.05em] [font-stretch:118%]">
                {letters.map((l, i) => (
                  <motion.span
                    key={i}
                    className="loader-letter inline-block"
                    style={{ animationDelay: `${1.1 + i * 0.05}s` }}
                    initial={{ y: "0.4em", opacity: 0 }}
                    animate={{ y: "0em", opacity: 1 }}
                    transition={{ duration: 0.9, ease: settle, delay: 0.5 + i * 0.045 }}
                  >
                    {l}
                  </motion.span>
                ))}
              </p>

              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 1.1 }} className="mt-[clamp(1.4rem,4vh,2.2rem)] flex w-[min(15rem,64vw)] items-center gap-3">
                <span className="relative h-[3px] flex-1 overflow-hidden rounded-full bg-white/10">
                  <motion.span className="absolute inset-0 origin-left bg-[linear-gradient(90deg,#38d6ff,#5b8cff,#c23cff)]" style={{ scaleX: progress }} />
                  <span className="ld-ticks absolute inset-0" />
                </span>
                <motion.span className="w-9 text-right font-display text-[0.85rem] font-bold tabular-nums tracking-[0.1em] text-white/75">{count}</motion.span>
              </motion.div>

              <motion.p initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease: settle, delay: 1.25 }} className="mt-5 text-center text-[clamp(0.62rem,1vw,0.76rem)] font-semibold uppercase tracking-[0.42em] text-white/55">
                {site.positioning}
              </motion.p>
            </div>

            <div className="absolute inset-x-0 bottom-0 px-[calc(var(--gutter)+1.6rem)] pb-[calc(var(--gutter)+1.3rem)] text-[0.75rem] text-white/40 sm:px-14 sm:pb-14">
              Tap or press Esc to skip
            </div>
          </motion.div>

          {/* ---- The seam: a line of light that draws across as the screen opens ---- */}
          <motion.div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 top-1/2 h-px origin-center bg-[linear-gradient(90deg,transparent,#38d6ff_20%,#ffffff_50%,#c23cff_80%,transparent)]"
            initial={false}
            animate={exiting ? { scaleX: [0, 1, 1], opacity: [0, 1, 0] } : { scaleX: 0, opacity: 0 }}
            transition={{ duration: 0.9, ease: "easeInOut", times: [0, 0.45, 1] }}
          />
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
