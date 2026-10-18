import type { MetadataRoute } from "next";
import { caseStudySlugs } from "@/lib/case-studies";
import { CREDITS_PATH, IMPRESSUM_PATH, PRIVACY_PATH } from "@/lib/constants";
import { LOCALES, localeUrl, type Locale } from "@/lib/i18n";

/** Every page worth indexing, with the weight it deserves against the others. */
const PATHS: {
  path: string;
  priority: number;
  changeFrequency: "weekly" | "monthly";
}[] = [
  { path: "/", priority: 1, changeFrequency: "weekly" },
  { path: "/about", priority: 0.9, changeFrequency: "monthly" },
  ...caseStudySlugs.map((slug) => ({
    path: `/work/${slug}`,
    priority: 0.8,
    changeFrequency: "monthly" as const,
  })),
  { path: "/experiments", priority: 0.6, changeFrequency: "monthly" },
  { path: "/chat", priority: 0.5, changeFrequency: "monthly" },
  { path: "/postcards", priority: 0.4, changeFrequency: "weekly" },
  { path: "/journal", priority: 0.3, changeFrequency: "weekly" },
  // Indexed deliberately: a legal page a search engine cannot find is one a
  // visitor looking for it may not find either.
  { path: PRIVACY_PATH, priority: 0.2, changeFrequency: "monthly" },
  { path: IMPRESSUM_PATH, priority: 0.2, changeFrequency: "monthly" },
  { path: CREDITS_PATH, priority: 0.2, changeFrequency: "monthly" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return LOCALES.flatMap((locale: Locale) =>
    PATHS.map(({ path, priority, changeFrequency }) => ({
      url: localeUrl(locale, path),
      lastModified,
      changeFrequency,
      priority,
      // Pairs the two trees so a German searcher is sent to the German page.
      alternates: {
        languages: Object.fromEntries(
          LOCALES.map((code) => [code, localeUrl(code, path)]),
        ),
      },
    })),
  );
}
