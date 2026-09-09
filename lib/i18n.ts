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
