import type { MetadataRoute } from "next";
import { absoluteUrl, mainNav } from "@/lib/site";

/** Generated from the nav config, so a new page added to `mainNav` is included automatically. */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: absoluteUrl("/"), changeFrequency: "monthly", priority: 1 },
    ...mainNav.map((item) => ({
      url: absoluteUrl(item.href),
      changeFrequency: "monthly" as const,
      priority: item.href === "/join" ? 0.9 : 0.7,
    })),
    { url: absoluteUrl("/terms"), changeFrequency: "yearly", priority: 0.3 },
    { url: absoluteUrl("/privacy"), changeFrequency: "yearly", priority: 0.3 },
  ];
}
