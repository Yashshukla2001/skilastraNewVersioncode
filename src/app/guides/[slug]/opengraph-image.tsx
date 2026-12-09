import { guideBySlug, guides, readMinutes } from "@/content/guides";
import { site } from "@/content/site";
import { ogCard, ogContentType, ogSize } from "@/lib/og";

export const size = ogSize;
export const contentType = ogContentType;
export const alt = "Skilastra guide";

export function generateStaticParams() {
  return guides.map((g) => ({ slug: g.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const g = guideBySlug(slug);
  if (!g) return ogCard({ title: site.name });
  return ogCard({ kicker: `Guide · ${g.topic}`, title: g.title, note: `By the ${site.name} team · ${readMinutes(g)} min read` });
}
