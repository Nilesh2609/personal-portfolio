import { PostcardBack } from "@/components/postcard/back";
import { PostcardFront } from "@/components/postcard/front";
import {
  CARD_H,
  CARD_W,
  CardDefs,
  CardFrame,
  PaperBase,
  PERF,
} from "@/components/postcard/frame";
import { serialNo } from "@/lib/postcards";
import type { PaperId, PostcardStatus } from "@/lib/postcards";

export { CARD_H, CARD_W };

export type PostcardData = {
  message: string;
  /** SVG path data for the hand-drawn signature, empty when unsigned. */
  signature: string;
  name: string;
  city: string;
  paper: PaperId;
  serial: number;
  date: string;
  /** Only approved cards reach the public wall. */
  status: PostcardStatus;
};

/** Wording the card itself prints, so it can be translated. */
export type PostcardCopy = {
  cityPlaceholder: string;
  namePlaceholder: string;
  cardLabel: string;
  messageHeader: string;
  addressLabel: string;
  postmarkLegend: string;
  from: string;
};

export function Postcard({
  data,
  face,
  id,
  copy,
}: {
  data: PostcardData;
  face: "front" | "back";
  id: string;
  copy: PostcardCopy;
}) {
  const clip = `${id}-clip`;
  const written = data.city.trim();

  return (
    <svg
      viewBox={`0 0 ${CARD_W} ${CARD_H}`}
      style={{ display: "block", width: "100%", height: "auto" }}
      role="img"
      aria-label={
        face === "front"
          ? `${copy.cardLabel} ${serialNo(data.serial)}, ${written || copy.cityPlaceholder}`
          : `${copy.cardLabel}, ${copy.from} ${data.name || copy.namePlaceholder}`
      }
    >
      <CardDefs id={id} paper={data.paper} clip={clip} />

      <g clipPath={`url(#${clip})`}>
        <PaperBase paper={data.paper} />

        {face === "front" ? (
          <PostcardFront
            city={written || copy.cityPlaceholder}
            label={copy.cardLabel}
            serial={data.serial}
            written={Boolean(written)}
            name={data.name}
            namePlaceholder={copy.namePlaceholder}
          />
        ) : (
          <PostcardBack
            id={id}
            message={data.message}
            signature={data.signature}
            name={data.name}
            namePlaceholder={copy.namePlaceholder}
            city={written || copy.cityPlaceholder}
            date={data.date}
            serial={data.serial}
            messageHeader={copy.messageHeader}
            addressLabel={copy.addressLabel}
            postmarkLegend={copy.postmarkLegend}
            fromLabel={copy.from}
          />
        )}

        <CardFrame id={id} paper={data.paper} />
      </g>

      {/* Redrawn on top so the punched edge stays crisp under the grain. */}
      <path
        d={PERF}
        fill="none"
        stroke="var(--color-taupe)"
        strokeWidth=".7"
        opacity=".35"
      />
    </svg>
  );
}
