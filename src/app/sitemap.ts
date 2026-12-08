import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: "https://tanmaymoharana.com/", changeFrequency: "monthly", priority: 1 }];
}
