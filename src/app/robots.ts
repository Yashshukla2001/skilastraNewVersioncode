import type { MetadataRoute } from "next";
import { isPreview } from "@/lib/deploy";
import { absoluteUrl } from "@/lib/seo";

export default function robots(): MetadataRoute.Robots {
  // Preview deployments (Vercel branch and pull-request URLs) are never indexed.
  if (isPreview) return { rules: [{ userAgent: "*", disallow: "/" }] };
  return { rules: [{ userAgent: "*", allow: "/", disallow: ["/api/"] }], sitemap: absoluteUrl("/sitemap.xml") };
}
