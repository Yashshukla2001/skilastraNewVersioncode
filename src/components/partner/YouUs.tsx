"use client";

import { motion } from "motion/react";
import { partner } from "@/content/partner";
import { site } from "@/content/site";
import { useReducedMotion } from "@/lib/use-reduced-motion";

const pad = (n: number) => String(n).padStart(2, "0");
const ease = [0.16, 1, 0.3, 1] as const;

/**
 * The split, as a two-column spec sheet: what the partner provides (the infrastructure,
 * four rows) and what Skilastra brings and runs (twelve rows). Rows build in one after
 * another when the section comes into view, like a slide being presented.
 */
export function YouUs() {
  const reduce = useReducedMotion();
  const you = partner.you[0];
  const build = (i: number) =>
    reduce ? {} : { initial: { opacity: 0, y: 14 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: "-8% 0px" }, transition: { duration: 0.5, delay: 0.1 + i * 0.05, ease } };

  return (
    <section aria-labelledby="youus-title" data-deck="The split" className="section relative isolate overflow-hidden bg-[#060912]">
      <div aria-hidden className="tx-fade-y pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(45%_40%_at_15%_30%,rgba(49,87,255,0.12),transparent_70%)]" />
      <div className="shell">
        <h2 id="youus-title" className="t-display max-w-4xl">
          Local infrastructure.
          <br />
          <span className="text-chalk/45">Skilastra delivery.</span>
        </h2>

        <div className="mt-14 grid gap-12 lg:grid-cols-[5fr_7fr] lg:gap-0">
          {/* You */}
          <div className="lg:pr-14">
            <div className="flex items-baseline justify-between border-b border-white/20 pb-4">
              <h3 className="font-display text-[1.6rem] font-bold [font-stretch:90%]">You provide</h3>
              <span className="text-sm text-white/45">{you.title}</span>
            </div>
            <dl>
              {you.items.map((it, i) => (
                <motion.div key={it.title} {...build(i)} className="grid grid-cols-[minmax(0,10rem)_1fr] gap-4 border-b border-white/10 py-5">
                  <dt className="font-display text-lg font-bold leading-snug text-chalk [font-stretch:92%]">{it.title}</dt>
                  <dd className="leading-relaxed text-chalk/60">{it.body}</dd>
                </motion.div>
              ))}
            </dl>
            <p className="mt-6 text-sm leading-relaxed text-chalk/50">{you.body}</p>
          </div>

          {/* Skilastra */}
          <div className="lg:border-l lg:border-white/10 lg:pl-14">
            <div className="flex items-baseline justify-between border-b border-white/20 pb-4">
              <h3 className="font-display text-[1.6rem] font-bold [font-stretch:90%]">{site.name} brings and runs</h3>
              <span className="text-sm text-white/45">Everything else</span>
            </div>
            <ol className="grid sm:grid-cols-2 sm:gap-x-10">
              {partner.us.map((u, i) => (
                <motion.li key={u.title} {...build(i + 2)} className="grid grid-cols-[2.25rem_1fr] gap-2 border-b border-white/10 py-4">
                  <span aria-hidden className="pt-0.5 font-display text-sm font-bold tabular-nums text-[#7f9cff]">
                    {pad(i + 1)}
                  </span>
                  <div className="min-w-0">
                    <p className="font-display text-[1.08rem] font-bold leading-tight text-chalk [font-stretch:92%]">{u.title}</p>
                    <p className="mt-1 text-sm leading-relaxed text-chalk/55">{u.body}</p>
                  </div>
                </motion.li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
