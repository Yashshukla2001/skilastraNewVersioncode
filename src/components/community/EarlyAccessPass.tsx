"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useMotionTemplate, useMotionValue, useSpring, useTransform } from "motion/react";
import { community } from "@/content/community";
import { site } from "@/content/site";
import { useReducedMotion } from "@/lib/use-reduced-motion";

/** Deterministic little "QR-ish" pattern for the pass (decorative). */
const DOTS = Array.from({ length: 81 }, (_, i) => ((i * 37 + (i % 7) * 11) % 5 < 2 ? 1 : 0));

/**
 * The member pass: a holographic card that tilts towards the mouse, with a
 * shine that slides across it.
 */
export function EarlyAccessPass() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const sx = useSpring(px, { stiffness: 150, damping: 18 });
  const sy = useSpring(py, { stiffness: 150, damping: 18 });
  const rotateY = useTransform(sx, [0, 1], [-14, 14]);
  const rotateX = useTransform(sy, [0, 1], [12, -12]);
  const shinePos = useTransform(sx, [0, 1], [10, 90]);
  const shine = useMotionTemplate`${shinePos}%`;

  return (
    <div
      ref={ref}
      className="[perspective:1200px]"
      onPointerMove={(e) => {
        if (reduce || e.pointerType !== "mouse") return;
        const r = ref.current!.getBoundingClientRect();
        px.set((e.clientX - r.left) / r.width);
        py.set((e.clientY - r.top) / r.height);
      }}
      onPointerLeave={() => {
        px.set(0.5);
        py.set(0.5);
      }}
    >
      <motion.div
        style={reduce ? undefined : { rotateX, rotateY, ["--shine" as string]: shine }}
        className="holo relative mx-auto aspect-[1.6/1] w-full max-w-md rounded-[1.4rem] p-6 text-white shadow-[0_40px_80px_-30px_rgba(123,61,255,0.7)] [transform-style:preserve-3d] sm:p-7"
      >
        {/* No overflow clip on the card: on a narrow phone it grows to fit its words instead of cutting them. */}
        <div aria-hidden className="absolute inset-0 rounded-[inherit] bg-[#0e1430]/35" />
        <div className="relative flex h-full flex-col justify-between">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-sm font-semibold text-white/80">Member pass</p>
              <p className="mt-1 font-display text-[1.7rem] font-extrabold leading-none [font-stretch:85%]">{community.name}</p>
            </div>
            <Image src={site.media.logo ?? "/media/brand/skilastra-mark.png"} alt="" width={44} height={44} className="size-11 drop-shadow" />
          </div>
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-xs text-white/70">Name</p>
              <p className="hand text-2xl">you?</p>
              <p className="mt-2 text-xs text-white/70">
                {site.location.city}, {site.location.regionShort}
              </p>
              <p className="text-xs font-semibold text-[#ffe36e]">{community.status}</p>
            </div>
            <div aria-hidden className="grid size-20 grid-cols-9 gap-[2px] rounded-md bg-white p-1.5">
              {DOTS.map((d, i) => (
                <span key={i} className={d ? "bg-[#0e1430]" : "bg-transparent"} />
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
