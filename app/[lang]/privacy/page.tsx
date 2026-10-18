import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import { LegalPageView } from "@/components/legal-page";
import { privacyPolicy } from "@/lib/legal";
import { DATE_TOKEN, LEGAL_UPDATED, PRIVACY_PATH } from "@/lib/constants";
import { formatDate } from "@/lib/i18n";
import { getDictionary, getLocale } from "../dictionaries";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const page = privacyPolicy[locale];
  return pageMetadata({
    locale,
    path: PRIVACY_PATH,
    title: page.title.text,
    description: page.lead,
  });
}

export default async function Page() {
  const [dict, locale] = await Promise.all([getDictionary(), getLocale()]);
  const updated = dict.legal.updated.replace(
    DATE_TOKEN,
    formatDate(locale, new Date(LEGAL_UPDATED)),
  );

  return <LegalPageView page={privacyPolicy[locale]} updated={updated} />;
}
