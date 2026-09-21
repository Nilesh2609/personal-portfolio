import type { Metadata } from "next";
import { SITE_NAME } from "@/lib/constants";
import { OG_LOCALE, localeAlternates, localeUrl, type Locale } from "@/lib/i18n";

/**
 * A page's own canonical, hreflang pair and share card. Without this a page
 * inherits the layout's, which points at the home page — telling search engines
 * the page is a duplicate of it.
 */
export function pageMetadata({
  locale,
  path,
  title,
  description,
}: {
  locale: Locale;
  path: string;
  title: string;
  description: string;
}): Metadata {
  return {
    title,
    description,
    alternates: localeAlternates(locale, path),
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      locale: OG_LOCALE[locale],
      url: localeUrl(locale, path),
      title: `${title} — ${SITE_NAME}`,
      description,
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} — ${SITE_NAME}`,
      description,
    },
  };
}
