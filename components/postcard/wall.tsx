"use client";

import { useEffect, useRef, useState } from "react";
import { Postcard } from "@/components/postcard/postcard";
import type {
  PostcardCopy,
  PostcardData,
} from "@/components/postcard/postcard";
import { CARD_TILTS, PAPER_SHADOW } from "@/lib/constants";

/** How long the back stays up before the card turns itself over again. */
const FLIP_BACK_MS = 5000;

function WallCard({
  data,
  index,
  card,
  flipLabel,
}: {
  data: PostcardData;
  index: number;
  card: PostcardCopy;
  flipLabel: string;
}) {
  const [showBack, setShowBack] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  function turn() {
    if (timer.current) clearTimeout(timer.current);
    const next = !showBack;
    setShowBack(next);
    // Clicking again turns it straight back, so the wait is never a trap.
    if (next) {
      timer.current = setTimeout(() => setShowBack(false), FLIP_BACK_MS);
    }
  }

  const faceStyle = { backfaceVisibility: "hidden" as const };

  return (
    <li style={{ rotate: `${CARD_TILTS[index % CARD_TILTS.length]}deg` }}>
      <button
        type="button"
        onClick={turn}
        aria-pressed={showBack}
        aria-label={flipLabel}
        className="block w-full cursor-pointer [perspective:1400px]"
        style={{ filter: PAPER_SHADOW }}
      >
        <div
          className="relative transition-transform duration-500 ease-out [transform-style:preserve-3d]"
          style={{ transform: showBack ? "rotateY(180deg)" : "none" }}
        >
          <div style={faceStyle}>
            <Postcard
              data={data}
              face="front"
              id={`wall-${data.serial}-front`}
              copy={card}
            />
          </div>
          <div
            className="absolute inset-0"
            style={{ ...faceStyle, transform: "rotateY(180deg)" }}
          >
            <Postcard
              data={data}
              face="back"
              id={`wall-${data.serial}-back`}
              copy={card}
            />
          </div>
        </div>
      </button>
    </li>
  );
}

/** A rack of card faces, each of which turns over when you ask it to. */
export function Wall({
  cards,
  card,
  flipLabel,
}: {
  cards: PostcardData[];
  card: PostcardCopy;
  flipLabel: string;
}) {
  return (
    <ul className="m-0 grid list-none grid-cols-1 gap-x-10 gap-y-16 p-0 md:grid-cols-2">
      {cards.map((entry, i) => (
        <WallCard
          key={entry.serial}
          data={entry}
          index={i}
          card={card}
          flipLabel={flipLabel}
        />
      ))}
    </ul>
  );
}
