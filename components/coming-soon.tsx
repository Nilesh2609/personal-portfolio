import { BrushHeading } from "@/components/ink/brush-heading";
import type { BrushText } from "@/lib/i18n";

export function ComingSoon({
  heading,
  status,
}: {
  heading: BrushText;
  status: string;
}) {
  return (
    <div className="flex flex-col items-center gap-[22px] px-6 pt-[150px] pb-[190px] text-center">
      <BrushHeading
        text={heading.text}
        width={heading.width}
        viewBoxWidth={heading.viewBoxWidth}
        viewBoxHeight={120}
        fontSize={96}
        baseline={86}
        centered
      />
      <span className="text-taupe-text font-mono text-[11px] tracking-[.14em] uppercase">
        {status}
      </span>
    </div>
  );
}
