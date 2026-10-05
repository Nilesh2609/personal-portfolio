import Link from "next/link";
import { SignatureMark } from "@/components/ink/signature-mark";
import { NameMark } from "@/components/ink/name-mark";
import { BrushRule } from "@/components/ink/brush-rule";
import { BracketLink } from "@/components/ink/bracket-link";
import { CUSTOM_CURSOR, SITE_NAME, SOCIAL_LINKS } from "@/lib/constants";
import { WEEKEND_LABEL_FN } from "@/lib/cursor-labels";
import { localePath } from "@/lib/i18n";
import { getDictionary, getLocale } from "@/app/[lang]/dictionaries";

export async function ProfilePanel({
  /** The phone version above the work grid: the intro drops, so the work stays close. */
  compact = false,
  /**
   * Set on the one instance that is visible at this width — the home page has no
   * page title, so the name is its h1. Hidden instances are out of the a11y tree,
   * which is why the phone block and the desktop sidebar can each claim it.
   */
  asHeading = false,
}: {
  compact?: boolean;
  asHeading?: boolean;
} = {}) {
  const [dict, locale] = await Promise.all([getDictionary(), getLocale()]);
  const contacts = [
    {
      label: dict.contact.email,
      mark: dict.contactMarks.email,
      href: `mailto:${SOCIAL_LINKS.email}`,
      cursorLabel: dict.cursor.contact.email,
      cursorEgg: { kind: CUSTOM_CURSOR.eggs.email, label: dict.cursor.eggs.email },
    },
    {
      label: dict.contact.resume,
      mark: dict.contactMarks.resume,
      href: SOCIAL_LINKS.resume,
      cursorLabel: dict.cursor.contact.resume,
      cursorEgg: { kind: CUSTOM_CURSOR.eggs.resume, label: dict.cursor.eggs.resume },
    },
    {
      label: dict.contact.linkedin,
      mark: dict.contactMarks.linkedin,
      href: SOCIAL_LINKS.linkedin,
      cursorLabel: dict.cursor.contact.linkedin,
    },
  ];

  return (
    <div className="flex flex-col gap-4 px-1 pt-0.5">
      <div className="flex flex-col gap-[5px]">
        {asHeading ? (
          <h1
            className="m-0 flex items-center gap-2.5"
            data-cursor-label={dict.cursor.name}
          >
            <SignatureMark id={compact ? "compact" : "side"} height={compact ? 24 : 26} />
            <NameMark width={compact ? 168 : 188} />
          </h1>
        ) : (
          <Link
            href={localePath(locale, "/")}
            className="flex items-center gap-2.5"
            aria-label={`${SITE_NAME} — ${dict.nav.homeLabel}`}
            data-cursor-label={dict.cursor.name}
          >
            <SignatureMark id="side" height={26} />
            <NameMark width={188} />
          </Link>
        )}
        <span className="text-taupe-text font-mono text-[11px] tracking-[.16em] uppercase">
          {dict.profile.role}
        </span>
      </div>
      {!compact && (
        <p className="text-ink-soft m-0 text-[15px] leading-[1.58] text-pretty">
          {dict.profile.intro}
        </p>
      )}
      <span className="text-taupe-text text-[14px] italic">
        <span data-cursor-label={dict.cursor.currentRole}>
          {dict.profile.current.title}
        </span>{" "}
        <a
          href={SOCIAL_LINKS.employer}
          target="_blank"
          rel="noopener noreferrer"
          data-cursor-label={dict.cursor.employer}
          data-cursor-label-fn={WEEKEND_LABEL_FN}
          data-cursor-label-weekend={dict.cursor.weekend}
        >
          {dict.profile.current.employer}
        </a>
      </span>
      <div className="text-ink -my-1 leading-none">
        <BrushRule weight="heavy" />
      </div>
      <div className="flex flex-wrap gap-3 [--bl-scale:.8] md:gap-4 md:[--bl-scale:1]">
        {contacts.map((link) => (
          <BracketLink
            key={link.label}
            href={link.href}
            label={link.label}
            labelMark={link.mark}
            cursorLabel={link.cursorLabel}
            cursorEgg={link.cursorEgg}
          />
        ))}
      </div>
    </div>
  );
}
