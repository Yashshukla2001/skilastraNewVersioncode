"use client";

import { motion, type Variants } from "motion/react";
import type { ElementType, ReactNode } from "react";
import { useIntroDone } from "@/lib/intro";
import { useReducedMotion } from "@/lib/use-reduced-motion";

const ease = [0.16, 1, 0.3, 1] as const;

/**
 * Headline reveal: words rise out of a mask once, when scrolled into view.
 * Used for section headlines only (not every block) to keep motion purposeful.
 */
export function RevealWords({
  text,
  as: Tag = "h2",
  className,
  delay = 0,
  onLoad = false,
  id,
}: {
  id?: string;
  text: string;
  as?: ElementType;
  className?: string;
  delay?: number;
  onLoad?: boolean;
}) {
  const reduce = useReducedMotion();
  const ready = useIntroDone();
  const lines = text.split("\n");
  // Only page-opening headlines animate; section headlines stay still (one orchestrated moment per page).
  if (reduce || !onLoad) {
    return (
      <Tag id={id} className={className}>
        {lines.map((l, i) => (
          <span key={i} className="block">
            {l}
          </span>
        ))}
      </Tag>
    );
  }
  const container: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.06, delayChildren: delay } } };
  const word: Variants = {
    hidden: { y: "105%" },
    show: { y: "0%", transition: { duration: 0.9, ease } },
  };
  const trigger = onLoad ? { animate: ready ? "show" : "hidden" } : { whileInView: "show", viewport: { once: true, margin: "-10% 0px" } };
  return (
    <Tag id={id} className={className} aria-label={text.replace(/\n/g, " ")}>
      <motion.span className="block" initial="hidden" variants={container} {...trigger} aria-hidden>
        {lines.map((l, li) => (
          <span key={li} className="block">
            {l.split(" ").map((w, wi) => (
              <span key={wi} className="inline-block overflow-hidden pb-[0.08em] align-bottom">
                <motion.span className="inline-block" variants={word}>
                  {w}
                  {wi < l.split(" ").length - 1 ? " " : ""}
                </motion.span>
              </span>
            ))}
          </span>
        ))}
      </motion.span>
    </Tag>
  );
}

/** Kept for compatibility: content groups no longer fade in one by one. */
// eslint-disable-next-line @typescript-eslint/no-unused-vars
export function FadeIn({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  return <div className={className}>{children}</div>;
}
