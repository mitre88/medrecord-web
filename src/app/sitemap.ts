import type { MetadataRoute } from "next";
import { locales, localizedPath } from "@/i18n/config";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "privacy", "support", "terms"];
  const entries: MetadataRoute.Sitemap = [];

  for (const page of pages) {
    for (const locale of locales) {
      const path = localizedPath(locale, page);
      entries.push({
        url: `${SITE_URL}${path === "/" ? "" : path}/`,
        lastModified: new Date(),
        changeFrequency: page === "" ? "monthly" : "yearly",
        priority: page === "" ? 1 : 0.7,
        alternates: {
          languages: Object.fromEntries(
            locales.map((l) => [l, `${SITE_URL}${localizedPath(l, page)}`])
          ),
        },
      });
    }
  }

  return entries;
}
