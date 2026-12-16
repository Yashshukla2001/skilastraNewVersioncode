"use client";

import Link from "next/link";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import type { Program } from "@/content/types";
import { categoryMeta, categoryOrder, missionLabel } from "@/lib/programs";
import { paymentPlans } from "@/content/programs";
import { PlanList, Was } from "@/components/ui/Price";
import { useReducedMotion } from "@/lib/use-reduced-motion";

/** Red-pen tick used in the margin for our recommended starting points. */
function Tick({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 24 20" className={className}>
      <path d="M2 11.5 8.5 17 22 2.5" fill="none" stroke="#d9302c" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/**
 * The cohort list as a notebook page: every row sits on a ruled line, fees on the right,
 * like the fee chart pinned up at an institute. The sheet slides up over the hero and
 * straightens as it arrives.
 */
export function FeeSheet({ programs, dsa }: { programs: Program[]; dsa?: { count: number; steps: number } }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start end", "start 0.25"] });
  const rotate = useTransform(p, [0, 1], [2.4, 0]);
  const y = useTransform(p, [0, 1], [90, 0]);
  const groups = categoryOrder
    .map((c) => ({ c, list: programs.filter((x) => x.category === c) }))
    .filter((g) => g.list.length);

  return (
    <section aria-labelledby="fees-title" className="relative z-20">
      <div className="shell">
        <motion.div ref={ref} style={reduce ? undefined : { rotate, y, willChange: "transform" }} className="paper torn-top sheet-shadow origin-top-left rounded-b-lg">
          <div className="paper-body pb-16 pt-16">
            <div className="relative">
              <h2 id="fees-title" className="font-display text-[clamp(2.3rem,5vw,3.8rem)] font-extrabold leading-[var(--rule)] [font-stretch:80%] md:leading-[calc(var(--rule)*2)]">
                Choose your cohort
              </h2>
              <p className="hand on-rule text-[1.35rem] text-[#2340c7]">{paymentPlans.short}</p>
              <PlanList className="my-4 max-w-2xl bg-white/60 text-[#1d1c16]" />
              <p className="hand on-rule text-[1.35rem] text-[#2340c7]">
                Discuss your learning goal, starting level, timetable and fees with the team.{" "}
                <a href="#first-month" className="underline decoration-2 underline-offset-4 hover:text-[#d9302c]">
                  How it works
                </a>
              </p>
              <p className="hand on-rule text-[1.35rem] text-[#d9302c]">
                Not sure which one?{" "}
                <Link href="/cohort-finder" className="underline decoration-2 underline-offset-4 hover:text-[#2340c7]">
                  Answer 5 quick questions
                </Link>
                {" · "}
                <Link href="/parents" className="underline decoration-2 underline-offset-4 hover:text-[#2340c7]">
                  For parents
                </Link>
              </p>
              <Link
                href="/resources/dsa-sheet"
                className="sticky-note hand absolute -top-8 right-0 hidden w-48 rotate-3 p-4 text-[1.3rem] leading-tight transition-transform hover:rotate-0 lg:block"
              >
                Free: our DSA practice sheet{dsa ? `, ${dsa.count} problems in ${dsa.steps} steps` : ""}. No sign-up.
              </Link>
            </div>

            <div className="mt-8 grid gap-x-16 gap-y-8 lg:grid-cols-2">
              {groups.map((g) => (
                <div key={g.c}>
                  <h3 className="flex h-16 items-end pb-2 font-display text-[1.45rem] font-bold [font-stretch:90%]">{categoryMeta[g.c].label}</h3>
                  <ul>
                    {g.list.map((x) => (
                      <li key={x.slug} className="relative">
                        {x.featured ? <Tick className="absolute -left-8 top-2 h-4 w-5" /> : null}
                        <Link
                          href={`/programs/${x.slug}`}
                          className="group grid min-h-[var(--rule)] grid-cols-[minmax(0,1fr)_auto] items-end gap-3 leading-[var(--rule)] md:grid-cols-[minmax(0,1fr)_6.5rem_auto]"
                        >
                          {/* Every line is one rule tall, so a long name simply carries on to the next ruled line. */}
                          <span className="flex min-w-0 items-end">
                            <span className="min-w-0">
                              <span className="bg-[linear-gradient(transparent_58%,rgba(255,227,110,0.95)_58%)] bg-[length:0%_100%] bg-no-repeat font-medium transition-[background-size] duration-300 box-decoration-clone group-hover:bg-[length:100%_100%]">
                                {missionLabel(x)}
                              </span>
                              {x.featured ? <span className="sr-only"> (recommended)</span> : null}
                            </span>
                            <span aria-hidden className="mx-2 mb-[0.7rem] hidden h-0 min-w-6 flex-1 border-b-2 border-dotted border-[#aab2cc] sm:block" />
                          </span>
                          <span className="hidden text-[0.95rem] text-ink-soft md:block">{x.duration}</span>
                          <span className="text-right font-bold tabular-nums">{x.feeWas ? <Was className="mr-1.5 font-normal">{x.feeWas}</Was> : null}{x.fee ?? "Ask us"}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="mt-8 flex min-h-16 flex-wrap items-center gap-x-6 gap-y-3">
              <Link href="/programs" className="btn btn-primary">
                Compare all {programs.length} cohorts
              </Link>
              <Link href="/resources/dsa-sheet" className="font-semibold text-[#2340c7] underline decoration-2 underline-offset-4 lg:hidden">
                Free DSA practice sheet
              </Link>
              <p className="hand flex items-center gap-2 text-[1.3rem] text-[#d9302c]">
                <Tick className="h-4 w-5" /> = good places to start
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
