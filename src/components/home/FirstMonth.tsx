"use client";

import Link from "next/link";
import { referral } from "@/content/referral";
import { useEffect, useRef } from "react";
import { animate, easeInOut, motion, useInView, useMotionValue, useTransform } from "motion/react";
import { WhatsAppIcon } from "@/components/icons";
import { firstMonth as fm } from "@/content/first-month";
import { site } from "@/content/site";
import { telUrl, visitHref, whatsappUrl } from "@/lib/contact";
import { cn } from "@/lib/cn";
import { useReducedMotion } from "@/lib/use-reduced-motion";

const DAYS = fm.days;
const DEMO = fm.demoDays;
const WEEKS = [7, 14, 21];
const pct = (day: number) => `${(day / DAYS) * 100}%`;

/**
 * "Book your demo, then your first month", told like a film's timeline. A thin amber sliver marks
 * the demo (drawn only, no length is stated); then a playhead runs on through the month, the brand-coloured bar
 * filling behind it while the day count climbs to 30, the headline's second line rises in
 * ("A month can."), and the offer card lights up. Then: visit, WhatsApp or call to get the
 * first-month price (it isn't published).
 *
 * The sequence plays once, on a clock rather than the scroll, so it also plays out properly
 * when you jump here from a "Start with one month" button. It's built from one 0→1 value and
 * only moves transforms and opacity. The server HTML, no-JS and reduced motion all show the
 * finished state.
 */
export function FirstMonth() {
  const track = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const inView = useInView(track, { once: true, margin: "0px 0px -18% 0px" });
  const p = useMotionValue(1);
  const armed = useRef(false);
  const tel = telUrl();
  const wa = whatsappUrl(site.whatsappMessages.visit);

  // Rewind to the start only if the timeline is still off screen, so nothing flickers.
  useEffect(() => {
    if (reduce) {
      p.set(1);
      return;
    }
    const el = track.current;
    if (!el || armed.current) return;
    armed.current = true;
    const r = el.getBoundingClientRect();
    if (r.top > window.innerHeight * 0.82 || r.bottom < 0) p.set(0);
  }, [reduce, p]);

  useEffect(() => {
    if (reduce || !inView || p.get() >= 1) return;
    const run = animate(p, 1, { duration: 3.2, ease: "linear" });
    return () => run.stop();
  }, [inView, reduce, p]);

  const demoIn = useTransform(p, [0, 0.13], [0, 1], { ease: easeInOut });
  const headOn = useTransform(p, [0.1, 0.2], [0, 1]);
  const fill = useTransform(p, [0.18, 0.9], [DEMO / DAYS, 1], { ease: easeInOut });
  const day = useTransform(fill, (v) => String(Math.round(v * DAYS)).padStart(2, "0"));
  // The bar's gradient stays put while a window over it widens (two opposite slides, no repaint).
  const outerX = useTransform(fill, (v) => `${-(1 - v) * 100}%`);
  const innerX = useTransform(fill, (v) => `${(1 - v) * 100}%`);
  const headX = useTransform(fill, (v) => `${v * 100}%`);
  // The day label slides from the left of the playhead to its right, so it never leaves the rail.
  const tagX = useTransform(fill, (v) => `${-v * 100}%`);
  const lineY = useTransform(p, [0.27, 0.47], ["108%", "0%"], { ease: easeInOut });
  const lineO = useTransform(p, [0.27, 0.42], [0, 1]);
  const demoDim = useTransform(p, [0.3, 0.6], [1, 0.5]);
  const done = useTransform(p, [0.9, 1], [0, 1]);

  return (
    <section id="first-month" aria-labelledby="month-title" className="grain relative isolate overflow-x-clip bg-[#04060e] py-[var(--section-y)]">
      {/* a dark screening room: fades in from the page colour, a low blue glow behind the rail */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,var(--color-deep)_0%,#04060e_18%,#04060e_82%,var(--color-deep)_100%)]" />
      <div aria-hidden className="absolute inset-x-0 top-[38%] -z-10 h-[55%] bg-[radial-gradient(55%_60%_at_50%_45%,rgba(47,107,255,0.13),transparent_70%),radial-gradient(30%_40%_at_82%_60%,rgba(210,60,255,0.08),transparent_70%)]" />

      <div className="shell relative">
        {/* a giant outlined day count behind the headline, counting with the playhead */}
        <motion.p
          aria-hidden
          className="pointer-events-none absolute -top-[0.06em] right-[var(--gutter)] -z-10 select-none font-display text-[clamp(9rem,24vw,23rem)] font-extrabold leading-[0.8] text-transparent [-webkit-text-stroke:1.5px_rgba(169,193,255,0.17)] [font-stretch:80%] max-md:hidden"
        >
          {day}
        </motion.p>
        <p className="flex items-center gap-3 text-[clamp(0.92rem,1.1vw,1.02rem)] font-semibold text-[#a9c1ff]">
          <span aria-hidden className="h-px w-10 shrink-0 bg-gradient-to-r from-[#a9c1ff] to-transparent" />
          {fm.kicker}
        </p>
        <h2 id="month-title" className="mt-5 font-display text-[clamp(2.7rem,6.2vw,6.3rem)] font-extrabold leading-[0.95] [font-stretch:80%]">
          <span className="block">{fm.title[0]}</span>
          <span className="block overflow-hidden pb-[0.1em]">
            <motion.span
              className="hero-lit block w-fit"
              style={{ y: reduce ? "0%" : lineY, opacity: reduce ? 1 : lineO, animationDelay: "4.2s", willChange: "transform, opacity" }}
            >
              {fm.title[1]}
            </motion.span>
          </span>
        </h2>

        {/* The timeline: a demo, then a whole month */}
        <div ref={track} className="relative mt-14 md:mt-20">
          <p className="sr-only">
            Visit the centre and agree a starting point.
          </p>
          <div aria-hidden className="relative h-[9.6rem] select-none">
            <motion.p style={{ opacity: done }} className="hand absolute right-0 top-0 -rotate-2 text-[clamp(1.4rem,2.2vw,1.9rem)] leading-none text-[#ffe36e]">
              now you know.
            </motion.p>

            <div className="absolute inset-x-0 top-[5.85rem]">
              {/* a tick for every day, a taller one for every week */}
              <div className="absolute inset-x-0 -top-[6px] h-[13px] border-r border-white/20 bg-[repeating-linear-gradient(90deg,rgba(255,255,255,0.2)_0_1px,transparent_1px_calc(100%/30))]" />
              {WEEKS.map((d) => (
                <span key={d} className="absolute -top-[11px] h-[23px] w-px bg-white/35" style={{ left: pct(d) }} />
              ))}
              <div className="absolute inset-x-0 -top-px h-[2px] bg-white/10" />

              {/* the month, filling in brand colour */}
              <div className="absolute inset-x-0 -top-[2px] h-[4px] overflow-hidden rounded-full">
                <motion.div className="absolute inset-0 overflow-hidden" style={{ x: outerX, willChange: "transform" }}>
                  <motion.div className="absolute inset-0 bg-[image:var(--brand-grad)]" style={{ x: innerX, willChange: "transform" }} />
                </motion.div>
              </div>
              {/* the light under it */}
              <div className="absolute inset-x-0 -top-[14px] h-[28px] overflow-hidden">
                <motion.div className="absolute inset-0 overflow-hidden" style={{ x: outerX }}>
                  <motion.div className="absolute inset-0 bg-[linear-gradient(180deg,transparent,rgba(123,61,255,0.32)_50%,transparent)]" style={{ x: innerX }} />
                </motion.div>
              </div>

              {/* the demo */}
              <motion.div
                className="absolute -top-[3px] left-0 h-[6px] origin-left rounded-full bg-[#ffe36e] shadow-[0_0_14px_rgba(255,227,110,0.55)]"
                style={{ width: pct(DEMO), scaleX: demoIn, opacity: demoDim }}
              />

              {/* the playhead */}
              <motion.div className="absolute inset-x-0 top-0" style={{ x: headX, opacity: headOn, willChange: "transform" }}>
                <span className="absolute -top-[22px] left-0 h-[44px] w-[2px] -translate-x-1/2 rounded-full bg-white shadow-[0_0_12px_3px_rgba(169,193,255,0.75)]" />
                <motion.span
                  className="absolute bottom-[30px] left-0 whitespace-nowrap rounded-full border border-white/20 bg-[#0b1029] px-3 py-1 text-[0.85rem] font-semibold tabular-nums text-white"
                  style={{ x: tagX }}
                >
                  Day <motion.span>{day}</motion.span>
                </motion.span>
              </motion.div>
            </div>

            <div className="absolute inset-x-0 top-[7.45rem] text-[0.85rem] text-white/50">
              <motion.span className="absolute left-0 whitespace-nowrap font-semibold text-[#ffe36e]" style={{ opacity: demoDim }}>
                Your visit
              </motion.span>
              {WEEKS.map((d) => (
                <span key={d} className={cn("absolute -translate-x-1/2 whitespace-nowrap", d !== 14 && "max-sm:hidden")} style={{ left: pct(d) }}>
                  Day {d}
                </span>
              ))}
              <span className="absolute right-0 whitespace-nowrap font-semibold text-chalk/80">Day {DAYS}</span>
            </div>
          </div>
        </div>

        <div className="mt-12 grid gap-10 md:mt-16 lg:grid-cols-12 lg:items-start lg:gap-16">
          <p className="t-lead text-ink-soft lg:col-span-6 lg:pt-4">{fm.body}</p>

          <div className="relative lg:col-span-6">
            {/* the card's edge lights up in the brand colours once the month is complete */}
            <motion.div
              aria-hidden
              style={{ opacity: done }}
              className="absolute -inset-px rounded-[1.6rem] bg-[linear-gradient(135deg,rgba(47,107,255,0.95),rgba(123,61,255,0.75)_50%,rgba(210,60,255,0.85))] shadow-[0_30px_80px_-30px_rgba(123,61,255,0.6)]"
            />
            <div className="relative rounded-[1.55rem] border border-white/10 bg-[#0a0e22] p-7 md:p-9">
              <p className="text-[0.95rem] font-semibold text-[#a9c1ff]">{fm.offer.kicker}</p>
              <h3 className="mt-3 font-display text-[clamp(1.9rem,3.1vw,2.8rem)] font-extrabold leading-[1] [font-stretch:85%]">{fm.offer.title}</h3>
              <p className="mt-4 text-[1.05rem] leading-relaxed text-chalk/85">{fm.offer.body}</p>
              <p className="mt-3 text-[0.95rem] text-ink-soft">{fm.offer.price}</p>
              <div className="mt-7 flex flex-wrap gap-3">
                <a href={visitHref()} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                  Book a Campus Visit
                </a>
                {wa ? (
                  <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn-wa">
                    <WhatsAppIcon className="size-4" /> Ask on WhatsApp
                  </a>
                ) : null}
              </div>
              {tel ? (
                <a href={tel} className="hand mt-5 inline-block text-[1.4rem] text-chalk/80 hover:text-white">
                  or call {site.contact.phoneDisplay}
                </a>
              ) : null}
              <p className="mt-5 border-t border-white/10 pt-5 text-[0.95rem] text-ink-soft">
                Starting with a friend?{" "}
                <Link href="/dewas#bring-a-friend" className="font-semibold text-chalk underline decoration-white/30 underline-offset-4 hover:decoration-white">
                  Send them a link
                </Link>
                {referral.friendReward ? <>: they get {referral.friendReward}.</> : "."}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
