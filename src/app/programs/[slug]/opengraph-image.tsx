import { programBySlug } from "@/content/programs";
import { site } from "@/content/site";
import { startsWithFirstMonth } from "@/content/first-month";
import { categoryMeta, visiblePrograms } from "@/lib/programs";
import { ogCard, ogContentType, ogSize } from "@/lib/og";

export const size = ogSize;
export const contentType = ogContentType;
export const alt = "Skilastra cohort";

export function generateStaticParams() {
  return visiblePrograms().map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = programBySlug(slug);
  if (!p) return ogCard({ title: site.name });
  return ogCard({
    kicker: categoryMeta[p.category].label,
    title: p.name,
    note: [`In person in ${site.location.city}`, p.duration].filter(Boolean).join(" · "),
    tag: startsWithFirstMonth(p.duration) ? "Visit the centre, meet a mentor, find your starting point" : "Real projects, mentors in the room",
  });
}
