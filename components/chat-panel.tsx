"use client";

import { useEffect, useRef, useState } from "react";
import { ThinkingOrb } from "thinking-orbs";
import { cn } from "@/lib/utils";
import { BrushRule } from "@/components/ink/brush-rule";
import { Seal } from "@/components/ink/seal";
import { TornEdge } from "@/components/ink/torn-edge";
import { BracketLink } from "@/components/ink/bracket-link";
import { CHAT_ORB, INK_EDGE_OPACITY, PAPER_SHADOW } from "@/lib/constants";
import type { BrushText, Locale } from "@/lib/i18n";

type Message = { role: "bot" | "you"; text: string };

export type ChatCopy = {
  promptsLabel: string;
  prompts: string[];
  you: string;
  bot: string;
  placeholder: string;
  send: string;
  thinking: string;
  fallback: string;
  disclaimer: string;
  exportChat: string;
  exportChatMark: BrushText;
  exportHeading: string;
};

function SendMark({ active }: { active: boolean }) {
  return (
    <svg
      viewBox="0 0 44 44"
      aria-hidden="true"
      style={{
        display: "block",
        width: 38,
        height: 38,
        transform: "rotate(-2deg)",
        transition: "opacity 200ms",
        opacity: active ? 1 : 0.35,
      }}
    >
      <g filter="url(#frayFine)">
        <rect
          x="2"
          y="2"
          width="40"
          height="40"
          rx="2"
          fill={active ? "var(--color-terracotta)" : "var(--color-taupe)"}
        />
      </g>
      <g fill="var(--color-paper)">
        <path d="M33 12 L9.5 22.5 L20 25.5 Z" />
        <path d="M33 12 L20 25.5 L24.5 33 Z" opacity=".7" />
      </g>
    </svg>
  );
}

export function ChatPanel({
  copy,
  locale,
}: {
  copy: ChatCopy;
  locale: Locale;
}) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [draft, setDraft] = useState("");
  const [thinking, setThinking] = useState(false);
  const [focused, setFocused] = useState(false);
  const [hot, setHot] = useState(-1);
  const logRef = useRef<HTMLDivElement>(null);

  const started = messages.length > 0;
  const ready = draft.trim().length > 0 && !thinking;

  useEffect(() => {
    const el = logRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages, thinking]);

  async function ask(text: string) {
    const question = text.trim();
    if (!question || thinking) return;

    const history = [
      ...messages.map((message) => ({
        role:
          message.role === "you" ? ("user" as const) : ("assistant" as const),
        content: message.text,
      })),
      { role: "user" as const, content: question },
    ];

    setMessages((prev) => [...prev, { role: "you", text: question }]);
    setDraft("");
    setThinking(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ messages: history, locale }),
      });
      if (!response.ok) throw new Error(String(response.status));
      const { reply } = (await response.json()) as { reply: string };
      setMessages((prev) => [...prev, { role: "bot", text: reply }]);
    } catch {
      setMessages((prev) => [...prev, { role: "bot", text: copy.fallback }]);
    } finally {
      setThinking(false);
    }
  }

  function download() {
    const stamp = new Date().toISOString().slice(0, 10);
    const body = messages
      .map(
        (message) =>
          `${message.role === "you" ? copy.you : copy.bot}\n${message.text}`,
      )
      .join("\n\n");
    const file = `${copy.exportHeading} — ${stamp}\n\n${body}\n`;
    const url = URL.createObjectURL(
      new Blob([file], { type: "text/plain;charset=utf-8" }),
    );
    const link = document.createElement("a");
    link.href = url;
    link.download = `nilesh-chat-${stamp}.txt`;
    link.click();
    URL.revokeObjectURL(url);
  }

  return (
    <>
      <div
        className="relative flex h-[460px] w-full flex-col md:h-[560px]"
        style={{ filter: PAPER_SHADOW }}
      >
        <TornEdge fill="var(--color-ink)" brush tip />
        <div
          ref={logRef}
          aria-live="polite"
          /* Black paper: seal red only reaches 2.6:1 here, so the thumb is terracotta. */
          className="relative flex min-h-0 flex-1 flex-col overflow-y-auto px-6 pt-7 pb-2 [scrollbar-color:var(--color-on-ink-mark)_var(--color-ink)] md:px-9 md:pt-9"
        >
          <div className="mt-auto flex flex-col gap-5">
            {messages.map((message, i) => {
              const mine = message.role === "you";
              return (
                <div
                  key={i}
                  className={cn(
                    "flex max-w-[86%] flex-col gap-1.5",
                    mine && "items-end self-end",
                  )}
                >
                  <span className="text-on-ink-muted flex items-center gap-1.5 font-mono text-[10px] tracking-[.14em] uppercase">
                    {!mine && (
                      <Seal
                        size={9}
                        rotate={-7}
                        color="var(--color-on-ink-mark)"
                      />
                    )}
                    {mine ? copy.you : copy.bot}
                  </span>
                  {mine ? (
                    <span className="relative block px-4 py-2.5">
                      <TornEdge
                        fill="var(--color-paper)"
                        filter="sheetEdgeSmall"
                        brush
                        brushWidth={2.4}
                      />
                      <span className="text-ink relative block text-[15px] leading-[1.6] text-pretty">
                        {message.text}
                      </span>
                    </span>
                  ) : (
                    <p className="text-on-ink m-0 text-[15px] leading-[1.6] text-pretty">
                      {message.text}
                    </p>
                  )}
                </div>
              );
            })}

            {thinking && (
              <div className="flex flex-col gap-1.5">
                <span className="text-on-ink-muted flex items-center gap-1.5 font-mono text-[10px] tracking-[.14em] uppercase">
                  <Seal size={9} rotate={-7} color="var(--color-on-ink-mark)" />
                  {copy.bot}
                </span>
                <span className="flex items-center py-1.5">
                  <ThinkingOrb
                    state={CHAT_ORB.state}
                    size={CHAT_ORB.size}
                    /* The log is printed on black paper, so the dots are the light ink. */
                    theme="dark"
                    aria-label={copy.thinking}
                    className="opacity-80"
                  />
                </span>
              </div>
            )}
          </div>
        </div>

        {!started && (
          <div className="relative flex flex-col gap-2.5 px-6 pt-3 md:px-9">
            <span className="text-on-ink-muted font-mono text-[10px] tracking-[.14em] uppercase">
              {copy.promptsLabel}
            </span>
            <div className="flex flex-col items-start gap-2">
              {copy.prompts.map((prompt, i) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => void ask(prompt)}
                  onMouseEnter={() => setHot(i)}
                  onMouseLeave={() => setHot((v) => (v === i ? -1 : v))}
                  className="focus-visible:outline-paper relative px-4 py-2 text-left text-[15px] leading-[1.35] transition-transform"
                  style={{
                    transform: hot === i ? "translateX(3px)" : "none",
                    color:
                      hot === i
                        ? "var(--color-on-ink)"
                        : "var(--color-on-ink-soft)",
                  }}
                >
                  <TornEdge
                    stroke="var(--color-on-ink)"
                    strokeOpacity={
                      hot === i ? INK_EDGE_OPACITY.hot : INK_EDGE_OPACITY.rest
                    }
                    filter="sheetEdgeSmall"
                  />
                  <span className="relative">{prompt}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        <form
          onSubmit={(e) => {
            e.preventDefault();
            void ask(draft);
          }}
          className="relative flex items-end gap-3 px-6 pt-4 pb-6 md:px-9 md:pb-7"
        >
          <div className="flex flex-1 flex-col gap-1.5">
            <input
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              onFocus={() => setFocused(true)}
              onBlur={() => setFocused(false)}
              placeholder={copy.placeholder}
              aria-label={copy.placeholder}
              className="text-on-ink placeholder:text-on-ink-muted focus-visible:outline-paper w-full bg-transparent py-1 text-[15px] leading-[1.4]"
            />
            <span
              className="leading-none transition-colors"
              style={{
                color: focused
                  ? "var(--color-on-ink)"
                  : "var(--color-on-ink-muted)",
              }}
            >
              <BrushRule weight="medium" />
            </span>
          </div>
          <button
            type="submit"
            aria-label={copy.send}
            disabled={!ready}
            className="focus-visible:outline-paper mb-1.5 flex-none rounded-[6px]"
          >
            <SendMark active={ready} />
          </button>
        </form>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
        <span className="text-taupe-text font-mono text-[11px] tracking-[.08em]">
          {copy.disclaimer}
        </span>
        <BracketLink
          label={copy.exportChat}
          labelMark={copy.exportChatMark}
          markScale={0.85}
          onClick={download}
          disabled={!started}
          shift={4}
        />
      </div>
    </>
  );
}
