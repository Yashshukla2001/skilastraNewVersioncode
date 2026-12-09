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
  short: "Book your demo. Then start with one real month at a very affordable price.",
  /** The same line for the batch ticker above the navbar. */
  ticker: "Demo classes are open: book your demo, then start with one affordable month",
  kicker: "Book your demo",
  title: ["See it for yourself.", "Then decide."] as const,
  body: "Come and try a class before you decide. Sit in with the mentors, see how we teach and check whether the pace suits you. If it feels right, start with one real month at a very affordable price: the same mentors, the actual timetable, building from day one.",
  offer: {
    kicker: "How you start here",
    title: "Book a demo. Then start your month.",
    body: "Book your demo first and see how it feels. If it's right for you, begin with a first month at a very affordable price, then carry on with the cohort.",
    price: "Ask us for the demo timings and the first-month price: visit, call or WhatsApp us.",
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
