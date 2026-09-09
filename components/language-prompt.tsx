"use client";

import { usePathname } from "next/navigation";
import { BracketLink } from "@/components/ink/bracket-link";
import { DEFAULT_LOCALE, stripLocale, type Locale } from "@/lib/i18n";

/**
 * Offers the same page in the language you are not reading, rather than
 * asking you to pick from a pair — there are only two, so one is always
 * the answer.
 */
export function LanguagePrompt({
  ask,
  action,
  to,
}: {
  ask: string;
  action: string;
  to: Locale;
}) {
  const bare = stripLocale(usePathname());
  const href =
    to === DEFAULT_LOCALE ? bare : `/${to}${bare === "/" ? "" : bare}`;

  return (
    <div className="flex flex-col gap-1">
      <span className="text-taupe-text text-[13px] leading-[1.5] text-pretty">
        {ask}
      </span>
      <span className="-ml-1 self-start">
        <BracketLink href={href} label={action} />
      </span>
    </div>
  );
}
