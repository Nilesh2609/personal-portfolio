import { BrushRule } from "@/components/ink/brush-rule";

export function SectionHeading({
  label,
  weight = "heavy",
  brush = false,
  trailing,
}: {
  label: string;
  weight?: "heavy" | "medium";
  /** Sets the label in red brush, matching the form's field labels. */
  brush?: boolean;
  /** Sits past the rule, the way the language switch does on a page title. */
  trailing?: React.ReactNode;
}) {
  return (
    <div className="flex items-center gap-3.5">
      <span
        className={
          brush
            ? "text-seal font-brush text-[24px] leading-none [filter:url(#brktRoughSmall)]"
            : "text-taupe-text font-mono text-[11px] tracking-[.16em] uppercase"
        }
      >
        {label}
      </span>
      <span className="text-ink flex-1 leading-none">
        <BrushRule weight={weight} />
      </span>
      {trailing}
    </div>
  );
}
