import type { SkilastraEvent } from "./types";

/**
 * EVENTS
 * ------
 * Dated listings for upcoming workshops and hackathons. Upcoming/past status is derived from
 * `start`/`end`. Until one is scheduled, the events page shows the activity gallery only
 * (content/media.ts → activity).
 */
export const events: SkilastraEvent[] = [];

export const eventTypeLabel: Record<SkilastraEvent["type"], string> = {
  workshop: "Workshop",
  "college-session": "College session",
  seminar: "Seminar",
  hackathon: "Hackathon",
  bootcamp: "Bootcamp",
  community: "Community",
};

export const eventBySlug = (slug: string) => events.find((e) => e.slug === slug);
