import { cn } from "@/lib/utils";
import { Seal } from "@/components/ink/seal";
import { Reveal } from "@/components/case-study/reveal";
import { BODY } from "@/components/case-study/primitives";
import { REVEAL_STAGGER_MS } from "@/lib/constants";
import type { Reflection } from "@/lib/case-study-template";

const COLUMNS = ["sm:grid-cols-1", "sm:grid-cols-2", "sm:grid-cols-3"];

/**
 * Lessons laid side by side, each under a wax seal. The lesson is named in
 * serif on its own line, so it carries weight without borrowing the brush.
 */
export function Reflections({ items }: { items: Reflection[] }) {
  return (
    <div
      className={cn(
        "grid grid-cols-1 gap-9 sm:gap-8",
        // Four lessons sit two by two rather than leaving one alone on a second row.
        items.length === 4
          ? COLUMNS[1]
          : COLUMNS[Math.min(items.length, COLUMNS.length) - 1],
      )}
    >
      {items.map((item, i) => (
        <Reveal
          key={item.lead}
          delay={i * REVEAL_STAGGER_MS}
          className="flex flex-col gap-4"
        >
          {item.mark && <Seal size={26} rotate={-5} label={item.mark} />}
          <div className="flex flex-col gap-2">
            <h3 className="text-ink font-serif m-0 text-[22px] leading-[1.3] font-normal tracking-[-.01em] text-pretty">
              {item.lead}
            </h3>
            <div className="flex flex-col gap-3">
              {[item.body].flat().map((paragraph) => (
                <p key={paragraph} className={BODY}>
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </Reveal>
      ))}
    </div>
  );
}
