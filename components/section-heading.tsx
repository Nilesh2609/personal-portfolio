import { BrushRule } from "@/components/ink/brush-rule";

export function SectionHeading({
  label,
  weight = "heavy",
  brush = false,
}: {
  label: string;
  weight?: "heavy" | "medium";
  /** Sets the label in red brush, matching the form's field labels. */
  brush?: boolean;
}) {
  return (
    <div className="flex items-center gap-3.5">
      <span
        className={
          brush
            ? "text-seal font-brush text-[19px] leading-none [filter:url(#brktRoughSmall)]"
            : "text-taupe-text font-mono text-[11px] tracking-[.16em] uppercase"
        }
      >
        {label}
      </span>
      <span className="text-ink flex-1 leading-none">
        <BrushRule weight={weight} />
      </span>
    </div>
  );
}
