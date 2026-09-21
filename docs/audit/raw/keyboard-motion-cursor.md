# Keyboard, motion, cursor, forms, reflow — raw evidence

Tooling: Playwright + Chromium, local production server at http://localhost:3100.
Source data: `_keyboard.json`, `_verify.json`, `_zoom.json`, `_audit-data.json`.

---

## 1. Keyboard walkthrough (desktop 1280x800)

Programmatic Tab walk from document start. "focus ring" is the computed `outline` on the focused element.

| route | total stops | reached BODY (no trap) | stops before main content | elements with no visible focus indicator |
|---|---|---|---|---|
| `/` | 29 | yes | 14 | 0 |
| `/about` | 30 | yes | 14 | 0 |
| `/chat` | 29 | yes | 14 | **1** — the chat `<input>` (stop 17) |
| `/postcards` | 26 | yes | 14 | 0 |

- **No tab traps.** Every walk terminates at `BODY`.
- **No focusable-but-invisible elements.** No stop returned `width=0/height=0`, `visibility:hidden`, `display:none` or `opacity:0`.
- **Focus ring:** every link and button reports `outline: 2px solid rgb(158, 59, 46)` (= `--color-seal` `#9e3b2e`) with `outline-offset: 2px`, from `app/globals.css:115-120`. On the black chat panel the ring is overridden to `rgb(246, 241, 232)` (`--color-paper`) by `focus-visible:outline-paper` (`components/chat-panel.tsx:228, 283`).
- **Exception:** `components/chat-panel.tsx:266` sets `outline-none` on the message `<input>`. The base rule only targets `a`, `button` and `[tabindex]`, not `input`, so nothing restores it. Measured: `outline: NONE`, `box-shadow: none`.
- **First 14 stops are identical chrome on every route** (site name, "looking for my next job", Email / Résumé / LinkedIn, six Explore links, "View all", ENG, DE) before any page content. There is no skip link.

### Duplicate link sets

On `/`, stops 5-10 (sidebar Explore nav) and stops 18-23 (footer nav) are the same six destinations. Not a violation; worth noting for tab-cost.

---

## 2. Mobile menu / sheet (390x844)

Radix `Sheet` via `components/ui/sheet.tsx`, wired in `components/mobile-header.tsx:148-189`.

| behaviour | result |
|---|---|
| Opens on trigger click | yes — `[role=dialog]` count 0 -> 1 |
| Focus moves into the dialog on open | yes — lands on the "Close" button |
| Focus is trapped inside the dialog | yes — Tab walk cycles stops 0-14 then wraps to 0 |
| **Escape closes it** | **yes** — `[role=dialog]` count 1 -> 0 |
| Focus returns to the trigger on close | yes — "Menu" button, with `outline: 2px solid rgb(158,59,46)` |
| Dialog has an accessible name | yes — `SheetTitle` `.sr-only` = menu label (`mobile-header.tsx:165`) |
| Trigger / Close hit area | 44x44 each (`size-11`, `mobile-header.tsx:153, 174`) |

Minor: on open the Close button is focused programmatically, so `:focus-visible` does not match and **no ring is drawn** until the user presses Tab. Measured `outline: NONE` at that moment.

---

## 3. Postcard composer (desktop, no POST performed)

Opened by clicking the single `main button` ("Create your postcard"); input count 0 -> 3.

| field | accessible name comes from | `<label>` association | `required` | focus indicator |
|---|---|---|---|---|
| City | wrapping `<label>` — "Where you're writing from*required" | **yes** | `required` + `aria-invalid` | **`outline-style: none`** |
| Name | **placeholder only** ("Your name") | **NO** | no | **`outline-style: none`** |
| Message | wrapping `<label>` — **"Share a thought0/90"** | yes, but the character counter is swallowed into the name | no | **`outline-style: none`** |

- All three inherit `outline-none` from the shared `FIELD` constant, `components/postcard/composer.tsx:73`.
- Name field: `components/postcard/composer.tsx:405-414` uses a `<div>` wrapper, so the visible `<Label>` span is not associated with the input.
- Message field: the counter span sits inside the `<label>` (`composer.tsx:428-441`), polluting the accessible name. It is also not a live region, so the remaining-character count is never announced.
- Required marking is done well: `composer.tsx:87-92` renders `<span aria-hidden>*</span>` plus an `.sr-only` word.
- Errors use `role="alert"` (`composer.tsx:365, 373`) so they will be announced, but they are **not** linked to the city input via `aria-describedby`, and they render next to the Post button rather than next to the field.

### Signature pad

`components/postcard/composer.tsx:307-337`

```
<div tabindex="0" aria-label="Click or tap to sign"  role=null
     onPointerDown/onPointerMove/onPointerUp ... />
```

Focusable, but every handler is a pointer handler. There is no key handler and no alternative input. **A keyboard-only user can focus the pad and cannot sign.** It also has no `role`, so it is announced as a labelled generic.

### Paper swatches

`components/postcard/composer.tsx:455-487` — three `<button>`s, measured attributes:

| swatch | `aria-pressed` | `role` | `aria-checked` |
|---|---|---|---|
| Aged | null | null | null |
| Airmail | null | null | null |
| Par avion | null | null | null |

Selection is conveyed **only** by a `1.5px solid var(--color-seal)` outline and a text-colour change (`composer.tsx:466-482`). Nothing in the accessibility tree says which paper is chosen.

### Escape

Escape does **not** close the composer (input count stayed 3). It is an inline step rather than a dialog, and "Back to the wall" (`composer.tsx:278-284`) is the intended exit, so this is a note rather than a failure.

### axe on the open composer

**0 violations.** axe accepts the placeholder as the Name field's accessible name and does not flag pointer-only handlers, so none of the above surfaces automatically.

---

## 4. About favourites tabs

`components/favourites.tsx:41-81`

| tab | axe violations |
|---|---|
| Books | 0 |
| Movies | 0 |
| People | 0 |
| Songs | 0 |
| Places | 0 |

Structure measured live:

```
tablists: 1
tabpanels: 0
tabs: 5, all with aria-selected set correctly, all with aria-controls: null, tabindex: null, id: null
```

- **No `role="tabpanel"` exists**, and no tab has `aria-controls`. The pattern is half-implemented: activating a tab swaps the grid below with nothing tying the two together.
- **No roving tabindex** — all five tabs are separate Tab stops (confirmed at stops 14-18 of the `/about` walk).
- **Arrow keys do nothing.** Focused "Books", pressed ArrowRight: focus stayed on "Books", selection stayed "Books".
- The content swap is not announced (no live region, no focus move).
- Focus ring, measured after the transition settles: `2px solid rgb(158, 59, 46)`, offset `2px` — correct. (A mid-transition sample reads a 50%-alpha value because Tailwind's `transition-colors` animates `outline-color`; the settled value is full seal.)

---

## 5. Reduced motion

`app/globals.css:182-190` is a global kill switch:

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

Verified empirically with Playwright `reducedMotion: 'reduce'` on `/`:

```
animationsStillRunning: []
transitionsStillRunning: []
splashInDom: false
```

Author `!important` beats plain inline styles, so **every inline `animation:` / `transition:` in JSX is covered**, including:

| file:line | animation | covered? |
|---|---|---|
| `components/splash-screen.tsx:49, 56, 68` | `sp-lift`, `sp-fade` | yes — and the whole splash is skipped, see below |
| `components/chat-panel.tsx:205` | `chat-dot` (infinite) | yes — `iteration-count: 1` + `0.01ms` |
| `components/chat-panel.tsx:39` | send-mark opacity | yes |
| `components/ink/filters.tsx:286-292` | `sig-reveal` clip reveal, `forwards` | yes — jumps to the revealed end state, no content loss |
| `components/ink/signature-mark.tsx:33` | `draw-down` clip reveal, `forwards` | yes — same |
| `components/ink/bracket-link.tsx:41` | bracket arm transform | yes |
| `components/ink/brush-underline.tsx:20` | underline reveal | yes |
| `components/language-toggle.tsx:42` | arm transform | yes |
| `components/case-card.tsx:65`, `components/experiment-card.tsx:46` | card hover lift | yes |
| `app/globals.css:224-227` | `sp-enter` on `main`/`footer` | yes |

### Splash screen — `components/splash-screen.tsx`

```js
20  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
21  shouldPlay = !reduced && sessionStorage.getItem(SPLASH_SEEN_KEY) !== "1";
```

Under reduced motion the splash is **never mounted at all** (`splashInDom: false`). Correct. It is also `aria-hidden="true"` (line 46) and once per session.

### Custom cursor — `components/custom-cursor.tsx`

Respects reduced motion in JS, in four places:

| line | behaviour under reduce |
|---|---|
| 104-106 | `strip` / `ball` / `words` transitions set to `"none"` |
| 115 | `lerp` forced to `1` — the ball snaps to the pointer instead of easing toward it |
| 187 | the long-hover "Still here?" nudge timer is not set |
| 207 | the idle "You found the paper" strip timer is not set |

### `components/case-study/reveal.tsx`

No animation at all — 22 lines, returns a plain `<div>` carrying an anchor id and `scroll-mt-10`. The doc comment says case-study pages "stay still on purpose". **Nothing to respect; nothing at risk.** (Matches commit `29cf4fc`.)

### Not covered

`scroll-behavior` is never set to `smooth` anywhere, so there is no smooth-scroll to suppress.

---

## 6. Custom cursor — information availability

Measured on `/` at 1280x800:

| check | result |
|---|---|
| `<html data-custom-cursor>` set | yes |
| `body { cursor }` | **`none`** |
| `a[href] { cursor }` | **`none`** |
| Disabled on touch / no-hover (390x844, `hasTouch`, `isMobile`) | **yes** — attribute absent, `cursor: auto`, `matchMedia('(hover: hover)')` = false |
| Disabled under reduced motion | **no** — it still runs, but without easing or idle/linger notes (see above) |
| Elements carrying a cursor label | **42** |
| ...of which are **not** focusable | **11** |

Native pointer hiding: `app/globals.css:133-157`, scoped to `@media (hover: hover)`. Text fields keep a caret (`cursor: text`), except a labelled field before focus (line 154-156).

### Labels that carry real information, unavailable to keyboard and screen-reader users

Non-focusable hosts — reachable **only** by hovering a mouse:

| element | label | information carried |
|---|---|---|
| `span` "Berlin · 11:02" | "Where I am" | which clock is where he lives |
| `span` "Mumbai · 14:32" | "Where I'm from" | which clock is where he is from |
| `span` "New York · 05:02" | `data-cursor-label-fn="zone-time"` -> "Morning there" / "Still asleep there" / "Everyone's asleep" | time-of-day interpretation for that zone |
| `span` "Houston · 04:02" | same | same |
| `span` "Previously @Hotel Rennschuh GmbH" | "Good people" | editorial note on a past employer |
| `span` "· · ·" (empty journal) | "Nothing yet" | explains the placeholder glyph |
| `span` "© ... / all rights reserved / human generated work / created in Germany" | "Still going" / "Not really" / "Mostly" / "Ja, wirklich" | jokes, low value |

Focusable hosts — the element is reachable by keyboard, but the **label itself is still mouse-only**:

| element | label | information carried |
|---|---|---|
| Résumé link (`components/footer.tsx:41`) | **"Opens a Google Doc"** | the only warning that this leaves the site, into a Google Doc, in a new tab. The link text is just "Résumé"; `BracketLink` adds `target="_blank" rel="noopener noreferrer"` (`bracket-link.tsx:178-179`) with **no visible or screen-reader new-tab indication**. |
| "View all" journal link (`components/site-shell.tsx:49`) | **"Coming soon"** | the link goes to a page with no content — nothing else says so |
| Case-study cards (`components/case-card.tsx:47-53`) | "Read it again" / "You've seen them all" | **visited state**, computed from `visitedWork()`. The matching visual cue is a `Seal` with no text (`case-card.tsx:92`), and `Seal` is `aria-hidden="true"` (`components/ink/seal.tsx:33`). Visited state is therefore invisible to AT entirely. |
| Language toggle (`components/language-toggle.tsx:242-243`) | greeting in the target language / "Same thing, in English" | what the toggle does |
| `components/case-study/rail.tsx:44`, `signpost.tsx:39` | "Back to the work", "Go on, leave one" | destination hints |

### Related: `Seal` hides its own visible text

`components/ink/seal.tsx:31-33` sets `aria-hidden="true"` on the `<svg>` **unconditionally**, but lines 46-58 render a `<text>` label inside it. Callers that pass a label — `components/case-study/primitives.tsx:260` and `components/case-study/reflections.tsx:29` (the "1" / "2" / "3" ordinal marks) — therefore render visible text that no screen reader can read. `SealStamp` (`components/ink/seal-stamp.tsx`) does this correctly: `aria-hidden` on the SVG, the label in a real `<span>`.

---

## 7. Reflow and text resize

Measured at a 320 CSS px viewport.

| route | condition | scrollWidth | clientWidth | horizontal scroll |
|---|---|---|---|---|
| `/` | baseline | 327 | 320 | **yes, 7 px** |
| `/` | text 200% (`html{font-size:32px}`) | 442 | 320 | **yes, 122 px** |
| `/work/hotel-rennschuh` | baseline | 327 | 320 | **yes, 7 px** |
| `/work/hotel-rennschuh` | text 200% | 442 | 320 | **yes, 122 px** |

### Baseline 7 px overflow

Two elements cross the 320 px edge:

| element | right edge | source |
|---|---|---|
| `button.text-ink.-mr-2.5.inline-flex.size-11` (menu trigger) | 326.1 | `components/mobile-header.tsx:153` — `-mr-2.5` pulls it 10 px past the `px-4` gutter |
| `button.inline-flex.items-center.py-1` "Copy link to this portfolio" | 326.5 | `components/footer.tsx:126` via `BracketLink`; the trailing bracket arm SVG runs to 326.5 |

The same `-mr-2.5` is on the Close button (`mobile-header.tsx:174`).

### 200% text overflow

The mobile header row does not wrap. `div.flex.items-center.gap-3` (`components/mobile-header.tsx:149`) grows to a right edge of **422.1 px**, and the menu button inside it to **442.1 px**.

### How the brush SVG text scales

`components/ink/brush-heading.tsx:31-36`:

```js
width: typeof width === "number"
  ? `calc(${width}px * var(--brush-scale, 1))`
  : width,
```

`--brush-scale` is a fixed `1.2` (`app/globals.css:76`) and the base width is a raw **px** value, so brush headings are sized in absolute pixels.

- Under **page zoom** they scale normally (the browser scales CSS px).
- Under **text-only resize** they do **not** scale at all. Measured: root font-size 16px -> 32px, brush SVG CSS width stayed `110.4px` (= 92 x 1.2) in both conditions.

So at 200% text a user gets doubled body copy under unchanged headings — the visual hierarchy inverts, and headings no longer satisfy "text can be resized up to 200%".

Body copy itself is `rem`/`px` Tailwind text utilities, which the `html{font-size}` override did scale (body computed 16px -> 32px).

---

## 8. Target size (WCAG 2.2 AA, 2.5.8) at 390x844

All interactive elements with at least one client rect were measured on `/` and `/about`. Only two fall below 24x24 CSS px, and they are the same two on both routes:

| element | size | centre | source |
|---|---|---|---|
| `a` "ENG" | 69.7 x **23** | (220.8, 28) | `components/language-toggle.tsx:239-268`, `compact` |
| `a` "DE" | 55.4 x **22.5** | (300.3, 28) | same |

**Spacing exception check:** the two centres are 79.5 px apart horizontally, far more than the 24 px required for non-intersecting 24 px-diameter circles. The nearest other target (the 44x44 menu button) is further right again.

**Verdict: 2.5.8 passes via the undersized-target spacing exception.** Both targets are nonetheless 1-1.5 px under the bounding-box threshold, so any future tightening of the header gap would break it.

Everything else at 390 px is >= 32 px in the short dimension; the menu trigger and Close button are exactly 44x44.

> Note: an earlier measurement reported 16 undersized elements per route. Fourteen of those were the desktop sidebar links, which sit inside a `hidden md:flex` ancestor and have no client rects at 390 px. They were false positives from checking `display` on the element only; the numbers above use `getClientRects().length > 0`.
