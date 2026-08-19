# Portfolio Visitor Gallery Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add a Supabase-backed Visitor Gallery to the portfolio — a form where visitors leave a short message (name optional, mood optional), spam-protected with a honeypot and cookie-based rate limit, held for manual approval via the Supabase table editor, and displayed as ASCII-bordered cards in a scrolling wall on the Home page.

**Architecture:** One Supabase table (`gallery_messages`) with Row Level Security restricting public reads to `approved = true` and public inserts to unapproved, non-honeypot rows. A Next.js Server Action handles submission (validation, honeypot check, cookie-based rate limit, insert). A Server Component fetches approved messages with a short revalidation window and renders them.

**Tech Stack:** Supabase (Postgres + RLS), `@supabase/supabase-js`, Next.js Server Actions, shadcn/ui form primitives.

**Prerequisite:** `docs/superpowers/plans/2026-08-19-portfolio-foundation.md` must be complete — this plan adds a section to the existing `app/page.tsx` and reuses `ScrollReveal`, `lib/constants.ts`, and the established design tokens.

---

## File Structure

```
supabase/
  schema.sql                    # table + RLS policies, run once in Supabase SQL editor
lib/
  supabase/
    server.ts                   # server-side Supabase client (anon key)
  constants.ts                  # (modified) add gallery-specific constants
app/
  actions/
    gallery.ts                  # 'use server' submitMessage action
components/
  gallery/
    gallery-form.tsx            # client form component
    gallery-card.tsx            # ASCII-bordered message card
    gallery-wall.tsx            # server component, fetches + renders approved messages
.env.local.example               # documents required env vars
```

---

### Task 1: Supabase project + schema

**Files:**
- Create: `supabase/schema.sql`
- Create: `.env.local.example`
- Modify: `.gitignore` (verify `.env.local` is excluded — it is by default in `create-next-app`)

- [ ] **Step 1: Create the Supabase project**

This requires the Supabase dashboard (interactive signup/login) — do this yourself at https://supabase.com/dashboard: create a new project (free tier), and note the **Project URL** and **anon public key** from Settings → API.

- [ ] **Step 2: Write the schema**

```sql
create extension if not exists "pgcrypto";

create table gallery_messages (
  id uuid primary key default gen_random_uuid(),
  name text,
  message text not null check (char_length(message) <= 280 and char_length(message) > 0),
  mood text,
  created_at timestamptz not null default now(),
  approved boolean not null default false,
  honeypot_flag boolean not null default false
);

alter table gallery_messages enable row level security;

create policy "public can read approved messages"
  on gallery_messages for select
  to anon
  using (approved = true);

create policy "public can insert unapproved messages"
  on gallery_messages for insert
  to anon
  with check (approved = false and honeypot_flag = false);
```

- [ ] **Step 3: Run the schema**

Paste the contents of `supabase/schema.sql` into the Supabase dashboard's SQL editor and run it.
Expected: `gallery_messages` table appears in the Table Editor with RLS enabled (shown as a shield icon).

- [ ] **Step 4: Create the env var template**

```bash
NEXT_PUBLIC_SUPABASE_URL=your-project-url-here
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
```

Save this as `.env.local.example`. Then create your real `.env.local` (gitignored) with the actual values from Step 1, and add the same two variables in Vercel: Project Settings → Environment Variables.

- [ ] **Step 5: Commit**

```bash
git add supabase/schema.sql .env.local.example
git commit -m "feat: add Supabase schema for visitor gallery"
```

---

### Task 2: Supabase client + gallery constants

**Files:**
- Create: `lib/supabase/server.ts`
- Modify: `lib/constants.ts`

- [ ] **Step 1: Install the Supabase client library**

```bash
npm install @supabase/supabase-js
```

- [ ] **Step 2: Write the server client**

```typescript
import { createClient } from "@supabase/supabase-js";

export function getSupabaseServerClient() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );
}
```

- [ ] **Step 3: Add gallery constants**

Append to `lib/constants.ts`:

```typescript
export const GALLERY_MESSAGE_MAX_LENGTH = 280;
export const GALLERY_RATE_LIMIT_COOKIE = "gallery_last_submit";
export const GALLERY_RATE_LIMIT_WINDOW_MS = 2 * 60 * 1000;
export const GALLERY_MOODS = ["👋", "✨", "🔥", "🌱", "☕"] as const;
```

- [ ] **Step 4: Verify it compiles**

Run: `npx tsc --noEmit`
Expected: No errors.

- [ ] **Step 5: Commit**

```bash
git add -A
git commit -m "feat: add Supabase server client and gallery constants"
```

---

### Task 3: Server Action for message submission

**Files:**
- Create: `app/actions/gallery.ts`

- [ ] **Step 1: Write the server action**

```typescript
"use server";

import { cookies } from "next/headers";
import { getSupabaseServerClient } from "@/lib/supabase/server";
import {
  GALLERY_MESSAGE_MAX_LENGTH,
  GALLERY_RATE_LIMIT_COOKIE,
  GALLERY_RATE_LIMIT_WINDOW_MS,
} from "@/lib/constants";

export type SubmitMessageResult =
  | { status: "success" }
  | { status: "error"; message: string };

export async function submitMessage(
  formData: FormData
): Promise<SubmitMessageResult> {
  const honeypot = String(formData.get("website") ?? "");
  if (honeypot.trim().length > 0) {
    return { status: "success" };
  }

  const cookieStore = await cookies();
  const lastSubmit = cookieStore.get(GALLERY_RATE_LIMIT_COOKIE)?.value;
  if (lastSubmit) {
    const elapsed = Date.now() - Number(lastSubmit);
    if (elapsed < GALLERY_RATE_LIMIT_WINDOW_MS) {
      return {
        status: "error",
        message: "You're posting a little fast — try again in a minute.",
      };
    }
  }

  const name = String(formData.get("name") ?? "").trim().slice(0, 60);
  const message = String(formData.get("message") ?? "").trim();
  const mood = String(formData.get("mood") ?? "").trim().slice(0, 8);

  if (message.length === 0) {
    return { status: "error", message: "Message can't be empty." };
  }
  if (message.length > GALLERY_MESSAGE_MAX_LENGTH) {
    return {
      status: "error",
      message: `Keep it under ${GALLERY_MESSAGE_MAX_LENGTH} characters.`,
    };
  }

  const supabase = getSupabaseServerClient();
  const { error } = await supabase.from("gallery_messages").insert({
    name: name.length > 0 ? name : null,
    message,
    mood: mood.length > 0 ? mood : null,
    approved: false,
    honeypot_flag: false,
  });

  if (error) {
    return {
      status: "error",
      message: "Something went wrong — try again in a bit.",
    };
  }

  cookieStore.set(GALLERY_RATE_LIMIT_COOKIE, String(Date.now()), {
    maxAge: GALLERY_RATE_LIMIT_WINDOW_MS / 1000,
    httpOnly: true,
    sameSite: "lax",
  });

  return { status: "success" };
}
```

- [ ] **Step 2: Verify it compiles**

Run: `npx tsc --noEmit`
Expected: No errors.

- [ ] **Step 3: Commit**

```bash
git add -A
git commit -m "feat: add gallery message submission server action"
```

---

### Task 4: GalleryForm component

**Files:**
- Create: `components/gallery/gallery-form.tsx`

- [ ] **Step 1: Add the shadcn primitives it needs**

```bash
npx shadcn@latest add input textarea
```

- [ ] **Step 2: Write the form**

```typescript
"use client";

import { useRef, useState, useTransition } from "react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { submitMessage } from "@/app/actions/gallery";
import { GALLERY_MESSAGE_MAX_LENGTH, GALLERY_MOODS } from "@/lib/constants";

export function GalleryForm({ onPosted }: { onPosted?: () => void }) {
  const formRef = useRef<HTMLFormElement>(null);
  const [isPending, startTransition] = useTransition();
  const [feedback, setFeedback] = useState<string | null>(null);
  const [selectedMood, setSelectedMood] = useState<string>("");

  function handleSubmit(formData: FormData) {
    formData.set("mood", selectedMood);
    startTransition(async () => {
      const result = await submitMessage(formData);
      if (result.status === "success") {
        setFeedback("Thanks — your note is in the queue for approval.");
        formRef.current?.reset();
        setSelectedMood("");
        onPosted?.();
      } else {
        setFeedback(result.message);
      }
    });
  }

  return (
    <form ref={formRef} action={handleSubmit} className="flex flex-col gap-4">
      <div
        aria-hidden="true"
        className="absolute -left-[9999px]"
      >
        <label htmlFor="website">Website</label>
        <input
          type="text"
          id="website"
          name="website"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <Input name="name" placeholder="name (optional)" maxLength={60} />
      <Textarea
        name="message"
        placeholder="leave a note..."
        maxLength={GALLERY_MESSAGE_MAX_LENGTH}
        required
        rows={3}
      />
      <div className="flex gap-2">
        {GALLERY_MOODS.map((mood) => (
          <Button
            key={mood}
            type="button"
            variant="outline"
            size="icon"
            onClick={() => setSelectedMood(mood === selectedMood ? "" : mood)}
            aria-pressed={mood === selectedMood}
            className={`text-xl h-auto py-1 ${
              mood === selectedMood ? "border-warm-accent" : "border-transparent"
            }`}
          >
            {mood}
          </Button>
        ))}
      </div>
      <Button
        type="submit"
        variant="outline"
        disabled={isPending}
        className="font-terminal text-sm w-fit border-warm-ink/30 hover:border-warm-accent"
      >
        {isPending ? "posting..." : "sign the wall"}
      </Button>
      {feedback && (
        <p role="status" className="font-terminal text-sm opacity-70">
          {feedback}
        </p>
      )}
    </form>
  );
}
```

- [ ] **Step 3: Verify it compiles**

Run: `npx tsc --noEmit`
Expected: No errors.

- [ ] **Step 4: Commit**

```bash
git add -A
git commit -m "feat: add visitor gallery submission form"
```

---

### Task 5: GalleryCard + GalleryWall

**Files:**
- Create: `components/gallery/gallery-card.tsx`
- Create: `components/gallery/gallery-wall.tsx`

- [ ] **Step 1: Write the ASCII-bordered card**

```typescript
import type { GalleryMessage } from "@/components/gallery/gallery-wall";

export function GalleryCard({ entry }: { entry: GalleryMessage }) {
  return (
    <div className="font-terminal text-sm border border-dashed border-warm-ink/30 rounded p-4 bg-warm-bg">
      <p className="opacity-90 mb-2">
        {entry.mood ? `${entry.mood} ` : ""}
        {entry.message}
      </p>
      <p className="opacity-50 text-xs">— {entry.name ?? "anonymous"}</p>
    </div>
  );
}
```

- [ ] **Step 2: Write the wall (Server Component)**

```typescript
import { getSupabaseServerClient } from "@/lib/supabase/server";
import { GalleryCard } from "@/components/gallery/gallery-card";

export interface GalleryMessage {
  id: string;
  name: string | null;
  message: string;
  mood: string | null;
  created_at: string;
}

export const revalidate = 60;

export async function GalleryWall() {
  const supabase = getSupabaseServerClient();
  const { data, error } = await supabase
    .from("gallery_messages")
    .select("id, name, message, mood, created_at")
    .eq("approved", true)
    .order("created_at", { ascending: false })
    .limit(50);

  if (error || !data || data.length === 0) {
    return (
      <p className="font-terminal text-sm opacity-50">
        no notes yet — be the first.
      </p>
    );
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
      {data.map((entry) => (
        <GalleryCard key={entry.id} entry={entry} />
      ))}
    </div>
  );
}
```

- [ ] **Step 3: Verify it compiles**

Run: `npx tsc --noEmit`
Expected: No errors.

- [ ] **Step 4: Commit**

```bash
git add -A
git commit -m "feat: add visitor gallery wall display"
```

---

### Task 6: Wire the Gallery section into Home

**Files:**
- Modify: `app/page.tsx`

- [ ] **Step 1: Add the gallery section**

```typescript
import { Hero } from "@/components/hero";
import { ProjectTeaserCard } from "@/components/project-teaser-card";
import { AboutSection } from "@/components/about-section";
import { GalleryForm } from "@/components/gallery/gallery-form";
import { GalleryWall } from "@/components/gallery/gallery-wall";
import { ScrollReveal } from "@/components/scroll-reveal";
import { caseStudies } from "@/lib/case-studies";

export default function Home() {
  return (
    <main>
      <Hero />
      <section id="work" className="px-6 md:px-12 max-w-4xl mx-auto py-16">
        <h2 className="font-terminal text-sm uppercase tracking-wide opacity-60 mb-8">
          selected work
        </h2>
        <div className="grid gap-6 md:grid-cols-2">
          {caseStudies.map((cs, i) => (
            <ProjectTeaserCard key={cs.slug} caseStudy={cs} delay={i * 0.05} />
          ))}
        </div>
      </section>
      <AboutSection />
      <section id="gallery" className="px-6 md:px-12 max-w-4xl mx-auto py-16">
        <ScrollReveal>
          <h2 className="font-terminal text-sm uppercase tracking-wide opacity-60 mb-8">
            visitor gallery
          </h2>
        </ScrollReveal>
        <ScrollReveal delay={0.1}>
          <div className="mb-10">
            <GalleryForm />
          </div>
        </ScrollReveal>
        <GalleryWall />
      </section>
    </main>
  );
}
```

- [ ] **Step 2: Verify end-to-end in browser**

Run: `npm run dev`, visit `http://localhost:3000#gallery`, submit a test message.
Expected: form shows "posting..." then "Thanks — your note is in the queue for approval." The message does **not** appear in the wall yet (unapproved). In the Supabase Table Editor, confirm the row exists with `approved = false`. Manually set it to `true`, reload the page (or wait up to 60s for revalidation), confirm it now appears in the wall as an ASCII-bordered card.

- [ ] **Step 3: Test spam protection**

Using browser dev tools, manually set the hidden `website` field's value and submit — confirm the action returns success (bot decoy) but no row is inserted (check Supabase table). Submit two real messages within 2 minutes — confirm the second is rejected with the rate-limit message.

- [ ] **Step 4: Commit**

```bash
git add -A
git commit -m "feat: wire visitor gallery into Home page"
```

---

### Task 7: Redeploy

**Files:** none (verification + deployment task)

- [ ] **Step 1: Add Supabase env vars to Vercel**

If not already done in Task 1, add `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` in Vercel → Project Settings → Environment Variables (Production + Preview).

- [ ] **Step 2: Build and deploy**

```bash
npm run build
npx vercel --prod
```

- [ ] **Step 3: Verify on production**

Visit the deployed URL, submit a test gallery message, confirm it appears in the Supabase table with `approved = false`, approve it, confirm it renders on the live site.

No commit needed — deployment only.
