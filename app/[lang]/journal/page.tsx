import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import { SiteShell } from "@/components/site-shell";
import { PageTitle } from "@/components/page-title";
import { ComingSoon } from "@/components/coming-soon";
import { getDictionary, getLocale } from "../dictionaries";

export async function generateMetadata(): Promise<Metadata> {
  const [dict, locale] = await Promise.all([getDictionary(), getLocale()]);
  return pageMetadata({
    locale,
    path: "/journal",
    title: dict.journal.title.text,
    description: dict.journal.intro,
  });
}

export default async function Page() {
  const dict = await getDictionary();

  return (
    <SiteShell currentIndex={4} contentClassName="gap-16">
      <div className="flex flex-col gap-3">
        <PageTitle title={dict.journal.title} />
        <p className="text-ink-soft m-0 max-w-[52ch] text-base leading-[1.7] text-pretty">
          {dict.journal.intro}
        </p>
      </div>

      <ComingSoon heading={dict.comingSoon} status={dict.journal.status} />
    </SiteShell>
  );
}
