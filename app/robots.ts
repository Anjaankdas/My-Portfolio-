import type { MetadataRoute } from "next";
import { getContent, resolveSiteUrl } from "@/lib/content";

// Read the canonical URL from admin settings at request time so a future
// custom domain flows into robots.txt without a code change.
export const dynamic = "force-dynamic";

export default async function robots(): Promise<MetadataRoute.Robots> {
  const { settings } = await getContent();
  const siteUrl = resolveSiteUrl(settings);
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/api/", "/admin/"] }],
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
