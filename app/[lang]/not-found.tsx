import Link from "next/link";
import { BrushHeading } from "@/components/ink/brush-heading";
import { localePath } from "@/lib/i18n";
import { getDictionary, getLocale } from "./dictionaries";

export default async function NotFound() {
  const [dict, locale] = await Promise.all([getDictionary(), getLocale()]);
  const nf = dict.notFound;

  return (
    <main id="content" className="mx-auto flex w-full max-w-(--page-max) flex-col items-center gap-5 px-8 py-40 text-center">
      <BrushHeading
        text={nf.heading.text}
        width={nf.heading.width}
        viewBoxWidth={nf.heading.viewBoxWidth}
        viewBoxHeight={120}
        fontSize={96}
        baseline={86}
        centered
      />
      <p className="text-taupe-text m-0 font-mono text-[11px] tracking-[.14em] uppercase">
        {nf.body}
      </p>
      <Link
        href={localePath(locale, "/")}
        data-cursor-label={dict.cursor.notFound}
        className="text-seal font-mono text-[11px] tracking-[.16em] uppercase"
      >
        {nf.back}
      </Link>
    </main>
  );
}
