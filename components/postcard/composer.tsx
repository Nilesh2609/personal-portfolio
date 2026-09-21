"use client";

import { useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import type { BrushText } from "@/lib/i18n";
import { BracketLink } from "@/components/ink/bracket-link";
import { BrushRule } from "@/components/ink/brush-rule";
import { SectionHeading } from "@/components/section-heading";
import { SIGN_AREA } from "@/components/postcard/back";
import {
  CARD_H,
  CARD_W,
  CardGeometryDefs,
} from "@/components/postcard/frame";
import { Wall } from "@/components/postcard/wall";
import { Postcard } from "@/components/postcard/postcard";
import { PaperSwatch } from "@/components/postcard/paper-swatch";
import type {
  PostcardCopy,
  PostcardData,
} from "@/components/postcard/postcard";
import { PAPER_SHADOW } from "@/lib/constants";
import {
  MAX_CITY,
  MAX_MESSAGE,
  MAX_NAME,
  MAX_SIGNATURE,
  PAPER_IDS,
  generateName,
} from "@/lib/postcards";
import type { PaperId } from "@/lib/postcards";

export type ComposerCopy = {
  city: string;
  cityPlaceholder: string;
  name: string;
  namePlaceholder: string;
  reroll: string;
  message: string;
  paper: string;
  papers: Record<PaperId, string>;
  signatureHint: string;
  signaturePrompt: string;
  clear: string;
  card: PostcardCopy;
  required: string;
  /** Announced only near the limit; carries {n} for the count. */
  charactersLeft: string;
  signatureOptional: string;
  cityRequired: string;
  signReminder: string;
  start: string;
  startMark: BrushText;
  backToWall: string;
  backToWallMark: BrushText;
  post: string;
  postMark: BrushText;
  posting: string;
  postingMark: BrushText;
  postFailed: string;
  postLimited: string;
  reviewNote: string;
  wallLabel: string;
  wallEmpty: string;
  flipLabel: string;
  /** Hover labels for the city field, the paper options and the send button. */
  cursor: { city: string; paper: string; send: string };
};

/** The overlay covers the whole card, so a signature can go anywhere on it. */
const PAD_BOX = {
  left: `${(SIGN_AREA.x / CARD_W) * 100}%`,
  top: `${(SIGN_AREA.y / CARD_H) * 100}%`,
  width: `${(SIGN_AREA.w / CARD_W) * 100}%`,
  height: `${(SIGN_AREA.h / CARD_H) * 100}%`,
};

/** Placeholders stay lighter than a typed value, but still clear 4.5:1. */
const FIELD =
  "text-ink placeholder:text-taupe-text w-full bg-transparent py-1.5 text-[15px] leading-[1.4]";

function Label({
  children,
  required,
  htmlFor,
}: {
  children: React.ReactNode;
  required?: string;
  /** Set when the field cannot be wrapped — a sibling control, or a counter beside it. */
  htmlFor?: string;
}) {
  const Tag = htmlFor ? "label" : "span";
  return (
    <Tag htmlFor={htmlFor} className="flex items-baseline gap-1">
      <span className="text-seal font-brush text-[19px] leading-none [filter:url(#brktRoughSmall)]">
        {children}
      </span>
      {required && (
        <span className="text-seal font-mono text-[12px] leading-none">
          <span aria-hidden="true">*</span>
          <span className="sr-only">{required}</span>
        </span>
      )}
    </Tag>
  );
}

/** Hand-drawn circular arrow: the regenerate action, without a word for it. */
function RerollIcon() {
  return (
    <svg
      viewBox="0 0 20 20"
      aria-hidden="true"
      className="size-[18px] [filter:url(#brktRoughSmall)]"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M 12.05 4.36 A 6 6 0 1 1 6.14 5.4" />
      <path d="M 9.3 4.9 L 12.4 4.2 L 13.3 7.1" />
    </svg>
  );
}

/** Closes off a field, the way a form rules a line under each answer. */
function Divider() {
  return (
    <span className="text-taupe block leading-none opacity-70">
      <BrushRule weight="hairline" />
    </span>
  );
}

export function PostcardComposer({
  copy,
  today,
  approved,
  intro,
}: {
  copy: ComposerCopy;
  today: string;
  /** Already moderated, so safe to show. Pending cards never reach here. */
  approved: PostcardData[];
  /** The page title and intro. The button to start a postcard sits right under it. */
  intro: ReactNode;
}) {
  const [city, setCity] = useState("");
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [signature, setSignature] = useState("");
  const [paper, setPaper] = useState<PaperId>(PAPER_IDS[0]);
  const [step, setStep] = useState<"start" | "compose">("start");
  const [sending, setSending] = useState(false);
  const [missingCity, setMissingCity] = useState(false);
  const [failure, setFailure] = useState<"failed" | "limited" | null>(null);
  const cityRef = useRef<HTMLInputElement>(null);
  const padRef = useRef<HTMLDivElement>(null);
  const drawing = useRef(false);

  const data: PostcardData = {
    message,
    signature,
    name: name.trim(),
    city,
    paper,
    serial: approved.length + 1,
    date: today,
    status: "pending",
  };

  /**
   * Maps a pointer onto the card's own coordinate space, held inside the
   * punched edge — pointer capture keeps firing once the finger leaves.
   */
  function point(e: React.PointerEvent) {
    const box = padRef.current?.getBoundingClientRect();
    if (!box) return null;
    const clamp = (v: number, lo: number, hi: number) =>
      Math.min(hi, Math.max(lo, v));
    const x = clamp(
      SIGN_AREA.x + ((e.clientX - box.left) / box.width) * SIGN_AREA.w,
      SIGN_AREA.x,
      SIGN_AREA.x + SIGN_AREA.w,
    );
    const y = clamp(
      SIGN_AREA.y + ((e.clientY - box.top) / box.height) * SIGN_AREA.h,
      SIGN_AREA.y,
      SIGN_AREA.y + SIGN_AREA.h,
    );
    return `${x.toFixed(1)} ${y.toFixed(1)}`;
  }

  /** Stops well before the server's cap rather than being rejected at post. */
  function addStroke(next: string) {
    setSignature((d) =>
      d.length > MAX_SIGNATURE - 200 ? d : `${d} ${next}`.trim(),
    );
  }

  async function post() {
    if (!city.trim()) {
      setMissingCity(true);
      cityRef.current?.focus();
      return;
    }
    setSending(true);
    setFailure(null);
    try {
      const res = await fetch("/api/postcards", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          city,
          name: name.trim(),
          message,
          signature,
          paper,
        }),
      });
      // Being throttled is not a glitch, so it must not read like one.
      if (res.status === 429) {
        setFailure("limited");
        setSending(false);
        return;
      }
      if (!res.ok) throw new Error(String(res.status));
    } catch {
      setFailure("failed");
      setSending(false);
      return;
    }
    setCity("");
    setName("");
    setMessage("");
    setSignature("");
    setMissingCity(false);
    setSending(false);
    setStep("start");
  }

  const wall = (
    <section className="flex flex-col gap-8">
      <SectionHeading label={copy.wallLabel} weight="medium" brush />
      {approved.length ? (
        <Wall cards={approved} card={copy.card} flipLabel={copy.flipLabel} />
      ) : (
        <p className="text-taupe-deep m-0 font-mono text-[11px] tracking-[.08em]">
          {copy.wallEmpty}
        </p>
      )}
    </section>
  );

  const head = (
    <div className="flex flex-col gap-3">
      <CardGeometryDefs />
      {intro}
      {step === "start" && (
        <div className="-ml-1 self-start pt-3">
          <BracketLink
            label={copy.start}
            labelMark={copy.startMark}
            onClick={() => setStep("compose")}
            markScale={1.15}
            armWidth={20}
            armHeight={32}
            shift={6}
          />
        </div>
      )}
    </div>
  );

  if (step === "start")
    return (
      <>
        {head}
        {wall}
      </>
    );

  return (
    <>
      {head}
      <div className="flex flex-col gap-7">
        {/* Leaves the draft alone, so stepping out to the wall costs nothing. */}
        <div className="-ml-1 self-start">
          <BracketLink
            label={copy.backToWall}
            labelMark={copy.backToWallMark}
            onClick={() => setStep("start")}
            shift={5}
          />
        </div>

        <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:gap-14">
          <div className="flex w-full flex-col gap-5 lg:max-w-[440px]">
            <div style={{ filter: PAPER_SHADOW }}>
              <Postcard
                data={data}
                face="front"
                id="preview-front"
                copy={copy.card}
              />
            </div>

            {/* Signing happens on the back, where the writing is. */}
            <div className="relative">
              <div style={{ filter: PAPER_SHADOW }}>
                <Postcard
                  data={data}
                  face="back"
                  id="preview-back"
                  copy={copy.card}
                />
              </div>
              <div
                ref={padRef}
                onPointerDown={(e) => {
                  e.currentTarget.setPointerCapture(e.pointerId);
                  const at = point(e);
                  if (!at) return;
                  drawing.current = true;
                  addStroke(`M ${at}`);
                }}
                onPointerMove={(e) => {
                  if (!drawing.current) return;
                  const at = point(e);
                  if (at) addStroke(`L ${at}`);
                }}
                onPointerUp={() => {
                  drawing.current = false;
                }}
                style={PAD_BOX}
                className="hover:bg-seal/[.03] absolute cursor-crosshair touch-none transition-colors duration-150"
              >
                {!signature && (
                  <span
                    className="text-taupe-deep pointer-events-none absolute font-mono text-[10px] tracking-[.12em] uppercase"
                    style={{ left: "4%", top: "70%" }}
                  >
                    {copy.signaturePrompt}
                  </span>
                )}
              </div>
            </div>

            <div className="flex items-center justify-between gap-4">
              <span className="text-taupe-deep font-mono text-[10px] leading-[1.6] tracking-[.06em]">
                {signature ? copy.signatureHint : copy.signReminder}
                {/* The pad is drawn on, so it is pointer-only — say so rather than focus onto it. */}
                <span className="sr-only"> {copy.signatureOptional}</span>
              </span>
              {signature && (
                <button
                  type="button"
                  onClick={() => setSignature("")}
                  className="text-seal font-mono text-[10px] tracking-[.12em] uppercase"
                >
                  {copy.clear}
                </button>
              )}
            </div>

            <div className="flex flex-col items-start gap-2 pt-1">
              <BracketLink
                label={sending ? copy.posting : copy.post}
                labelMark={sending ? copy.postingMark : copy.postMark}
                onClick={post}
                shift={5}
                cursorLabel={copy.cursor.send}
              />
              {missingCity && (
                <span
                  role="alert"
                  className="text-seal max-w-[42ch] font-mono text-[10px] leading-[1.6] tracking-[.06em]"
                >
                  {copy.cityRequired}
                </span>
              )}
              {failure && (
                <span
                  role="alert"
                  className="text-seal max-w-[42ch] font-mono text-[10px] leading-[1.6] tracking-[.06em]"
                >
                  {failure === "limited" ? copy.postLimited : copy.postFailed}
                </span>
              )}
              <span className="text-taupe-deep max-w-[42ch] font-mono text-[10px] leading-[1.6] tracking-[.06em]">
                {copy.reviewNote}
              </span>
            </div>
          </div>

          <div className="flex w-full flex-col gap-7 lg:max-w-[380px]">
            <label className="flex flex-col gap-1">
              <Label required={copy.required}>{copy.city}</Label>
              <input
                ref={cityRef}
                value={city}
                maxLength={MAX_CITY}
                required
                aria-invalid={missingCity}
                onChange={(e) => {
                  setCity(e.target.value);
                  if (missingCity) setMissingCity(false);
                }}
                data-cursor-label={copy.cursor.city}
                placeholder={copy.cityPlaceholder}
                className={FIELD}
              />
              <Divider />
            </label>

            <div className="flex flex-col gap-1">
              <Label htmlFor="postcard-name">{copy.name}</Label>
              <div className="flex items-center gap-3">
                <input
                  id="postcard-name"
                  value={name}
                  maxLength={MAX_NAME}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={copy.namePlaceholder}
                  className={FIELD}
                />
                <button
                  type="button"
                  onClick={() => setName(generateName())}
                  title={copy.reroll}
                  className="text-seal hover:text-ink flex shrink-0 items-center p-1.5 transition-colors duration-150"
                >
                  <span className="sr-only">{copy.reroll}</span>
                  <RerollIcon />
                </button>
              </div>
              <Divider />
            </div>

            <div className="flex flex-col gap-1">
              <span className="flex items-baseline justify-between gap-3">
                <Label htmlFor="postcard-message">{copy.message}</Label>
                <span
                  aria-hidden="true"
                  className={cn(
                    "font-mono text-[10px] tracking-[.08em] tabular-nums",
                    MAX_MESSAGE - message.length <= 15
                      ? "text-seal"
                      : "text-taupe-deep",
                  )}
                >
                  {message.length}/{MAX_MESSAGE}
                </span>
              </span>
              <textarea
                id="postcard-message"
                value={message}
                maxLength={MAX_MESSAGE}
                rows={2}
                onChange={(e) => setMessage(e.target.value)}
                className={cn(FIELD, "resize-none")}
              />
              {/* Silent until the limit is close, so it does not speak on every keystroke. */}
              <span aria-live="polite" className="sr-only">
                {MAX_MESSAGE - message.length <= 15
                  ? copy.charactersLeft.replace(
                      "{n}",
                      String(MAX_MESSAGE - message.length),
                    )
                  : ""}
              </span>
              <Divider />
            </div>

            <div className="flex flex-col gap-2.5">
              <Label>{copy.paper}</Label>
              <div role="group" aria-label={copy.paper} className="flex gap-4">
                {PAPER_IDS.map((option) => (
                  <button
                    key={option}
                    type="button"
                    aria-pressed={paper === option}
                    onClick={() => setPaper(option)}
                    data-cursor-label={copy.cursor.paper}
                    className="flex flex-col items-center gap-1.5"
                  >
                    <span
                      className="size-9"
                      style={{
                        outline:
                          paper === option
                            ? "1.5px solid var(--color-seal)"
                            : "none",
                        outlineOffset: 3,
                      }}
                    >
                      <PaperSwatch paper={option} />
                    </span>
                    <span
                      className="font-mono text-[9px] tracking-[.1em] uppercase"
                      style={{
                        color:
                          paper === option
                            ? "var(--color-ink)"
                            : "var(--color-taupe-deep)",
                      }}
                    >
                      {copy.papers[option]}
                    </span>
                  </button>
                ))}
              </div>
              <Divider />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
