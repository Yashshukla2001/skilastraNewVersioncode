"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { cn } from "@/lib/cn";
import { useReducedMotion } from "@/lib/use-reduced-motion";

function Star() {
  return (
    <svg aria-hidden viewBox="0 0 20 20" className="mx-5 inline-block size-[0.55em] shrink-0 align-middle">
      <path d="M10 1.5c.6 4.6 3.4 7.6 8.5 8.5-5.1.9-7.9 3.9-8.5 8.5-.6-4.6-3.4-7.6-8.5-8.5 5.1-.9 7.9-3.9 8.5-8.5Z" fill="currentColor" />
    </svg>
  );
}

function Strip({ items, dir, className, rotate }: { items: string[]; dir: 1 | -1; className: string; rotate: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const x = useTransform(scrollYProgress, [0, 1], dir === 1 ? ["0%", "-30%"] : ["-30%", "0%"]);
  const row = [...items, ...items, ...items];
  return (
    <div ref={ref} className={cn("relative -mx-[6vw] overflow-hidden py-3.5 md:py-4", className)} style={{ rotate: `${rotate}deg` }}>
      <motion.p style={reduce ? undefined : { x, willChange: "transform" }} className="marquee flex w-max whitespace-nowrap font-display text-[clamp(1.6rem,3.4vw,2.8rem)] font-extrabold leading-none [font-stretch:80%]">
        {row.map((t, i) => (
          <span key={i} className="inline-flex items-center">
            {t}
            <Star />
          </span>
        ))}
      </motion.p>
    </div>
  );
}

/**
 * Two strips of tape crossing in an X over the join between two sections, moving in
 * opposite directions as you scroll. Decorative: the cohort list is in the fee sheet.
 */
export function CrossTapes({ a, b }: { a: string[]; b: string[] }) {
  return (
    <div aria-hidden className="relative z-30 -my-[clamp(3rem,6vw,5rem)] overflow-x-clip py-[clamp(2.5rem,5vw,4rem)]">
      <Strip items={a} dir={1} rotate={-3.5} className="tape text-[#2b2a26]" />
      <Strip items={b} dir={-1} rotate={3} className="-mt-[clamp(3.6rem,6vw,5rem)] bg-[#3157ff] text-white shadow-[0_14px_30px_-12px_rgba(0,0,0,0.6)]" />
    </div>
  );
}
