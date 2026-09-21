import { Fragment } from "react";
import { cn } from "@/lib/utils";
import { SectionHeading } from "@/components/section-heading";
import { SignatureMark } from "@/components/ink/signature-mark";
import { SealStamp } from "@/components/ink/seal-stamp";
import { VerticalRule } from "@/components/ink/vertical-rule";
import { Reveal } from "@/components/case-study/reveal";
import { MediaPlate } from "@/components/case-study/media-plate";
import { Reflections } from "@/components/case-study/reflections";
import { Gallery } from "@/components/case-study/gallery";
import {
  BODY,
  BlockTitle,
  DetailList,
  LeadInBlocks,
  LeadInColumns,
  Plate,
  SplitRow,
  SplitSection,
  StatementHeading,
  TitledBlocks,
} from "@/components/case-study/primitives";
import { BracketLink } from "@/components/ink/bracket-link";
import { SECTION_IDS, getContents } from "@/lib/case-study-template";
import type { CaseStudyTemplate } from "@/lib/case-study-template";

const SIDE_MEDIA_SIZES = "(max-width: 640px) 100vw, 35vw";

function Paragraphs({ items }: { items: string | string[] }) {
  return (
    <>
      {[items].flat().map((paragraph) => (
        <p key={paragraph} className={BODY}>
          {paragraph}
        </p>
      ))}
    </>
  );
}

export function CaseStudyTemplateBody({
  page,
  linkCursorLabel,
}: {
  page: CaseStudyTemplate;
  linkCursorLabel?: string;
}) {
  const overviewLabel = getContents(page)[0]?.label;
  return (
    <>
      {page.hero && (
        <div className="flex flex-col gap-7">
          <div className="flex flex-col gap-5">
            <h1 className="text-ink font-serif m-0 text-[38px] leading-[1.08] font-light tracking-[-.015em] text-pretty md:text-[46px]">
              {page.hero.headline}
            </h1>
            <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-4">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-2.5">
                {page.hero.tags.map((tag) => (
                  <SealStamp key={tag} label={tag} />
                ))}
              </div>
              {page.hero.link && (
                <BracketLink
                  href={page.hero.link.href}
                  label={page.hero.link.label}
                  labelMark={page.hero.link.mark}
                  cursorLabel={linkCursorLabel}
                />
              )}
            </div>
          </div>
          {page.hero.media && (
            <MediaPlate media={page.hero.media} sizes="100vw" priority />
          )}
        </div>
      )}

      {(page.product || page.details || page.summary) && (
        <Reveal id={SECTION_IDS.overview}>
          {/* The cluster's own heading: its plates carry the visible titles. */}
          <h2 className="sr-only">{overviewLabel}</h2>
          <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-2">
            {(page.product || page.details) && (
              <div className="flex flex-col gap-5">
                {page.product && (
                  <Plate>
                    <BlockTitle
                      label={page.product.label}
                      name={page.product.name}
                    />
                    <p className={BODY}>{page.product.body}</p>
                  </Plate>
                )}
                {page.details && (
                  <Plate>
                    <BlockTitle label={page.details.label} />
                    <DetailList rows={page.details.rows} />
                  </Plate>
                )}
              </div>
            )}

            {page.summary && (
              <Plate
                className={cn(
                  "gap-5",
                  !page.product && !page.details && "lg:col-span-2",
                )}
              >
                <TitledBlocks blocks={page.summary} />
              </Plate>
            )}
          </div>
        </Reveal>
      )}

      {page.metrics && (
        <Reveal id={SECTION_IDS.impact}>
          <Plate className="gap-7">
            {page.metrics.label && (
              <BlockTitle label={page.metrics.label} as="h2" />
            )}
            <div className="flex flex-col gap-9 sm:flex-row sm:gap-0">
              {page.metrics.items.map((metric, i) => (
                <Fragment key={i}>
                  {i > 0 && (
                    <VerticalRule className="mx-7 hidden min-h-0 sm:block" />
                  )}
                  <div className="flex flex-1 flex-col gap-2.5">
                    <span className="text-seal font-brush text-[54px] leading-none [font-size-adjust:none] [filter:url(#brktRoughText)] md:text-[66px]">
                      {metric.figure}
                    </span>
                    <span className="text-ink font-serif text-[21px] leading-[1.25] text-pretty">
                      {metric.label}
                    </span>
                    <span className="text-taupe-text font-mono text-[11px] leading-[1.6] tracking-[.04em] text-pretty">
                      {metric.caption}
                    </span>
                  </div>
                </Fragment>
              ))}
            </div>
          </Plate>
        </Reveal>
      )}

      {page.context && (
        <Reveal id={SECTION_IDS.context}>
          <SplitSection
            label={page.context.label}
            heading={page.context.heading}
            emphasis={page.context.emphasis}
          >
            <Paragraphs items={page.context.body} />
          </SplitSection>
        </Reveal>
      )}

      {page.problem && (
        <Reveal id={SECTION_IDS.problem}>
          <SplitSection
            label={page.problem.label}
            heading={page.problem.heading}
            emphasis={page.problem.emphasis}
            below={
              page.problem.media && <MediaPlate media={page.problem.media} />
            }
          >
            <Paragraphs items={page.problem.body} />
            {page.problem.painPoints && (
              <ul className="text-ink -mt-1.5 m-0 flex list-none flex-col gap-2 p-0 text-base leading-[1.7]">
                {page.problem.painPoints.map((point) => (
                  <li key={point} className="flex gap-3">
                    <span aria-hidden="true" className="text-seal pt-0.5">
                      ∙
                    </span>
                    <span className="text-pretty">{point}</span>
                  </li>
                ))}
              </ul>
            )}
            {page.problem.items && <LeadInBlocks items={page.problem.items} />}
            {page.problem.after && (
              <p className={BODY}>{page.problem.after}</p>
            )}
          </SplitSection>
        </Reveal>
      )}

      {page.goals && (
        <Reveal id={SECTION_IDS.goals}>
          <SplitSection
            label={page.goals.label}
            heading={page.goals.heading}
            emphasis={page.goals.emphasis}
            below={page.goals.media && <MediaPlate media={page.goals.media} />}
          >
            {page.goals.body && <Paragraphs items={page.goals.body} />}
            <LeadInBlocks items={page.goals.items} />
          </SplitSection>
        </Reveal>
      )}

      {page.process && (
        <Reveal id={SECTION_IDS.process}>
          {/* Stacked rather than split: the statement runs the measure, the insights sit beneath it. */}
          <section className="flex flex-col gap-7">
            <SectionHeading label={page.process.label} weight="medium" brush />
            <StatementHeading
              text={page.process.heading}
              emphasis={page.process.emphasis}
              size="note"
            />
            {page.process.body && (
              <div className="flex flex-col gap-4">
                <Paragraphs items={page.process.body} />
              </div>
            )}
            <LeadInColumns items={page.process.insights} />
            {page.process.media && (
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                {page.process.media.map((media, i) => (
                  <MediaPlate key={i} media={media} sizes={SIDE_MEDIA_SIZES} />
                ))}
              </div>
            )}
          </section>
        </Reveal>
      )}

      {page.solution && (
        <Reveal id={SECTION_IDS.solution}>
          <section className="flex flex-col gap-7">
            <SectionHeading label={page.solution.label} weight="medium" brush />
            <StatementHeading
              text={page.solution.heading}
              emphasis={page.solution.emphasis}
              size="statement"
            />
            {page.solution.body && (
              <div className="flex flex-col gap-4">
                <Paragraphs items={page.solution.body} />
              </div>
            )}
            {page.solution.media && <MediaPlate media={page.solution.media} />}
          </section>
        </Reveal>
      )}

      {page.branding && (
        <Reveal id={SECTION_IDS.branding}>
          <section className="flex flex-col gap-7">
            <SectionHeading label={page.branding.label} weight="medium" brush />
            <StatementHeading
              text={page.branding.heading}
              emphasis={page.branding.emphasis}
              size="note"
            />
            {page.branding.media && <MediaPlate media={page.branding.media} />}
          </section>
        </Reveal>
      )}

      {page.deepDives && (
        <section
          id={SECTION_IDS.deepDives}
          className="flex scroll-mt-10 flex-col gap-12"
        >
          <SectionHeading label={page.deepDives.label} weight="medium" brush />
          {page.deepDives.items.map((dive, i, all) => (
            <Reveal key={dive.headline} className="flex flex-col gap-4">
              <span className="self-start">
                <SealStamp label={`${i + 1}/${all.length}`} />
              </span>
              {/* Split like the other sections: the name on the left, its reading on the right. */}
              <div className="grid grid-cols-1 items-start gap-x-14 gap-y-5 lg:grid-cols-2">
                <div className="flex flex-col gap-1">
                  <StatementHeading as="h3" text={dive.headline} />
                  <span className="text-taupe-deep font-serif text-[21px] leading-[1.35] font-light italic text-pretty">
                    {dive.benefit}
                  </span>
                </div>
                <div className="flex flex-col gap-4">
                  <Paragraphs items={dive.body} />
                </div>
              </div>
              {dive.media && (
                <div className="mt-3">
                  <MediaPlate media={dive.media} />
                </div>
              )}
            </Reveal>
          ))}
        </section>
      )}

      {page.gallery && (
        <Reveal id={SECTION_IDS.gallery}>
          <section className="flex flex-col gap-7">
            <SectionHeading label={page.gallery.label} weight="medium" brush />
            <Gallery items={page.gallery.items} />
          </section>
        </Reveal>
      )}

      {page.outcomes && (
        <Reveal id={SECTION_IDS.outcome}>
          <SplitSection
            label={page.outcomes.label}
            heading={page.outcomes.heading}
            emphasis={page.outcomes.emphasis}
          >
            <Paragraphs items={page.outcomes.body} />
          </SplitSection>
        </Reveal>
      )}

      {page.reflections && (
        <Reveal id={SECTION_IDS.reflections}>
          <section className="flex flex-col gap-7">
            <SectionHeading
              label={page.reflections.label}
              weight="medium"
              brush
            />
            <Reflections items={page.reflections.items} />
          </section>
        </Reveal>
      )}

      {page.nextSteps && (
        <Reveal id={SECTION_IDS.nextSteps}>
          <section className="flex flex-col gap-10">
            <SectionHeading
              label={page.nextSteps.label}
              weight="medium"
              brush
            />
            {page.nextSteps.items.map((step) => (
              <Reveal key={step.heading} className="flex flex-col gap-7">
                <SplitRow
                  as="h3"
                  heading={step.heading}
                  emphasis={step.emphasis}
                >
                  <p className={BODY}>{step.body}</p>
                </SplitRow>
                {step.media && <MediaPlate media={step.media} />}
              </Reveal>
            ))}
          </section>
        </Reveal>
      )}

      {page.closing && (
        <Reveal className="flex max-w-[62ch] flex-col gap-4">
          <p className="text-ink font-serif m-0 text-[21px] leading-[1.5] font-light text-pretty">
            {page.closing.line}
          </p>
          <div className="flex items-center gap-3">
            <SignatureMark id="case-study-closing" height={24} />
            <span className="text-taupe-text font-mono text-[11px] tracking-[.14em] uppercase">
              {page.closing.signOff}
            </span>
          </div>
        </Reveal>
      )}
    </>
  );
}
