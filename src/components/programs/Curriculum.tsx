"use client";

import { AnimatePresence, motion } from "motion/react";
import { Hammer, Plus } from "lucide-react";
import { useId, useState } from "react";
import type { CurriculumModule } from "@/content/types";
import { cn } from "@/lib/cn";
import { useReducedMotion } from "@/lib/use-reduced-motion";

const ease = [0.16, 1, 0.3, 1] as const;

/** Module-by-module syllabus. Modules are a real teaching sequence, so they're numbered. */
export function Curriculum({ modules }: { modules: CurriculumModule[] }) {
  const reduce = useReducedMotion();
  const uid = useId();
  const [open, setOpen] = useState<Set<number>>(() => new Set([0]));
  const all = open.size === modules.length;
  const toggle = (i: number) =>
    setOpen((s) => {
      const n = new Set(s);
      if (n.has(i)) n.delete(i);
      else n.add(i);
      return n;
    });

  return (
    <div>
      <div className="mb-4 flex justify-end">
        <button
          type="button"
          onClick={() => setOpen(all ? new Set() : new Set(modules.map((_, i) => i)))}
          className="text-sm font-semibold text-muted underline-offset-4 hover:underline"
        >
          {all ? "collapse all" : "expand all"}
        </button>
      </div>
      <ol className="relative flex flex-col gap-3">
        <div aria-hidden className="absolute bottom-6 left-[1.6rem] top-6 w-px bg-gradient-to-b from-blue via-violet to-magenta opacity-40" />
        {modules.map((m, i) => {
          const isOpen = open.has(i);
          const btn = `${uid}-b${i}`;
          const panel = `${uid}-p${i}`;
          return (
            <li key={m.title} className={cn("card relative overflow-hidden transition-colors", isOpen && "border-[#343b78]")}>
              <h3>
                <button
                  id={btn}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panel}
                  onClick={() => toggle(i)}
                  className="flex w-full items-center gap-4 p-4 text-left sm:p-5"
                >
                  <span
                    className={cn(
                      "relative grid size-9 shrink-0 place-items-center rounded-xl font-display text-sm font-bold transition-colors",
                      isOpen ? "text-white" : "bg-panel-2 text-ink-soft",
                    )}
                    style={isOpen ? { background: "var(--grad)" } : undefined}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm text-muted">{m.weeks}</span>
                    <span className="block font-display text-lg font-semibold leading-tight">{m.title}</span>
                    <span className="mt-0.5 block text-sm text-muted">{m.summary}</span>
                  </span>
                  <span className="hidden shrink-0 text-xs text-muted sm:block">{m.topics.length} topics</span>
                  <Plus aria-hidden className={cn("size-5 shrink-0 text-muted transition-transform duration-300", isOpen && "rotate-45 text-chalk")} />
                </button>
              </h3>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    id={panel}
                    role="region"
                    aria-labelledby={btn}
                    initial={reduce ? false : { height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={reduce ? undefined : { height: 0, opacity: 0 }}
                    transition={{ duration: 0.4, ease }}
                    className="overflow-hidden"
                  >
                    <div className="border-t border-white/10 px-4 pb-5 pt-4 sm:pl-[4.25rem] sm:pr-6">
                      <ul className="grid gap-2 sm:grid-cols-2">
                        {m.topics.map((t) => (
                          <li key={t} className="flex items-start gap-2.5 text-ink-soft">
                            <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-cyan" />
                            {t}
                          </li>
                        ))}
                      </ul>
                      {m.project ? (
                        <p className="mt-4 inline-flex items-center gap-2 rounded-xl border border-violet/40 bg-violet/10 px-3 py-2 text-sm">
                          <Hammer className="size-4 text-accent" aria-hidden />
                          <span className="text-muted">Build:</span> <span className="font-semibold">{m.project}</span>
                        </p>
                      ) : null}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
