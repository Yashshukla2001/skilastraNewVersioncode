import type { SkilastraEvent } from "./types";
import { photos } from "./stock";

/**
 * EVENTS
 * ------
 * Upcoming/past status is derived from `start`/`end` at build/request time,
 * so an event automatically moves to "Past" once it ends.
 *
 * The two entries below are SAMPLES (sample: true) to demonstrate the event
 * page structure. They are labelled on the site and hidden when
 * site.flags.showSampleContent is false. Replace with real events.
 */
export const events: SkilastraEvent[] = [
  {
    slug: "sample-genai-campus-workshop",
    title: "Generative AI campus workshop",
    type: "college-session",
    summary: "A half-day hands-on session where students build their first AI-powered tool.",
    description:
      "This is a sample event that shows how an upcoming session appears. A real listing would include the host institution, the exact schedule, who it's for, what to bring and a registration link.",
    start: "2026-11-21T10:00:00+05:30",
    end: "2026-11-21T14:00:00+05:30",
    location: null,
    format: "offline",
    registrationUrl: null,
    audience: "College students",
    highlights: ["Live build from a blank project", "Bring-your-own-idea segment", "Q&A with the team"],
    media: [photos.projectorRoom.url],
    sample: true,
    hue: 0.12,
  },
  {
    slug: "sample-build-weekend",
    title: "Build weekend",
    type: "hackathon",
    summary: "Teams scoped, built and demoed small projects over two days.",
    description:
      "This is a sample past event. A real recap would include photos, the problem statements, the projects demoed and links to them.",
    start: "2026-08-14T09:00:00+05:30",
    end: "2026-08-15T18:00:00+05:30",
    location: null,
    format: "offline",
    registrationUrl: null,
    audience: "Students and early-career builders",
    highlights: ["Team formation", "Mentor rounds", "Final demos"],
    media: [photos.contestDesks.url],
    sample: true,
    hue: 0.58,
  },
];

export const eventTypeLabel: Record<SkilastraEvent["type"], string> = {
  workshop: "Workshop",
  "college-session": "College session",
  seminar: "Seminar",
  hackathon: "Hackathon",
  bootcamp: "Bootcamp",
  community: "Community",
};

export const eventBySlug = (slug: string) => events.find((e) => e.slug === slug);
