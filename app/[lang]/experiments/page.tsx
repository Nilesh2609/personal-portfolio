import type { Metadata } from "next";
import { SiteShell } from "@/components/site-shell";
import { PageTitle } from "@/components/page-title";
import { ExperimentCard } from "@/components/experiment-card";
import { experiments } from "@/lib/experiments";
import { getDictionary, getLocale } from "../dictionaries";

export async function generateMetadata(): Promise<Metadata> {
  const dict = await getDictionary();
  return {
    title: `${dict.experiments.title.text} — Nilesh Suvarna`,
    description: dict.experiments.intro,
  };
}

export default async function Experiments() {
  const [dict, locale] = await Promise.all([getDictionary(), getLocale()]);

  return (
    <SiteShell currentIndex={2} contentClassName="gap-16">
      <div className="flex flex-col gap-3">
        <PageTitle title={dict.experiments.title} />
        <p className="text-ink-soft m-0 max-w-[52ch] text-base leading-[1.7] text-pretty">
          {dict.experiments.intro}
        </p>
      </div>

      <div className="grid gap-x-[34px] gap-y-11 [grid-template-columns:repeat(auto-fit,minmax(268px,1fr))]">
        {experiments[locale].map((experiment, i) => (
          <ExperimentCard
            key={experiment.title}
            experiment={experiment}
            imageLabel={dict.experiments.imageLabel}
            index={i}
          />
        ))}
      </div>
    </SiteShell>
  );
}
