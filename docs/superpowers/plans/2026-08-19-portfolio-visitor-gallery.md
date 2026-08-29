# Portfolio Visitor Gallery Implementation Plan (Convex)

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.
>
> **Before writing any Convex code, always read `convex/_generated/ai/guidelines.md` first** (already installed in this project) — it contains rules that override training-data assumptions about Convex APIs.

**Goal:** Add a Convex-backed Visitor Gallery to the portfolio — a form where visitors leave a short message (name optional, mood optional), spam-protected with a honeypot and cookie-based rate limit, held for manual approval via the Convex dashboard's data browser, and displayed as ASCII-bordered cards in a scrolling wall on the Home page.

**Architecture:** One Convex table (`galleryMessages`) accessed only through two named functions — `submitMessage` (mutation, always inserts `approved: false`) and `listApproved` (query, only ever returns `approved: true` rows). There is no direct client-to-database access in Convex, so these two functions ARE the entire access-control boundary — no RLS-equivalent policy layer is needed. A Next.js Server Action handles the honeypot check and cookie-based rate limit before calling the mutation (Convex functions don't have access to cookies/HTTP headers directly, so this logic stays in Next.js). A Server Component calls the query to render the wall.

**Tech Stack:** Convex (schema + query/mutation functions), `convex` npm package (`ConvexHttpClient` for server-side calls from Next.js), Next.js Server Actions, shadcn/ui form primitives.

**Prerequisite:** `docs/superpowers/plans/2026-08-19-portfolio-foundation.md` must be complete — this plan adds a section to the existing `app/page.tsx` and reuses `ScrollReveal`, `lib/constants.ts`, and the established design tokens.

---

## File Structure

```
convex/
  schema.ts                     # galleryMessages table definition
  gallery.ts                    # submitMessage mutation, listApproved query
lib/
  convex/
    client.ts                   # server-side ConvexHttpClient factory
  constants.ts                  # (modified) add gallery-specific constants
app/
  actions/
    gallery.ts                  # 'use server' submitMessage action (honeypot + rate limit + calls Convex mutation)
components/
  gallery/
    gallery-form.tsx            # client form component
    gallery-card.tsx            # ASCII-bordered message card
    gallery-wall.tsx            # server component, calls listApproved query and renders results
```

---

### Task 1: Convex project setup — ALREADY DONE

**Status: complete, no action needed.** This was done interactively (required OAuth login, which an agent can't do):

- Convex project `personalportfolio` (team-scoped) already exists and is linked — `npx convex dev` was run from `C:\Users\niles\personal-portfolio\.worktrees\portfolio-foundation` and selected "choose an existing project" → `PersonalPortfolio (personalportfolio)`.
- `.env.local` (gitignored) already has `CONVEX_DEPLOYMENT`, `NEXT_PUBLIC_CONVEX_URL`, and `NEXT_PUBLIC_CONVEX_SITE_URL` populated by that run.
- Convex AI guideline files are installed at `convex/_generated/ai/guidelines.md` and referenced from `AGENTS.md`/`CLAUDE.md`.
- The `convex` npm package is installed (`npm install convex`, confirmed in `package.json` dependencies).

Whoever picks up Task 2 can start directly — do NOT re-run `npx convex dev --configure`, it would prompt to reconfigure the project unnecessarily. If you need to push schema/function changes non-interactively, use `npx convex dev --once` (runs configure-if-needed, codegen, and a single push, then exits — safe to re-run).

---

### Task 2: Convex schema + gallery constants

**Files:**
- Create: `convex/schema.ts`
- Modify: `lib/constants.ts`

- [ ] **Step 1: Write the schema**

```typescript
import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  galleryMessages: defineTable({
    name: v.optional(v.string()),
    message: v.string(),
    mood: v.optional(v.string()),
    approved: v.boolean(),
  }).index("by_approved", ["approved"]),
});
```

Note: no `createdAt` field — Convex's built-in `_creationTime` system field covers this, and the `by_approved` index appends `_creationTime` as its final key automatically (per Convex's indexing model), so querying `by_approved` with `.order("desc")` naturally returns newest-first within the approved set without any extra field or index.

- [ ] **Step 2: Add gallery constants**

Append to `lib/constants.ts`:

```typescript
export const GALLERY_MESSAGE_MAX_LENGTH = 280;
export const GALLERY_RATE_LIMIT_COOKIE = "gallery_last_submit";
export const GALLERY_RATE_LIMIT_WINDOW_MS = 2 * 60 * 1000;
export const GALLERY_MOODS = ["👋", "✨", "🔥", "🌱", "☕"] as const;
```

- [ ] **Step 3: Push the schema and generate types**

```bash
npx convex dev --once
```

Expected: succeeds, and `convex/_generated/api.ts` / `convex/_generated/dataModel.ts` are created/updated (these are auto-generated — don't hand-edit them, and do commit them, since Convex codegen expects them checked in for this project's setup).

- [ ] **Step 4: Verify it compiles**

Run: `npx tsc --noEmit`
Expected: No errors.

- [ ] **Step 5: Commit**

```bash
git add -A
git commit -m "feat: add Convex schema for visitor gallery"
```

---

### Task 3: Convex functions — submitMessage mutation + listApproved query

**Files:**
- Create: `convex/gallery.ts`

- [ ] **Step 1: Write the functions**

```typescript
import { v } from "convex/values";
import { mutation, query } from "./_generated/server";
import { GALLERY_MESSAGE_MAX_LENGTH } from "../lib/constants";

export const submitMessage = mutation({
  args: {
    name: v.optional(v.string()),
    message: v.string(),
    mood: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const message = args.message.trim();
    if (message.length === 0 || message.length > GALLERY_MESSAGE_MAX_LENGTH) {
      throw new Error("Message must be between 1 and 280 characters.");
    }
    const name = args.name?.trim();
    const mood = args.mood?.trim();
    await ctx.db.insert("galleryMessages", {
      name: name && name.length > 0 ? name : undefined,
      message,
      mood: mood && mood.length > 0 ? mood : undefined,
      approved: false,
    });
    return null;
  },
});

export const listApproved = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db
      .query("galleryMessages")
      .withIndex("by_approved", (q) => q.eq("approved", true))
      .order("desc")
      .take(50);
  },
});
```

Note: this is a public `mutation`/`query` pair (not `internalMutation`/`internalQuery`) since both are called from Next.js Server Actions/Components via `ConvexHttpClient`, which talks to Convex over its public API — internal functions can only be called from other Convex functions, not from an external HTTP client. Both have argument validators per Convex's guidelines (`v.optional(v.string())` etc.), and `listApproved` uses `.withIndex()` + `.take(50)` rather than `.filter()` + `.collect()`, per the query guidelines (bounded results, index-driven filtering).

Note: honeypot/spam checks and rate limiting are intentionally NOT here — they happen in the Next.js Server Action (Task 4) before this mutation is ever called, since Convex functions don't have access to cookies or request headers. A bot that trips the honeypot never reaches this mutation at all.

- [ ] **Step 2: Push and generate types**

```bash
npx convex dev --once
```

Expected: succeeds with no errors; `convex/_generated/api.ts` now includes `api.gallery.submitMessage` and `api.gallery.listApproved`.

- [ ] **Step 3: Smoke-test directly against Convex (bypassing Next.js) to confirm the functions work before building the UI**

```bash
npx convex run gallery:submitMessage '{"message": "test message from CLI"}'
npx convex run gallery:listApproved '{}'
```

Expected: `submitMessage` returns `null` with no error; `listApproved` returns `[]` (empty — the test row isn't approved yet). Then check the Convex dashboard's data browser (`npx convex dashboard` or the URL printed by `npx convex dev`) to confirm the test row landed in `galleryMessages` with `approved: false`. Manually flip it to `approved: true` in the dashboard, re-run `listApproved`, and confirm it now returns the row — this proves the approval gate works end-to-end before any UI exists. Leave the row as-is (or delete it via the dashboard) once confirmed; it's just a smoke-test artifact.

- [ ] **Step 4: Verify it compiles**

Run: `npx tsc --noEmit`
Expected: No errors.

- [ ] **Step 5: Commit**

```bash
git add -A
git commit -m "feat: add Convex gallery mutation and query functions"
```

---

### Task 4: Server Action for message submission

**Files:**
- Create: `lib/convex/client.ts`
- Create: `app/actions/gallery.ts`

- [ ] **Step 1: Write the server-side Convex client factory**

```typescript
import { ConvexHttpClient } from "convex/browser";

export function getConvexClient() {
  return new ConvexHttpClient(process.env.NEXT_PUBLIC_CONVEX_URL!);
}
```

Note: `ConvexHttpClient` (from `convex/browser`) is a plain fetch-based HTTP client — despite the package path, it works fine in Node.js/Edge server environments and is the standard way to call Convex from Next.js Server Components and Server Actions (as opposed to `convex/react`'s `ConvexReactClient`, which is for client-side realtime subscriptions and isn't needed here since the spec explicitly skips realtime for v1).

- [ ] **Step 2: Write the server action**

```typescript
"use server";

import { cookies } from "next/headers";
import { getConvexClient } from "@/lib/convex/client";
import { api } from "@/convex/_generated/api";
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

  const convex = getConvexClient();
  try {
    await convex.mutation(api.gallery.submitMessage, {
      name: name.length > 0 ? name : undefined,
      message,
      mood: mood.length > 0 ? mood : undefined,
    });
  } catch {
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

- [ ] **Step 3: Verify it compiles**

Run: `npx tsc --noEmit`
Expected: No errors. (This confirms `api.gallery.submitMessage`'s generated types line up with how it's called here.)

- [ ] **Step 4: Commit**

```bash
git add -A
git commit -m "feat: add gallery message submission server action"
```

---

### Task 5: GalleryForm component

**Files:**
- Create: `components/gallery/gallery-form.tsx`

- [ ] **Step 1: Add the shadcn primitives it needs**

```bash
npx shadcn@latest add input textarea
```

(If already added by an earlier task, skip this step.)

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
      <div aria-hidden="true" className="absolute -left-[9999px]">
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

### Task 6: GalleryCard + GalleryWall

**Files:**
- Create: `components/gallery/gallery-card.tsx`
- Create: `components/gallery/gallery-wall.tsx`

- [ ] **Step 1: Write the ASCII-bordered card**

```typescript
import type { Doc } from "@/convex/_generated/dataModel";

export function GalleryCard({ entry }: { entry: Doc<"galleryMessages"> }) {
  return (
    <div className="font-terminal text-sm border border-dashed border-warm-ink/30 rounded p-4 bg-warm-bg">
      <p className="opacity-90 mb-2">
        {entry.mood ? `${entry.mood} ` : ""}
        {entry.message}
      </p>
      <p className="opacity-70 text-xs">— {entry.name ?? "anonymous"}</p>
    </div>
  );
}
```

Note: `Doc<"galleryMessages">` (from `convex/_generated/dataModel`) is the generated document type for the table — it already includes `_id`, `_creationTime`, `name`, `message`, `mood`, `approved`, so there's no need to hand-write a separate `GalleryMessage` interface the way the original Supabase-based plan did.

- [ ] **Step 2: Write the wall (Server Component)**

```typescript
import { getConvexClient } from "@/lib/convex/client";
import { api } from "@/convex/_generated/api";
import { GalleryCard } from "@/components/gallery/gallery-card";

export const revalidate = 60;

export async function GalleryWall() {
  const convex = getConvexClient();
  const entries = await convex.query(api.gallery.listApproved, {});

  if (entries.length === 0) {
    return (
      <p className="font-terminal text-sm opacity-70">
        no notes yet — be the first.
      </p>
    );
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
      {entries.map((entry) => (
        <GalleryCard key={entry._id} entry={entry} />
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

### Task 7: Wire the Gallery section into Home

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
        <h2 className="font-terminal text-sm uppercase tracking-wide opacity-70 mb-8">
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
          <h2 className="font-terminal text-sm uppercase tracking-wide opacity-70 mb-8">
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

Note: `opacity-70` (not `opacity-60`) on the section headers, matching the WCAG-AA contrast fix already applied to the rest of the site in the foundation plan — keep this consistent rather than reintroducing the failing `opacity-60` pattern.

- [ ] **Step 2: Verify end-to-end in browser**

Run: `npm run dev`, visit `http://localhost:3000#gallery`, submit a test message.
Expected: form shows "posting..." then "Thanks — your note is in the queue for approval." The message does **not** appear in the wall yet (unapproved). Open the Convex dashboard's data browser (`npx convex dashboard`), confirm the row exists with `approved: false`. Manually set it to `true`, reload the page (or wait up to 60s for revalidation), confirm it now appears in the wall as an ASCII-bordered card.

**Important note on dev-server timing:** Turbopack compiles routes lazily on first request — wait at least 5 seconds after first navigating to a freshly-started dev server before concluding something is broken.

- [ ] **Step 3: Test spam protection**

Using browser dev tools, manually set the hidden `website` field's value and submit — confirm the action returns success (bot decoy) but no row is inserted (check the Convex dashboard). Submit two real messages within 2 minutes — confirm the second is rejected with the rate-limit message.

- [ ] **Step 4: Commit**

```bash
git add -A
git commit -m "feat: wire visitor gallery into Home page"
```

---

### Task 8: Deploy Convex functions to production + redeploy Next.js

**Files:** none (deployment task)

- [ ] **Step 1: Deploy Convex functions to the production deployment**

```bash
npx convex deploy
```

Expected: pushes `convex/schema.ts` and `convex/gallery.ts` to the project's production Convex deployment (separate from the dev deployment used during `npx convex dev`). This requires the same CLI auth already configured on this machine — no new login needed.

- [ ] **Step 2: Add production Convex env var to Vercel**

In Vercel → Project Settings → Environment Variables, add `NEXT_PUBLIC_CONVEX_URL` pointing at the **production** Convex deployment's URL (shown after `npx convex deploy`, or via `npx convex dashboard` → production deployment → Settings → URL — this is a different URL than the dev deployment's `.env.local` value).

- [ ] **Step 3: Build and deploy**

```bash
npm run build
npx vercel --prod
```

- [ ] **Step 4: Verify on production**

Visit the deployed URL, submit a test gallery message, confirm it appears in the Convex dashboard's **production** deployment data browser with `approved: false`, approve it, confirm it renders on the live site.

No commit needed — deployment only.
