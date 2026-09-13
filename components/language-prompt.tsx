"use client";

import { usePathname } from "next/navigation";
import { BracketLink } from "@/components/ink/bracket-link";
import { LANGUAGE_SWITCH_LABEL_FN } from "@/lib/cursor-labels";
import {
  DEFAULT_LOCALE,
  stripLocale,
  type BrushText,
  type Locale,
} from "@/lib/i18n";

/**
 * Offers the same page in the language you are not reading, rather than
 * asking you to pick from a pair — there are only two, so one is always
 * the answer.
 */
export function LanguagePrompt({
  ask,
  action,
  actionMark,
  to,
  cursorLabels,
}: {
  ask: string;
  action: string;
  actionMark: BrushText;
  to: Locale;
  /** Hover labels keyed by the language switched to; picked from the page's language at hover time. */
  cursorLabels: Record<Locale, string>;
}) {
  const bare = stripLocale(usePathname());
  const href =
    to === DEFAULT_LOCALE ? bare : `/${to}${bare === "/" ? "" : bare}`;

  return (
    <div className="flex flex-col gap-1">
      <span className="text-taupe-text text-[13px] leading-[1.5] text-pretty">
        {ask}
      </span>
      <span
        data-cursor-label={cursorLabels[to]}
        data-cursor-label-fn={LANGUAGE_SWITCH_LABEL_FN}
        data-cursor-label-locales={JSON.stringify(cursorLabels)}
        className="-ml-1 self-start"
      >
        <BracketLink href={href} label={action} labelMark={actionMark} />
      </span>
    </div>
  );
}
