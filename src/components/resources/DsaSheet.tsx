"use client";

import { AnimatePresence, motion } from "motion/react";
import { ChevronDown, ExternalLink, NotebookPen, Play, RotateCcw, Search, Shuffle, Star } from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { dsaMustDoCount, dsaSheet, dsaSheetCount, type Difficulty, type SheetProblem } from "@/content/dsa-sheet";
import { saveProgress, useProgress } from "@/lib/dsa-progress";
import { cn } from "@/lib/cn";
import { useReducedMotion } from "@/lib/use-reduced-motion";

const ease = [0.16, 1, 0.3, 1] as const;
const DIFFS: Difficulty[] = ["Easy", "Medium", "Hard"];
const diffClass: Record<Difficulty, string> = {
  Easy: "border-ok/40 text-ok",
  Medium: "border-warn/40 text-warn",
  Hard: "border-ember/50 text-ember",
};
const ALL = dsaSheet.flatMap((t) => t.problems.map((p) => ({ ...p, step: t.id })));

function Ring({ value, size = 44, stroke = 5, className }: { value: number; size?: number; stroke?: number; className?: string }) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  return (
    <svg aria-hidden viewBox={`0 0 ${size} ${size}`} className={cn("-rotate-90", className)} style={{ width: size, height: size }}>
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth={stroke} />
      <circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        fill="none"
        stroke="#ffe36e"
        strokeWidth={stroke}
        strokeLinecap="round"
        strokeDasharray={c}
        strokeDashoffset={c * (1 - value)}
        className="transition-[stroke-dashoffset] duration-700"
      />
    </svg>
  );
}

/**
 * The free DSA sheet: 23 steps in teaching order, each a card that opens into its problems.
 * Tick problems off, star them for revision, keep a short note on each, filter by difficulty
 * or must-dos, and jump to the next unsolved one. Progress stays in this browser.
 */
export function DsaSheet() {
  const reduce = useReducedMotion();
  const progress = useProgress();
  const { done, star, notes } = progress;
  const [q, setQ] = useState("");
  const [diff, setDiff] = useState<Difficulty[]>([]);
  const [onlyOpen, setOnlyOpen] = useState(false);
  const [onlyStar, setOnlyStar] = useState(false);
  const [onlyMust, setOnlyMust] = useState(false);
  const [open, setOpen] = useState<Set<string>>(() => new Set([dsaSheet[0].id]));
  const [noteOpen, setNoteOpen] = useState<string | null>(null);
  const [flash, setFlash] = useState<string | null>(null);
  const flashTimer = useRef<number | null>(null);

  const update = useCallback(
    (fn: (p: { done: Set<string>; star: Set<string>; notes: Record<string, string> }) => void) => {
      const next = { done: new Set(done), star: new Set(star), notes: { ...notes } };
      fn(next);
      saveProgress(next);
    },
    [done, star, notes],
  );
  const toggle = (set: Set<string>, id: string) => (set.has(id) ? set.delete(id) : set.add(id));

  // Open a step from the route map (#step-…), now and whenever the hash changes.
  useEffect(() => {
    const fromHash = () => {
      const m = window.location.hash.match(/^#step-(.+)$/);
      if (m) setOpen((s) => new Set(s).add(m[1]));
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, []);

  useEffect(() => () => void (flashTimer.current && window.clearTimeout(flashTimer.current)), []);

  const filtering = Boolean(q || diff.length || onlyOpen || onlyStar || onlyMust);
  const match = useCallback(
    (p: SheetProblem) =>
      (!q || p.title.toLowerCase().includes(q.toLowerCase())) &&
      (!diff.length || diff.includes(p.difficulty)) &&
      (!onlyOpen || !done.has(p.id)) &&
      (!onlyStar || star.has(p.id)) &&
      (!onlyMust || Boolean(p.must)),
    [q, diff, onlyOpen, onlyStar, onlyMust, done, star],
  );
  const steps = useMemo(() => dsaSheet.map((t) => ({ ...t, visible: t.problems.filter(match) })), [match]);

  const solved = ALL.filter((p) => done.has(p.id)).length;
  const pct = solved / dsaSheetCount;
  const mustSolved = ALL.filter((p) => p.must && done.has(p.id)).length;
  const byDiff = DIFFS.map((d) => {
    const all = ALL.filter((p) => p.difficulty === d);
    return { d, total: all.length, done: all.filter((p) => done.has(p.id)).length };
  });
  const nextUp = ALL.find((p) => !done.has(p.id) && (!onlyMust || p.must));

  const goTo = (p: (typeof ALL)[number]) => {
    setOpen((s) => new Set(s).add(p.step));
    setFlash(p.id);
    if (flashTimer.current) window.clearTimeout(flashTimer.current);
    flashTimer.current = window.setTimeout(() => setFlash(null), 2200);
    window.setTimeout(
      () => {
        const row = document.getElementById(`row-${p.id}`);
        row?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" });
        row?.querySelector<HTMLInputElement>("input[type=checkbox]")?.focus({ preventScroll: true });
      },
      reduce ? 0 : 380,
    );
  };

  const surprise = () => {
    const pool = ALL.filter((p) => !done.has(p.id) && (!onlyMust || p.must) && (!diff.length || diff.includes(p.difficulty)));
    if (pool.length) goTo(pool[Math.floor(Math.random() * pool.length)]);
  };

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
      {/* Progress */}
      <aside className="min-w-0 lg:col-span-4" aria-label="Your progress">
        <div className="card p-6 lg:sticky lg:top-24">
          <div className="flex items-center gap-5">
            <div className="relative grid place-items-center">
              <Ring value={pct} size={112} stroke={10} />
              <span className="absolute font-display text-3xl font-extrabold">{Math.round(pct * 100)}%</span>
            </div>
            <div>
              <p className="font-display text-2xl font-bold leading-tight [font-stretch:88%]" aria-live="polite">
                {solved} of {dsaSheetCount} solved
              </p>
              <p className="mt-1 text-sm text-muted">
                {mustSolved} of {dsaMustDoCount} must-dos
              </p>
            </div>
          </div>
          <ul className="mt-6 flex flex-col gap-3 text-sm">
            {byDiff.map((x) => (
              <li key={x.d}>
                <div className="flex justify-between">
                  <span className={cn("font-medium", diffClass[x.d].split(" ")[1])}>{x.d}</span>
                  <span className="text-muted">
                    {x.done}/{x.total}
                  </span>
                </div>
                <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-white/10">
                  <div className="h-full rounded-full bg-accent transition-[width] duration-700" style={{ width: `${(x.done / x.total) * 100}%` }} />
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-6 flex flex-col gap-2">
            {nextUp ? (
              <button type="button" onClick={() => goTo(nextUp)} className="btn btn-primary !min-h-11 justify-start text-left text-sm">
                <Play aria-hidden className="size-4 shrink-0" />
                <span className="min-w-0 whitespace-normal">
                  {solved ? "Continue" : "Start"}: {nextUp.title}
                </span>
              </button>
            ) : (
              <p className="rounded-xl bg-[#ffe36e]/10 p-3 text-sm text-[#ffe36e]">Everything here is solved. Time for mock interviews.</p>
            )}
            <button type="button" onClick={surprise} className="btn btn-ghost !min-h-11 text-sm">
              <Shuffle aria-hidden className="size-4" /> Pick a random unsolved one
            </button>
          </div>

          <p className="mt-6 text-xs text-muted">Saved in this browser only. No sign-up.</p>
          {done.size || star.size || Object.keys(notes).length ? (
            <button
              type="button"
              onClick={() => {
                if (window.confirm("Reset all progress, stars and notes on this sheet?")) saveProgress({ done: new Set(), star: new Set(), notes: {} });
              }}
              className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-ink-soft hover:text-chalk"
            >
              <RotateCcw className="size-3.5" aria-hidden /> Reset progress
            </button>
          ) : null}
        </div>
      </aside>

      {/* Sheet */}
      <div className="min-w-0 lg:col-span-8">
        <div className="sticky top-[calc(var(--header-h)+0.25rem)] z-20 -mx-2 mb-6 flex flex-col gap-3 rounded-2xl bg-deep px-2 py-3">
          <label className="relative">
            <span className="sr-only">Search problems</span>
            <Search aria-hidden className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted" />
            <input
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder={`Search ${dsaSheetCount} problems`}
              className="field !rounded-full !pl-11"
            />
          </label>
          <div role="group" aria-label="Filters" className="flex flex-wrap gap-2">
            {DIFFS.map((d) => (
              <button
                key={d}
                type="button"
                aria-pressed={diff.includes(d)}
                onClick={() => setDiff((x) => (x.includes(d) ? x.filter((y) => y !== d) : [...x, d]))}
                className="chip chip-toggle !py-1.5"
              >
                {d}
              </button>
            ))}
            <button type="button" aria-pressed={onlyMust} onClick={() => setOnlyMust((v) => !v)} className="chip chip-toggle !py-1.5">
              Must-do
            </button>
            <button type="button" aria-pressed={onlyOpen} onClick={() => setOnlyOpen((v) => !v)} className="chip chip-toggle !py-1.5">
              Unsolved
            </button>
            <button type="button" aria-pressed={onlyStar} onClick={() => setOnlyStar((v) => !v)} className="chip chip-toggle !py-1.5">
              <Star className="size-3.5" aria-hidden /> Starred
            </button>
          </div>
        </div>

        <ol className="flex flex-col gap-3">
          {steps.map((t, ti) => {
            if (filtering && !t.visible.length) return null;
            const stepSolved = t.problems.filter((p) => done.has(p.id)).length;
            const isOpen = filtering || open.has(t.id);
            const complete = stepSolved === t.problems.length;
            return (
              <li key={t.id} id={`step-${t.id}`} className={cn("card scroll-mt-40 overflow-hidden transition-colors", complete && "border-[#ffe36e]/30")}>
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`sheet-${t.id}`}
                    onClick={() =>
                      setOpen((s) => {
                        const n = new Set(s);
                        if (n.has(t.id)) n.delete(t.id);
                        else n.add(t.id);
                        return n;
                      })
                    }
                    className="flex w-full items-center gap-4 p-4 text-left sm:p-5"
                  >
                    <span aria-hidden className="w-12 shrink-0 font-display text-[2.2rem] font-extrabold leading-none text-white/45 [font-stretch:75%]">
                      {String(ti + 1).padStart(2, "0")}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="sr-only">Step {ti + 1}: </span>
                      <span className="block font-display text-lg font-semibold leading-tight">{t.title}</span>
                      <span className="mt-1 block text-sm text-muted">{t.goal}</span>
                    </span>
                    <span className="relative grid shrink-0 place-items-center">
                      <Ring value={stepSolved / t.problems.length} />
                      <span className="absolute font-mono text-[10px] text-ink-soft">
                        {stepSolved}/{t.problems.length}
                      </span>
                    </span>
                    <ChevronDown aria-hidden className={cn("size-5 shrink-0 text-muted transition-transform", isOpen && "rotate-180")} />
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`sheet-${t.id}`}
                      initial={reduce ? false : { height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={reduce ? undefined : { height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease }}
                      className="overflow-hidden"
                    >
                      <ul className="border-t border-white/10">
                        {(filtering ? t.visible : t.problems).map((p) => {
                          const isDone = done.has(p.id);
                          const isStar = star.has(p.id);
                          const note = notes[p.id] ?? "";
                          const editing = noteOpen === p.id;
                          return (
                            <li
                              key={p.id}
                              id={`row-${p.id}`}
                              className={cn(
                                "scroll-mt-40 border-b border-white/5 px-4 py-2.5 transition-colors duration-700 last:border-0 sm:px-5",
                                flash === p.id && "bg-[#ffe36e]/10",
                              )}
                            >
                              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 sm:flex-nowrap">
                                <input
                                  type="checkbox"
                                  checked={isDone}
                                  onChange={() => update((s) => toggle(s.done, p.id))}
                                  aria-label={`Mark ${p.title} as solved`}
                                  className="size-5 shrink-0 cursor-pointer accent-[#3157ff]"
                                />
                                <a
                                  href={p.url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className={cn(
                                    "group flex min-w-0 flex-1 items-center gap-1.5 font-medium transition-colors hover:text-accent",
                                    isDone && "text-muted line-through decoration-white/30",
                                  )}
                                >
                                  <span className="min-w-0">{p.title}</span>
                                  <ExternalLink className="size-3.5 shrink-0 opacity-40 transition-opacity group-hover:opacity-100" aria-hidden />
                                  <span className="sr-only">(practise on LeetCode)</span>
                                </a>
                                {/* On phones the tags and buttons take their own line under the name, so the name gets the full width. */}
                                <div className="flex w-full items-center gap-3 pl-8 sm:contents">
                                  {p.must ? (
                                    <span className="shrink-0 rounded-full bg-[#ffe36e]/12 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#ffe36e]">
                                      Must do
                                    </span>
                                  ) : null}
                                  <span className={cn("chip shrink-0 !px-2 !py-0.5 font-mono !text-[10px]", diffClass[p.difficulty])}>{p.difficulty}</span>
                                  <span className="ml-auto flex items-center sm:contents">
                                    <button
                                      type="button"
                                      aria-expanded={editing}
                                      aria-label={`${note ? "Edit" : "Add"} a note for ${p.title}`}
                                      onClick={() => setNoteOpen(editing ? null : p.id)}
                                      className={cn(
                                        "grid size-8 shrink-0 place-items-center rounded-full transition-colors",
                                        note ? "text-accent" : "text-muted hover:text-chalk",
                                      )}
                                    >
                                      <NotebookPen className="size-4" aria-hidden />
                                    </button>
                                    <button
                                      type="button"
                                      aria-pressed={isStar}
                                      aria-label={`Star ${p.title} for revision`}
                                      onClick={() => update((s) => toggle(s.star, p.id))}
                                      className={cn(
                                        "grid size-8 shrink-0 place-items-center rounded-full transition-colors",
                                        isStar ? "text-warn" : "text-muted hover:text-chalk",
                                      )}
                                    >
                                      <Star className={cn("size-4", isStar && "fill-current")} aria-hidden />
                                    </button>
                                  </span>
                                </div>
                              </div>
                              {p.companies?.length ? <p className="ml-8 mt-1 text-xs text-muted">Seen at: {p.companies.join(", ")}</p> : null}
                              {editing ? (
                                <label className="ml-8 mt-2 block">
                                  <span className="sr-only">Your note for {p.title}</span>
                                  <textarea
                                    autoFocus
                                    rows={2}
                                    defaultValue={note}
                                    onBlur={(e) =>
                                      update((s) => {
                                        const v = e.target.value.trim().slice(0, 500);
                                        if (v) s.notes[p.id] = v;
                                        else delete s.notes[p.id];
                                      })
                                    }
                                    placeholder="Your approach, the trick, the mistake you made… (saved when you click away)"
                                    className="field !min-h-0 w-full !rounded-xl text-sm"
                                  />
                                </label>
                              ) : note ? (
                                <p className="hand ml-8 mt-1 text-[1.05rem] leading-snug text-[#a9c1ff]">{note}</p>
                              ) : null}
                            </li>
                          );
                        })}
                      </ul>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ol>
        {filtering && steps.every((t) => !t.visible.length) ? (
          <p className="card p-8 text-center text-ink-soft">No problems match. Try clearing a filter.</p>
        ) : null}
      </div>
    </div>
  );
}
