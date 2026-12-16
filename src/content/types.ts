/**
 * Content schemas for the Skilastra site.
 *
 * Everything the site renders comes from these typed records, so the team can
 * add cohorts, events, projects and media (or later wire a CMS) without
 * touching components. Any field that has not been confirmed by the Skilastra
 * team is `null` and the UI renders an honest "shared on enquiry" state.
 */

/** How a program is delivered. Only `offline` is live today. */
export type DeliveryFormat = "offline" | "hybrid" | "online";

/**
 * Enrolment availability. Never set `open`/`upcoming` without confirmed dates.
 * - open: accepting applications now
 * - upcoming: confirmed future start date, not yet open
 * - full: cohort is full
 * - closed: finished / not running
 * - announced: program exists; next cohort dates not yet published
 * - planned: future offering, not yet available
 */
export type Availability = "open" | "upcoming" | "full" | "closed" | "announced" | "planned";

export type Audience =
  | "school-students"
  | "college-students"
  | "graduates"
  | "working-professionals"
  | "beginners"
  | "institutions";

export type ContentStatus =
  /** Confirmed by the Skilastra team; safe to publish as fact. */
  | "verified"
  /** Written from the program name/brief; must be confirmed before launch. */
  | "draft";

export interface PathwayRef {
  slug: string;
}

export interface Pathway {
  slug: string;
  title: string;
  /** One-line plain description of the area. */
  summary: string;
  /** What a Future Builder actually works on in this area. */
  builds: string[];
  tools: string[];
  /** Visual seed for the generative plate (0–1). */
  hue: number;
}

export type ProgramCategory = "tracks" | "programming" | "web" | "dsa" | "data" | "ai" | "security" | "career" | "projects";
export type Level = "Beginner" | "Beginner to intermediate" | "Intermediate" | "Advanced";

/** One block of the curriculum, in teaching order. */
export interface CurriculumModule {
  title: string;
  /** e.g. "Weeks 1–2" */
  weeks: string;
  summary: string;
  topics: string[];
  /** Hands-on deliverable that closes the module. */
  project?: string;
}

export interface Program {
  slug: string;
  category: ProgramCategory;
  level: Level;
  name: string;
  tagline: string;
  /** Subject line shown with the cohort name, e.g. "C Programming". */
  short: string;
  /** Who the cohort suits, e.g. "First-time coders". */
  suits: string;
  overview: string;
  pathways: string[]; // Pathway slugs
  audiences: Audience[];
  format: DeliveryFormat;
  availability: Availability;
  /** City or venue name. null = shared on enquiry. */
  location: string | null;
  venue: string | null;
  /** ISO date (YYYY-MM-DD). null = to be announced. */
  startDate: string | null;
  /** True when the current batch has already begun on `startDate` (students can still join). */
  batchStarted: boolean;
  /** Application deadline, ISO date. null = none published. */
  applyBy: string | null;
  duration: string | null;
  schedule: string | null;
  /** Display price string, e.g. "₹12,000". null = shared on enquiry. */
  fee: string | null;
  /** Numeric fee in INR, used for sorting and structured data. */
  feeAmount: number | null;
  /** Regular price before the offer, shown struck through (e.g. "₹5,000"). */
  feeWas: string | null;
  /** "indicative" fees are shown with a small note until the team confirms them. */
  feeStatus: "confirmed" | "indicative";
  /** Total guided contact hours. */
  hours: number | null;
  batches: string[];
  certificate: boolean;
  /** Language of instruction. */
  language: string;
  /** What's included, shown as a checklist. */
  includes: string[];
  /** For combined career tracks: the cohort slugs whose content is included. */
  includesPrograms: string[];
  outcomes: string[];
  tools: string[];
  modules: CurriculumModule[];
  projects: { title: string; summary: string }[];
  feeNote: string | null;
  seats: number | null;
  prerequisites: string[];
  topics: string[];
  practicalWork: string[];
  mentors: { name: string; role: string; bio?: string; image?: string }[];
  faqs: FAQ[];
  /** Optional external application link (Google Form, etc.). */
  applyUrl: string | null;
  media: { image?: string; video?: string; poster?: string; credit?: MediaCredit };
  featured: boolean;
  contentStatus: ContentStatus;
}

export interface FAQ {
  q: string;
  a: string;
}

export interface FAQGroup {
  id: string;
  title: string;
  items: FAQ[];
}

export type MediaKind = "image" | "video";
export type MediaCategory =
  | "sessions"
  | "workshops"
  | "hackathons"
  | "projects"
  | "community"
  | "institutional"
  | "behind-the-scenes";

/** Credit for licence-free stock media (Unsplash License / Mixkit Free License). */
export interface MediaCredit {
  name: string;
  source: "Unsplash" | "Mixkit" | "Pexels" | "Skilastra";
  url?: string;
}

export interface MediaItem {
  id: string;
  kind: MediaKind;
  category: MediaCategory;
  title: string;
  caption: string;
  /** Image path, or video poster for kind=video. null = generative placeholder. */
  src: string | null;
  /** MP4/WebM path for kind=video. */
  video?: string | null;
  alt: string;
  date?: string | null;
  location?: string | null;
  /** True when this is not Skilastra's own media (stock or generated). Shown as "Illustrative". */
  placeholder: boolean;
  credit?: MediaCredit | null;
  /** Video credit when it differs from the poster's. */
  videoCredit?: MediaCredit | null;
  hue: number;
}

export interface Project {
  slug: string;
  title: string;
  problem: string;
  summary: string;
  description: string;
  tech: string[];
  pathway: string;
  /** Only list names with the builder's permission. */
  team: { name: string; role?: string }[];
  image: string | null;
  video: string | null;
  liveUrl: string | null;
  repoUrl: string | null;
  year: number | null;
  /** Sample entries are clearly labelled and can be hidden with a flag. */
  sample: boolean;
  hue: number;
}

export type EventType =
  | "workshop"
  | "college-session"
  | "seminar"
  | "hackathon"
  | "bootcamp"
  | "community";

export interface SkilastraEvent {
  slug: string;
  title: string;
  type: EventType;
  summary: string;
  description: string;
  /** ISO datetime or date. Status (upcoming/past) is derived from this. */
  start: string;
  end: string | null;
  location: string | null;
  format: DeliveryFormat;
  registrationUrl: string | null;
  audience: string;
  highlights: string[];
  media: string[];
  sample: boolean;
  hue: number;
}

export interface Engagement {
  slug: string;
  title: string;
  summary: string;
  formats: string[];
  bestFor: string;
}

export interface TeamMember {
  name: string;
  role: string;
  bio: string;
  image: string | null;
  links?: { label: string; href: string }[];
}

export interface Testimonial {
  quote: string;
  name: string;
  context: string;
  /** Must be true — only publish testimonials with written consent. */
  consent: true;
}

export type SocialPlatform = "instagram" | "linkedin" | "youtube" | "x" | "github" | "facebook";

export interface SocialLink {
  platform: SocialPlatform;
  label: string;
  href: string;
}
