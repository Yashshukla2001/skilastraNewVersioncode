"use client";

import { motion } from "motion/react";
import { MediaFrame } from "@/components/media/MediaFrame";
import { WhatsAppIcon } from "@/components/icons";
import { talks } from "@/content/community";
import { site } from "@/content/site";
import { photos, videos } from "@/content/stock";
import { whatsappUrl } from "@/lib/contact";
import { useIntroDone } from "@/lib/intro";
import { useReducedMotion } from "@/lib/use-reduced-motion";

const ease = [0.16, 1, 0.3, 1] as const;

/**
 * Talks hero: a classroom chalkboard. The headline is written up, then a projector screen
 * rolls down on the right and starts playing.
 */
export function TalksHero() {
  const reduce = useReducedMotion();
  const ready = useIntroDone();
  const go = ready && !reduce;
  const wa = whatsappUrl(site.whatsappMessages.talk);
  const write = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { clipPath: "inset(0 100% 0 0)" },
          animate: go ? { clipPath: "inset(0 0% 0 0)" } : { clipPath: "inset(0 100% 0 0)" },
          transition: { duration: 0.9, ease: [0.65, 0, 0.35, 1] as const, delay },
        };
  const p = photos[talks.photo];
  const v = videos[talks.video];

  return (
    <section aria-labelledby="talks-title" className="chalkboard board-frame relative isolate overflow-hidden pb-24 pt-14 md:min-h-[calc(92svh_-_var(--header-h))] md:pb-32 md:pt-16">
      {/* Chalk dust smudge along the bottom ledge */}
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-6 bg-[#6e4a2c] shadow-[0_-6px_18px_rgba(0,0,0,0.35)]" />
      <div aria-hidden className="absolute bottom-6 left-[12%] h-3 w-24 rounded-full bg-white/70 blur-[1px]" />
      <div aria-hidden className="absolute bottom-6 left-[19%] h-2.5 w-10 rounded-full bg-[#f5e27a]/80 blur-[1px]" />

      <div className="shell grid items-center gap-14 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <motion.p {...write(0)} className="chalk chalk-yellow text-[clamp(1.5rem,2.4vw,2rem)]">
            today&apos;s talk, by {talks.by}
          </motion.p>
          <h1 id="talks-title" className="mt-3 font-display text-[clamp(2.6rem,6vw,5.4rem)] font-extrabold leading-[0.95] text-[#f3f1e8] [font-stretch:82%] [text-shadow:0_0_1px_rgba(255,255,255,.6)]">
            <motion.span {...write(0.25)} className="block">
              Talks that help
            </motion.span>
            <motion.span {...write(0.6)} className="block">
              students choose
            </motion.span>
            <motion.span {...write(0.95)} className="block">
              their path in tech
            </motion.span>
          </h1>
          <svg aria-hidden viewBox="0 0 400 20" className="mt-2 h-4 w-[min(70%,26rem)] overflow-visible">
            <motion.path
              d="M3 12C80 6 170 9 250 10S350 14 397 7"
              fill="none"
              stroke="#f5e27a"
              strokeWidth="4"
              strokeLinecap="round"
              initial={reduce ? false : { pathLength: 0 }}
              animate={go || reduce ? { pathLength: 1 } : { pathLength: 0 }}
              transition={{ duration: 0.6, delay: 1.5 }}
            />
          </svg>
          <p className="t-lead mt-7 max-w-xl text-[#e6e3d6]/85">{talks.intro}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href="#book" className="btn btn-ink">
              Invite Yash to your school or college
            </a>
            {wa ? (
              <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn-wa">
                <WhatsAppIcon className="size-4" /> WhatsApp us
              </a>
            ) : null}
          </div>
        </div>

        {/* Projector screen rolling down */}
        <div className="relative lg:col-span-6">
          <div aria-hidden className="relative mx-auto h-5 w-[104%] -translate-x-[2%] rounded-full bg-gradient-to-b from-[#d9d9d9] to-[#7c7c7c] shadow-lg" />
          <motion.div
            initial={reduce ? false : { scaleY: 0 }}
            animate={go || reduce ? { scaleY: 1 } : { scaleY: 0 }}
            transition={{ duration: 1.1, delay: 0.5, ease }}
            className="relative mx-auto origin-top bg-[#f4f4f0] p-2.5 pb-8 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.7)]"
          >
            <div className="relative aspect-[16/10] overflow-hidden bg-[#111]">
              <MediaFrame seed="talks-screen" src={p.url} video={v.base} alt={`${v.title} (stock footage)`} eager reveal={false} className="absolute inset-0" />
            </div>
            <span aria-hidden className="absolute bottom-2 left-1/2 h-3 w-10 -translate-x-1/2 rounded-b-full bg-[#9a9a9a]" />
            <span className="absolute bottom-1.5 right-3 text-[11px] text-[#666]">Stock footage</span>
          </motion.div>
          <p className="chalk chalk-pink mt-5 rotate-[-3deg] text-center text-[1.6rem]">questions welcome, always</p>
        </div>
      </div>
    </section>
  );
}
