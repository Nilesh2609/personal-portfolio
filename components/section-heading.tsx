import { cn } from "@/lib/utils";
import { BrushRule } from "@/components/ink/brush-rule";

export function SectionHeading({
  label,
  weight = "heavy",
  brush = false,
  trailing,
  tone = "ink",
}: {
  label: string;
  weight?: "heavy" | "medium";
  /** Sets the label in red brush, matching the form's field labels. */
  brush?: boolean;
  /** Sits past the rule, the way the language switch does on a page title. */
  trailing?: React.ReactNode;
  /** "paper" flips the stroke and label for the black sheet the chat sits on. */
  tone?: "ink" | "paper";
}) {
  const onPaper = tone === "paper";
  return (
    <div className="flex items-center gap-3.5">
      <span
        className={
          brush
            ? "text-seal font-brush text-[19px] leading-none [filter:url(#brktRoughSmall)]"
            : cn(
                "font-mono text-[11px] tracking-[.16em] uppercase",
                onPaper ? "text-taupe" : "text-taupe-text",
              )
        }
      >
        {label}
      </span>
      <span
        className={cn(
          "flex-1 leading-none",
          onPaper ? "text-paper" : "text-ink",
        )}
      >
        <BrushRule weight={weight} />
      </span>
      {trailing}
    </div>
  );
}
