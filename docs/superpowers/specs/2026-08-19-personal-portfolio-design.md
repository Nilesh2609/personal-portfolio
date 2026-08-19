# Personal Portfolio Site — Design

## Who this is for

Nilesh — Product Designer (4+ years), based in Göttingen, Germany. Background spans hospitality tech, e-commerce, and B2B SaaS. Also builds AI-powered side projects (Vibecoding series) and has intermediate vibe-coding skills (Claude code,Lovable, Replit, Cursor). Currently job searching in the European market.

## Goal

A personal portfolio site that reads as designed-and-built-by-a-human, not a template. Warm, personal, a little playful — not corporate, not sterile.

## Inspirations & what to borrow

- **pearl-sequeira.com** — confident, minimal hero typography; live local-time detail in footer
- **meganyap.me** — ASCII/terminal art accents, changelog-style "latest log," playful cursor/interaction details
- **alenanti.framer.website** — narrative case-study titles framed as outcomes ("How I Cut Support Workload by 15%")
- **sanvithi.com** — playful, personal closing note with easter-egg tone; outcome-driven one-liners under each project

Overall visual direction: warm/personal with ASCII touches (Megan Yap / Sanvithi Saya lane) — monospace accents, small hand-crafted details. Not stark minimalism, not aggressive experimental type.

## 1. Architecture & Tech Stack

- **Next.js 14+ (App Router) + TypeScript**, deployed on Vercel (default `*.vercel.app` domain for now; custom domain added later).
- **Styling**: Tailwind CSS with a small custom design-token layer (colors, monospace/display font pairing) centralizing the warm/ASCII identity rather than scattering it across classnames.
- **UI primitives**: shadcn/ui components (Button, Input, Textarea, Dialog, etc.) for interactive plumbing, restyled to fit the warm/terminal aesthetic — not raw shadcn defaults.
- **Animation**: Framer Motion for scroll reveals, hero text animation, hover/cursor interactions, and the footer easter egg.
- **Backend**: Supabase (free tier) — one table (`gallery_messages`) for the Visitor Gallery. No auth; moderation via Supabase's own table editor.
- **Fonts**: A monospace face (e.g. JetBrains Mono / IBM Plex Mono) for ASCII/terminal accents + status lines, paired with a warm humanist sans or serif for headlines/body. Exact pairing decided visually during the Home page build, since that's where the visual language gets set.

## 2. Page & Content Structure (Hybrid model)

**Routes:**
- `/` — Home (hero + "currently" status line + 3-4 project teaser cards) + About section + Visitor Gallery section, all anchor-linked on one scrolling page (`#about`, `#gallery`).
- `/work/[slug]` — one page per case study, own URL, shareable/deep-linkable, narrative problem → approach → outcome template.
- No separate `/work` index route — the teaser cards on Home serve as the work index, each linking to its `/work/[slug]` page.

**Content model:**
- Case studies as typed content objects (`lib/case-studies.ts`, a typed TS array — not MDX, since there are only 3-4 and MDX would be overkill for now).
- Each case study: `slug, title (outcome-framed), oneLiner, tags (hospitality/e-commerce/SaaS/AI), problem, approach, outcome, metric, images?`.
- 4 placeholder case studies seeded: one hospitality tech, one e-commerce, one B2B SaaS, one Vibecoding/AI project (nilesh.ai) — all with obviously-fake filler content/metrics, structured for Nilesh to swap in real content later.

## 3. Visitor Gallery — Data Flow

- **Supabase table** `gallery_messages`: `id, name (nullable), message (required, capped ~280 chars), mood (nullable, small emoji/enum set), created_at, approved (boolean, default false), honeypot_flag (boolean, for spam tracking)`.
- **Submission flow**: Client form (shadcn Input/Textarea, restyled) → Next.js Server Action / Route Handler validates server-side (required fields, length cap, honeypot field must be empty) → inserts row with `approved: false` → shows a friendly "thanks, pending review" confirmation. Unapproved content is never optimistically rendered.
- **Spam protection**: Honeypot hidden field (bots fill it, humans don't → silently reject) + basic rate limiting (e.g. one submission per few minutes, checked server-side). No CAPTCHA — keeps it frictionless.
- **Display flow**: Server Component fetches `approved = true` rows (short revalidate window, e.g. ISR 60s) and renders them as small ASCII-bordered cards in a scrolling wall/grid.
- **Moderation**: Manual — Nilesh flips `approved` to `true` directly in the Supabase table editor. No admin UI for v1.
- **RLS**: Supabase Row Level Security restricts public reads to `approved = true` rows and restricts inserts to validated shape (no update/delete from the client).
- No realtime subscription for v1 — periodic revalidation is sufficient for a low-traffic personal site.

## 4. Visual Language & Interactions

- **ASCII/terminal motifs**: a small ASCII art detail or terminal-style status line on Home (e.g. `> currently building: ...`), ASCII-bordered cards for the Visitor Gallery wall, monospace accents on labels/metadata (dates, tags, footer local-time clock). Used as accents, not the whole page's typography.
- **Scroll reveals**: Framer Motion `whileInView` fade/slide-up on hero text, project cards, case study sections, about content — consistent easing/duration tokens defined once (e.g. `lib/motion.ts`) so every reveal feels like the same hand.
- **Cursor/hover interactions**: subtle custom cursor or hover states on project cards and links (e.g. slight tilt, ASCII cursor blink, one-line hover caption). Exact detail decided during Home build.
- **Footer** (site-wide): contact links (email, LinkedIn, resume), live local-time detail (Göttingen timezone, client-side), and a footer easter egg. 2-3 easter egg concepts (e.g. hidden konami-style interaction, secret message on long-hover, terminal-style "typeable" command) drafted during the footer/polish step for Nilesh to pick from.

## 5. Build Sequence & Verification

1. Scaffold Next.js + TypeScript + Tailwind + Framer Motion + shadcn/ui; init git repo; connect Vercel.
2. Home page: hero, scroll animations, "currently" status line, project teaser cards — sets the visual language.
3. Case study template + `/work/[slug]` routes, populated with 4 placeholder case studies.
4. About section.
5. Supabase setup (table + RLS policies) + Visitor Gallery form + display wall.
6. Footer (contact links, local-time clock, easter egg) + cross-page polish (cursor interactions, transitions).
7. Responsive pass (mobile/tablet/desktop) + accessibility pass (keyboard nav, contrast, alt text, reduced-motion fallback for Framer Motion animations).
8. Deploy to Vercel, verify production build.

**Verification approach**: no formal test suite for a portfolio site like this — after each major step, run the dev server and check it in-browser (layout, animations, responsive breakpoints, form submission end-to-end against Supabase) before moving to the next step, rather than deferring all checking to the end.

## Open items to fill in before/during build

- Final 3-4 case study projects and their real outcome metrics (placeholders used until provided).
- Exact wording for the playful footer easter egg (options drafted during step 6, Nilesh picks/edits).
- Domain name (using default Vercel subdomain until provided).
