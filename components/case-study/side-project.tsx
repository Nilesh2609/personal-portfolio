import { cn } from "@/lib/utils";
import { BracketLink } from "@/components/ink/bracket-link";
import { SealStamp } from "@/components/ink/seal-stamp";
import { SectionHeading } from "@/components/section-heading";
import { Seal } from "@/components/ink/seal";
import { Reveal } from "@/components/case-study/reveal";
import { MediaPlate } from "@/components/case-study/media-plate";
import {
  BODY,
  BlockTitle,
  DetailList,
  MarkedColumns,
  Plate,
  Separated,
  SplitSection,
  StatementHeading,
  TitledBlocks,
} from "@/components/case-study/primitives";
import { SECTION_IDS, type ContentsEntry } from "@/lib/case-study-template";
import type {
  Block,
  CaseStudy,
  Passage,
  PointSection,
  SideProjectPage,
} from "@/lib/case-studies";

const SIDE_MEDIA_SIZES = "(max-width: 640px) 100vw, 48vw";

type Labels = {
  details: string;
  role: string;
  timeline: string;
  skills: string;
  overview: string;
  context: string;
  design: string;
  build: string;
  predicted: string;
  idea: string;
  why: string;
  steps: string;
  decisions: string;
  outcome: string;
  takeaway: string;
  /** The stand-in-name line that closes a context section. */
  pending: string;
};

/** The optional sections only join the contents once a project carries them. */
export function getSideProjectContents(
  page: SideProjectPage,
  labels: Labels,
): ContentsEntry[] {
  const candidates = [
    { id: SECTION_IDS.overview, label: labels.overview, shown: !!page.lead },
    { id: SECTION_IDS.context, label: labels.context, shown: !!page.context },
    { id: SECTION_IDS.design, label: labels.design, shown: !!page.design },
    { id: SECTION_IDS.build, label: labels.build, shown: !!page.build },
    {
      id: SECTION_IDS.predicted,
      label: labels.predicted,
      shown: !!page.predicted,
    },
    { id: SECTION_IDS.idea, label: labels.idea, shown: !!page.idea },
    { id: SECTION_IDS.why, label: labels.why, shown: !!page.why },
    { id: SECTION_IDS.steps, label: labels.steps, shown: !!page.steps },
    {
      id: SECTION_IDS.decisions,
      label: labels.decisions,
      shown: !!page.decisions,
    },
    { id: SECTION_IDS.outcome, label: labels.outcome, shown: !!page.outcome },
    {
      id: SECTION_IDS.takeaway,
      label: labels.takeaway,
      shown: !!page.takeaway,
    },
  ];
  return candidates.flatMap(({ id, label, shown }) =>
    shown ? [{ id, label }] : [],
  );
}

function PassageSection({
  id,
  label,
  passage,
  note,
}: {
  id: string;
  label: string;
  passage: Passage;
  note?: string;
}) {
  return (
    <Reveal id={id}>
      <SplitSection
        label={label}
        heading={passage.heading}
        emphasis={passage.emphasis}
      >
        {passage.body.map((paragraph) => (
          <p key={paragraph} className={BODY}>
            {paragraph}
          </p>
        ))}
        {note && (
          <p className="text-taupe-text m-0 text-[15px] leading-[1.6] text-pretty italic">
            {note}
          </p>
        )}
      </SplitSection>
    </Reveal>
  );
}

/**
 * Numbered points, each on its own torn sheet, two to a row. The same stock
 * and seals as the case studies' opening plates, so the two read as one family.
 */
function PlatePoints({ items }: { items: Block[] }) {
  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
      {items.map((item, i) => (
        <Reveal key={item.label} className="h-full">
          <Plate className="h-full gap-3.5">
            <Seal size={26} rotate={-5} label={String(i + 1)} />
            <h3 className="text-ink font-serif m-0 text-[22px] leading-[1.3] font-normal tracking-[-.01em] text-pretty">
              {item.label}
            </h3>
            <p className={BODY}>{item.body}</p>
          </Plate>
        </Reveal>
      ))}
    </div>
  );
}

/**
 * A statement, the numbered points that back it, then what it looks like.
 */
function PointsSection({
  id,
  label,
  stackLabel,
  section,
}: {
  id: string;
  label: string;
  stackLabel: string;
  section: PointSection;
}) {
  return (
    <Reveal id={id}>
      <section className="flex flex-col gap-7">
        <SectionHeading label={label} weight="medium" brush />
        <StatementHeading
          text={section.heading}
          emphasis={section.emphasis}
          size="statement"
        />
        {section.intro && (
          <p className={`${BODY} max-w-[62ch]`}>{section.intro}</p>
        )}
        {section.stack && (
          <div className="flex flex-col-reverse gap-1">
            <span className="text-seal font-brush text-[18px] leading-none [filter:url(#brktRoughSmall)]">
              {stackLabel}
            </span>
            <span className="text-ink font-serif text-[19px] leading-[1.35] font-light text-pretty">
              <Separated items={section.stack} />
            </span>
          </div>
        )}
        <PlatePoints items={section.points} />
        {section.media && (
          <div
            className={cn(
              "grid grid-cols-1 gap-5",
              // A lone image, or a stacked set, runs the full measure.
              section.media.length > 1 &&
                !section.stackMedia &&
                "sm:grid-cols-2",
            )}
          >
            {section.media.map((media, i) => (
              <MediaPlate
                key={i}
                media={media}
                sizes={
                  section.media!.length > 1 && !section.stackMedia
                    ? SIDE_MEDIA_SIZES
                    : "100vw"
                }
              />
            ))}
          </div>
        )}
      </section>
    </Reveal>
  );
}

function NumberedSection({
  id,
  label,
  items,
}: {
  id: string;
  label: string;
  items: Block[];
}) {
  return (
    <Reveal id={id}>
      <section className="flex flex-col gap-7">
        <SectionHeading label={label} weight="medium" brush />
        <MarkedColumns
          items={items.map((item, i) => ({
            mark: String(i + 1),
            lead: item.label,
            body: item.body,
          }))}
        />
      </section>
    </Reveal>
  );
}

/**
 * The case study design cut down to what a solo side project actually has:
 * no team, no measured impact, no research phase. Past the title every
 * section is optional, so each project carries only the ones it needs.
 */
export function SideProjectBody({
  card,
  page,
  labels,
  linkCursorLabel,
}: {
  card: CaseStudy;
  page: SideProjectPage;
  labels: Labels;
  linkCursorLabel: string;
}) {
  const details = [
    ...(page.role
      ? [{ label: labels.role, value: <Separated items={page.role} /> }]
      : []),
    ...(page.timeline
      ? [{ label: labels.timeline, value: page.timeline }]
      : []),
    ...(page.skills
      ? [{ label: labels.skills, value: <Separated items={page.skills} /> }]
      : []),
    ...(page.details ?? []),
  ];

  return (
    <>
      <div className="flex flex-col gap-7">
        <div className="flex flex-col gap-5">
          <h1 className="text-ink font-serif m-0 text-[38px] leading-[1.08] font-light tracking-[-.015em] text-pretty md:text-[46px]">
            {page.headline}
          </h1>
          {page.tags && (
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2.5">
              {page.tags.map((tag) => (
                <SealStamp key={tag} label={tag} />
              ))}
            </div>
          )}
          {page.link && (
            <span className="-ml-1 self-start">
              <BracketLink
                href={page.link.href}
                label={page.link.label}
                labelMark={page.link.mark}
                cursorLabel={linkCursorLabel}
              />
            </span>
          )}
        </div>
        {/* The lead image sits between the title and the first section. */}
        {page.hero && <MediaPlate media={page.hero} sizes="100vw" priority />}
        {/* A page that opens on its argument shows its art inside the sections. */}
        {card.cover && !page.design && (
          <MediaPlate
            media={{
              kind: "image",
              ratio: "3/2",
              src: card.cover,
              alt: card.title,
            }}
            sizes="100vw"
            priority
          />
        )}
      </div>

      {page.lead && (
        <Reveal id={SECTION_IDS.overview}>
          {/* The cluster's own heading: its plates carry the visible titles. */}
          <h2 className="sr-only">{labels.overview}</h2>
          <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-2">
            {page.summary ? (
              <>
                <div className="flex flex-col gap-5">
                  <Plate>
                    <BlockTitle label={card.meta} name={card.title} />
                    <p className={BODY}>{page.lead}</p>
                  </Plate>
                  <Plate>
                    <BlockTitle label={labels.details} />
                    <DetailList rows={details} />
                  </Plate>
                </div>
                <Plate className="gap-5">
                  <TitledBlocks blocks={page.summary} />
                </Plate>
              </>
            ) : (
              <>
                <Plate>
                  <BlockTitle label={card.meta} name={card.title} />
                  <p className={BODY}>{page.lead}</p>
                </Plate>
                <Plate>
                  <BlockTitle label={labels.details} />
                  <DetailList rows={details} />
                </Plate>
              </>
            )}
          </div>
        </Reveal>
      )}

      {page.context && (
        <PassageSection
          id={SECTION_IDS.context}
          label={labels.context}
          passage={page.context}
          note={page.context.note ? labels.pending : undefined}
        />
      )}

      {page.design && (
        <PointsSection
          id={SECTION_IDS.design}
          label={labels.design}
          stackLabel={labels.skills}
          section={page.design}
        />
      )}

      {page.build && (
        <PointsSection
          id={SECTION_IDS.build}
          label={labels.build}
          stackLabel={labels.skills}
          section={page.build}
        />
      )}

      {page.predicted && (
        <PointsSection
          id={SECTION_IDS.predicted}
          label={labels.predicted}
          stackLabel={labels.skills}
          section={page.predicted}
        />
      )}

      {page.idea && (
        <PassageSection
          id={SECTION_IDS.idea}
          label={labels.idea}
          passage={page.idea}
        />
      )}

      {page.why && (
        <PassageSection
          id={SECTION_IDS.why}
          label={labels.why}
          passage={page.why}
        />
      )}

      {page.steps && (
        <NumberedSection
          id={SECTION_IDS.steps}
          label={labels.steps}
          items={page.steps}
        />
      )}

      {page.decisions && (
        <NumberedSection
          id={SECTION_IDS.decisions}
          label={labels.decisions}
          items={page.decisions}
        />
      )}

      {page.outcome && (
        <PassageSection
          id={SECTION_IDS.outcome}
          label={labels.outcome}
          passage={page.outcome}
        />
      )}

      {page.takeaway && (
        <PassageSection
          id={SECTION_IDS.takeaway}
          label={labels.takeaway}
          passage={page.takeaway}
        />
      )}
    </>
  );
}
