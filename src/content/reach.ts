/**
 * "Started in Dewas. Built to travel." (on /dewas, after the visit section)
 * ---------------------------------------------------------------------------------------
 * A scroll scene: Dewas glows, rings spread out from it, and lines draw to places that are
 * still empty, ending on one marked "your city?".
 *
 * Keep it honest:
 *  - It is an illustration, not a map, and says so under the picture. It deliberately has no
 *    outline of India: an official boundary has to be exact, and an invented one would be
 *    wrong. Don't add one unless it comes from an official source.
 *  - Dewas is the only centre. Don't label any other place as a centre, and don't add counts,
 *    cities, dates or "coming soon" claims here until they're real (lib/where.ts lists centres
 *    once there is more than one).
 *  - A partner only provides the infrastructure (space, systems, furniture). No income or
 *    return claims, ever.
 */

export const reach = {
  note: "one centre today",
  title: "Started in Dewas. Built to travel.",
  intro: "Dewas is home to our first centre. We're developing the learning, community and operational foundations for future partnerships. New locations will be listed when confirmed.",
  figure: "An illustration, not a map. Dewas is our only centre today.",
  /** Read by screen readers in place of the moving picture. */
  summary: "An illustration: Dewas lit up in the middle, rings spreading out from it, then lines reaching out to empty places, ending on one marked 'your city?'.",
  beats: [
    { name: "Dewas, today", line: "Our first centre is open in Sendhav Building, with learning, sessions and events run in person." },
    { name: "Elsewhere", line: "In a partner city, we run the teaching, cohorts and events. A local partner provides the space, systems and furniture." },
    { name: "Your city?", line: "If you'd like one in yours, tell us. Terms are shared plainly, in writing, with no promises on income or returns." },
  ],
  cta: { label: "Bring Skilastra to your city", href: "/partner" },
  /** The label on the one empty place that's lit up at the end. */
  yours: "your city?",
  home: { name: "Dewas", sub: "first centre, open today" },
};
