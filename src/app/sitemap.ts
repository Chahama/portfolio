import type { MetadataRoute } from "next";

import { absoluteUrl, navItems } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return [
    { url: absoluteUrl("/"), lastModified, changeFrequency: "monthly", priority: 1 },
    ...navItems.map((item) => ({
      url: absoluteUrl(item.href),
      lastModified,
      changeFrequency: "monthly" as const,
      priority: item.href === "/contact" ? 0.6 : 0.8,
    })),
  ];
}
