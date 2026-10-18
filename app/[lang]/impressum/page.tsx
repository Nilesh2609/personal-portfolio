import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import { LegalPageView } from "@/components/legal-page";
import { impressum } from "@/lib/legal";
import { IMPRESSUM_PATH } from "@/lib/constants";
import { getLocale } from "../dictionaries";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const page = impressum[locale];
  return pageMetadata({
    locale,
    path: IMPRESSUM_PATH,
    title: page.title.text,
    description: page.lead,
  });
}

export default async function Page() {
  const locale = await getLocale();
  return <LegalPageView page={impressum[locale]} />;
}
