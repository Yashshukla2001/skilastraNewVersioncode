import type { PhotoKey, VideoKey } from "./stock";

/**
 * BUILDER REELS (homepage "Builders on camera").
 * ----------------------------------------------
 * Builders from our cohorts explain what they've learned in short Instagram reels, so they get
 * real exposure and a portfolio of videos.
 *
 * To add a real reel, put the clip (MP4, vertical works best) and a poster image in
 * /public/media/reels/ and add an entry with `sample: false`:
 *   { caption: "Recursion in 30 seconds", topic: "DSA", builder: "Riya, BCA 2nd year",
 *     video: "/media/reels/riya-recursion.mp4", poster: "/media/reels/riya-recursion.jpg",
 *     url: "https://www.instagram.com/reel/XXXXXXXX/", sample: false }
 * Only name a builder who has agreed to it (a parent or guardian for under-18s).
 *
 * The `sample` entries use stock footage and generic captions, are labelled "Sample reel ·
 * stock footage" on the page, and are only shown while site.flags.showSampleContent is true.
 * The Instagram button uses the instagram entry in site.social; without one it's hidden.
 */
export interface Reel {
  caption: string;
  topic: string;
  /** "Name, cohort or class". null = don't show a name. */
  builder: string | null;
  /** Local file (/media/reels/…) for real reels. */
  video?: string;
  poster?: string;
  /** Stock fallback for samples. */
  stockVideo?: VideoKey;
  stockPhoto?: PhotoKey;
  /** Link to the reel on Instagram. */
  url: string | null;
  sample: boolean;
}

export const reels: Reel[] = [
  { caption: "A bug I fixed today, and how I found it", topic: "Debugging", builder: null, stockVideo: "devScreen", stockPhoto: "macbookCode", url: null, sample: true },
  { caption: "Recursion, explained in 30 seconds", topic: "DSA", builder: null, stockVideo: "codeScreen", stockPhoto: "codeText", url: null, sample: true },
  { caption: "Demo: the app our team built this week", topic: "Full stack", builder: null, stockVideo: "classroomTeam", stockPhoto: "computerLab", url: null, sample: true },
  { caption: "One AI tool that saves me an hour a day", topic: "AI", builder: null, stockVideo: "engineer", stockPhoto: "aiBrain", url: null, sample: true },
  { caption: "From idea to pitch: our Skilastra Tank prep", topic: "Startups", builder: null, stockVideo: "presentation", stockPhoto: "laptopsRoom", url: null, sample: true },
];

export const reelSteps = [
  { title: "Learn it", body: "Pick something you understood properly in your cohort." },
  { title: "Script it", body: "Shape it into 30 to 60 seconds with a mentor." },
  { title: "Shoot it", body: "Record at the centre, with a mentor helping on camera." },
  { title: "Post it", body: "It goes up on our Instagram with your name, if you want it there." },
];
