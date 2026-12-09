"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring } from "motion/react";
import { imgUrl } from "@/lib/media";
import { useReducedMotion } from "@/lib/use-reduced-motion";

export interface PreviewRow {
  key: string;
  image: string;
  content: React.ReactNode;
}

/**
 * List whose rows show a floating photo that follows the cursor on hover (desktop only).
 * Each row also carries a small inline thumbnail so touch users still see imagery.
 */
export function HoverPreviewList({ rows, className }: { rows: PreviewRow[]; className?: string }) {
  const reduce = useReducedMotion();
  const box = useRef<HTMLUListElement>(null);
  const [hover, setHover] = useState<number | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 260, damping: 28 });
  const sy = useSpring(y, { stiffness: 260, damping: 28 });

  return (
    <div className="relative">
      <ul
        ref={box}
        className={className}
        onPointerMove={(e) => {
          const r = box.current?.getBoundingClientRect();
          if (!r) return;
          x.set(e.clientX - r.left);
          y.set(e.clientY - r.top);
        }}
        onPointerLeave={() => setHover(null)}
      >
        {rows.map((r, i) => (
          <li key={r.key} onPointerEnter={(e) => e.pointerType === "mouse" && setHover(i)} className="group relative">
            {r.content}
          </li>
        ))}
      </ul>
      {!reduce ? (
        <AnimatePresence>
          {hover !== null ? (
            <motion.div
              key="preview"
              aria-hidden
              className="pointer-events-none absolute -ml-40 -mt-28 left-0 top-0 z-20 hidden h-56 w-80 overflow-hidden rounded-2xl border border-white/15 shadow-[0_40px_80px_-20px_rgba(0,0,0,0.8)] lg:block"
              style={{ x: sx, y: sy }}
              initial={{ opacity: 0, scale: 0.7, rotate: -6 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, scale: 0.7, rotate: 6 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            >
              {rows.map((r, i) => (
                // eslint-disable-next-line @next/next/no-img-element -- remote stock CDN with its own resizing
                <img
                  key={r.key}
                  src={imgUrl(r.image, 640)}
                  alt=""
                  className="absolute inset-0 h-full w-full object-cover transition-[opacity,scale] duration-500"
                  style={{ opacity: hover === i ? 1 : 0, scale: hover === i ? "1" : "1.15" }}
                  loading="lazy"
                />
              ))}
              <div className="absolute inset-0 opacity-30 mix-blend-color" style={{ background: "var(--grad)" }} />
            </motion.div>
          ) : null}
        </AnimatePresence>
      ) : null}
    </div>
  );
}
