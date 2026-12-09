"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { site } from "@/content/site";
import { cn } from "@/lib/cn";

/**
 * The visitor's city as a Skilastra sign: the logo and wordmark on a backlit panel, with the
 * city set underneath. Each new letter rises into place as it's typed, and a light passes
 * across the panel when the city is confirmed (`lit`).
 */
export function CityLockup({ city, lit, still = false, className }: { city: string; lit: boolean; still?: boolean; className?: string }) {
  const name = (city || "Your city").toUpperCase();
  const letters = Array.from(name);

  return (
    <div aria-hidden className={cn("@container relative", className)}>
      {/* wall wash from a light above the sign */}
      <div className={cn("pointer-events-none absolute -top-[18%] left-1/2 h-[70%] w-[90%] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(91,140,255,0.28),transparent)] blur-2xl transition-opacity duration-1000", lit ? "opacity-100" : "opacity-50")} />

      <div className="relative overflow-hidden rounded-[1.6rem] border border-white/12 bg-[linear-gradient(160deg,rgba(255,255,255,0.09),rgba(255,255,255,0.02)_45%,rgba(255,255,255,0.05))] px-[8cqw] py-[9cqw] shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_50px_100px_-40px_rgba(0,0,0,0.9)] backdrop-blur-md">
        {/* fixings at the corners, like a mounted acrylic sign */}
        {["left-[4cqw] top-[4cqw]", "right-[4cqw] top-[4cqw]", "bottom-[4cqw] left-[4cqw]", "bottom-[4cqw] right-[4cqw]"].map((p) => (
          <span key={p} className={cn("absolute size-[1.6cqw] min-h-1.5 min-w-1.5 rounded-full bg-gradient-to-br from-white/70 to-white/20 shadow-[0_1px_2px_rgba(0,0,0,0.5)]", p)} />
        ))}

        <div className="flex items-center gap-[3.5cqw]">
          <Image src={site.media.logo ?? "/media/brand/skilastra-mark.png"} alt="" width={96} height={96} className="size-[13cqw] drop-shadow-[0_0_18px_rgba(91,140,255,0.55)]" />
          <p className="font-display text-[12.5cqw] font-extrabold leading-none tracking-[0.06em] text-chalk [font-stretch:88%]">{site.wordmark}</p>
        </div>

        <div className="mt-[5cqw] h-px bg-gradient-to-r from-[#5b8cff] via-[#38d6ff]/60 to-transparent" />

        <p className={cn("mt-[4.5cqw] flex flex-wrap overflow-hidden font-display text-[min(8.4cqw,calc(78cqw/var(--n)))] font-extrabold uppercase leading-[1.05] tracking-[0.18em] transition-colors duration-700 [font-stretch:88%]", city ? (lit ? "text-[#bcd2ff]" : "text-chalk/85") : "text-white/30")} style={{ "--n": Math.max(letters.length, 8) } as React.CSSProperties}>
          {letters.map((ch, i) =>
            still ? (
              <span key={`${i}-${ch}`}>{ch === " " ? "\u00a0" : ch}</span>
            ) : (
              <motion.span key={`${i}-${ch}-${city ? "c" : "p"}`} className="inline-block" initial={{ y: "105%", opacity: 0 }} animate={{ y: "0%", opacity: 1 }} transition={{ duration: 0.5, delay: city ? 0 : i * 0.03, ease: [0.16, 1, 0.3, 1] }}>
                {ch === " " ? "\u00a0" : ch}
              </motion.span>
            ),
          )}
        </p>
        <p className="mt-[3cqw] text-[3.4cqw] font-medium tracking-[0.04em] text-white/45">Tech, AI and startup ecosystem</p>

        {/* light passing across when the city is confirmed */}
        {lit && !still ? (
          <motion.span
            key={`sweep-${name}`}
            className="pointer-events-none absolute inset-y-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/15 to-transparent"
            initial={{ left: "-40%" }}
            animate={{ left: "130%" }}
            transition={{ duration: 1.3, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          />
        ) : null}
      </div>
    </div>
  );
}
