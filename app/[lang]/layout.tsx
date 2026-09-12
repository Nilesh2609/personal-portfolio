import type { Metadata } from "next";
import {
  Newsreader,
  Nunito_Sans,
  DM_Mono,
  Nanum_Brush_Script,
} from "next/font/google";
import "../globals.css";
import { SITE_NAME } from "@/lib/constants";
import { LOCALES } from "@/lib/i18n";
import { InkFilters } from "@/components/ink/filters";
import { Footer } from "@/components/footer";
import { WipBanner } from "@/components/wip-banner";
import { CustomCursor } from "@/components/custom-cursor";
import { getDictionary } from "./dictionaries";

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

const brush = Nanum_Brush_Script({
  variable: "--font-brush-face",
  subsets: ["latin"],
  weight: ["400"],
});

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export async function generateMetadata(): Promise<Metadata> {
  const dict = await getDictionary();
  return { title: SITE_NAME, description: dict.tagline };
}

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
        <InkFilters />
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
