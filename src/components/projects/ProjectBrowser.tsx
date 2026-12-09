"use client";

import { AnimatePresence, motion } from "motion/react";
import { Search } from "lucide-react";
import { useMemo, useState } from "react";
import type { Project } from "@/content/types";
import { ProjectCard } from "./ProjectCard";
import { useReducedMotion } from "@/lib/use-reduced-motion";

export function ProjectBrowser({ projects }: { projects: Project[] }) {
  const reduce = useReducedMotion();
  const [q, setQ] = useState("");
  const [tech, setTech] = useState<string[]>([]);
  const allTech = useMemo(() => Array.from(new Set(projects.flatMap((p) => p.tech))).sort(), [projects]);
  const list = projects.filter((p) => {
    const hay = [p.title, p.problem, p.summary, ...p.tech].join(" ").toLowerCase();
    if (q && !q.toLowerCase().split(/\s+/).every((t) => hay.includes(t))) return false;
    if (tech.length && !tech.some((t) => p.tech.includes(t))) return false;
    return true;
  });

  return (
    <div>
      <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <label className="relative md:w-96">
          <span className="sr-only">Search projects</span>
          <Search aria-hidden className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted" />
          <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search projects or technologies" className="field !rounded-full !pl-11" />
        </label>
        <p className="text-sm text-muted" aria-live="polite">
          {list.length} {list.length === 1 ? "project" : "projects"}
        </p>
      </div>
      <div role="group" aria-label="Filter by technology" className="mb-10 flex flex-wrap gap-2">
        <button type="button" aria-pressed={!tech.length} onClick={() => setTech([])} className="chip chip-toggle !py-1.5">
          All technologies
        </button>
        {allTech.map((t) => (
          <button
            key={t}
            type="button"
            aria-pressed={tech.includes(t)}
            onClick={() => setTech((x) => (x.includes(t) ? x.filter((y) => y !== t) : [...x, t]))}
            className="chip chip-toggle !py-1.5"
          >
            {t}
          </button>
        ))}
      </div>
      {list.length ? (
        <motion.ul layout={!reduce} className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence initial={false} mode="popLayout">
            {list.map((p) => (
              <motion.li
                key={p.slug}
                layout={!reduce}
                initial={reduce ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              >
                <ProjectCard project={p} />
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      ) : (
        <div className="rounded-2xl border border-dashed border-ink/20 p-10 text-center">
          <p className="t-h3">No projects match</p>
          <p className="mt-2 text-chalk/70">Try a different technology or clear the search.</p>
          <button type="button" className="btn btn-primary mt-6" onClick={() => (setQ(""), setTech([]))}>
            Clear filters
          </button>
        </div>
      )}
    </div>
  );
}
