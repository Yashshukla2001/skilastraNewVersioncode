"use client";

import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowRight, RotateCcw } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons";
import { finderQuestions, type Answers, type QuestionId } from "@/content/course-finder";
import { site } from "@/content/site";
import { finderMessage, recommend, type FinderProgram, type Match } from "@/lib/course-finder";
import { telUrl, whatsappUrl } from "@/lib/contact";
import { track } from "@/lib/track";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { cn } from "@/lib/cn";

const LETTERS = "ABCDEFGH";
const TOTAL = finderQuestions.length;
const ease = [0.16, 1, 0.3, 1] as const;
const noop = () => () => {};

type Phase = "asking" | "checking" | "result";

/** Red-pen tick for the reasons list. */
function Tick({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 24 20" className={className}>
      <path d="M2 11.5 8.5 17 22 2.5" fill="none" stroke="#d9302c" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/**
 * Cohort finder as an OMR answer sheet: five questions, one at a time, each answer a bubble
 * you fill in. The strip on the right fills up as you go (and lets you jump back). At the end
 * the sheet is "checked" in red pen and a result slip names the best fit, with reasons, plus
 * two alternatives. Everything runs in the browser; nothing is sent unless the visitor taps
 * WhatsApp.
 */
export function CourseFinder({ programs }: { programs: FinderProgram[] }) {
  const reduce = useReducedMotion();
  // Parents arriving from the parents page land on /cohort-finder?for=child.
  const childFromUrl = useSyncExternalStore(
    noop,
    () => new URLSearchParams(window.location.search).get("for") === "child",
    () => false,
  );
  const [picked, setForChild] = useState<boolean | null>(null);
  const forChild = picked ?? childFromUrl;
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Partial<Answers>>({});
  const [phase, setPhase] = useState<Phase>("asking");
  const advance = useRef<number | null>(null);
  const moved = useRef(false);

  useEffect(() => () => void (advance.current && window.clearTimeout(advance.current)), []);

  // After the first interaction, each new question (or the result) takes focus when it mounts,
  // so keyboard and screen-reader users land in the right place; if it's off screen (phones),
  // scroll it back into view. Nothing moves on first load.
  const land = (el: HTMLHeadingElement | null) => {
    if (!el || !moved.current) return;
    el.focus({ preventScroll: true });
    const top = el.getBoundingClientRect().top;
    if (top < 90 || top > window.innerHeight * 0.55) {
      const y = window.scrollY + top - 150;
      if (document.documentElement.classList.contains("lenis")) window.dispatchEvent(new CustomEvent("scroll-to", { detail: y }));
      else window.scrollTo({ top: y, behavior: reduce ? "auto" : "smooth" });
    }
  };

  const q = finderQuestions[step];
  const current = answers[q.id];
  const complete = finderQuestions.every((x) => answers[x.id]);

  const go = (n: number) => {
    moved.current = true;
    if (advance.current) window.clearTimeout(advance.current);
    setPhase("asking");
    setStep(Math.max(0, Math.min(TOTAL - 1, n)));
  };

  const finish = () => {
    moved.current = true;
    if (advance.current) window.clearTimeout(advance.current);
    if (reduce) {
      setPhase("result");
      return;
    }
    setPhase("checking");
    advance.current = window.setTimeout(() => setPhase("result"), 1100);
  };

  const next = () => (step === TOTAL - 1 ? finish() : go(step + 1));

  const choose = (id: QuestionId, value: string, pointer: boolean) => {
    setAnswers((a) => ({ ...a, [id]: value }));
    // Mouse and touch move on by themselves; keyboard users press Next, so arrowing through
    // the options doesn't skip the question.
    if (pointer) {
      if (advance.current) window.clearTimeout(advance.current);
      advance.current = window.setTimeout(() => (step === TOTAL - 1 ? finish() : go(step + 1)), reduce ? 150 : 420);
    }
  };

  const reset = () => {
    setAnswers({});
    go(0);
  };

  const result = phase === "result" && complete ? recommend(answers as Answers, programs, { forChild }) : null;
  const best = result?.matches[0]?.program.slug;
  const exact = result?.exact;

  useEffect(() => {
    if (best) track("cohort_finder_complete", { result: best, exact_fit: exact, for_child: forChild });
  }, [best, exact, forChild]);

  return (
    <div className="paper torn-top sheet-shadow rounded-b-xl">
      <div className="paper-body pb-12 pt-12 md:pb-16">
        {/* Sheet header */}
        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-4 border-b-2 border-[#161b2e] pb-4">
          <p className="font-display text-sm font-bold uppercase tracking-[0.22em] text-[#3d4560]">
            Find Your Mission
          </p>
          <fieldset className="flex items-center gap-3">
            <legend className="sr-only">Who is answering?</legend>
            <span aria-hidden className="text-sm text-[#59617e]">
              Answering for
            </span>
            <div className="flex rounded-full border border-[#c9d0e3] bg-white p-1">
              {[
                { v: false, label: "Myself" },
                { v: true, label: "My child" },
              ].map((o) => (
                <label
                  key={o.label}
                  className={cn(
                    "relative cursor-pointer rounded-full px-4 py-1.5 text-sm font-semibold transition-colors",
                    forChild === o.v ? "bg-[#161b2e] text-white" : "text-[#3d4560] hover:text-[#161b2e]",
                  )}
                >
                  <input type="radio" name="finder-for" className="sr-only" checked={forChild === o.v} onChange={() => setForChild(o.v)} />
                  {o.label}
                </label>
              ))}
            </div>
          </fieldset>
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-8">
            <p aria-live="polite" className="sr-only">
              {phase === "asking" ? `Question ${step + 1} of ${TOTAL}` : phase === "checking" ? "Checking your answers" : "Your result is ready"}
            </p>

            <AnimatePresence mode="wait" initial={false}>
              {phase === "asking" ? (
                <motion.div
                  key={`q-${step}`}
                  initial={reduce ? false : { opacity: 0, x: 28 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={reduce ? { opacity: 0 } : { opacity: 0, x: -28 }}
                  transition={{ duration: reduce ? 0.01 : 0.35, ease }}
                >
                  <fieldset>
                    <legend className="w-full">
                      <span className="flex flex-wrap items-center justify-between gap-3">
                        <span className="hand text-[1.5rem] text-[#d9302c]">
                          Question {step + 1} of {TOTAL}
                        </span>
                        <span aria-hidden className="flex gap-1.5 lg:hidden">
                          {finderQuestions.map((fq, qi) => {
                            const a = answers[fq.id];
                            const idx = fq.options.findIndex((o) => o.value === a);
                            return (
                              <span
                                key={fq.id}
                                className={cn(
                                  "grid size-6 place-items-center rounded-full border text-[0.65rem] font-bold",
                                  a
                                    ? "border-[#1d2a7a] bg-[#1d2a7a] text-white"
                                    : qi === step
                                      ? "border-[#d9302c] text-[#d9302c]"
                                      : "border-[#e2a0a0] text-[#e2a0a0]",
                                )}
                              >
                                {a ? LETTERS[idx] : qi + 1}
                              </span>
                            );
                          })}
                        </span>
                      </span>
                      <h2
                        ref={land}
                        tabIndex={-1}
                        className="mt-1 font-display text-[clamp(2rem,4vw,3.1rem)] font-extrabold leading-[1.02] outline-none [font-stretch:82%]"
                      >
                        {forChild ? q.child : q.self}
                      </h2>
                    </legend>
                    {q.hint ? <p className="hand mt-3 text-[1.3rem] text-[#2340c7]">{q.hint}</p> : null}

                    <div className={cn("mt-8 grid gap-3", q.options.length > 5 && "sm:grid-cols-2")}>
                      {q.options.map((o, i) => {
                        const on = current === o.value;
                        return (
                          <label
                            key={o.value}
                            // A real tap or click on the row has detail ≥ 1; the click the browser forwards
                            // to the radio (and keyboard selection) has detail 0, so only pointers auto-advance.
                            onClick={(e) => {
                              if (e.detail > 0) choose(q.id, o.value, true);
                            }}
                            className={cn(
                              "group relative flex cursor-pointer items-center gap-4 rounded-xl border-2 px-4 py-3.5 transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-[#2340c7]",
                              on ? "border-[#2340c7] bg-[#2340c7]/[0.06]" : "border-[#d8deec] bg-white/70 hover:border-[#9fb0e0]",
                            )}
                          >
                            <input
                              type="radio"
                              name={`finder-${q.id}`}
                              value={o.value}
                              checked={on}
                              className="sr-only"
                              onChange={() => choose(q.id, o.value, false)}
                            />
                            <Bubble letter={LETTERS[i]} on={on} reduce={reduce} />
                            <span className="text-[1.05rem] font-semibold leading-snug text-[#161b2e]">{o.label}</span>
                          </label>
                        );
                      })}
                    </div>
                  </fieldset>

                  <div className="mt-8 flex flex-wrap items-center gap-3">
                    {step > 0 ? (
                      <button type="button" onClick={() => go(step - 1)} className="btn btn-ghost !min-h-12">
                        <ArrowLeft aria-hidden className="size-4" /> Back
                      </button>
                    ) : null}
                    <button
                      type="button"
                      onClick={next}
                      disabled={!current}
                      className="btn btn-primary !min-h-12 disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      {step === TOTAL - 1 ? "Check my sheet" : "Next question"} <ArrowRight aria-hidden className="size-4" />
                    </button>
                    <span className="text-sm text-[#59617e]">Tap an answer and it moves on by itself.</span>
                  </div>
                </motion.div>
              ) : phase === "checking" ? (
                <motion.div
                  key="checking"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex min-h-[22rem] flex-col items-center justify-center text-center"
                >
                  <svg aria-hidden viewBox="0 0 200 120" className="h-28 w-48">
                    <motion.ellipse
                      cx="100"
                      cy="60"
                      rx="90"
                      ry="48"
                      fill="none"
                      stroke="#d9302c"
                      strokeWidth="5"
                      strokeLinecap="round"
                      transform="rotate(-6 100 60)"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.8, ease: [0.65, 0, 0.35, 1] }}
                    />
                  </svg>
                  <p className="hand -mt-20 text-[2rem] text-[#d9302c]">checking your sheet…</p>
                </motion.div>
              ) : result ? (
                <motion.div key="result" initial={reduce ? false : { opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease }}>
                  <Result
                    result={result}
                    answers={answers as Answers}
                    forChild={forChild}
                    headingRef={land}
                    reduce={reduce}
                    onEdit={() => go(0)}
                    onReset={reset}
                  />
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>

          {/* OMR answer strip */}
          <aside className="hidden lg:col-span-4 lg:block" aria-label="Your answers">
            <div className="sticky top-28">
              <div className="rounded-xl border-2 border-[#e9a3a3] bg-[#fff7f7] p-4">
                <div className="flex items-center justify-between border-b border-[#e9a3a3] pb-2">
                  <p className="font-display text-xs font-bold uppercase tracking-[0.2em] text-[#b8463f]">Answer strip</p>
                  <p className="text-xs text-[#b8463f]">
                    {Object.keys(answers).length}/{TOTAL}
                  </p>
                </div>
                <ol className="mt-2">
                  {finderQuestions.map((fq, qi) => {
                    const a = answers[fq.id];
                    const reachable = Boolean(a) || qi <= Object.keys(answers).length;
                    const here = phase === "asking" && qi === step;
                    return (
                      <li key={fq.id}>
                        <button
                          type="button"
                          disabled={!reachable}
                          onClick={() => go(qi)}
                          className={cn(
                            "flex w-full items-center gap-3 rounded-md px-2 py-1.5 text-left transition-colors disabled:cursor-default",
                            here ? "bg-[#ffe1e1]" : reachable && "hover:bg-[#ffecec]",
                          )}
                        >
                          <span className="w-6 shrink-0 font-display text-sm font-bold text-[#b8463f]">{qi + 1}</span>
                          <span className="sr-only">{a ? `: ${fq.options.find((o) => o.value === a)?.label}. Change this answer` : ": not answered yet"}</span>
                          <span aria-hidden className="flex flex-wrap gap-1.5">
                            {fq.options.map((o, oi) => (
                              <span
                                key={o.value}
                                className={cn(
                                  "grid size-5 place-items-center rounded-full border text-[0.6rem] font-bold transition-colors",
                                  a === o.value ? "border-[#1d2a7a] bg-[#1d2a7a] text-white" : "border-[#e2a0a0] text-[#c46a64]",
                                )}
                              >
                                {LETTERS[oi]}
                              </span>
                            ))}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ol>
              </div>
              <p className="sticky-note hand mt-6 -rotate-2 p-4 text-[1.25rem] leading-snug">
                No wrong answers, no sign-up. Nothing is sent anywhere unless you tap WhatsApp.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}

/** An OMR bubble that fills with ballpoint ink when chosen. */
function Bubble({ letter, on, reduce }: { letter: string; on: boolean; reduce: boolean }) {
  return (
    <span
      aria-hidden
      className="relative grid size-10 shrink-0 place-items-center rounded-full border-2 border-[#2340c7]/45 font-display text-sm font-bold text-[#2340c7]"
    >
      {letter}
      <AnimatePresence>
        {on ? (
          <motion.span
            initial={reduce ? false : { scale: 0.2, opacity: 0.4 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{
              duration: reduce ? 0 : 0.28,
              ease: [0.34, 1.56, 0.64, 1],
            }}
            className="absolute -inset-[3px] grid place-items-center rounded-[48%_52%_50%_50%/52%_48%_52%_48%] bg-[#1d2a7a] text-white"
          >
            {letter}
          </motion.span>
        ) : null}
      </AnimatePresence>
    </span>
  );
}

function Result({
  result,
  answers,
  forChild,
  headingRef,
  reduce,
  onEdit,
  onReset,
}: {
  result: { matches: Match[]; exact: boolean };
  answers: Answers;
  forChild: boolean;
  headingRef: (el: HTMLHeadingElement | null) => void;
  reduce: boolean;
  onEdit: () => void;
  onReset: () => void;
}) {
  const [top, ...rest] = result.matches;
  const p = top.program;
  const wa = whatsappUrl(finderMessage(answers, p, forChild));
  const tel = telUrl();
  const facts = [
    ["Level", p.level],
    ["Duration", p.duration],
    ["Schedule", p.schedule],
    ["Fee", p.fee ? `${p.fee}${p.feeStatus === "indicative" ? " (indicative)" : ""}` : "Shared on enquiry"],
    ["Who it suits", p.suits],
  ].filter((f): f is [string, string] => Boolean(f[1]));

  return (
    <div>
      <div className="relative">
        <p className="hand text-[1.6rem] text-[#d9302c]">{result.exact ? (forChild ? "the best fit for your child" : "your best fit") : "the closest fit"}</p>
        <h2
          ref={headingRef}
          tabIndex={-1}
          className="mt-1 max-w-[16ch] font-display text-[clamp(2.4rem,5vw,4rem)] font-extrabold leading-[0.95] outline-none [font-stretch:80%]"
        >
          {p.name}
        </h2>
        <p className="mt-2 text-lg font-semibold text-ink-soft">{p.short}</p>
        <span aria-hidden className="absolute -top-2 right-0 hidden sm:block">
          <motion.span
            aria-hidden
            initial={reduce ? false : { opacity: 0, scale: 2.2, rotate: -24 }}
            animate={{ opacity: 1, scale: 1, rotate: -10 }}
            transition={{
              duration: 0.4,
              delay: 0.25,
              ease: [0.3, 1.4, 0.5, 1],
            }}
            className="stamp text-[1.6rem] text-[#d9302c]"
          >
            {result.exact ? "BEST FIT" : "CLOSEST"}
          </motion.span>
        </span>
        <p className="mt-4 max-w-xl text-lg text-[#3d4560]">{p.tagline}</p>
      </div>

      <dl className="mt-7 grid gap-x-8 gap-y-4 border-y border-[#d8deec] py-5 sm:grid-cols-2">
        {facts.map(([k, v]) => (
          <div key={k}>
            <dt className="text-xs font-bold uppercase tracking-[0.16em] text-[#59617e]">{k}</dt>
            <dd className="mt-1 font-semibold text-[#161b2e]">{v}</dd>
          </div>
        ))}
      </dl>

      {top.reasons.length ? (
        <>
          <h3 className="mt-7 font-display text-xl font-bold [font-stretch:90%]">Why this one</h3>
          <ul className="mt-3 flex flex-col gap-2.5">
            {top.reasons.map((r) => (
              <li key={r} className="flex items-start gap-3 text-[#161b2e]">
                <Tick className="mt-1 h-4 w-5 shrink-0" />
                {r}
              </li>
            ))}
          </ul>
        </>
      ) : null}

      {!result.exact ? (
        <p className="hand mt-6 max-w-xl text-[1.3rem] leading-snug text-[#2340c7]">
          Nothing matches those answers exactly, so these are the closest. A quick call will sort it out.
        </p>
      ) : null}

      <div className="mt-8 flex flex-wrap items-center gap-3">
        <Link href={`/programs/${p.slug}`} className="btn btn-primary !min-h-[3.2rem] !px-6">
          See the cohort
        </Link>
        {wa ? (
          <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn-wa !min-h-[3.2rem]">
            <WhatsAppIcon className="size-5" /> Send my answers on WhatsApp
          </a>
        ) : null}
        <Link href="/dewas#visit" className="btn btn-ghost !min-h-[3.2rem]">
          Visit the centre
        </Link>
      </div>
      {tel ? (
        <a href={tel} className="hand mt-4 inline-block text-[1.35rem] text-[#3d4560] hover:text-[#161b2e]">
          or call {site.contact.phoneDisplay} and we&apos;ll suggest one honestly
        </a>
      ) : null}

      {rest.length ? (
        <div className="mt-12">
          <h3 className="font-display text-xl font-bold [font-stretch:90%]">Also worth a look</h3>
          <div className="mt-5 grid gap-6 sm:grid-cols-2">
            {rest.map((m, i) => (
              <Link
                key={m.program.slug}
                href={`/programs/${m.program.slug}`}
                className={cn("index-card group block rounded-sm px-5 pb-5 pt-3 transition-transform hover:rotate-0", i === 0 ? "-rotate-1" : "rotate-1")}
              >
                <p className="flex h-10 items-center font-display text-lg font-bold leading-tight [font-stretch:88%]">{m.program.name}</p>
                <p className="mt-2 text-sm leading-[1.6rem] text-[#3d4560]">{[m.program.duration, m.program.fee].filter(Boolean).join(" · ")}</p>
                {m.reasons[0] ? <p className="text-sm leading-[1.6rem] text-[#3d4560]">{m.reasons[0]}</p> : null}
                {!m.fits ? <p className="text-sm leading-[1.6rem] text-[#b45309]">Usually taken a bit later. Ask us if it fits.</p> : null}
                <span className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-[#2340c7] group-hover:underline">
                  See cohort <ArrowRight aria-hidden className="size-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      ) : null}

      <div className="mt-10 flex flex-wrap gap-x-6 gap-y-2">
        <button
          type="button"
          onClick={onEdit}
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#2340c7] underline decoration-2 underline-offset-4"
        >
          <ArrowLeft aria-hidden className="size-3.5" /> Change my answers
        </button>
        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#2340c7] underline decoration-2 underline-offset-4"
        >
          <RotateCcw aria-hidden className="size-3.5" /> Start again
        </button>
      </div>
      <p className="mt-6 max-w-xl text-sm text-[#59617e]">
        This is a starting point, not a verdict. Book a campus visit and a mentor will check whether it fits. Fees are indicative and confirmed before you pay.
      </p>
    </div>
  );
}
