import type { MetadataRoute } from "next";
import { visiblePrograms } from "@/lib/programs";
import { visibleEvents, visibleProjects } from "@/lib/collections";
import { guides } from "@/content/guides";
import { absoluteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const statics = ["/", "/programs", "/experiences", "/projects", "/institutions", "/about", "/events", "/contact", "/privacy", "/terms", "/resources/dsa-sheet", "/dewas", "/online", "/community", "/talks", "/cohort-finder", "/parents", "/partner", "/guides"];
  return [
    ...statics.map((p) => ({ url: absoluteUrl(p), lastModified: now, changeFrequency: "weekly" as const, priority: p === "/" ? 1 : 0.7 })),
    ...visiblePrograms().map((p) => ({ url: absoluteUrl(`/programs/${p.slug}`), lastModified: now, priority: 0.8 })),
    ...guides.map((g) => ({ url: absoluteUrl(`/guides/${g.slug}`), lastModified: new Date(`${g.updated ?? g.published}T00:00:00Z`), priority: 0.6 })),
    // Sample entries are noindexed and excluded from the sitemap.
    ...visibleProjects().filter((p) => !p.sample).map((p) => ({ url: absoluteUrl(`/projects/${p.slug}`), lastModified: now, priority: 0.5 })),
    ...visibleEvents().filter((e) => !e.sample).map((e) => ({ url: absoluteUrl(`/events/${e.slug}`), lastModified: now, priority: 0.6 })),
  ];
}
