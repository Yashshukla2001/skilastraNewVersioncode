"use client";

import { useRef, type ReactNode } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { useReducedMotion } from "@/lib/use-reduced-motion";

/**
 * A sheet that slides up at a slight angle and settles flat as it scrolls into place,
 * like paper being put down on a desk. Static with reduced motion.
 */
export function ScrollSettle({ children, className, tilt = 2.4, rise = 90 }: { children: ReactNode; className?: string; tilt?: number; rise?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start end", "start 0.3"] });
  const rotate = useTransform(p, [0, 1], [tilt, 0]);
  const y = useTransform(p, [0, 1], [rise, 0]);
  return (
    <motion.div ref={ref} style={reduce ? undefined : { rotate, y, willChange: "transform" }} className={className}>
      {children}
    </motion.div>
  );
}
