import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { SiteShell } from "@/components/site-shell";
import { BracketLink } from "@/components/ink/bracket-link";
import { Signpost } from "@/components/case-study/signpost";
import { EXPERIMENTS_PATH, POSTCARDS_PATH, SITE_NAME } from "@/lib/constants";
import {
  caseStudySlugs,
  getCaseStudy,
  getNextCaseStudy,
  getSideProject,
} from "@/lib/case-studies";
import {
  caseStudyTemplateSlugs,
  getCaseStudyTemplate,
  getContents,
  type ContentsEntry,
} from "@/lib/case-study-template";
import { CaseStudyTemplateBody } from "@/components/case-study/template";
import {
  SideProjectBody,
  getSideProjectContents,
} from "@/components/case-study/side-project";
import { CaseStudyRail } from "@/components/case-study/rail";
import { ContentsFab } from "@/components/case-study/contents-fab";
import { RecordVisit } from "@/components/case-study/record-visit";
import { OG_LOCALE, localeAlternates, localePath, localeUrl } from "@/lib/i18n";
import { getDictionary, getLocale } from "../../dictionaries";

export function generateStaticParams() {
  const slugs = new Set<string>([...caseStudySlugs, ...caseStudyTemplateSlugs]);
  return [...slugs].map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const [{ slug }, locale] = await Promise.all([params, getLocale()]);
  const caseStudy = getCaseStudy(locale, slug);
  const template = getCaseStudyTemplate(locale, slug);
  if (!caseStudy && !template) return {};

  // The headline is the better title; the card's one-liner is the better summary.
  const title = template?.hero?.headline ?? caseStudy!.title;
  const description = caseStudy?.oneLiner ?? "";
  const path = `/work/${slug}`;

  return {
    title,
    description,
    alternates: localeAlternates(locale, path),
    openGraph: {
      type: "article",
      title: `${title} — ${SITE_NAME}`,
      description,
      url: localeUrl(locale, path),
      locale: OG_LOCALE[locale],
      siteName: SITE_NAME,
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} — ${SITE_NAME}`,
      description,
    },
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const [{ slug }, locale, dict] = await Promise.all([
    params,
    getLocale(),
    getDictionary(),
  ]);
  const w = dict.work;
  const next = getNextCaseStudy(locale, slug);

  // A side project is only reached from Experiments, so that is where back leads.
  const template = getCaseStudyTemplate(locale, slug);
  const side = template ? undefined : getSideProject(locale, slug);
  const back = side
    ? {
        href: localePath(locale, EXPERIMENTS_PATH),
        label: w.backToExperiments,
        mark: w.backToExperimentsMark,
        cursorLabel: dict.cursor.backExperiments,
      }
    : {
        href: localePath(locale, "/#work"),
        label: w.back,
        mark: w.backMark,
        cursorLabel: dict.cursor.back,
      };

  const withRail = (contents: ContentsEntry[], body: ReactNode) => (
    <SiteShell
      currentIndex={0}
      contentClassName="gap-14 md:pt-4"
      sidebar={
        <CaseStudyRail
          locale={locale}
          backHref={back.href}
          backLabel={back.label}
          backMark={back.mark}
          backCursorLabel={back.cursorLabel}
          heading={w.contents}
          items={contents}
          ask={w.readAsk}
          action={w.readAction}
          actionMark={w.readActionMark}
          actionCursorLabels={dict.cursor.switchLanguage}
        />
      }
    >
      <RecordVisit slug={slug} />
      <ContentsFab heading={w.contents} items={contents} />
      {/* The rail carries the way back where it is shown; this is its stand-in. */}
      <span className="-ml-1 self-start rail:hidden">
        <BracketLink
          href={back.href}
          label={back.label}
          labelMark={back.mark}
          cursorLabel={back.cursorLabel}
        />
      </span>
      {body}
      <Signpost
        label={w.next}
        href={localePath(locale, `/work/${next.slug}`)}
        title={next.title}
        body={`${w.nextLead}${next.oneLiner}`}
        cursorLabel={dict.cursor.nextCaseStudy}
      />
      <Signpost
        label={w.exploreLabel}
        href={localePath(locale, POSTCARDS_PATH)}
        title={w.exploreTitle}
        body={w.exploreBody}
        cursorLabel={dict.cursor.beforeYouGo}
      />
    </SiteShell>
  );

  if (template) {
    return withRail(
      getContents(template),
      <CaseStudyTemplateBody
        page={template}
        linkCursorLabel={dict.cursor.tryIt[slug]}
      />,
    );
  }

  if (!side) notFound();
  return withRail(
    getSideProjectContents(side.page, w),
    <SideProjectBody
      card={side.card}
      page={side.page}
      labels={w}
      linkCursorLabel={dict.cursor.tryIt[slug]}
    />,
  );
}
