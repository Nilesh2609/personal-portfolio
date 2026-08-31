"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { BrushRule } from "@/components/ink/brush-rule";
import { Seal } from "@/components/ink/seal";
import { CHAT_REPLY_MS } from "@/lib/constants";

type Message = { role: "bot" | "you"; text: string };

export type ChatCopy = {
  greeting: string;
  promptsLabel: string;
  prompts: string[];
  you: string;
  bot: string;
  placeholder: string;
  send: string;
  thinking: string;
  fallback: string;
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
          rx="4"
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

export function ChatPanel({ copy }: { copy: ChatCopy }) {
  const [messages, setMessages] = useState<Message[]>([
    { role: "bot", text: copy.greeting },
  ]);
  const [draft, setDraft] = useState("");
  const [thinking, setThinking] = useState(false);
  const [focused, setFocused] = useState(false);
  const [hot, setHot] = useState(-1);
  const logRef = useRef<HTMLDivElement>(null);

  const started = messages.length > 1;
  const ready = draft.trim().length > 0 && !thinking;

  useEffect(() => {
    const el = logRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages, thinking]);

  function ask(text: string) {
    const question = text.trim();
    if (!question || thinking) return;
    setMessages((prev) => [...prev, { role: "you", text: question }]);
    setDraft("");
    setThinking(true);
    setTimeout(() => {
      setMessages((prev) => [...prev, { role: "bot", text: copy.fallback }]);
      setThinking(false);
    }, CHAT_REPLY_MS);
  }

  return (
    <div className="bg-ink flex h-[460px] w-full flex-col rounded-[14px] md:h-[560px] shadow-[inset_0_0_0_1px_rgba(246,241,232,.14)]">
      <div
        ref={logRef}
        aria-live="polite"
        className="flex min-h-0 flex-1 flex-col overflow-y-auto px-5 pt-6 pb-2 md:px-8 md:pt-8"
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
                <span className="text-taupe flex items-center gap-1.5 font-mono text-[10px] tracking-[.14em] uppercase">
                  {!mine && (
                    <Seal
                      size={9}
                      rotate={-7}
                      color="var(--color-terracotta)"
                    />
                  )}
                  {mine ? copy.you : copy.bot}
                </span>
                <p
                  className={cn(
                    "m-0 text-[15px] leading-[1.6] text-pretty",
                    mine
                      ? "bg-paper text-ink rounded-[10px] px-4 py-2.5"
                      : "text-paper",
                  )}
                >
                  {message.text}
                </p>
              </div>
            );
          })}

          {thinking && (
            <div className="flex flex-col gap-1.5">
              <span className="text-taupe flex items-center gap-1.5 font-mono text-[10px] tracking-[.14em] uppercase">
                <Seal size={9} rotate={-7} color="var(--color-terracotta)" />
                {copy.bot}
              </span>
              <span
                role="status"
                aria-label={copy.thinking}
                className="flex items-center gap-1.5 py-1.5"
              >
                {[0, 1, 2].map((i) => (
                  <span
                    key={i}
                    className="bg-taupe size-[5px] rounded-full"
                    style={{
                      animation: `chat-dot 1.1s ease-in-out ${i * 0.16}s infinite`,
                    }}
                  />
                ))}
              </span>
            </div>
          )}
        </div>
      </div>

      {!started && (
        <div className="flex flex-col gap-2.5 px-5 pt-3 md:px-8">
          <span className="text-taupe font-mono text-[10px] tracking-[.14em] uppercase">
            {copy.promptsLabel}
          </span>
          <div className="flex flex-col items-start gap-2">
            {copy.prompts.map((prompt, i) => (
              <button
                key={prompt}
                type="button"
                onClick={() => ask(prompt)}
                onMouseEnter={() => setHot(i)}
                onMouseLeave={() => setHot((v) => (v === i ? -1 : v))}
                className="focus-visible:outline-paper rounded-[10px] px-3.5 py-2 text-left text-[15px] leading-[1.35] transition-transform"
                style={{
                  transform: hot === i ? "translateX(3px)" : "none",
                  color:
                    hot === i ? "var(--color-paper)" : "var(--color-taupe)",
                  boxShadow:
                    hot === i
                      ? "inset 0 0 0 1px rgba(246,241,232,.55)"
                      : "inset 0 0 0 1px rgba(246,241,232,.22)",
                }}
              >
                {prompt}
              </button>
            ))}
          </div>
        </div>
      )}

      <form
        onSubmit={(e) => {
          e.preventDefault();
          ask(draft);
        }}
        className="flex items-end gap-3 px-5 pt-4 pb-5 md:px-8 md:pb-6"
      >
        <div className="flex flex-1 flex-col gap-1.5">
          <input
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            placeholder={copy.placeholder}
            aria-label={copy.placeholder}
            className="text-paper placeholder:text-taupe w-full bg-transparent py-1 text-[15px] leading-[1.4] outline-none"
          />
          <span
            className="leading-none transition-colors"
            style={{
              color: focused ? "var(--color-paper)" : "var(--color-taupe)",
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
  );
}
