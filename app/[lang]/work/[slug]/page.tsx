import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { SiteShell } from "@/components/site-shell";
import { BracketLink } from "@/components/ink/bracket-link";
import { Signpost } from "@/components/case-study/signpost";
import { POSTCARDS_PATH } from "@/lib/constants";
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
import { RecordVisit } from "@/components/case-study/record-visit";
import { localePath } from "@/lib/i18n";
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
  const template = getCaseStudyTemplate(locale, slug);
  if (template) return { title: template.hero?.headline };
  const caseStudy = getCaseStudy(locale, slug);
  if (!caseStudy) return {};
  return { title: caseStudy.title, description: caseStudy.oneLiner };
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
  const backHref = localePath(locale, "/#work");
  const next = getNextCaseStudy(locale, slug);

  const withRail = (contents: ContentsEntry[], body: ReactNode) => (
    <SiteShell
      currentIndex={0}
      contentClassName="gap-14 md:pt-4"
      sidebar={
        <CaseStudyRail
          locale={locale}
          backHref={backHref}
          backLabel={w.back}
          backMark={w.backMark}
          backCursorLabel={dict.cursor.back}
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
      {/* The rail carries the way back where it is shown; this is its stand-in. */}
      <span className="-ml-1 self-start md:hidden">
        <BracketLink
          href={backHref}
          label={w.back}
          labelMark={w.backMark}
          cursorLabel={dict.cursor.back}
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

  const template = getCaseStudyTemplate(locale, slug);
  if (template) {
    return withRail(
      getContents(template),
      <CaseStudyTemplateBody
        page={template}
        linkCursorLabel={dict.cursor.tryIt[slug]}
      />,
    );
  }

  const side = getSideProject(locale, slug);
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
