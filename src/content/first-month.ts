/**
 * BOOK YOUR DEMO, THEN THE FIRST MONTH.
 * Skilastra now runs demo classes: students and parents asked for them. Everyone can book a
 * demo first, then (if it feels right) start with one full month at a deliberately affordable
 * first-month price.
 *
 * Not stated on the site until the team confirms them: the demo's length, price and timings,
 * and the first-month price. Both are shared on a visit, a call or WhatsApp. Don't add a number
 * here unless the team asks for it to be public. Cohorts that are a month or shorter don't get
 * the first-month wording (see `startsWithFirstMonth`).
 */
export const firstMonth = {
  /** One line used in the ticker, notes and cards. */
  short: "Choose your cohort. ₹2,500 a month, down from ₹6,000, or save more with a prepaid plan.",
  /** The same line for the batch ticker above the navbar. */
  ticker: "Visit the centre. Meet the mentors. See how we work.",
  kicker: "Your first step",
  title: ["Meet the people", "behind your next step."] as const,
  body: "Visit our Dewas centre, meet a mentor and see how learning works here. Discuss your interests, starting level and available options before deciding what to join.",
  offer: {
    kicker: "Your first step",
    title: "Find your starting point.",
    body: "Tell us what you want to learn or build. Meet the team and discuss a suitable starting point, available sessions, time commitment and fees before you enrol.",
    price: "₹2,500 per month (was ₹6,000) • Compare payment plans",
  },
  /** The timeline in the homepage section: only a drawn sliver for the demo (no length is stated), then the first month, thirty days. */
  demoDays: 2,
  days: 30,
} as const;

/** Rough length of a cohort in weeks ("8 weeks", "3 months", "100 days"). */
export function weeksIn(duration: string | null | undefined) {
  const d = duration ?? "";
  const n = parseFloat(d);
  if (Number.isNaN(n)) return null;
  return /day/i.test(d) ? n / 7 : /month/i.test(d) ? n * 4.33 : n;
}

/** Cohorts longer than about a month start with the first month; shorter ones don't. */
export function startsWithFirstMonth(duration: string | null | undefined) {
  const w = weeksIn(duration);
  return w === null || w > 4.5;
}
