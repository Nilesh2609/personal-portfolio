import { BrushRule } from "@/components/ink/brush-rule";

export function SectionHeading({
  label,
  weight = "heavy",
}: {
  label: string;
  weight?: "heavy" | "medium";
}) {
  return (
    <div className="flex items-center gap-3.5">
      <span className="text-taupe-text font-mono text-[11px] tracking-[.16em] uppercase">
        {label}
      </span>
      <span className="text-ink flex-1 leading-none">
        <BrushRule weight={weight} />
      </span>
    </div>
  );
}
