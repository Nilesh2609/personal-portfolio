import { MediaPlate } from "@/components/case-study/media-plate";
import { Reveal } from "@/components/case-study/reveal";
import { REVEAL_STAGGER_MS } from "@/lib/constants";
import type { Media } from "@/lib/case-study-template";

/** Screens stacked one after another, each running the full measure. */
export function Gallery({ items }: { items: Media[] }) {
  return (
    <div className="flex flex-col gap-5">
      {items.map((media, i) => (
        <Reveal key={media.alt ?? i} delay={i * REVEAL_STAGGER_MS}>
          <MediaPlate media={media} />
        </Reveal>
      ))}
    </div>
  );
}
