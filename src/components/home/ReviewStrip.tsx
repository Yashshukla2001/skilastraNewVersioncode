"use client";

import Image from "next/image";
import { useState } from "react";
import { motion } from "motion/react";
import { Play } from "lucide-react";
import { reviews } from "@/content/reviews";
import { visitHref } from "@/lib/contact";
import { useReducedMotion } from "@/lib/use-reduced-motion";

/**
 * A quick row of the real video reviews, high on the homepage so visitors hear from students
 * early. Each card shows its poster; tapping one plays that review in place with sound (one at
 * a time). The full "Builder reviews" section further down still plays them as a story.
 */
export function ReviewStrip() {
  const reduce = useReducedMotion();
  const [playing, setPlaying] = useState<string | null>(null);
  const list = reviews.filter((r) => r.consent);
  if (!list.length) return null;

  return (
    <section aria-labelledby="strip-title" className="relative overflow-x-clip bg-deep pb-[var(--section-y)] pt-[calc(var(--section-y)*0.6)]">
      <div className="shell">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="hand text-[clamp(1.35rem,2vw,1.75rem)] text-[#ffe36e]">don’t take our word for it</p>
            <h2 id="strip-title" className="t-display mt-1">
              Hear it from our students
            </h2>
          </div>
          <a href={visitHref()} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
            Book a Campus Visit
          </a>
        </div>

        <ul className="-mx-[var(--gutter)] mt-10 flex snap-x snap-mandatory scroll-px-[var(--gutter)] gap-4 overflow-x-auto px-[var(--gutter)] pb-4 [scrollbar-width:none] md:mx-0 md:grid md:grid-cols-5 md:overflow-visible md:px-0">
          {list.map((r, i) => {
            const on = playing === r.video;
            return (
              <motion.li
                key={r.video}
                initial={reduce ? false : { opacity: 0, y: 36 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.8, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="w-[48vw] max-w-[15rem] shrink-0 snap-start md:w-auto md:max-w-none"
              >
                <figure className="group relative overflow-hidden rounded-2xl border border-white/12 bg-panel shadow-[0_30px_60px_-30px_rgba(0,0,0,0.8)]">
                  <div className="relative aspect-[9/16]">
                    {on ? (
                      <video
                        src={r.video}
                        poster={r.poster}
                        controls
                        autoPlay
                        playsInline
                        onEnded={() => setPlaying(null)}
                        className="absolute inset-0 size-full bg-black object-cover"
                      />
                    ) : (
                      <button type="button" onClick={() => setPlaying(r.video)} className="absolute inset-0 block size-full text-left" aria-label={`Play ${r.name}'s review`}>
                        {r.poster ? (
                          <Image src={r.poster} alt="" fill sizes="(max-width:768px) 48vw, 18vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
                        ) : null}
                        <span aria-hidden className="absolute inset-x-0 bottom-0 h-1/2 bg-[linear-gradient(180deg,transparent,rgba(4,6,14,0.9))]" />
                        <span aria-hidden className="absolute left-1/2 top-1/2 grid size-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-[#0e1430] shadow-lg transition-transform duration-300 group-hover:scale-110">
                          <Play className="ml-0.5 size-6 fill-current" />
                        </span>
                        <span className="absolute inset-x-0 bottom-0 p-4">
                          <span className="block font-display text-[1.1rem] font-bold leading-tight text-white">{r.name}</span>
                          <span className="mt-0.5 block text-[0.82rem] text-ink-soft">{r.context}</span>
                        </span>
                      </button>
                    )}
                  </div>
                </figure>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
