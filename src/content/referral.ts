/**
 * BRING A FRIEND (the "Bring a friend" panel on /dewas, linked from the homepage)
 * --------------------------------------------------------------------------------
 * Anyone can send a friend a link with their name in it. When the friend enquires, the form
 * fills in "Referred by" with that name (they can change it), and it arrives in the
 * WhatsApp message, so the team knows who sent them. See lib/referral.ts.
 *
 * No reward is promised until one is decided. While `reward` and `friendReward` are null the
 * panel just says the team will know who sent them. To run a referral offer, fill in what each
 * side gets and the conditions, all three in plain words, and keep them in step with what the
 * team actually gives. For example:
 *   reward: "₹500 off your next month's fee"
 *   friendReward: "₹500 off their first month"
 *   terms: "Applies once your friend completes their first month. One reward per friend joined."
 */
export const referral = {
  /** What the person who shares gets when the friend joins. null = nothing promised. */
  reward: "a discount on your registration fee" as string | null,
  /** What the friend gets. null = nothing promised. */
  friendReward: null as string | null,
  /** The conditions, one or two short lines. Needed whenever a reward is set. */
  terms: "Applies when your friend enrols. The team confirms the discount amount." as string | null,
  /** Where shared links land: the Dewas page, which has the visit form. */
  landing: "/dewas",
  /** The message that goes with the link. */
  message: "Have a look at Skilastra in Dewas: coding, AI and digital marketing, learnt in person by building real projects. Book a campus visit and meet the team.",
};

/** One honest line about what sharing does, with the offer only when it's set. */
export function referralLine() {
  const { reward, friendReward } = referral;
  if (reward && friendReward) return `When your friend joins, you get ${reward} and they get ${friendReward}.`;
  if (reward) return `When your friend joins, you get ${reward}.`;
  if (friendReward) return `Your friend gets ${friendReward} when they join.`;
  return "Know someone who'd like to learn too? Send them your link. When they get in touch, your name comes with it, so we know who sent them.";
}
