import type { MetadataRoute } from "next";
import { getContent, resolveSiteUrl } from "@/lib/content";

// Read the canonical URL from admin settings at request time so a future
// custom domain flows into the sitemap without a code change.
export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { settings } = await getContent();
  const siteUrl = resolveSiteUrl(settings);
  return [{ url: siteUrl, changeFrequency: "monthly", priority: 1 }];
}
