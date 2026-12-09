"use client";

import { motion } from "motion/react";
import { talks } from "@/content/community";
import { useReducedMotion } from "@/lib/use-reduced-motion";

const TILT = [-3, 2, -1.5, 3, 2.5, -2, 1.5, -3];

/** Talk topics as index cards that drop onto the board and get pinned as they come into view. */
export function TopicCards() {
  const reduce = useReducedMotion();
  return (
    <ul className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
      {talks.topics.map((t, i) => (
        <motion.li
          key={t.title}
          initial={reduce ? false : { opacity: 0, y: -60, rotate: TILT[i] * 4 }}
          whileInView={{ opacity: 1, y: 0, rotate: TILT[i] }}
          viewport={{ once: true, margin: "-12% 0px" }}
          transition={{ type: "spring", stiffness: 160, damping: 14, delay: (i % 4) * 0.08 }}
          className="relative"
          style={reduce ? { rotate: TILT[i] } : undefined}
        >
          <span aria-hidden className="pushpin absolute -top-2 left-1/2 z-10 -translate-x-1/2" />
          <article className="index-card h-full rounded-sm px-5 pb-6 pt-4">
            <h3 className="font-display text-[1.3rem] font-bold leading-[1.15] [font-stretch:90%]">{t.title}</h3>
            <p className="mt-5 text-[0.98rem] leading-[1.6rem] text-[#3a4155]">{t.body}</p>
          </article>
        </motion.li>
      ))}
    </ul>
  );
}
