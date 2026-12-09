"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useInView, useScroll, useTransform } from "motion/react";
import { site } from "@/content/site";
import { cn } from "@/lib/cn";
import { useReducedMotion } from "@/lib/use-reduced-motion";

const ease = [0.16, 1, 0.3, 1] as const;
const LETTER_IN = { y: "0%", rotateX: 0, opacity: 1 };
const LETTER_OUT = { y: "100%", rotateX: -75, opacity: 0 };
const LINE_IN = { scaleX: 1, opacity: 1 };
const LINE_OUT = { scaleX: 0, opacity: 0 };
const FADE_IN = { opacity: 1, y: 0 };
const FADE_OUT = { opacity: 0, y: 14 };
const SHOWN = { opacity: 1 };
const HIDDEN = { opacity: 0 };

/**
 * Closing brand moment above the footer, staged like a film's title card. As it arrives, the
 * SKILASTRA letters rise and tip up into place one after another, a line of light spreads
 * out from the centre beneath them like a horizon, and the word settles over a faint glassy
 * reflection. While it's on screen a glint travels across the letters now and then and a
 * thin anamorphic flare drifts along the horizon. Only transforms, opacity and a short
 * text repaint move, and the loops pause when it's off screen. Still for reduced motion.
 */
export function BrandFinale() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const arrived = useInView(ref, { once: true, margin: "-12% 0px" });
  const visible = useInView(ref);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const rise = useTransform(p, [0, 1], [70, 0]);
  const glow = useTransform(p, [0.2, 1], [0.35, 1]);
  const on = arrived || reduce;
  // Reduced motion: everything simply appears. (`initial` stays the same object on every
  // render, because the preference only arrives after hydration; see useReducedMotion.)
  const timing = (t: { duration: number; delay: number }) => (reduce ? { duration: 0 } : { ...t, ease });
  const letters = site.wordmark.split("");
  const n = letters.length;
  const slice = (i: number) => ({ backgroundImage: "var(--brand-grad)", backgroundSize: `${n * 100}% 100%`, backgroundPosition: `${(i / (n - 1)) * 100}% 0` });
  // Sized so the whole word (about 6.4em wide) always fits inside the gutters, down to 320px.
  const word = "flex justify-center whitespace-nowrap font-display text-[clamp(2.6rem,12.4vw,11rem)] font-extrabold leading-[0.82] tracking-[0.04em] [font-stretch:118%]";

  return (
    <section ref={ref} aria-label={`${site.name}, ${site.positioning}`} className={cn("grain relative isolate overflow-hidden bg-[#04060e]", visible && !reduce && "finale-live")}>
      {/* night backdrop, with colour pooling at the horizon as you arrive */}
      <div aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,#0e1430_0%,#070a18_42%,#04060e_100%)]" />
      <motion.div
        aria-hidden
        style={reduce ? undefined : { opacity: glow, willChange: "opacity" }}
        className="absolute inset-x-0 bottom-0 h-[80%] bg-[radial-gradient(48%_55%_at_50%_58%,rgba(123,61,255,0.3),transparent_70%),radial-gradient(32%_42%_at_22%_64%,rgba(47,107,255,0.22),transparent_70%),radial-gradient(32%_42%_at_78%_64%,rgba(210,60,255,0.18),transparent_70%)]"
      />

      <div className="shell relative pb-9 pt-[clamp(4rem,8.5vw,7.5rem)]">
        <motion.div style={reduce ? undefined : { y: rise, willChange: "transform" }} className="relative">
          {/* the wordmark */}
          <p aria-hidden className={word}>
            {letters.map((l, i) => (
              <span key={i} className="inline-block shrink-0 overflow-hidden pb-[0.06em] [perspective:900px]">
                <motion.span
                  className="relative inline-block origin-bottom"
                  initial={LETTER_OUT}
                  animate={on ? LETTER_IN : LETTER_OUT}
                  transition={timing({ duration: 1.3, delay: 0.12 + i * 0.07 })}
                >
                  <span className="bg-clip-text text-transparent [-webkit-background-clip:text]" style={slice(i)}>
                    {l}
                  </span>
                  {/* a glint that crosses each letter in turn, so it travels along the word */}
                  <span className="finale-glint absolute inset-0" style={{ animationDelay: `${2.4 + i * 0.07}s` }}>
                    {l}
                  </span>
                </motion.span>
              </span>
            ))}
          </p>

          {/* horizon: a line of light that spreads out from the centre, with a soft bloom */}
          <div aria-hidden className="relative mt-[0.6vw] h-px">
            <motion.span
              className="absolute inset-0 origin-center bg-[linear-gradient(90deg,transparent,rgba(47,107,255,0.9)_22%,#e6dcff_50%,rgba(210,60,255,0.9)_78%,transparent)]"
              initial={LINE_OUT}
              animate={on ? LINE_IN : LINE_OUT}
              transition={timing({ duration: 1.8, delay: 0.55 })}
            />
            <motion.span
              className="absolute left-1/2 top-1/2 h-24 w-[70%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(150,120,255,0.38),transparent)] blur-2xl"
              initial={HIDDEN}
              animate={on ? SHOWN : HIDDEN}
              transition={timing({ duration: 2, delay: 0.9 })}
            />
            {/* anamorphic flare drifting along the horizon */}
            <span className="finale-flare absolute top-1/2 h-[3px] w-[38%] rounded-full bg-[linear-gradient(90deg,transparent,rgba(214,226,255,0.95),transparent)] shadow-[0_0_18px_6px_rgba(150,170,255,0.35)]" />
          </div>

          {/* the word's faint reflection on the "floor" */}
          <div aria-hidden className={cn("pointer-events-none h-[clamp(1.6rem,4.6vw,4.6rem)] overflow-hidden transition-opacity duration-[1600ms] [mask-image:linear-gradient(to_bottom,#000,transparent)]", on ? "opacity-100" : "opacity-0", !reduce && "delay-700")}>
            <p className={cn(word, "-scale-y-100 opacity-[0.22] blur-[1.5px]")}>
              {letters.map((l, i) => (
                <span key={i} className="inline-block shrink-0 pb-[0.06em]">
                  <span className="bg-clip-text text-transparent [-webkit-background-clip:text]" style={slice(i)}>
                    {l}
                  </span>
                </span>
              ))}
            </p>
          </div>
        </motion.div>

        <motion.div
          className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6"
          initial={FADE_OUT}
          animate={on ? FADE_IN : FADE_OUT}
          transition={timing({ duration: 1, delay: 1.2 })}
        >
          <p className="flex items-center gap-3 text-[1.05rem] text-ink-soft">
            <Image src={site.media.logo ?? "/media/brand/skilastra-mark.png"} alt="" width={32} height={32} className="size-8 shrink-0" />
            {site.positioning}. Powered by {site.poweredBy}.
          </p>
          <p className="hand -rotate-2 text-2xl text-accent">
            started in {site.location.city}, {site.location.regionShort} <span aria-hidden>♥</span>
          </p>
        </motion.div>
      </div>
    </section>
  );
}
