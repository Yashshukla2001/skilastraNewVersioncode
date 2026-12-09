import type { Program } from "@/content/types";
import { budgetMax, finderQuestions, goalWeights, type Answers, type Time, type Who } from "@/content/course-finder";
import { durationWeeks } from "./programs";

/** Just the cohort fields the finder needs, so the page doesn't ship every curriculum to the browser. */
export type FinderProgram = Pick<
  Program,
  "slug" | "name" | "short" | "tagline" | "category" | "level" | "audiences" | "duration" | "schedule" | "fee" | "feeAmount" | "feeStatus" | "prerequisites" | "featured" | "hours"
>;

export const toFinderProgram = (p: Program): FinderProgram => ({
  slug: p.slug,
  name: p.name,
  short: p.short,
  tagline: p.tagline,
  category: p.category,
  level: p.level,
  audiences: p.audiences,
  duration: p.duration,
  schedule: p.schedule,
  fee: p.fee,
  feeAmount: p.feeAmount,
  feeStatus: p.feeStatus,
  prerequisites: p.prerequisites,
  featured: p.featured,
  hours: p.hours,
});

export interface Match {
  program: FinderProgram;
  score: number;
  reasons: string[];
  /** False when the cohort is usually taken by someone at a different stage. */
  fits: boolean;
}

const TIME_ORDER: Record<Exclude<Time, "fulltime">, number> = { short: 0, medium: 1, long: 2 };

const isFullTime = (p: FinderProgram) => /full-time/i.test(p.schedule ?? "");
const zeroFriendly = (p: FinderProgram) => p.level === "Beginner" || p.prerequisites.some((x) => /no coding (experience )?(needed|required)/i.test(x));

function suits(p: FinderProgram, who: Who) {
  const a = p.audiences;
  switch (who) {
    case "school":
      return a.includes("school-students");
    case "senior":
      return a.includes("school-students") || (a.includes("beginners") && p.level === "Beginner");
    case "college":
      return a.includes("college-students");
    case "graduate":
      return a.includes("graduates");
    case "working":
      return a.includes("working-professionals");
  }
}

const SUITS_LABEL: Record<Who, string> = {
  school: "Suits school students",
  senior: "Suits Class 11 and 12 students",
  college: "Suits college students",
  graduate: "Suits graduates looking for a job",
  working: "Suits working people",
};

function timeBucket(p: FinderProgram): Exclude<Time, "fulltime"> | "fulltime" | null {
  if (isFullTime(p)) return "fulltime";
  const w = durationWeeks(p.duration);
  if (w == null) return null;
  return w <= 8 ? "short" : w <= 22 ? "medium" : "long";
}

const optionLabel = (id: keyof Answers, value: string) => finderQuestions.find((q) => q.id === id)?.options.find((o) => o.value === value)?.label ?? value;

/**
 * Score every cohort against the five answers and return the best few, each with
 * plain-language reasons. It's a starting point for a conversation, not a verdict.
 */
export function recommend(answers: Answers, programs: FinderProgram[], { forChild = false, limit = 3 } = {}): { matches: Match[]; exact: boolean } {
  const scored: Match[] = programs.map((p) => {
    let score = 0;
    const reasons: string[] = [];

    // Who it's for
    const fits = suits(p, answers.who);
    score += fits ? 0 : -40;

    // What they want to do
    const g = goalWeights[answers.goal][p.slug] ?? 0;
    score += g;
    if (g >= 14) reasons.push(`Matches what you picked: “${optionLabel("goal", answers.goal)}”`);

    // Experience
    if (answers.experience === "none") {
      if (zeroFriendly(p)) {
        score += 12;
        reasons.push("Starts from zero, no coding needed");
      } else score += p.level === "Intermediate" ? -25 : -4;
    } else if (answers.experience === "little") {
      score += p.level === "Beginner to intermediate" ? 10 : p.level === "Beginner" ? 6 : 2;
    } else {
      if (p.level === "Intermediate") {
        score += 12;
        reasons.push(forChild ? "Builds on what your child already knows" : "Builds on what you already know");
      } else if (p.level === "Beginner to intermediate") score += 8;
      else score += p.category === "career" || p.category === "projects" ? 0 : -4;
    }

    // Time
    const b = timeBucket(p);
    if (answers.time === "fulltime") {
      score += b === "fulltime" ? 25 : b === "long" ? 4 : b === "short" ? -6 : 0;
      if (b === "fulltime") reasons.push("Full-time, so you finish in 100 days");
    } else if (b === "fulltime") {
      score -= 30;
    } else if (b) {
      const d = Math.abs(TIME_ORDER[b] - TIME_ORDER[answers.time]);
      score += d === 0 ? 10 : d === 1 ? 2 : -8;
      if (d === 0 && p.duration) reasons.push(`Fits the time you have: ${p.duration}`);
    }

    // Budget
    const max = budgetMax[answers.budget];
    if (p.feeAmount != null) {
      if (max != null) {
        if (p.feeAmount <= max) {
          score += 8;
          if (p.fee) reasons.push(`Within your budget: ${p.fee}`);
        } else score += p.feeAmount <= max * 1.25 ? -2 : -15;
      } else if (answers.budget === "b60" && p.feeAmount > 40000) score += 6;
    }

    if (fits) reasons.push(SUITS_LABEL[answers.who]);
    if (p.featured) score += 1;
    return { program: p, score, reasons: reasons.slice(0, 3), fits };
  });

  scored.sort((a, b) => b.score - a.score || (a.program.feeAmount ?? 0) - (b.program.feeAmount ?? 0));
  const matches = scored.slice(0, limit);
  // "Exact" means the top pick is one we'd actually point this goal at, not just the least-bad fit.
  const exact = (goalWeights[answers.goal][matches[0]?.program.slug ?? ""] ?? 0) >= 14 && suits(matches[0].program, answers.who);
  return { matches, exact };
}

/** The WhatsApp message a visitor can send with their answers already in it. */
export function finderMessage(answers: Answers, top: FinderProgram | undefined, forChild: boolean) {
  const says = (id: keyof Answers) => finderQuestions.find((q) => q.id === id)?.options.find((o) => o.value === answers[id])?.says ?? "";
  const subject = forChild ? "My child is" : "I'm";
  return [
    "Hi Skilastra, I used the cohort finder on your website.",
    `${subject} ${says("who")}, ${says("experience")}, and ${says("goal")}.`,
    `Time: ${says("time")}. Budget: ${says("budget")}.`,
    top ? `It suggested ${top.name}. Could you tell me about the next batch and the first-month price?` : "Could you suggest a cohort and tell me the first-month price?",
  ].join(" ");
}
