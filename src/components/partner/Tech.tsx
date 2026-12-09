"use client";

import { motion, type MotionValue } from "motion/react";
import { cn } from "@/lib/cn";

const CELL = 56; // must match .tx-grid background-size

/**
 * Background for the partner pages: a fine blue grid that fades out towards the edges,
 * soft blue/violet glows, and thin lights running along a few of the grid lines.
 * `x`/`y` are optional pointer-parallax values (px). Render it first inside a
 * `relative isolate` section.
 */
export function TechSky({ x, y, runs = true, className }: { x?: MotionValue<number>; y?: MotionValue<number>; runs?: boolean; className?: string }) {
  return (
    <div aria-hidden className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}>
      <div className="tx-glow left-[-8%] top-[-10%] h-[55%] w-[45%] bg-[rgba(49,87,255,0.22)]" />
      <div className="tx-glow bottom-[-12%] right-[-6%] h-[55%] w-[42%] bg-[rgba(123,61,255,0.16)] [animation-delay:-9s]" />
      <div className="tx-glow right-[22%] top-[18%] h-[30%] w-[26%] bg-[rgba(56,214,255,0.08)] [animation-delay:-4s]" />
      <motion.div style={x ? { x, y } : undefined} className="absolute -inset-[4%]">
        <div className="tx-grid absolute inset-0 [mask-image:radial-gradient(75%_65%_at_50%_45%,#000_25%,transparent_78%)]">
          {runs ? (
            <>
              {[3, 7, 11].map((r, i) => (
                <span key={`x${r}`} className="tx-run-x" style={{ top: r * CELL, animationDelay: `${-i * 3.1}s`, animationDuration: `${8 + i * 2}s` }} />
              ))}
              {[5, 14, 21].map((c, i) => (
                <span key={`y${c}`} className="tx-run-y" style={{ left: c * CELL, animationDelay: `${-i * 4.2}s`, animationDuration: `${10 + i * 2}s` }} />
              ))}
            </>
          ) : null}
        </div>
      </motion.div>
    </div>
  );
}
