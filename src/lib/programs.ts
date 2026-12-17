import { NEXT_BATCH, SEATS_LEFT, programs } from "@/content/programs";
import { formatDate } from "@/lib/dates";
import { pathways } from "@/content/pathways";
import { site } from "@/content/site";
import { firstMonth, weeksIn } from "@/content/first-month";
import { atCentres, centresOpen } from "@/lib/where";
import { whatsappUrl } from "@/lib/contact";
import type { Audience, Availability, DeliveryFormat, Program, ProgramCategory } from "@/content/types";

/** "My First Program | C Programming": the cohort name with its subject line, for lists. */
/** "Started 14 Dec 2026. You can still join…" or "Starts Mon, 21 Dec 2026". null when no date is set. */
export function batchLine(p: Pick<Program, "startDate" | "batchStarted">) {
  if (!p.startDate) return null;
  if (p.batchStarted) return `Started ${formatDate(p.startDate)}. You can still join, don’t miss it`;
  const day = new Intl.DateTimeFormat("en-IN", { weekday: "short", timeZone: "Asia/Kolkata" }).format(new Date(p.startDate));
  return `Starts ${day}, ${formatDate(p.startDate)}`;
}

export const missionLabel = (p: Pick<Program, "name" | "short">) => (p.short && p.short !== p.name ? `${p.name} | ${p.short}` : p.name);

export const availabilityMeta: Record<Availability, { label: string; tone: "live" | "soon" | "neutral" | "muted"; order: number }> = {
  open: { label: `Only ${SEATS_LEFT} seats left`, tone: "live", order: 0 },
  upcoming: { label: `Only ${SEATS_LEFT} seats left`, tone: "live", order: 1 },
  announced: { label: "Dates to be announced", tone: "neutral", order: 2 },
  full: { label: "Cohort full", tone: "muted", order: 3 },
  planned: { label: "Planned", tone: "muted", order: 4 },
  closed: { label: "Not running", tone: "muted", order: 5 },
};

export const audienceLabel: Record<Audience, string> = {
  "school-students": "School students",
  "college-students": "College students",
  graduates: "Graduates",
  "working-professionals": "Working professionals",
  beginners: "Beginners",
  institutions: "Institutions",
};

export const categoryMeta: Record<ProgramCategory, { label: string; short: string }> = {
  tracks: { label: "Career tracks & bootcamps", short: "Career tracks" },
  programming: { label: "Programming languages", short: "Programming" },
  web: { label: "Web development", short: "Web dev" },
  dsa: { label: "Data structures & algorithms", short: "DSA" },
  data: { label: "Data analytics & science", short: "Data" },
  ai: { label: "AI & machine learning", short: "AI & ML" },
  security: { label: "Cyber security", short: "Cyber security" },
  career: { label: "Placement prep & marketing", short: "Career skills" },
  projects: { label: "Projects & innovation", short: "Projects" },
};
export const categoryOrder: ProgramCategory[] = ["tracks", "programming", "web", "dsa", "data", "ai", "security", "career", "projects"];

/** Rough duration in weeks, for sorting/comparison ("6 months" → 26, "100 days" → 14). */
export function durationWeeks(d: string | null) {
  const w = weeksIn(d);
  return w === null ? null : Math.round(w);
}

export const formatLabel: Record<DeliveryFormat, string> = {
  offline: "In person",
  hybrid: "Hybrid",
  online: "Online",
};

/** Programs visible on the public site. Online/hybrid stay hidden until the flag is on. */
export function visiblePrograms(): Program[] {
  return programs.filter((p) => p.format === "offline" || site.flags.onlineProgramsLive);
}

/** Active = open, upcoming or announced (offered now, even if dates are pending). */
export function isCurrentOffering(p: Program) {
  return p.availability === "open" || p.availability === "upcoming" || p.availability === "announced" || p.availability === "full";
}

export type SortMode = "relevance" | "start-asc" | "start-desc" | "name" | "fee-asc" | "fee-desc" | "duration-asc";

export function sortPrograms(list: Program[], mode: SortMode) {
  const copy = [...list];
  const t = (p: Program) => (p.startDate ? new Date(p.startDate).getTime() : null);
  switch (mode) {
    case "name":
      return copy.sort((a, b) => a.name.localeCompare(b.name));
    case "fee-asc":
      return copy.sort((a, b) => (a.feeAmount ?? Infinity) - (b.feeAmount ?? Infinity));
    case "fee-desc":
      return copy.sort((a, b) => (b.feeAmount ?? -Infinity) - (a.feeAmount ?? -Infinity));
    case "duration-asc":
      return copy.sort((a, b) => (durationWeeks(a.duration) ?? Infinity) - (durationWeeks(b.duration) ?? Infinity));
    case "start-asc":
      return copy.sort((a, b) => (t(a) ?? Infinity) - (t(b) ?? Infinity));
    case "start-desc":
      return copy.sort((a, b) => (t(b) ?? -Infinity) - (t(a) ?? -Infinity));
    default:
      return copy.sort(
        (a, b) =>
          availabilityMeta[a.availability].order - availabilityMeta[b.availability].order ||
          Number(b.featured) - Number(a.featured) ||
          categoryOrder.indexOf(a.category) - categoryOrder.indexOf(b.category),
      );
  }
}

export function programsForPathway(slug: string) {
  return visiblePrograms().filter((p) => p.pathways.includes(slug));
}

/** Pathway status is derived from data — never hard-coded. */
export function pathwayStatus(slug: string): { label: string; live: boolean } {
  const linked = programsForPathway(slug);
  if (linked.some((p) => p.availability === "open")) return { label: "Enrolling now", live: true };
  if (linked.some((p) => p.availability === "upcoming" || p.availability === "announced"))
    return { label: "Offered in a program", live: false };
  return { label: "Area of focus", live: false };
}

export function pathwayTitle(slug: string) {
  return pathways.find((p) => p.slug === slug)?.title ?? slug;
}

export function relatedPrograms(p: Program, limit = 3) {
  return visiblePrograms()
    .filter((o) => o.slug !== p.slug)
    .map((o) => ({ o, score: o.pathways.filter((x) => p.pathways.includes(x)).length }))
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((x) => x.o);
}

export interface Announcement {
  text: string;
  short?: string;
  cta: string;
  href: string;
  /** Lines for the batch ticker above the header, all from real program data and site facts. */
  items?: string[];
}

const dayMonth = (iso: string) => new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", timeZone: "Asia/Kolkata" }).format(new Date(iso));

/** Announcement bar copy, derived from program data unless overridden in site config. */
export function announcement(): Announcement | null {
  if (!site.flags.showAnnouncement) return null;
  const list = visiblePrograms();
  // Facts that are always true, shown after the batch news in the ticker.
  const facts = [
    "Tech, AI and career guidance. Meet Skilastra in Dewas.",
    `New cohorts start ${dayMonth(NEXT_BATCH)}. Only ${SEATS_LEFT} seats left in each cohort.`,
    "Ask about current availability.",
    firstMonth.ticker,
    "For students, parents, schools and colleges.",
    "First centre: Dewas. Learning in Hindi and English.",
    site.online.label,
  ];
  const visit = { cta: "Book a Campus Visit", href: whatsappUrl(site.whatsappMessages.visit) ?? "/dewas#visit" };
  if (facts.length) return { text: facts[0], short: "Meet Skilastra in Dewas", ...visit, items: facts };
  if (site.announcement) return { ...site.announcement, items: [site.announcement.text, ...facts] };
  const dated = list
    .filter((p) => (p.availability === "open" || p.availability === "upcoming") && p.startDate)
    .sort((a, b) => +new Date(a.startDate!) - +new Date(b.startDate!))
    .slice(0, 3)
    .map((p) => `Next ${p.name} cohort starts ${dayMonth(p.startDate!)}`);
  const open = list.find((p) => p.availability === "open");
  if (open) return { text: `Applications are open for ${open.name}.`, cta: "Enroll now", href: `/programs/${open.slug}#enquire`, items: [`Applications are open for ${open.name}`, ...dated, ...facts] };
  const upcoming = list
    .filter((p) => p.availability === "upcoming" && p.startDate)
    .sort((a, b) => +new Date(a.startDate!) - +new Date(b.startDate!))[0];
  if (upcoming) {
    return { text: `Next ${upcoming.name} cohort starts ${dayMonth(upcoming.startDate!)}.`, cta: "Reserve a seat", href: `/programs/${upcoming.slug}#enquire`, items: [...dated, ...facts] };
  }
  if (list.some((p) => p.availability === "announced")) {
    return {
      text: `New cohorts are being planned at ${atCentres()}. Ask us for the next start date.`,
      short: `New cohorts planned in ${site.location.city}`,
      cta: "Ask for dates",
      href: "/dewas#visit",
      items: [`New cohorts are being planned at ${atCentres()}`, "Ask us for the next start date", ...facts],
    };
  }
  return null;
}
