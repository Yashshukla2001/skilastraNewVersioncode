import type { Metadata } from "next";
import { site } from "@/content/site";
import { isPreview } from "@/lib/deploy";

const defaultImage = { url: "/opengraph-image", width: 1200, height: 630, alt: `${site.name} — ${site.positioning}` };

/**
 * Metadata for a page. A page's own openGraph replaces the layout's (images included), so the
 * homepage share card is named here for every page. Pages with an opengraph-image file of
 * their own (cohorts, guides) pass `ownImage`: Next only uses that file when the page's
 * metadata leaves `images` out.
 */
export function pageMeta({
  title,
  description,
  path,
  noindex,
  ownImage = false,
  type = "website",
  absolute = false,
}: {
  title: string;
  /** Use the title exactly as written, without the " | Skilastra" ending. */
  absolute?: boolean;
  description: string;
  path: string;
  noindex?: boolean;
  ownImage?: boolean;
  type?: "website" | "article";
}): Metadata {
  const images = ownImage ? {} : { images: [defaultImage] };
  const share = absolute ? title : `${title} · ${site.name}`;
  return {
    title: absolute ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: { title: share, description, url: path, siteName: site.name, locale: site.locale, type, ...images },
    twitter: { card: "summary_large_image", title: share, description, ...images },
    // A page's own robots value replaces the layout's, so preview deployments are handled here too.
    robots: isPreview ? { index: false, follow: false } : noindex ? { index: false, follow: true } : undefined,
  };
}

export function absoluteUrl(path = "/") {
  return new URL(path, site.url).toString();
}
