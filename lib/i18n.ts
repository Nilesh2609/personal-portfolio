import { SITE_URL } from "@/lib/constants";

export const LOCALES = ["en", "de"] as const;

export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "en";

export function hasLocale(value: string): value is Locale {
  return (LOCALES as readonly string[]).includes(value);
}

export interface BrushText {
  text: string;
  width: number | string;
  viewBoxWidth: number;
}

export function localePath(locale: Locale, path: string): string {
  if (locale === DEFAULT_LOCALE) return path;
  return path === "/" ? `/${locale}` : `/${locale}${path}`;
}

/** The path with any locale prefix removed, so it can be re-prefixed. */
export function stripLocale(pathname: string): string {
  for (const locale of LOCALES) {
    if (pathname === `/${locale}`) return "/";
    if (pathname.startsWith(`/${locale}/`))
      return pathname.slice(locale.length + 1);
  }
  return pathname;
}

/** The locale on offer: with two of them, whichever one you are not reading. */
export function otherLocale(locale: Locale): Locale {
  return LOCALES.find((code) => code !== locale) ?? locale;
}

export const OG_LOCALE: Record<Locale, string> = {
  en: "en_US",
  de: "de_DE",
};

/**
 * Short on purpose: these dates sit inside a fixed stamp, and a spelled-out
 * month pushes the German one past the width of a phone.
 */
const DATE_TAG: Record<Locale, string> = { en: "en-GB", de: "de-DE" };
const DATE_STYLE: Record<Locale, Intl.DateTimeFormatOptions> = {
  en: { day: "numeric", month: "short", year: "numeric" },
  de: { day: "2-digit", month: "2-digit", year: "numeric" },
};

export function formatDate(locale: Locale, date: Date): string {
  return new Intl.DateTimeFormat(DATE_TAG[locale], DATE_STYLE[locale]).format(
    date,
  );
}

/** Absolute URL for a path in a given locale. */
export function localeUrl(locale: Locale, path: string): string {
  return SITE_URL + localePath(locale, path);
}

/**
 * The canonical for this locale plus an alternate for every other, so Google
 * pairs the two trees instead of picking one and dropping the other.
 */
export function localeAlternates(locale: Locale, path: string) {
  return {
    canonical: localeUrl(locale, path),
    languages: {
      ...Object.fromEntries(
        LOCALES.map((code) => [code, localeUrl(code, path)]),
      ),
      "x-default": localeUrl(DEFAULT_LOCALE, path),
    },
  };
}
