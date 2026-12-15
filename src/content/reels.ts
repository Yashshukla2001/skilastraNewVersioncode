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
  /** Full reel with sound (local MP4), opened by "Watch with sound". */
  full?: string;
  /** Link to the reel on Instagram. */
  url: string | null;
  sample: boolean;
}

export const reels: Reel[] = [
  // Only the first five are shown on the homepage.
  { caption: "A tech career, without leaving Dewas", topic: "Student story", builder: "Ishika", video: "/media/reels/reel-ishika.mp4", poster: "/media/reels/reel-ishika.jpg", full: "/media/reels/reel-ishika-full.mp4", url: null, sample: false },
  { caption: "Python and AI, offline in Dewas", topic: "Student story", builder: "Kashish", video: "/media/reels/reel-kashish.mp4", poster: "/media/reels/reel-kashish.jpg", full: "/media/reels/reel-kashish-full.mp4", url: null, sample: false },
  { caption: "Why I'm grateful I came to Skilastra", topic: "Student story", builder: "Adavit", video: "/media/reels/reel-adavit.mp4", poster: "/media/reels/reel-adavit.jpg", full: "/media/reels/reel-adavit-full.mp4", url: null, sample: false },
  { caption: "Where is your money actually going?", topic: "Student story", builder: "Tanisha", video: "/media/reels/reel-tanisha.mp4", poster: "/media/reels/reel-tanisha.jpg", full: "/media/reels/reel-tanisha-full.mp4", url: null, sample: false },
  { caption: "An AI workshop for a school", topic: "Workshop", builder: null, video: "/media/reels/reel-ai-workshop.mp4", poster: "/media/reels/reel-ai-workshop.jpg", full: "/media/reels/reel-ai-workshop-full.mp4", url: null, sample: false },
  { caption: "How an AI agent system fits together", topic: "AI agents", builder: null, video: "/media/reels/reel-ai-agents.mp4", poster: "/media/reels/reel-ai-agents.jpg", url: null, sample: false },
  { caption: "Presenting to the batch", topic: "Presentation", builder: null, video: "/media/reels/reel-presenting.mp4", poster: "/media/reels/reel-presenting.jpg", url: null, sample: false },
  { caption: "Working it out together", topic: "Pair work", builder: null, video: "/media/reels/reel-pair.mp4", poster: "/media/reels/reel-pair.jpg", url: null, sample: false },
  { caption: "Yash Shukla with the batch", topic: "Mentor session", builder: null, video: "/media/reels/reel-yash.mp4", poster: "/media/reels/reel-yash.jpg", url: null, sample: false },
  { caption: "Talking it through", topic: "Inside Skilastra", builder: null, video: "/media/reels/reel-talk.mp4", poster: "/media/reels/reel-talk.jpg", url: null, sample: false },
  { caption: "Walking into Skilastra", topic: "The centre", builder: null, video: "/media/reels/reel-walk-in.mp4", poster: "/media/reels/reel-walk-in.jpg", url: null, sample: false },
  { caption: "Python dictionaries, on the big screen", topic: "Python", builder: null, video: "/media/reels/reel-board.mp4", poster: "/media/reels/reel-board.jpg", url: null, sample: false },
  { caption: "Explaining what I built to the mentor", topic: "Project review", builder: null, video: "/media/reels/reel-presents.mp4", poster: "/media/reels/reel-presents.jpg", url: null, sample: false },
  { caption: "The batch, mid-session", topic: "Inside Skilastra", builder: null, video: "/media/reels/reel-students.mp4", poster: "/media/reels/reel-students.jpg", url: null, sample: false },
  { caption: "Writing code at the lab", topic: "Coding", builder: null, video: "/media/reels/reel-coding.mp4", poster: "/media/reels/reel-coding.jpg", url: null, sample: false },
  { caption: "Debugging on the laptop", topic: "Debugging", builder: null, video: "/media/reels/reel-laptop.mp4", poster: "/media/reels/reel-laptop.jpg", url: null, sample: false },
];

export const reelSteps = [
  { title: "Learn it", body: "Pick something you understood properly in your cohort." },
  { title: "Script it", body: "Shape it into 30 to 60 seconds with a mentor." },
  { title: "Shoot it", body: "Record at the centre, with a mentor helping on camera." },
  { title: "Post it", body: "It goes up on our Instagram with your name, if you want it there." },
];
