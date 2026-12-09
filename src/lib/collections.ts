import { events } from "@/content/events";
import { media } from "@/content/media";
import { projects } from "@/content/projects";
import { site } from "@/content/site";
import type { SkilastraEvent } from "@/content/types";

const showSamples = () => site.flags.showSampleContent;

export const visibleProjects = () => projects.filter((p) => !p.sample || showSamples());
export const visibleMedia = () => media.filter((m) => !m.placeholder || showSamples());
export const visibleEvents = () => events.filter((e) => !e.sample || showSamples());

export function eventStatus(e: SkilastraEvent, now = new Date()): "upcoming" | "live" | "past" {
  const start = new Date(e.start).getTime();
  const end = new Date(e.end ?? e.start).getTime() + (e.end ? 0 : 24 * 3600 * 1000);
  const t = now.getTime();
  if (t > end) return "past";
  if (t >= start) return "live";
  return "upcoming";
}

export function splitEvents(now = new Date()) {
  const list = visibleEvents();
  const upcoming = list
    .filter((e) => eventStatus(e, now) !== "past")
    .sort((a, b) => +new Date(a.start) - +new Date(b.start));
  const past = list
    .filter((e) => eventStatus(e, now) === "past")
    .sort((a, b) => +new Date(b.start) - +new Date(a.start));
  return { upcoming, past };
}
