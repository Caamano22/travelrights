import type { MetadataRoute } from "next";
import { COUNTRIES } from "@/lib/travel";

const SITE_URL = "https://www.travelrights.ca";

// Fixed last-modified date (last site-wide metadata update) so the sitemap prerenders
// statically. With Cache Components enabled, new Date() would make it
// dynamic instead.
const LAST_MODIFIED = "2026-12-11";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes: Array<{
    path: string;
    priority: number;
    changeFrequency: "weekly" | "monthly";
  }> = [
    { path: "", priority: 1, changeFrequency: "weekly" },
    { path: "/flight-compensation", priority: 0.9, changeFrequency: "monthly" },
    { path: "/baggage", priority: 0.9, changeFrequency: "monthly" },
    { path: "/passport", priority: 0.9, changeFrequency: "monthly" },
    { path: "/lost-passport-abroad", priority: 0.9, changeFrequency: "monthly" },
    { path: "/travel-insurance", priority: 0.8, changeFrequency: "monthly" },
    { path: "/cruise-problems", priority: 0.8, changeFrequency: "monthly" },
    { path: "/via-rail-delays", priority: 0.8, changeFrequency: "monthly" },
    { path: "/claim-kit", priority: 0.8, changeFrequency: "monthly" },
    { path: "/videos", priority: 0.8, changeFrequency: "weekly" },
    { path: "/countries", priority: 0.8, changeFrequency: "weekly" },
    { path: "/privacy", priority: 0.3, changeFrequency: "monthly" },
    { path: "/how-we-make-money", priority: 0.3, changeFrequency: "monthly" },
    ...COUNTRIES.map((c) => ({
      path: `/country/${c.slug}`,
      priority: 0.7,
      changeFrequency: "weekly" as const,
    })),
  ];

  return routes.map(({ path, priority, changeFrequency }) => ({
    url: `${SITE_URL}${path}`,
    lastModified: LAST_MODIFIED,
    changeFrequency,
    priority,
  }));
}
