import Image from "next/image";
import { cn } from "@/lib/utils";
import { TornEdge } from "@/components/ink/torn-edge";
import { PAPER_SHADOW } from "@/lib/constants";
import type { Media, MediaRatio } from "@/lib/case-study-template";

const RATIO_CLASS: Record<MediaRatio, string> = {
  "3/2": "aspect-3/2",
  "16/9": "aspect-16/9",
  "4/3": "aspect-4/3",
  "1/1": "aspect-square",
};

const RATIO_LABEL: Record<MediaRatio, string> = {
  "3/2": "3:2",
  "16/9": "16:9",
  "4/3": "4:3",
  "1/1": "1:1",
};

function Placeholder({ media }: { media: Media }) {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 px-6 text-center">
      <TornEdge stroke="var(--color-taupe)" strokeOpacity={0.45} />
      <span className="text-taupe-deep relative font-mono text-[10px] tracking-[.16em] uppercase">
        {media.kind} placeholder · {RATIO_LABEL[media.ratio]}
      </span>
      {media.alt && (
        <span className="text-taupe-text relative max-w-[38ch] text-[13px] leading-[1.5] text-pretty">
          {media.alt}
        </span>
      )}
    </div>
  );
}

export function MediaPlate({
  media,
  sizes = "(max-width: 768px) 100vw, 70vw",
  priority = false,
}: {
  media: Media;
  sizes?: string;
  priority?: boolean;
}) {
  return (
    <figure className="m-0 flex flex-col gap-2.5">
      <div
        className={cn(
          "bg-slot relative w-full overflow-hidden",
          RATIO_CLASS[media.ratio],
        )}
        style={{ filter: `url(#tornPlate) ${PAPER_SHADOW}` }}
      >
        {!media.src ? (
          <Placeholder media={media} />
        ) : media.kind === "video" ? (
          <video
            src={media.src}
            muted
            loop
            playsInline
            controls
            className="h-full w-full object-cover"
          />
        ) : (
          <Image
            src={media.src}
            alt={media.alt ?? ""}
            fill
            sizes={sizes}
            priority={priority}
            className="object-cover"
          />
        )}
      </div>
      {media.caption && (
        <figcaption className="text-taupe-text m-0 max-w-[62ch] font-mono text-[11px] leading-[1.6] tracking-[.04em]">
          {media.caption}
        </figcaption>
      )}
    </figure>
  );
}
