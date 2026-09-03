import type { Metadata } from "next";
import { SiteShell } from "@/components/site-shell";
import { ChatPanel } from "@/components/chat-panel";
import { BrushHeading } from "@/components/ink/brush-heading";
import { SealStamp } from "@/components/ink/seal-stamp";
import { LanguageSwitch } from "@/components/language-switch";
import { getDictionary, getLocale } from "../dictionaries";

export async function generateMetadata(): Promise<Metadata> {
  const dict = await getDictionary();
  return {
    title: `${dict.chat.label} — Nilesh Suvarna`,
    description: dict.chat.intro,
  };
}

export default async function Chat() {
  const [dict, locale] = await Promise.all([getDictionary(), getLocale()]);
  const c = dict.chat;

  return (
    <SiteShell currentIndex={5} contentClassName="gap-[30px] pt-[22px]">
      <div className="hidden justify-end md:flex">
        <LanguageSwitch />
      </div>

      <h1 className="font-serif m-0 max-w-[22ch] self-center text-center md:max-w-none text-[calc(44px*var(--hl-scale))] leading-[1.1] font-light tracking-[-.015em] text-pretty [--hl-scale:.68] md:[--hl-scale:1]">
        {c.headlineBefore}
        <span className="whitespace-nowrap">
          <BrushHeading
            text={c.headlineBrush.text}
            width={`calc(${c.headlineBrush.width}px * var(--hl-scale, 1))`}
            viewBoxWidth={c.headlineBrush.viewBoxWidth}
            viewBoxY={12}
            viewBoxHeight={40}
            className="inline-block h-[1em] -rotate-[4deg] overflow-visible leading-none"
          />
          {c.headlineAfter}
        </span>
      </h1>

      <span className="-mt-3 self-center">
        <SealStamp label={c.updated} />
      </span>

      <div className="mx-auto flex w-full max-w-[760px] flex-col gap-3">
        <ChatPanel copy={c} locale={locale} />
        <span className="text-taupe-text text-center font-mono text-[11px] tracking-[.08em]">
          {c.disclaimer}
        </span>
      </div>
    </SiteShell>
  );
}
