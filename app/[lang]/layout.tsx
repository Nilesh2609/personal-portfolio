import type { Metadata, Viewport } from "next";
import { Newsreader, Nunito_Sans, DM_Mono } from "next/font/google";
import localFont from "next/font/local";
import "../globals.css";
import { SITE_NAME, SITE_URL } from "@/lib/constants";
import { LOCALES, OG_LOCALE, localeAlternates, localePath } from "@/lib/i18n";
import { InkFilters } from "@/components/ink/filters";
import { InkBoil } from "@/components/ink/ink-boil";
import { Footer } from "@/components/footer";
import { WipBanner } from "@/components/wip-banner";
import { CustomCursor } from "@/components/custom-cursor";
import { getDictionary, getLocale } from "./dictionaries";

const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  weight: ["300", "400"],
});

const nunito = Nunito_Sans({
  variable: "--font-nunito",
  subsets: ["latin"],
  weight: ["300", "400", "600", "700"],
});

const dmMono = DM_Mono({
  variable: "--font-dm-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

/**
 * Self-hosted subset rather than the Google loader: the full Latin cut of this
 * Korean-capable face is 58 KB, and the site draws a known, finite set of
 * characters in it. Regenerate with scripts/subset-brush-font.mjs after adding
 * copy with a character the subset does not carry - the charset it was built
 * from is app/fonts/charset.txt.
 */
const brush = localFont({
  src: "../fonts/nanum-brush-script-subset.woff2",
  variable: "--font-brush-face",
  weight: "400",
  style: "normal",
  display: "swap",
});

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export async function generateMetadata(): Promise<Metadata> {
  const [dict, locale] = await Promise.all([getDictionary(), getLocale()]);
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: SITE_NAME, template: `%s — ${SITE_NAME}` },
    description: dict.tagline,
    applicationName: SITE_NAME,
    authors: [{ name: SITE_NAME, url: SITE_URL }],
    creator: SITE_NAME,
    alternates: localeAlternates(locale, "/"),
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      locale: OG_LOCALE[locale],
      url: SITE_URL + localePath(locale, "/"),
      title: SITE_NAME,
      description: dict.tagline,
    },
    twitter: {
      card: "summary_large_image",
      title: SITE_NAME,
      description: dict.tagline,
    },
    // icons come from app/icon.svg and app/apple-icon.tsx, which carry their own hashed URLs.
    manifest: "/manifest.webmanifest",
  };
}

export const viewport: Viewport = { themeColor: "#ede5d8" };

export default async function RootLayout({
  children,
  params,
}: LayoutProps<"/[lang]">) {
  const [{ lang }, dict] = await Promise.all([params, getDictionary()]);
  return (
    <html
      lang={lang}
      className={`${newsreader.variable} ${nunito.variable} ${dmMono.variable} ${brush.variable} h-full antialiased`}
    >
      <body className="bg-canvas flex min-h-full flex-col">
        <a href="#content" className="skip-link">
          {dict.nav.skipToContent}
        </a>
        <InkFilters />
        <InkBoil />
        <WipBanner />
        {children}
        <Footer />
        <CustomCursor
          stillHere={dict.cursor.stillHere}
          idle={dict.cursor.idle}
          idleAgain={dict.cursor.idleAgain}
        />
      </body>
    </html>
  );
}
