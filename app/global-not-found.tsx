import type { Metadata } from "next";
import { headers } from "next/headers";
import { DM_Mono } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import { SITE_NAME, SOCIAL_LINKS } from "@/lib/constants";
import { DEFAULT_LOCALE, LOCALES, type Locale } from "@/lib/i18n";

/**
 * Unmatched URLs never enter the `[lang]` segment, so they cannot reach its
 * layout, its dictionaries or `next/root-params`. This page stands alone: it
 * brings its own fonts and picks a language from the request.
 *
 * `app/[lang]/not-found.tsx` still handles `notFound()` inside the segment,
 * where the full locale context is available.
 */

const brush = localFont({
  src: "./fonts/nanum-brush-script-subset.woff2",
  variable: "--font-brush-face",
  weight: "400",
  style: "normal",
  display: "swap",
});

const dmMono = DM_Mono({
  variable: "--font-dm-mono",
  subsets: ["latin"],
  weight: ["400"],
});

const copy = {
  en: {
    heading: "Not found",
    body: "Nothing built here yet",
    work: "← see the work",
    contact: "email me",
    title: `Not found — ${SITE_NAME}`,
    description: "That page does not exist.",
  },
  de: {
    heading: "Nicht gefunden",
    body: "Hier ist noch nichts gebaut",
    work: "← zu den Arbeiten",
    contact: "schreib mir",
    title: `Nicht gefunden — ${SITE_NAME}`,
    description: "Diese Seite gibt es nicht.",
  },
} satisfies Record<Locale, unknown>;

/** First language tag the browser asks for that we actually publish. */
async function requestedLocale(): Promise<Locale> {
  const header = (await headers()).get("accept-language") ?? "";
  for (const tag of header.split(",")) {
    const code = tag.split(";")[0].trim().slice(0, 2).toLowerCase();
    const match = LOCALES.find((locale) => locale === code);
    if (match) return match;
  }
  return DEFAULT_LOCALE;
}

export async function generateMetadata(): Promise<Metadata> {
  const t = copy[await requestedLocale()];
  return {
    title: t.title,
    description: t.description,
    robots: { index: false },
  };
}

export default async function GlobalNotFound() {
  const locale = await requestedLocale();
  const t = copy[locale];
  const home = locale === DEFAULT_LOCALE ? "/" : `/${locale}`;

  return (
    <html
      lang={locale}
      className={`${brush.variable} ${dmMono.variable} h-full`}
    >
      <body className="bg-canvas text-ink flex min-h-full flex-col items-center justify-center gap-5 px-8 py-40 text-center antialiased">
        <h1
          className="text-seal m-0 leading-none font-normal"
          style={{
            fontFamily: "var(--font-brush), cursive",
            fontSize: "clamp(56px, 14vw, 96px)",
          }}
        >
          {t.heading}
        </h1>
        <p className="text-taupe-text m-0 font-mono text-[11px] tracking-[.14em] uppercase">
          {t.body}
        </p>
        <nav className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
          <a
            href={`${home}#work`}
            className="text-seal font-mono text-[11px] tracking-[.16em] uppercase"
          >
            {t.work}
          </a>
          <a
            href={`mailto:${SOCIAL_LINKS.email}`}
            className="text-seal font-mono text-[11px] tracking-[.16em] uppercase"
          >
            {t.contact}
          </a>
        </nav>
      </body>
    </html>
  );
}
