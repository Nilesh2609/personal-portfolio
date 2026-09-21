import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import { SiteShell } from "@/components/site-shell";
import { ChatPanel } from "@/components/chat-panel";
import { BrushHeading } from "@/components/ink/brush-heading";
import { SealStamp } from "@/components/ink/seal-stamp";
import { PageTitle } from "@/components/page-title";
import { knowledgeUpdatedAt } from "@/lib/knowledge";
import { formatDate } from "@/lib/i18n";
import { DATE_TOKEN } from "@/lib/constants";
import { getDictionary, getLocale } from "../dictionaries";

export async function generateMetadata(): Promise<Metadata> {
  const [dict, locale] = await Promise.all([getDictionary(), getLocale()]);
  return pageMetadata({
    locale,
    path: "/chat",
    title: dict.chat.label,
    description: dict.chat.intro,
  });
}

export default async function Chat() {
  const [dict, locale, updatedAt] = await Promise.all([
    getDictionary(),
    getLocale(),
    knowledgeUpdatedAt(),
  ]);
  const c = dict.chat;
  const updated = c.updated.replace(DATE_TOKEN, formatDate(locale, updatedAt));

  return (
    <SiteShell currentIndex={5} contentClassName="gap-[30px]">
      <PageTitle title={c.title} />

      <p className="font-serif m-0 max-w-[22ch] self-center text-center md:max-w-none text-[calc(44px*var(--hl-scale))] leading-[1.1] font-light tracking-[-.015em] text-pretty [--hl-scale:.68] md:[--hl-scale:1]">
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
      </p>

      <span className="-mt-3 self-center">
        <SealStamp label={updated} />
      </span>

      <div className="mx-auto flex w-full max-w-[760px] flex-col gap-3">
        <ChatPanel copy={c} locale={locale} />
      </div>
    </SiteShell>
  );
}
