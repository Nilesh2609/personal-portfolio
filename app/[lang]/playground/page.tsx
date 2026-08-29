import type { Metadata } from "next";
import { SiteShell } from "@/components/site-shell";
import { PageTitle } from "@/components/page-title";
import { ComingSoon } from "@/components/coming-soon";
import { getDictionary } from "../dictionaries";

export async function generateMetadata(): Promise<Metadata> {
  const dict = await getDictionary();
  return {
    title: `${dict.playground.title.text} — Nilesh Suvarna`,
    description: dict.playground.intro,
  };
}

export default async function Page() {
  const dict = await getDictionary();

  return (
    <SiteShell currentIndex={3} contentClassName="gap-16">
      <div className="flex flex-col gap-3">
        <PageTitle title={dict.playground.title} />
        <p className="text-ink-soft m-0 max-w-[52ch] text-base leading-[1.7] text-pretty">
          {dict.playground.intro}
        </p>
      </div>

      <ComingSoon heading={dict.comingSoon} status={dict.playground.status} />
    </SiteShell>
  );
}
