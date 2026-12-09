"use client";

import { useEffect, useRef, useState } from "react";
import { community } from "@/content/community";
import { useReducedMotion } from "@/lib/use-reduced-motion";

const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const WIDTH = 13;

/** One row of split-flap letters that shuffles and settles on its word when `run` turns true. */
function FlapWord({ word, run, delay }: { word: string; run: boolean; delay: number }) {
  const target = word.padEnd(WIDTH, " ").slice(0, WIDTH);
  const reduce = useReducedMotion();
  const [shown, setShown] = useState(() => " ".repeat(WIDTH));
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (!run) return;
    if (reduce) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- show the final word straight away
      setShown(target);
      return;
    }
    const t0 = performance.now() + delay;
    let id = 0;
    const step = () => {
      const t = performance.now() - t0;
      if (t < 0) {
        id = window.setTimeout(step, 40);
        return;
      }
      let done = true;
      const next = target
        .split("")
        .map((c, i) => {
          if (c === " ") return " ";
          // Each cell settles a little later than the one before it.
          if (t > 260 + i * 70) return c;
          done = false;
          return CHARS[Math.floor(Math.random() * CHARS.length)];
        })
        .join("");
      setShown(next);
      setTick((n) => n + 1);
      if (!done) id = window.setTimeout(step, 55);
    };
    step();
    return () => window.clearTimeout(id);
  }, [run, reduce, target, delay]);

  return (
    <span aria-hidden className="inline-flex">
      {shown.split("").map((c, i) => (
        <span key={i} className="flap-cell">
          <span key={`${tick}-${c}`}>{c === " " ? " " : c}</span>
        </span>
      ))}
    </span>
  );
}

/**
 * "What you'll get" as a railway-station departure board. When it scrolls into view each
 * row's letters flip through the alphabet and land on the benefit.
 */
export function FlapBoard() {
  const ref = useRef<HTMLDivElement>(null);
  const [run, setRun] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setRun(true);
          io.disconnect();
        }
      },
      { threshold: 0.25 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section aria-labelledby="get-title" className="section bg-deep">
      <div className="shell">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 id="get-title" className="t-display">
            What you&apos;ll get
          </h2>
          <p className="hand -rotate-1 text-2xl text-[#ffe36e]">now boarding</p>
        </div>

        <div ref={ref} className="mt-10 overflow-hidden rounded-2xl border border-[#2a2f45] bg-[#0b0e18] p-4 shadow-[inset_0_2px_0_rgba(255,255,255,0.04),0_40px_80px_-40px_rgba(0,0,0,0.9)] sm:p-6 md:p-8">
          <div className="mb-4 hidden grid-cols-[auto_1fr_auto] items-center gap-6 border-b border-white/10 pb-3 text-sm font-semibold text-[#ffe9a6]/70 md:grid">
            <span className="w-[calc(13*1.17em)] text-[clamp(1rem,2.6vw,1.5rem)]">
              <span className="text-sm">What</span>
            </span>
            <span>What it means</span>
            <span>Status</span>
          </div>
          <ul className="flex flex-col divide-y divide-white/[0.06]">
            {community.benefits.map((b, i) => (
              <li key={b.flap} className="grid gap-2 py-3 md:grid-cols-[auto_1fr_auto] md:items-center md:gap-6">
                <span className="text-[clamp(1rem,2.6vw,1.5rem)]">
                  <span className="sr-only">{b.flap.toLowerCase()}</span>
                  <FlapWord word={b.flap} run={run} delay={i * 140} />
                </span>
                <span className="text-[1.02rem] text-ink-soft">{b.line}</span>
                <span className="inline-flex items-center gap-2 text-sm font-semibold text-[#4ade80]">
                  <span aria-hidden className="size-2 rounded-full bg-[#4ade80] [animation:blink_1.4s_steps(2)_infinite]" />
                  Now boarding
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
