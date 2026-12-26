import type { MetadataRoute } from "next";
import { cacheLife } from "next/cache";

import { BLUEPRINT_CATEGORIES } from "@/blueprints/registry";

import { absoluteUrl, allComponents } from "./_config/seo";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  "use cache";
  cacheLife("max");

  const now = new Date();
  return [
    { url: absoluteUrl("/"), lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: absoluteUrl("/components"), lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    ...allComponents().map((item) => ({
      url: absoluteUrl(`/components/${item.slug}`),
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    { url: absoluteUrl("/docs/colors"), lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: absoluteUrl("/docs/typography"), lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: absoluteUrl("/docs/mcp"), lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: absoluteUrl("/docs/skill"), lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: absoluteUrl("/blueprints"), lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    ...BLUEPRINT_CATEGORIES.map((category) => ({
      url: absoluteUrl(`/blueprints/${category.slug}`),
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
