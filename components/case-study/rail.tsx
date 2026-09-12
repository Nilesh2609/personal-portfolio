import { Contents } from "@/components/case-study/contents";
import { BracketLink } from "@/components/ink/bracket-link";
import { LanguagePrompt } from "@/components/language-prompt";
import { otherLocale, type Locale } from "@/lib/i18n";
import type { ContentsEntry } from "@/lib/case-study-template";

/**
 * The case study's own rail, standing in for the site panels: the way back on
 * top, the contents in the middle, and the same page in the other language at
 * the foot — the three things a reader wants while they are deep in one page.
 */
export function CaseStudyRail({
  locale,
  backHref,
  backLabel,
  backCursorLabel,
  heading,
  items,
  ask,
  action,
}: {
  locale: Locale;
  backHref: string;
  backLabel: string;
  backCursorLabel: string;
  heading: string;
  items: ContentsEntry[];
  ask: string;
  action: string;
}) {
  return (
    <div className="flex flex-col gap-6">
      <span className="-ml-1 self-start">
        <BracketLink
          href={backHref}
          label={backLabel}
          cursorLabel={backCursorLabel}
        />
      </span>
      <Contents heading={heading} items={items} />
      <LanguagePrompt ask={ask} action={action} to={otherLocale(locale)} />
    </div>
  );
}
