import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import { SiteShell } from "@/components/site-shell";
import { PageTitle } from "@/components/page-title";
import { PostcardComposer } from "@/components/postcard/composer";
import type { PostcardData } from "@/components/postcard/postcard";
import { listApproved } from "@/lib/postcard-store";
import { stampDate } from "@/lib/postcards";
import { getDictionary, getLocale } from "../dictionaries";

/** The wall reflects moderation decisions, so it is never served stale. */
export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const [dict, locale] = await Promise.all([getDictionary(), getLocale()]);
  return pageMetadata({
    locale,
    path: "/postcards",
    title: dict.postcards.title.text,
    description: dict.postcards.intro,
  });
}

export default async function Page() {
  const dict = await getDictionary();
  const today = stampDate();
  const stored = await listApproved();

  /** Newest first, so the oldest card carries serial one. */
  const approved: PostcardData[] = stored.map((card, i) => ({
    message: card.message,
    signature: card.signature,
    name: card.name,
    city: card.city,
    paper: card.paper,
    serial: stored.length - i,
    date: stampDate(new Date(card.createdAt)),
    status: "approved",
  }));

  return (
    <SiteShell currentIndex={3} contentClassName="gap-14">
      <PostcardComposer
        copy={dict.postcardComposer}
        today={today}
        approved={approved}
        intro={
          <>
            <PageTitle title={dict.postcards.title} />
            <p className="text-ink-soft m-0 max-w-[52ch] text-base leading-[1.7] text-pretty">
              {dict.postcards.intro}
            </p>
          </>
        }
      />
    </SiteShell>
  );
}
