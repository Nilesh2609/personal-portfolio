import { BrushHeading } from "@/components/ink/brush-heading";
import { BrushRule } from "@/components/ink/brush-rule";
import { LanguageSwitch } from "@/components/language-switch";
import type { BrushText } from "@/lib/i18n";

export function PageTitle({ title }: { title: BrushText }) {
  return (
    <div className="flex items-center gap-4">
      <h1 className="m-0">
        <BrushHeading
          text={title.text}
          width={title.width}
          viewBoxWidth={title.viewBoxWidth}
        />
      </h1>
      <span className="text-ink flex-1 leading-none">
        <BrushRule weight="heavy" />
      </span>
      <span className="hidden md:block">
        <LanguageSwitch />
      </span>
    </div>
  );
}
