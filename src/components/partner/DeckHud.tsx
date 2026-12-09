"use client";

import { useEffect, useState } from "react";

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * A small slide counter in the corner (desktop only; on a short laptop screen the copy reaches
 * that corner, so it stays hidden there), so the page reads like a presentation:
 * "03 / 06  The room", with a bar for how far through the page you are. It reads the
 * sections marked with data-deck, in page order. It shows while you scroll and fades away
 * when you stop (and on the last section, the form), so it never sits over what you're
 * reading. Decorative: the headings carry the content.
 */
export function DeckHud() {
  const [titles, setTitles] = useState<string[]>([]);
  const [index, setIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [moving, setMoving] = useState(false);

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>("[data-deck]"));
    const names = sections.map((s) => s.dataset.deck ?? "");
    let raf = 0;
    let idle = 0;
    const update = () => {
      raf = 0;
      const mid = window.innerHeight * 0.5;
      let k = 0;
      sections.forEach((s, i) => {
        if (s.getBoundingClientRect().top <= mid) k = i;
      });
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setIndex(k);
      setProgress(max > 0 ? Math.min(1, window.scrollY / max) : 0);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
      // Show while scrolling, step aside when the reader stops, so it never covers what they read.
      setMoving(true);
      window.clearTimeout(idle);
      idle = window.setTimeout(() => setMoving(false), 1400);
    };
    // Defer the first read so it isn't a synchronous state update inside the effect.
    raf = requestAnimationFrame(() => {
      setTitles(names);
      update();
    });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(idle);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  if (!titles.length) return null;
  return (
    <div
      aria-hidden
      className={`pointer-events-none fixed bottom-6 left-6 z-40 hidden transition-[opacity,transform] duration-500 lg:block short:!hidden ${moving && index < titles.length - 1 ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"}`}
    >
      <div className="w-60 overflow-hidden rounded-2xl border border-white/10 bg-[#0a0f20]/95 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.8)]">
        <div className="flex items-baseline gap-3 px-4 pb-2.5 pt-3">
          <span className="font-display text-xl font-extrabold tabular-nums leading-none text-chalk">{pad(index + 1)}</span>
          <span className="font-display text-sm font-bold tabular-nums text-white/35">/ {pad(titles.length)}</span>
          <span key={index} className="ml-auto min-w-0 text-right text-sm font-semibold leading-snug text-chalk/75">
            {titles[index]}
          </span>
        </div>
        <div className="h-[2px] bg-white/10">
          <div className="h-full origin-left bg-[#5b8cff]" style={{ transform: `scaleX(${progress})` }} />
        </div>
      </div>
    </div>
  );
}
