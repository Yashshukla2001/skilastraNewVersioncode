"use client";

import { AnimatePresence, motion } from "motion/react";
import { LayoutGrid, List, Search, SlidersHorizontal, X } from "lucide-react";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import type { Availability, Audience, DeliveryFormat, Level, Program, ProgramCategory } from "@/content/types";
import { pathways } from "@/content/pathways";
import { ProgramRow } from "./ProgramRow";
import { ProgramCard } from "./ProgramCard";
import { audienceLabel, availabilityMeta, categoryMeta, categoryOrder, formatLabel, sortPrograms, type SortMode } from "@/lib/programs";
import { cn } from "@/lib/cn";
import { atCentres } from "@/lib/where";
import { lockScroll } from "@/components/fx/SmoothScroll";
import { useReducedMotion } from "@/lib/use-reduced-motion";

type Sort = SortMode;
const LEVELS: Level[] = ["Beginner", "Beginner to intermediate", "Intermediate", "Advanced"];
interface Filters {
  q: string;
  area: string[];
  audience: Audience[];
  location: string[];
  format: DeliveryFormat[];
  availability: Availability[];
  level: Level[];
}
const empty: Filters = { q: "", area: [], audience: [], location: [], format: [], availability: [], level: [] };
const ease = [0.16, 1, 0.3, 1] as const;
const LOC_TBA = "__tba";

export function ProgramDiscovery({ programs }: { programs: Program[] }) {
  const reduce = useReducedMotion();
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const [filters, setFilters] = useState<Filters>(() => ({
    ...empty,
    q: params.get("q") ?? "",
    area: params.getAll("area").filter((a) => pathways.some((p) => p.slug === a)),
  }));
  const [sort, setSort] = useState<Sort>("relevance");
  const [cat, setCat] = useState<ProgramCategory | "all">(() => {
    const c = params.get("category") as ProgramCategory | null;
    return c && c in categoryMeta ? c : "all";
  });
  const [view, setView] = useState<"grid" | "list">("grid");
  const [sheet, setSheet] = useState(false);

  // Keep shareable URL in sync (search + area)
  useEffect(() => {
    const sp = new URLSearchParams();
    if (filters.q) sp.set("q", filters.q);
    if (cat !== "all") sp.set("category", cat);
    filters.area.forEach((a) => sp.append("area", a));
    const qs = sp.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  }, [filters.q, filters.area, cat, pathname, router]);

  useEffect(() => {
    lockScroll(sheet);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setSheet(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [sheet]);

  const options = useMemo(() => {
    const uniq = <T,>(xs: T[]) => Array.from(new Set(xs));
    return {
      area: pathways.filter((p) => programs.some((pr) => pr.pathways.includes(p.slug))).map((p) => ({ value: p.slug, label: p.title })),
      audience: uniq(programs.flatMap((p) => p.audiences)).map((a) => ({ value: a, label: audienceLabel[a] })),
      location: uniq(programs.map((p) => p.location ?? LOC_TBA)).map((l) => ({ value: l, label: l === LOC_TBA ? "Shared on enquiry" : l })),
      format: uniq(programs.map((p) => p.format)).map((f) => ({ value: f, label: formatLabel[f] })),
      level: LEVELS.filter((l) => programs.some((p) => p.level === l)).map((l) => ({ value: l, label: l })),
      availability: uniq(programs.map((p) => p.availability))
        .sort((a, b) => availabilityMeta[a].order - availabilityMeta[b].order)
        .map((a) => ({ value: a, label: availabilityMeta[a].label })),
    };
  }, [programs]);

  const results = useMemo(() => {
    const q = filters.q.trim().toLowerCase();
    const list = programs.filter((p) => {
      if (q) {
        const hay = [p.name, p.short, p.tagline, p.overview, ...p.topics, ...p.tools, ...p.modules.flatMap((m) => m.topics), ...p.pathways]
          .join(" ")
          .toLowerCase();
        if (!q.split(/\s+/).every((t) => hay.includes(t))) return false;
      }
      if (cat !== "all" && p.category !== cat) return false;
      if (filters.level.length && !filters.level.includes(p.level)) return false;
      if (filters.area.length && !filters.area.some((a) => p.pathways.includes(a))) return false;
      if (filters.audience.length && !filters.audience.some((a) => p.audiences.includes(a))) return false;
      if (filters.location.length && !filters.location.includes(p.location ?? LOC_TBA)) return false;
      if (filters.format.length && !filters.format.includes(p.format)) return false;
      if (filters.availability.length && !filters.availability.includes(p.availability)) return false;
      return true;
    });
    return sortPrograms(list, sort);
  }, [programs, filters, sort, cat]);
  const cats = categoryOrder.filter((c) => programs.some((p) => p.category === c));

  const activeCount =
    filters.area.length + filters.audience.length + filters.location.length + filters.format.length + filters.availability.length + filters.level.length;

  const toggle = <K extends Exclude<keyof Filters, "q">>(key: K, value: Filters[K][number]) =>
    setFilters((f) => {
      const cur = f[key] as string[];
      return { ...f, [key]: cur.includes(value as string) ? cur.filter((v) => v !== value) : [...cur, value] };
    });

  const panel = (
    <div className="flex flex-col gap-8">
      <FilterGroup title="Level" opts={options.level} selected={filters.level} onToggle={(v) => toggle("level", v as Level)} />
      <FilterGroup title="Skill area" opts={options.area} selected={filters.area} onToggle={(v) => toggle("area", v)} />
      <FilterGroup title="Who it’s for" opts={options.audience} selected={filters.audience} onToggle={(v) => toggle("audience", v as Audience)} />
      <FilterGroup title="Availability" opts={options.availability} selected={filters.availability} onToggle={(v) => toggle("availability", v as Availability)} />
      <FilterGroup
        title="Location"
        opts={options.location}
        selected={filters.location}
        onToggle={(v) => toggle("location", v)}
        note={options.location.length < 2 ? "Venues are shared on enquiry until each cohort is confirmed." : undefined}
      />
      <FilterGroup
        title="Format"
        opts={options.format}
        selected={filters.format}
        onToggle={(v) => toggle("format", v as DeliveryFormat)}
        note={options.format.length < 2 ? `All current cohorts run in person at ${atCentres()}. No online launch date is confirmed yet.` : undefined}
      />
      {activeCount ? (
        <button type="button" className="self-start text-sm font-semibold underline underline-offset-4" onClick={() => setFilters((f) => ({ ...empty, q: f.q }))}>
          Clear all filters
        </button>
      ) : null}
    </div>
  );

  return (
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
      {/* Category tabs */}
      <div role="group" aria-label="Cohort category" className="no-scrollbar -mx-[var(--gutter)] flex gap-2 overflow-x-auto px-[var(--gutter)] lg:col-span-12">
        <button type="button" aria-pressed={cat === "all"} onClick={() => setCat("all")} className="chip chip-toggle !px-4 !py-2 !text-sm">
          All cohorts <span className="opacity-70">{programs.length}</span>
        </button>
        {cats.map((c) => (
          <button key={c} type="button" aria-pressed={cat === c} onClick={() => setCat(c)} className="chip chip-toggle !px-4 !py-2 !text-sm">
            {categoryMeta[c].label} <span className="opacity-70">{programs.filter((p) => p.category === c).length}</span>
          </button>
        ))}
      </div>
      {/* Desktop filters */}
      <aside className="hidden lg:col-span-3 lg:block" aria-label="Filters">
        <div className="sticky top-28">{panel}</div>
      </aside>

      <div className="min-w-0 lg:col-span-9">
        <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-center">
          <label className="relative flex-1">
            <span className="sr-only">Search programs</span>
            <Search aria-hidden className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted" />
            <input
              type="search"
              value={filters.q}
              onChange={(e) => setFilters((f) => ({ ...f, q: e.target.value }))}
              placeholder="Search by program, skill or tool"
              className="field !rounded-full !pl-11"
            />
          </label>
          <div className="flex gap-3">
            <button type="button" onClick={() => setSheet(true)} className="btn btn-ghost !min-h-12 flex-1 lg:hidden" aria-haspopup="dialog">
              <SlidersHorizontal className="size-4" aria-hidden /> Filters{activeCount ? ` (${activeCount})` : ""}
            </button>
            <label className="flex-1 sm:flex-none">
              <span className="sr-only">Sort programs</span>
              <select value={sort} onChange={(e) => setSort(e.target.value as Sort)} className="field !rounded-full sm:w-56">
                <option value="relevance">Sort: recommended</option>
                <option value="fee-asc">Fee: low to high</option>
                <option value="fee-desc">Fee: high to low</option>
                <option value="duration-asc">Duration: shortest</option>
                <option value="start-asc">Start date: soonest</option>
                <option value="name">Name: A–Z</option>
              </select>
            </label>
          </div>
        </div>

        <div className="mb-5 flex items-center justify-between gap-4">
          <p className="text-sm text-muted" aria-live="polite">
            {results.length} {results.length === 1 ? "cohort" : "cohorts"}
            {activeCount || filters.q || cat !== "all" ? " match your filters" : ""}
          </p>
          <div role="group" aria-label="Layout" className="hidden gap-1 rounded-full border border-white/10 p-1 sm:flex">
            {(["grid", "list"] as const).map((v) => (
              <button
                key={v}
                type="button"
                aria-pressed={view === v}
                aria-label={v === "grid" ? "Grid view" : "List view"}
                onClick={() => setView(v)}
                className={cn("grid size-8 place-items-center rounded-full transition-colors", view === v ? "bg-white/10 text-chalk" : "text-muted hover:text-chalk")}
              >
                {v === "grid" ? <LayoutGrid className="size-4" aria-hidden /> : <List className="size-4" aria-hidden />}
              </button>
            ))}
          </div>
        </div>

        {results.length ? (
          <motion.ul layout={!reduce} className={cn("grid gap-5", view === "grid" && "sm:grid-cols-2 xl:grid-cols-3")}>
            <AnimatePresence initial={false} mode="popLayout">
              {results.map((p) => (
                <motion.li
                  key={p.slug}
                  layout={!reduce}
                  initial={reduce ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduce ? undefined : { opacity: 0 }}
                  transition={{ duration: 0.35, ease }}
                >
                  {view === "grid" ? <ProgramCard program={p} /> : <ProgramRow program={p} headingLevel={3} />}
                </motion.li>
              ))}
            </AnimatePresence>
          </motion.ul>
        ) : (
          <div className="rounded-2xl border border-dashed border-ink/20 p-10 text-center">
            <p className="t-h3">No programs match those filters</p>
            <p className="mx-auto mt-3 max-w-md text-chalk/70">
              Try removing a filter, or tell the team what you want to learn — new cohorts are planned around demand.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <button type="button" className="btn btn-primary" onClick={() => (setFilters(empty), setCat("all"))}>
                Clear search and filters
              </button>
              <a href="#enquire" className="btn btn-ghost">
                Ask about a program
              </a>
            </div>
          </div>
        )}
      </div>

      {/* Mobile filter sheet */}
      <AnimatePresence>
        {sheet && (
          <motion.div className="fixed inset-0 z-[60] lg:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <button type="button" aria-label="Close filters" className="absolute inset-0 bg-black/60" onClick={() => setSheet(false)} />
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Filter programs"
              initial={reduce ? false : { y: "100%" }}
              animate={{ y: 0 }}
              exit={reduce ? undefined : { y: "100%" }}
              transition={{ duration: 0.45, ease }}
              className="absolute inset-x-0 bottom-0 flex max-h-[85svh] flex-col rounded-t-3xl bg-panel"
            >
              <div className="flex items-center justify-between border-b border-line px-5 py-4">
                <p className="font-semibold">Filters</p>
                <button type="button" onClick={() => setSheet(false)} aria-label="Close filters" className="grid size-10 place-items-center rounded-full border border-ink/15">
                  <X className="size-5" aria-hidden />
                </button>
              </div>
              <div className="overflow-y-auto px-5 py-6">{panel}</div>
              <div className="border-t border-line p-4">
                <button type="button" className="btn btn-primary w-full" onClick={() => setSheet(false)}>
                  Show {results.length} {results.length === 1 ? "program" : "programs"}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function FilterGroup({
  title,
  opts,
  selected,
  onToggle,
  note,
}: {
  title: string;
  opts: { value: string; label: string }[];
  selected: string[];
  onToggle: (v: string) => void;
  note?: string;
}) {
  return (
    <fieldset>
      <legend className="mb-3 text-sm font-semibold">{title}</legend>
      <div className="flex flex-wrap gap-2">
        {opts.map((o) => (
          <button
            key={o.value}
            type="button"
            aria-pressed={selected.includes(o.value)}
            onClick={() => onToggle(o.value)}
            className={cn("chip chip-toggle !py-1.5 text-chalk/85")}
          >
            {o.label}
          </button>
        ))}
      </div>
      {note ? <p className="mt-2 text-xs leading-relaxed text-muted">{note}</p> : null}
    </fieldset>
  );
}
