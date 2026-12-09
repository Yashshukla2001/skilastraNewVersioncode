import type { Program } from "@/content/types";
import { site } from "@/content/site";
import { categoryMeta } from "@/lib/programs";
import { absoluteUrl } from "@/lib/seo";

/**
 * Search wording. People type "python classes in dewas" or "ai training in dewas", so
 * titles and descriptions in search results use "classes" and "training" (both true),
 * while the pages themselves keep saying cohorts. Never "course" or "institute".
 */

/** Cuts to a search-result length at a sentence, or failing that a word, boundary. */
export function fitDescription(text: string, max = 158) {
  const t = text.replace(/\s+/g, " ").trim();
  if (t.length <= max) return t;
  const cut = t.slice(0, max + 1);
  const stop = Math.max(cut.lastIndexOf(". "), cut.lastIndexOf("? "), cut.lastIndexOf(": "));
  if (stop > max * 0.6) return t.slice(0, stop + 1).replace(/:$/, ".");
  return `${cut.slice(0, cut.lastIndexOf(" ")).replace(/[,;:–—-]+$/, "")}…`;
}

/** "8 weeks" → "an 8-week", "6 months" → "a 6-month"; null when the duration isn't that simple. */
function lengthAdjective(d: string | null) {
  const m = d?.match(/^(\d+)\s*(day|week|month)s?$/i);
  if (!m) return null;
  const n = m[1];
  const an = /^(8|11|18|8\d)$/.test(n) || n.startsWith("8");
  return `${an ? "an" : "a"} ${n}-${m[2].toLowerCase()}`;
}

/** Search title for a cohort page, e.g. "Python Programming classes in Dewas". */
export function cohortSearchTitle(p: Program) {
  const city = site.location.city;
  if (/bootcamp/i.test(p.name) || p.category === "projects") return `${p.name} in ${city}`;
  if (p.category === "tracks") return `${p.name} training in ${city}`;
  return `${p.name} classes in ${city}`;
}

/** Search description for a cohort page: what, where, how long, then the cohort's own line. */
export function cohortSearchDescription(p: Program) {
  const len = lengthAdjective(p.duration);
  // "Learn Python Programming in Dewas" reads well for a subject, not for a named track like BuildX.
  const lead = p.category === "tracks" || p.category === "projects" ? `${p.name} in ${site.location.city}` : `Learn ${p.name} in ${site.location.city}`;
  const what = p.modules.length ? ` with ${p.modules.length} modules, real projects and mentors in the room` : " with real projects and mentors in the room";
  return fitDescription(`${lead}: ${len ? `${len}, ` : "an "}in-person cohort${what}. ${p.tagline}`);
}

/** schema.org Course for a cohort page. Offers and dates only when they're confirmed. */
export function courseLd(p: Program) {
  const url = absoluteUrl(`/programs/${p.slug}`);
  return {
    "@context": "https://schema.org",
    "@type": "Course",
    "@id": `${url}#course`,
    name: p.name,
    description: p.overview,
    url,
    inLanguage: ["en", "hi"],
    educationalLevel: p.level,
    about: { "@type": "Thing", name: categoryMeta[p.category].label },
    ...(p.prerequisites.length ? { coursePrerequisites: p.prerequisites } : {}),
    ...(p.outcomes.length ? { teaches: p.outcomes } : {}),
    ...(p.duration && /^\d+\s*(day|week|month)s?$/i.test(p.duration) ? { timeRequired: isoDuration(p.duration) } : {}),
    provider: { "@type": "EducationalOrganization", "@id": `${site.url}/#org`, name: site.name, url: site.url },
    ...(p.feeAmount && p.feeStatus === "confirmed" ? { offers: { "@type": "Offer", price: p.feeAmount, priceCurrency: "INR", category: "Paid", url } } : {}),
    hasCourseInstance: {
      "@type": "CourseInstance",
      courseMode: "Onsite",
      location: { "@type": "Place", name: `${site.name}, ${site.location.city}`, address: { "@type": "PostalAddress", addressLocality: site.location.city, addressRegion: site.location.region, addressCountry: site.location.country } },
      // Total guided hours, which is what courseWorkload means.
      ...(p.hours ? { courseWorkload: `PT${p.hours}H` } : {}),
      ...(p.startDate ? { startDate: p.startDate } : {}),
    },
  };
}

/** "8 weeks" → "P8W", "6 months" → "P6M", "100 days" → "P100D". */
function isoDuration(d: string) {
  const m = d.match(/^(\d+)\s*(day|week|month)s?$/i)!;
  return `P${m[1]}${m[2][0].toUpperCase()}`;
}

/** BreadcrumbList from the trail a page already shows (Home is added first). */
export function breadcrumbLd(crumbs: { href: string; label: string }[]) {
  const trail = [{ href: "/", label: "Home" }, ...crumbs];
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.label, item: absoluteUrl(c.href) })),
  };
}
