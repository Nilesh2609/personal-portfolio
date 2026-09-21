# What's left

**59 fixed · 10 closed by your decision · 19 open — no P0s and no P1s left.** As of 21 September 2026 — shipped, live in production.

Sorted by *what unblocks it*, not by severity — because a third of what's "open" is either your decision already made, or waiting on you.

---

## A. Blocking launch — 0

Both P0s are closed. **S-3**'s bypass is fixed in code and **L-1** is split: the
Datenschutzerklärung is live at `/privacy`, and you decided against an Impressum.

### Before or as you ship

| | What | Why it matters |
|---|---|---|
| 1 | `npx convex deploy`, **alongside** the site deploy | Publishes the postcard secret gate, the rate-limit counters and the hourly retention job. `submit` changed shape, so in the gap between the two deploys the postcard form refuses cards — keep the gap short. |
| 2 | `npx convex env set POSTCARD_MODERATION on --prod` | Until this is set, anything a stranger submits appears on a page you are sending to recruiters. This is the last piece of **S-3**. |
| 3 | Accept the data processing agreement in **Vercel, Convex, Google AI Studio and Groq** | The privacy page states that transfers rest on the providers' processing terms. Each one needs accepting in its own dashboard for that to be true. |
| 4 | Check which **Gemini API tier** you are on | On the free tier Google may retain or review prompts. The chat section is worded to allow for that, but if you are on the free tier it is worth saying so plainly — or moving to paid. |

---

## B. Waiting on a decision from you — 0

All six answered on 20 Sep 2026. Four became code changes, two became owner decisions;
the audit rows carry the detail.

| ID | Answer | Outcome |
|---|---|---|
| **A-7** | "Three years across design roles" | **Done.** Both languages. German rebuilt, not translated — and the first two attempts wrapped badly or overflowed at 320, so it took three passes. |
| **A-11** | Derive the date from file dates | **Done.** `{date}` token filled from the newest content mtime. Reads the deploy date on Vercel, not the writing date — accepted knowingly. |
| **A-12** | Leave "human generated work" | **Owner decision.** Not to be raised again. |
| **A-13** | Keep nileshai in both | **Owner decision, with a trigger:** three cards would leave a gap in the home grid. Revisit when a fourth project ships. |
| **F-6** | Remove Calendly from the bot | **Done.** Gone from all five places. The booking page turned out to pitch Framer and consulting, with full-time roles last. |
| **A-16** | Leave the link; fix the other app | **Yours:** nileshai serves the older Drive résumé that A-15 removed here. One URL to repoint in that repo. |

---

## C. Your decision already made — no work pending

Listed so nothing looks forgotten.

| ID | Status |
|---|---|
| **A-2, A-3, A-4, A-5, A-9** | Metrics — *"mix of everything, keep as is for now."* No number touched. |
| **A-6** | Clock stays **Berlin** (more recognisable). Label changed from *"Where I am"* to *"My time zone"*, so it no longer claims a location. About still says Göttingen. |
| **A-10** | Journal stays as *"Coming soon"*. |
| **A-8** | LeadFlo names Nexsales, TAM Calculator stays anonymised. |
| **G-8** | German banner stays. |
| **F-5** | "Vibe coding" kept in side projects, removed from the bot's identity line. |

---

## D. I could do without you — 0 left

All eight shipped, plus the two P0 security items. (Verification figures below are from that
batch; the suite has since grown to 22 pages and 88 viewport combinations, still all clean.)

| ID | What shipped |
|---|---|
| **S-2** | Chat spend ceiling: durable per-IP and per-day counters in Convex, trusted client IP, `maxOutputTokens`, 503 instead of a 500 on provider failure |
| **S-3** | Postcard rate-limit bypass: `submit` now requires the shared secret only this site holds, so a caller cannot mint its own `ipHash`; both endpoints share one spoof-resistant IP derivation |
| **S-5** | `hashIp` throws on a missing salt instead of silently producing reversible hashes |
| **F-4** | Chat returns 503 with fallback copy rather than a 500 |
| **F-3** | Bot speaks consistently in the first person |
| **E-2** | `color-scheme: light` declared |
| **I-2, I-3** | Divider uses the token; `ENG` to `EN` with the brush mark resized |
| **A-20** | Footer year comes from the clock |
| **A-21** | Partypop grammar fixed without reinstating the em dashes you removed |

---

## E. Needs a design call from you — 1

| ID | What |
|---|---|
| **L-3** | 12 copyrighted book covers, film posters and album covers on About. Germany has no broad fair use. Verify with a lawyer, or replace with typographic cards in your ink style. *(The 14 Creative Commons photographs alongside them are now credited at `/credits` — that half is settled.)* |

---

## F. German — done

G-4, G-5, G-6 and G-7, then a second pass over the rest of `german-review.md` §3:
**37 further edits**, covering every item the review rated *wrong* and most rated *awkward*.

Grammar errors cleared: the missing article in `in Hotellerie`; the missing expletive in
`Dort ist Morgen` (without it, `Morgen` reads as *tomorrow*); the missing genitive in
`des TAM Calculator`; uncapitalised substantivised infinitives that broke a sentence; and
a comma-less correlate, recast rather than patched.

Vocabulary: `Nordstern` → `Leitstern` on all three case studies, `kognitive Last` →
`kognitive Belastung`, `Tool-Hopping`, `kartieren`, `durchdacht verbunden`, `erledigbar`,
`kaputtzumachen`. Four dangling `sie` pronouns in the postcard copy got a real antecedent.

Also fixed in passing: the German details tables said `Product Designer` in English on two
case studies while the German hero says `Produktdesigner`.

**What is deliberately left:** `G-9` (`cropped` still English in 7 German image credits) is
in section G with the other polish. A handful of items the review rated *borderline* —
`Gap-Analyse`, `Rechner-App`, `digitale Erlebnisse` — were read and left alone; the review
judged them acceptable German and they are used consistently.

---

## G. Polish — 18

Consistency sweeps and small a11y items. None would embarrass you; all are worth doing eventually.

**Copy consistency:** mixed `-ise`/`-ize` (A-17) · `0 → 1` vs `0 to 1` vs `0→1` (A-18) · `Partypop` vs `partypop` (A-19)

**Accessibility:** brush SVG text doesn't scale under text-only resize (C-12) · `Seal` hides its own visible label (C-14) · 11 cursor labels carry mouse-only information incl. *"Opens a Google Doc"* and the visited-state (C-15) · no banner landmark on desktop (C-16) · suspected sticky-header focus obscuring (C-18) · `cursor: none` has no forced-colors escape hatch (C-19)

**Performance:** the long case studies are the heaviest pages (D-4) · hover swaps a filter and forces re-rasterisation (D-6)

**Print:** no `@media print` — nav, language switcher and copy-link all print as dead weight, and Chrome's default strips the card stock (E-4)

**Privacy:** `localStorage["visited-work"]` is the one item that might need a consent argument (L-2). S-6 is done — an hourly Convex job now expires the IP hashes and spent counters.

**Other:** plain-text email in HTML (S-7) · `/admin` login has no attempt throttling (S-8) · no path to contact from the 404 or mobile home (I-4) · `cropped` left in English in 7 German image credits (G-9) · default Next scaffold SVGs and an unused 409 KB `journal-cover.jpg` in `public/` (A-22)

---

## Suggested order

**The site is live.** Shipped 21 Sep 2026: Convex deployed to production,
`POSTCARD_MODERATION` on, PR #2 merged, Vercel green. No P0s and no P1s remain.

Still yours, and the only live claim on the site not yet backed:

1. **Accept the data processing agreement** in Vercel, Convex, Google AI Studio and Groq. `/privacy` states that transfers rest on those terms; that becomes true when you accept them.
2. **Check your Gemini API tier** — on the free tier Google may retain or review prompts.

Then, in order of what it is worth:

3. **L-3** — the 12 copyrighted covers on About. The only open item with real-world risk, and it needs a lawyer or a design decision rather than code.
4. **Section G** — polish, at whatever pace suits.
5. **A-16 follow-up, in the other repo** — repoint nileshai's résumé URL so both surfaces serve the same CV.

**D-1 is closed without a code change.** Its premise was stale and its prescription wrong: TBT on `/about` was 2,021 ms when the audit ran and is 557 ms live now, fixed as a side effect of D-2 and D-5. A control arm with the favourites grid **removed entirely** moved nothing (score 78 → 78), so the "heavy client component" it blamed costs approximately zero — the 224 KB chunk dominating bootup is `react-dom`.

Measuring it did turn up something real: 14 Creative Commons photographs whose attributions were written but never rendered. Both CC families require attribution, so they are now listed at `/credits`, derived from the favourites data so they cannot drift.

**D-2 and D-5 are done.** Together they took the mobile performance score from a median of 71 to 80, Speed Index from 3.8 s to 2.9 s, and rasterisation from 2,245 ms to 1,127 ms, with the drawing unchanged and CLS still 0. **D-2** cut TBT 30% by sizing filter regions to their displacement and skipping the linearRGB round-trip. **D-5** subset the brush face from 58 KB to 17 KB and collapsed the shipped font payload from 105 files / 1.70 MB to 13 / 0.25 MB.

Two things the audit got wrong, corrected in those rows: the 58 KB font was **Newsreader**, not the brush face, and trimming weights would not have helped because both it and Nunito Sans are variable fonts. Newsreader and DM Mono **cannot** be subset — they render postcard messages and chatbot replies, which are arbitrary text. The brush face was the only safe candidate.

**If you add copy with an unusual character, run `node scripts/subset-brush-font.mjs`.** A glyph missing from the subset does not raise an error; the heading quietly falls back to `cursive`.

One further step is available and deliberately not taken: dropping `tornPlate` from 3 noise octaves to 2 would save roughly another 145 ms of rasterisation, but it measurably changes the torn edge on every card. That is your aesthetic call, not mine; say the word and it is a one-character change.

**L-2** is worth one line of context now: `visited-work` is disclosed in the privacy policy, but disclosure is not consent, and under a strict reading of §25 TDDDG a comfort feature stored on someone's device wants consent. It never leaves the browser and identifies nobody, so the practical risk is very low — but it is a judgement call you have now made knowingly rather than by accident.
