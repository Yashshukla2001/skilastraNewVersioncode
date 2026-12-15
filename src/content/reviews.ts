/**
 * BUILDER VIDEO REVIEWS (homepage "In their own words").
 * ------------------------------------------------------
 * Real builders only (current or past), on camera, with their written permission to publish
 * their name and video, and a parent's or guardian's for under-18s. Never script a review,
 * and never edit what someone says beyond trimming the start and end.
 *
 * Until this list has entries, the section shows a "first reviews are being recorded" screen
 * with a way for current builders to record theirs. Nothing is ever invented.
 *
 * Add a review:
 *   1. Put the clip in /public/media/reviews/ (vertical 9:16 MP4, under ~8 MB, 20 to 60 s)
 *      and a poster frame (JPG) next to it.
 *   2. Add an entry below. `quote` is what they say, word for word; it is shown as animated
 *      captions while the video plays (and is what screen readers read).
 *
 *   {
 *     name: "Aman Verma",
 *     context: "BCA 2nd year",
 *     cohort: "mern-genai",                        // optional, a slug from programs.ts
 *     quote: "I finally understand how a full app fits together, because I built one.",
 *     before: "copying code from tutorials",       // optional, struck through in red pen
 *     after: "shipping my own projects",           // optional, written in blue
 *     video: "/media/reviews/aman.mp4",
 *     poster: "/media/reviews/aman.jpg",
 *     reel: "https://www.instagram.com/reel/XXXX/", // optional, the same review on Instagram
 *     consent: true,
 *   }
 */
export interface Review {
  name: string;
  /** Class, year or job, e.g. "BTech 3rd year" or "Working in sales". */
  context: string;
  cohort?: string;
  /** Their words, verbatim. Shown as captions. Leave out to show the video without captions. */
  quote?: string;
  before?: string;
  after?: string;
  /** The review video (local MP4). */
  video: string;
  poster?: string;
  /** Link to the same review on Instagram. */
  reel?: string;
  /** Must be true: published with the builder's written permission. */
  consent: true;
}

export const reviews: Review[] = [
  { name: "Jaya Prajapati", context: "BCA 2nd year", video: "/media/reviews/review-1.mp4", poster: "/media/reviews/review-1.jpg", consent: true },
  { name: "Naina Soni", context: "BCA 2nd year", video: "/media/reviews/review-2.mp4", poster: "/media/reviews/review-2.jpg", consent: true },
  { name: "Ruchi Sisodiya", context: "BCA 3rd year", video: "/media/reviews/review-3.mp4", poster: "/media/reviews/review-3.jpg", consent: true },
  { name: "Pranal Patel", context: "BTech 3rd year", video: "/media/reviews/pranal-patel.mp4", poster: "/media/reviews/pranal-patel.jpg", consent: true },
  { name: "Priyank Kumawat", context: "BCA 1st year", video: "/media/reviews/priyank-kumawat.mp4", poster: "/media/reviews/priyank-kumawat.jpg", consent: true },
];
