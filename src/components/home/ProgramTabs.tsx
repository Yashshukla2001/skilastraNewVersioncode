"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { useState } from "react";
import type { Program, ProgramCategory } from "@/content/types";
import { ProgramCard } from "@/components/programs/ProgramCard";
import { categoryMeta, categoryOrder } from "@/lib/programs";
import { useReducedMotion } from "@/lib/use-reduced-motion";

const ease = [0.16, 1, 0.3, 1] as const;

/** Category tabs over the cohort grid; "Popular" shows featured cohorts. */
export function ProgramTabs({ programs, limit = 8 }: { programs: Program[]; limit?: number }) {
  const reduce = useReducedMotion();
  const cats = categoryOrder.filter((c) => programs.some((p) => p.category === c));
  const [tab, setTab] = useState<ProgramCategory | "popular">("popular");
  const list = (tab === "popular" ? programs.filter((p) => p.featured) : programs.filter((p) => p.category === tab)).slice(0, limit);

  return (
    <div>
      <div role="tablist" aria-label="Cohort categories" className="no-scrollbar -mx-[var(--gutter)] mb-10 flex gap-2 overflow-x-auto px-[var(--gutter)]">
        {(["popular", ...cats] as const).map((c) => {
          const on = tab === c;
          return (
            <button
              key={c}
              role="tab"
              aria-selected={on}
              aria-controls="program-tabpanel"
              onClick={() => setTab(c)}
              className="relative isolate whitespace-nowrap rounded-full border border-white/10 px-4 py-2 text-sm font-medium transition-colors hover:border-white/25"
            >
              {on ? <motion.span layoutId="prog-tab" className="absolute inset-0 -z-10 rounded-full" style={{ background: "var(--grad)" }} transition={{ type: "spring", stiffness: 380, damping: 32 }} /> : null}
              <span className={on ? "text-white" : "text-ink-soft"}>{c === "popular" ? "Popular" : categoryMeta[c].short}</span>
            </button>
          );
        })}
      </div>
      <div id="program-tabpanel" role="tabpanel" aria-label={tab === "popular" ? "Popular cohorts" : categoryMeta[tab].label}>
      <motion.ul layout={!reduce} className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
        <AnimatePresence initial={false} mode="popLayout">
          {list.map((p) => (
            <motion.li
              key={p.slug}
              layout={!reduce}
              initial={reduce ? false : { opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reduce ? undefined : { opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.45, ease }}
            >
              <ProgramCard program={p} />
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
      </div>
      <div className="mt-10 flex justify-center">
        <Link href={tab === "popular" ? "/programs" : `/programs?category=${tab}`} className="btn btn-ghost">
          {tab === "popular" ? `View all ${programs.length} missions` : `All ${categoryMeta[tab].short} missions`} <ArrowRight className="size-4" aria-hidden />
        </Link>
      </div>
    </div>
  );
}
