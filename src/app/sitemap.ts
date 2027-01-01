import type { MetadataRoute } from "next";
import { lessons } from "@/data/lessons";
import { SITE_URL } from "@/lib/site";

// Meaningful freshness anchors instead of build-time `new Date()`.
const SITE_LAUNCH_DATE = "2026-04-02";
// Most recent site structure or schema update.
const SCHEMA_UPDATE_DATE = "2027-01-01";

export default function sitemap(): MetadataRoute.Sitemap {
  const latestLessonDate = Object.values(lessons)
    .map((lesson) => lesson.dateModified ?? lesson.datePublished ?? SITE_LAUNCH_DATE)
    .sort()
    .at(-1) ?? SITE_LAUNCH_DATE;
  const lastContentUpdate = [latestLessonDate, SCHEMA_UPDATE_DATE].sort().at(-1)!;

  const lessonEntries = Object.keys(lessons).map((id) => {
    const lesson = lessons[id];
    return {
      url: `${SITE_URL}/lessons/${id}`,
      // The shared lesson template and structured data changed on this date.
      lastModified: [
        lesson.dateModified ?? lesson.datePublished ?? SITE_LAUNCH_DATE,
        SCHEMA_UPDATE_DATE,
      ].sort().at(-1),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    };
  });

  return [
    { url: SITE_URL, lastModified: lastContentUpdate, changeFrequency: "weekly", priority: 1.0 },
    { url: `${SITE_URL}/curriculum`, lastModified: lastContentUpdate, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/lessons`, lastModified: lastContentUpdate, changeFrequency: "weekly", priority: 0.8 },
    { url: `${SITE_URL}/about`, lastModified: lastContentUpdate, changeFrequency: "monthly", priority: 0.6 },
    ...lessonEntries,
  ];
}
