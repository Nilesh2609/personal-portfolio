import type { Metadata } from "next";
import { SiteShell } from "@/components/site-shell";
import { BrushHeading } from "@/components/ink/brush-heading";
import { LanguageSwitch } from "@/components/language-switch";
import { getDictionary } from "../dictionaries";

export async function generateMetadata(): Promise<Metadata> {
  const dict = await getDictionary();
  return {
    title: `${dict.chat.label} — Nilesh Suvarna`,
    description: dict.chat.intro,
  };
}

export default async function Chat() {
  const dict = await getDictionary();
  const c = dict.chat;

  return (
    <SiteShell currentIndex={5} contentClassName="gap-[30px] pt-[22px]">
      <div className="hidden justify-end md:flex">
        <LanguageSwitch />
      </div>

      <h1 className="font-serif m-0 max-w-[22ch] self-center text-center text-[calc(44px*var(--hl-scale))] leading-[1.1] font-light tracking-[-.015em] text-pretty [--hl-scale:.68] md:[--hl-scale:1]">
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

      <div className="mx-auto flex w-full max-w-[760px] flex-col gap-3">
        <div
          className="bg-slot flex aspect-4/3 flex-col items-center justify-center gap-2.5 rounded-[14px] shadow-[inset_0_0_0_1px_rgba(246,241,232,.55)]"
          style={{
            backgroundImage:
              "repeating-linear-gradient(135deg, rgba(28,25,23,.055) 0 1px, transparent 1px 10px)",
          }}
        >
          <span className="text-taupe-text font-mono text-[11px] tracking-[.16em] uppercase">
            {c.interfaceLabel}
          </span>
          <span className="text-taupe-text text-sm">{c.placeholder}</span>
        </div>
        <span className="text-taupe-text text-center font-mono text-[11px] tracking-[.08em]">
          {c.disclaimer}
        </span>
      </div>
    </SiteShell>
  );
}
