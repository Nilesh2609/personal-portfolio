# Horizontal overflow — raw results (audit section E)

Target: local production build at `http://localhost:3100` (`next start`, Next 16.3.5).

> **Note — the tree moved during this audit.** Another session rebuilt the app partway through:
> BUILD_ID went from `ctCiJrNs2oLOQShLg-EoS` to `CWeWoH6nzPSwgDCSgHHRr` at 15:26, and `next.config.ts`
> gained `experimental: { globalNotFound: true }`. The Chromium screenshots are from the first build; the
> overflow measurements below, the WebKit screenshots and the 404 captures are from the second. The
> overflow figures are identical across both builds (verified by comparing rendered screenshot widths
> against the re-measured `scrollWidth`), so the findings hold for both.

**Method.** For each route x width: compare `document.documentElement.scrollWidth` with `window.innerWidth`, then walk every
rendered element (skipping `display:none` / `visibility:hidden` / zero-box) and record any whose
`getBoundingClientRect().right > innerWidth + 1` or `.left < -1`. Splash suppressed by seeding
`sessionStorage.splash_seen = "1"` in an init script plus `reducedMotion: "reduce"`.

**Offender classes.** Each flagged element is tagged:

- `layout` — real box overflow that can move the document's scroll width.
- `cursor` — the custom cursor's paper-ball `<span>`, parked at `left:-14px; top:-14px` until the first pointer move. Absolutely positioned, off the left edge, so it never creates a scrollbar. Present on every route/width. Not a layout defect.
- `svg-userspace` — a child of an `<svg>` with a scaled `viewBox`; `getBoundingClientRect()` reports the un-scaled user-space box, not painted pixels. Cross-checked against the rendered screenshot width — these do not overflow visually.

## Chromium — every route x 320 / 375 / 390 / 768 / 1024 / 1280 / 1440 / 1920

| Route | Width | innerWidth | doc scrollWidth | Overflow | layout | cursor | svg | Verdict |
|---|---|---|---|---|---|---|---|---|
| `/` | 320 | 320 | 327 | **+7px** | 4 | 1 | 1 | **OVERFLOW +7px** |
| `/about` | 320 | 320 | 327 | **+7px** | 4 | 1 | 1 | **OVERFLOW +7px** |
| `/experiments` | 320 | 320 | 327 | **+7px** | 4 | 1 | 1 | **OVERFLOW +7px** |
| `/postcards` | 320 | 320 | 327 | **+7px** | 4 | 1 | 1 | **OVERFLOW +7px** |
| `/journal` | 320 | 320 | 327 | **+7px** | 4 | 1 | 1 | **OVERFLOW +7px** |
| `/chat` | 320 | 320 | 327 | **+7px** | 4 | 1 | 4 | **OVERFLOW +7px** |
| `/work/hotel-rennschuh` | 320 | 320 | 327 | **+7px** | 4 | 1 | 7 | **OVERFLOW +7px** |
| `/work/leadflo` | 320 | 320 | 327 | **+7px** | 4 | 1 | 7 | **OVERFLOW +7px** |
| `/work/tam-calculator` | 320 | 320 | 327 | **+7px** | 4 | 1 | 7 | **OVERFLOW +7px** |
| `/work/nileshai` | 320 | 320 | 327 | **+7px** | 4 | 1 | 7 | **OVERFLOW +7px** |
| `/work/partypop` | 320 | 320 | 327 | **+7px** | 4 | 1 | 7 | **OVERFLOW +7px** |
| `/de` | 320 | 320 | 393 | **+73px** | 6 | 1 | 2 | **OVERFLOW +73px** |
| `/de/about` | 320 | 320 | 393 | **+73px** | 6 | 1 | 2 | **OVERFLOW +73px** |
| `/de/work/hotel-rennschuh` | 320 | 320 | 393 | **+73px** | 6 | 1 | 10 | **OVERFLOW +73px** |
| `/this-page-does-not-exist` | 320 | 320 | 320 | 0 | 0 | 0 | 0 | clean |
| `/` | 375 | 375 | 375 | 0 | 0 | 1 | 0 | clean |
| `/about` | 375 | 375 | 375 | 0 | 0 | 1 | 0 | clean |
| `/experiments` | 375 | 375 | 375 | 0 | 0 | 1 | 0 | clean |
| `/postcards` | 375 | 375 | 375 | 0 | 0 | 1 | 0 | clean |
| `/journal` | 375 | 375 | 375 | 0 | 0 | 1 | 0 | clean |
| `/chat` | 375 | 375 | 375 | 0 | 0 | 1 | 3 | clean |
| `/work/hotel-rennschuh` | 375 | 375 | 375 | 0 | 0 | 1 | 0 | clean |
| `/work/leadflo` | 375 | 375 | 375 | 0 | 0 | 1 | 0 | clean |
| `/work/tam-calculator` | 375 | 375 | 375 | 0 | 0 | 1 | 0 | clean |
| `/work/nileshai` | 375 | 375 | 375 | 0 | 0 | 1 | 0 | clean |
| `/work/partypop` | 375 | 375 | 375 | 0 | 0 | 1 | 0 | clean |
| `/de` | 375 | 375 | 393 | **+18px** | 3 | 1 | 1 | **OVERFLOW +18px** |
| `/de/about` | 375 | 375 | 393 | **+18px** | 3 | 1 | 1 | **OVERFLOW +18px** |
| `/de/work/hotel-rennschuh` | 375 | 375 | 393 | **+18px** | 3 | 1 | 6 | **OVERFLOW +18px** |
| `/this-page-does-not-exist` | 375 | 375 | 375 | 0 | 0 | 0 | 0 | clean |
| `/` | 390 | 390 | 390 | 0 | 0 | 1 | 0 | clean |
| `/about` | 390 | 390 | 390 | 0 | 0 | 1 | 0 | clean |
| `/experiments` | 390 | 390 | 390 | 0 | 0 | 1 | 0 | clean |
| `/postcards` | 390 | 390 | 390 | 0 | 0 | 1 | 0 | clean |
| `/journal` | 390 | 390 | 390 | 0 | 0 | 1 | 0 | clean |
| `/chat` | 390 | 390 | 390 | 0 | 0 | 1 | 3 | clean |
| `/work/hotel-rennschuh` | 390 | 390 | 390 | 0 | 0 | 1 | 0 | clean |
| `/work/leadflo` | 390 | 390 | 390 | 0 | 0 | 1 | 0 | clean |
| `/work/tam-calculator` | 390 | 390 | 390 | 0 | 0 | 1 | 0 | clean |
| `/work/nileshai` | 390 | 390 | 390 | 0 | 0 | 1 | 0 | clean |
| `/work/partypop` | 390 | 390 | 390 | 0 | 0 | 1 | 0 | clean |
| `/de` | 390 | 390 | 393 | **+3px** | 3 | 1 | 0 | **OVERFLOW +3px** |
| `/de/about` | 390 | 390 | 393 | **+3px** | 3 | 1 | 0 | **OVERFLOW +3px** |
| `/de/work/hotel-rennschuh` | 390 | 390 | 393 | **+3px** | 3 | 1 | 5 | **OVERFLOW +3px** |
| `/this-page-does-not-exist` | 390 | 390 | 390 | 0 | 0 | 0 | 0 | clean |
| `/` | 768 | 768 | 768 | 0 | 0 | 1 | 0 | clean |
| `/about` | 768 | 768 | 768 | 0 | 0 | 1 | 0 | clean |
| `/experiments` | 768 | 768 | 768 | 0 | 0 | 1 | 0 | clean |
| `/postcards` | 768 | 768 | 768 | 0 | 0 | 1 | 0 | clean |
| `/journal` | 768 | 768 | 768 | 0 | 0 | 1 | 0 | clean |
| `/chat` | 768 | 768 | 768 | 0 | 0 | 1 | 0 | clean |
| `/work/hotel-rennschuh` | 768 | 768 | 768 | 0 | 0 | 1 | 0 | clean |
| `/work/leadflo` | 768 | 768 | 768 | 0 | 0 | 1 | 0 | clean |
| `/work/tam-calculator` | 768 | 768 | 768 | 0 | 0 | 1 | 0 | clean |
| `/work/nileshai` | 768 | 768 | 768 | 0 | 0 | 1 | 0 | clean |
| `/work/partypop` | 768 | 768 | 768 | 0 | 0 | 1 | 0 | clean |
| `/de` | 768 | 768 | 768 | 0 | 0 | 1 | 0 | clean |
| `/de/about` | 768 | 768 | 768 | 0 | 0 | 1 | 0 | clean |
| `/de/work/hotel-rennschuh` | 768 | 768 | 768 | 0 | 0 | 1 | 0 | clean |
| `/this-page-does-not-exist` | 768 | 768 | 768 | 0 | 0 | 0 | 0 | clean |
| `/` | 1024 | 1024 | 1024 | 0 | 0 | 1 | 0 | clean |
| `/about` | 1024 | 1024 | 1024 | 0 | 0 | 1 | 0 | clean |
| `/experiments` | 1024 | 1024 | 1024 | 0 | 0 | 1 | 0 | clean |
| `/postcards` | 1024 | 1024 | 1024 | 0 | 0 | 1 | 0 | clean |
| `/journal` | 1024 | 1024 | 1024 | 0 | 0 | 1 | 0 | clean |
| `/chat` | 1024 | 1024 | 1024 | 0 | 0 | 1 | 0 | clean |
| `/work/hotel-rennschuh` | 1024 | 1024 | 1024 | 0 | 0 | 1 | 0 | clean |
| `/work/leadflo` | 1024 | 1024 | 1024 | 0 | 0 | 1 | 0 | clean |
| `/work/tam-calculator` | 1024 | 1024 | 1024 | 0 | 0 | 1 | 0 | clean |
| `/work/nileshai` | 1024 | 1024 | 1024 | 0 | 0 | 1 | 0 | clean |
| `/work/partypop` | 1024 | 1024 | 1024 | 0 | 0 | 1 | 0 | clean |
| `/de` | 1024 | 1024 | 1024 | 0 | 0 | 1 | 0 | clean |
| `/de/about` | 1024 | 1024 | 1024 | 0 | 0 | 1 | 0 | clean |
| `/de/work/hotel-rennschuh` | 1024 | 1024 | 1024 | 0 | 0 | 1 | 0 | clean |
| `/this-page-does-not-exist` | 1024 | 1024 | 1024 | 0 | 0 | 0 | 0 | clean |
| `/` | 1280 | 1280 | 1280 | 0 | 0 | 1 | 0 | clean |
| `/about` | 1280 | 1280 | 1280 | 0 | 0 | 1 | 0 | clean |
| `/experiments` | 1280 | 1280 | 1280 | 0 | 0 | 1 | 0 | clean |
| `/postcards` | 1280 | 1280 | 1280 | 0 | 0 | 1 | 0 | clean |
| `/journal` | 1280 | 1280 | 1280 | 0 | 0 | 1 | 0 | clean |
| `/chat` | 1280 | 1280 | 1280 | 0 | 0 | 1 | 0 | clean |
| `/work/hotel-rennschuh` | 1280 | 1280 | 1280 | 0 | 0 | 1 | 0 | clean |
| `/work/leadflo` | 1280 | 1280 | 1280 | 0 | 0 | 1 | 0 | clean |
| `/work/tam-calculator` | 1280 | 1280 | 1280 | 0 | 0 | 1 | 0 | clean |
| `/work/nileshai` | 1280 | 1280 | 1280 | 0 | 0 | 1 | 0 | clean |
| `/work/partypop` | 1280 | 1280 | 1280 | 0 | 0 | 1 | 0 | clean |
| `/de` | 1280 | 1280 | 1280 | 0 | 0 | 1 | 0 | clean |
| `/de/about` | 1280 | 1280 | 1280 | 0 | 0 | 1 | 0 | clean |
| `/de/work/hotel-rennschuh` | 1280 | 1280 | 1280 | 0 | 0 | 1 | 0 | clean |
| `/this-page-does-not-exist` | 1280 | 1280 | 1280 | 0 | 0 | 0 | 0 | clean |
| `/` | 1440 | 1440 | 1440 | 0 | 0 | 1 | 0 | clean |
| `/about` | 1440 | 1440 | 1440 | 0 | 0 | 1 | 0 | clean |
| `/experiments` | 1440 | 1440 | 1440 | 0 | 0 | 1 | 0 | clean |
| `/postcards` | 1440 | 1440 | 1440 | 0 | 0 | 1 | 0 | clean |
| `/journal` | 1440 | 1440 | 1440 | 0 | 0 | 1 | 0 | clean |
| `/chat` | 1440 | 1440 | 1440 | 0 | 0 | 1 | 0 | clean |
| `/work/hotel-rennschuh` | 1440 | 1440 | 1440 | 0 | 0 | 1 | 0 | clean |
| `/work/leadflo` | 1440 | 1440 | 1440 | 0 | 0 | 1 | 0 | clean |
| `/work/tam-calculator` | 1440 | 1440 | 1440 | 0 | 0 | 1 | 0 | clean |
| `/work/nileshai` | 1440 | 1440 | 1440 | 0 | 0 | 1 | 0 | clean |
| `/work/partypop` | 1440 | 1440 | 1440 | 0 | 0 | 1 | 0 | clean |
| `/de` | 1440 | 1440 | 1440 | 0 | 0 | 1 | 0 | clean |
| `/de/about` | 1440 | 1440 | 1440 | 0 | 0 | 1 | 0 | clean |
| `/de/work/hotel-rennschuh` | 1440 | 1440 | 1440 | 0 | 0 | 1 | 0 | clean |
| `/this-page-does-not-exist` | 1440 | 1440 | 1440 | 0 | 0 | 0 | 0 | clean |
| `/` | 1920 | 1920 | 1920 | 0 | 0 | 1 | 0 | clean |
| `/about` | 1920 | 1920 | 1920 | 0 | 0 | 1 | 0 | clean |
| `/experiments` | 1920 | 1920 | 1920 | 0 | 0 | 1 | 0 | clean |
| `/postcards` | 1920 | 1920 | 1920 | 0 | 0 | 1 | 0 | clean |
| `/journal` | 1920 | 1920 | 1920 | 0 | 0 | 1 | 0 | clean |
| `/chat` | 1920 | 1920 | 1920 | 0 | 0 | 1 | 0 | clean |
| `/work/hotel-rennschuh` | 1920 | 1920 | 1920 | 0 | 0 | 1 | 0 | clean |
| `/work/leadflo` | 1920 | 1920 | 1920 | 0 | 0 | 1 | 0 | clean |
| `/work/tam-calculator` | 1920 | 1920 | 1920 | 0 | 0 | 1 | 0 | clean |
| `/work/nileshai` | 1920 | 1920 | 1920 | 0 | 0 | 1 | 0 | clean |
| `/work/partypop` | 1920 | 1920 | 1920 | 0 | 0 | 1 | 0 | clean |
| `/de` | 1920 | 1920 | 1920 | 0 | 0 | 1 | 0 | clean |
| `/de/about` | 1920 | 1920 | 1920 | 0 | 0 | 1 | 0 | clean |
| `/de/work/hotel-rennschuh` | 1920 | 1920 | 1920 | 0 | 0 | 1 | 0 | clean |
| `/this-page-does-not-exist` | 1920 | 1920 | 1920 | 0 | 0 | 0 | 0 | clean |

### Offending elements (class `layout`) — Chromium — every route x 320 / 375 / 390 / 768 / 1024 / 1280 / 1440 / 1920

| Route | Width | Tag | Classes | left | right | Over | position | outerHTML (trimmed) |
|---|---|---|---|---|---|---|---|---|
| `/` | 320 | `span` | `self-start` | 40 | 327 | 7px | static | `<span class="self-start"><button type="button" data-cursor-label="For the group chat" class="inline-flex items-center py-1 text-[color:var(-` |
| `/` | 320 | `button` | `inline-flex items-center py-1 text-[color:var(--ink-mark,var(--color-seal))] whitespace-nowrap gap-2` | 40 | 327 | 7px | static | `<button type="button" data-cursor-label="For the group chat" class="inline-flex items-center py-1 text-[color:var(--ink-mark,var(--color-sea` |
| `/` | 320 | `svg` | `—` | 310 | 327 | 7px | static | `<svg viewBox="0 0 26 60" aria-hidden="true" style="display:block;width:calc(17px * var(--bl-scale, 1));height:calc(28px * var(--bl-scale, 1)` |
| `/` | 320 | `button` | `text-ink -mr-2.5 inline-flex size-11 items-center justify-center` | 282 | 326 | 6px | static | `<button type="button" aria-haspopup="dialog" aria-expanded="false" data-state="closed" data-slot="sheet-trigger" aria-label="Menu" class="te` |
| `/about` | 320 | `span` | `self-start` | 40 | 327 | 7px | static | `<span class="self-start"><button type="button" data-cursor-label="For the group chat" class="inline-flex items-center py-1 text-[color:var(-` |
| `/about` | 320 | `button` | `inline-flex items-center py-1 text-[color:var(--ink-mark,var(--color-seal))] whitespace-nowrap gap-2` | 40 | 327 | 7px | static | `<button type="button" data-cursor-label="For the group chat" class="inline-flex items-center py-1 text-[color:var(--ink-mark,var(--color-sea` |
| `/about` | 320 | `svg` | `—` | 310 | 327 | 7px | static | `<svg viewBox="0 0 26 60" aria-hidden="true" style="display:block;width:calc(17px * var(--bl-scale, 1));height:calc(28px * var(--bl-scale, 1)` |
| `/about` | 320 | `button` | `text-ink -mr-2.5 inline-flex size-11 items-center justify-center` | 282 | 326 | 6px | static | `<button type="button" aria-haspopup="dialog" aria-expanded="false" data-state="closed" data-slot="sheet-trigger" aria-label="Menu" class="te` |
| `/experiments` | 320 | `span` | `self-start` | 40 | 327 | 7px | static | `<span class="self-start"><button type="button" data-cursor-label="For the group chat" class="inline-flex items-center py-1 text-[color:var(-` |
| `/experiments` | 320 | `button` | `inline-flex items-center py-1 text-[color:var(--ink-mark,var(--color-seal))] whitespace-nowrap gap-2` | 40 | 327 | 7px | static | `<button type="button" data-cursor-label="For the group chat" class="inline-flex items-center py-1 text-[color:var(--ink-mark,var(--color-sea` |
| `/experiments` | 320 | `svg` | `—` | 310 | 327 | 7px | static | `<svg viewBox="0 0 26 60" aria-hidden="true" style="display:block;width:calc(17px * var(--bl-scale, 1));height:calc(28px * var(--bl-scale, 1)` |
| `/experiments` | 320 | `button` | `text-ink -mr-2.5 inline-flex size-11 items-center justify-center` | 282 | 326 | 6px | static | `<button type="button" aria-haspopup="dialog" aria-expanded="false" data-state="closed" data-slot="sheet-trigger" aria-label="Menu" class="te` |
| `/postcards` | 320 | `span` | `self-start` | 40 | 327 | 7px | static | `<span class="self-start"><button type="button" data-cursor-label="For the group chat" class="inline-flex items-center py-1 text-[color:var(-` |
| `/postcards` | 320 | `button` | `inline-flex items-center py-1 text-[color:var(--ink-mark,var(--color-seal))] whitespace-nowrap gap-2` | 40 | 327 | 7px | static | `<button type="button" data-cursor-label="For the group chat" class="inline-flex items-center py-1 text-[color:var(--ink-mark,var(--color-sea` |
| `/postcards` | 320 | `svg` | `—` | 310 | 327 | 7px | static | `<svg viewBox="0 0 26 60" aria-hidden="true" style="display:block;width:calc(17px * var(--bl-scale, 1));height:calc(28px * var(--bl-scale, 1)` |
| `/postcards` | 320 | `button` | `text-ink -mr-2.5 inline-flex size-11 items-center justify-center` | 282 | 326 | 6px | static | `<button type="button" aria-haspopup="dialog" aria-expanded="false" data-state="closed" data-slot="sheet-trigger" aria-label="Menu" class="te` |
| `/journal` | 320 | `span` | `self-start` | 40 | 327 | 7px | static | `<span class="self-start"><button type="button" data-cursor-label="For the group chat" class="inline-flex items-center py-1 text-[color:var(-` |
| `/journal` | 320 | `button` | `inline-flex items-center py-1 text-[color:var(--ink-mark,var(--color-seal))] whitespace-nowrap gap-2` | 40 | 327 | 7px | static | `<button type="button" data-cursor-label="For the group chat" class="inline-flex items-center py-1 text-[color:var(--ink-mark,var(--color-sea` |
| `/journal` | 320 | `svg` | `—` | 310 | 327 | 7px | static | `<svg viewBox="0 0 26 60" aria-hidden="true" style="display:block;width:calc(17px * var(--bl-scale, 1));height:calc(28px * var(--bl-scale, 1)` |
| `/journal` | 320 | `button` | `text-ink -mr-2.5 inline-flex size-11 items-center justify-center` | 282 | 326 | 6px | static | `<button type="button" aria-haspopup="dialog" aria-expanded="false" data-state="closed" data-slot="sheet-trigger" aria-label="Menu" class="te` |
| `/chat` | 320 | `span` | `self-start` | 40 | 327 | 7px | static | `<span class="self-start"><button type="button" data-cursor-label="For the group chat" class="inline-flex items-center py-1 text-[color:var(-` |
| `/chat` | 320 | `button` | `inline-flex items-center py-1 text-[color:var(--ink-mark,var(--color-seal))] whitespace-nowrap gap-2` | 40 | 327 | 7px | static | `<button type="button" data-cursor-label="For the group chat" class="inline-flex items-center py-1 text-[color:var(--ink-mark,var(--color-sea` |
| `/chat` | 320 | `svg` | `—` | 310 | 327 | 7px | static | `<svg viewBox="0 0 26 60" aria-hidden="true" style="display:block;width:calc(17px * var(--bl-scale, 1));height:calc(28px * var(--bl-scale, 1)` |
| `/chat` | 320 | `button` | `text-ink -mr-2.5 inline-flex size-11 items-center justify-center` | 282 | 326 | 6px | static | `<button type="button" aria-haspopup="dialog" aria-expanded="false" data-state="closed" data-slot="sheet-trigger" aria-label="Menu" class="te` |
| `/work/hotel-rennschuh` | 320 | `span` | `self-start` | 40 | 327 | 7px | static | `<span class="self-start"><button type="button" data-cursor-label="For the group chat" class="inline-flex items-center py-1 text-[color:var(-` |
| `/work/hotel-rennschuh` | 320 | `button` | `inline-flex items-center py-1 text-[color:var(--ink-mark,var(--color-seal))] whitespace-nowrap gap-2` | 40 | 327 | 7px | static | `<button type="button" data-cursor-label="For the group chat" class="inline-flex items-center py-1 text-[color:var(--ink-mark,var(--color-sea` |
| `/work/hotel-rennschuh` | 320 | `svg` | `—` | 310 | 327 | 7px | static | `<svg viewBox="0 0 26 60" aria-hidden="true" style="display:block;width:calc(17px * var(--bl-scale, 1));height:calc(28px * var(--bl-scale, 1)` |
| `/work/hotel-rennschuh` | 320 | `button` | `text-ink -mr-2.5 inline-flex size-11 items-center justify-center` | 282 | 326 | 6px | static | `<button type="button" aria-haspopup="dialog" aria-expanded="false" data-state="closed" data-slot="sheet-trigger" aria-label="Menu" class="te` |
| `/work/leadflo` | 320 | `span` | `self-start` | 40 | 327 | 7px | static | `<span class="self-start"><button type="button" data-cursor-label="For the group chat" class="inline-flex items-center py-1 text-[color:var(-` |
| `/work/leadflo` | 320 | `button` | `inline-flex items-center py-1 text-[color:var(--ink-mark,var(--color-seal))] whitespace-nowrap gap-2` | 40 | 327 | 7px | static | `<button type="button" data-cursor-label="For the group chat" class="inline-flex items-center py-1 text-[color:var(--ink-mark,var(--color-sea` |
| `/work/leadflo` | 320 | `svg` | `—` | 310 | 327 | 7px | static | `<svg viewBox="0 0 26 60" aria-hidden="true" style="display:block;width:calc(17px * var(--bl-scale, 1));height:calc(28px * var(--bl-scale, 1)` |
| `/work/leadflo` | 320 | `button` | `text-ink -mr-2.5 inline-flex size-11 items-center justify-center` | 282 | 326 | 6px | static | `<button type="button" aria-haspopup="dialog" aria-expanded="false" data-state="closed" data-slot="sheet-trigger" aria-label="Menu" class="te` |
| `/work/tam-calculator` | 320 | `span` | `self-start` | 40 | 327 | 7px | static | `<span class="self-start"><button type="button" data-cursor-label="For the group chat" class="inline-flex items-center py-1 text-[color:var(-` |
| `/work/tam-calculator` | 320 | `button` | `inline-flex items-center py-1 text-[color:var(--ink-mark,var(--color-seal))] whitespace-nowrap gap-2` | 40 | 327 | 7px | static | `<button type="button" data-cursor-label="For the group chat" class="inline-flex items-center py-1 text-[color:var(--ink-mark,var(--color-sea` |
| `/work/tam-calculator` | 320 | `svg` | `—` | 310 | 327 | 7px | static | `<svg viewBox="0 0 26 60" aria-hidden="true" style="display:block;width:calc(17px * var(--bl-scale, 1));height:calc(28px * var(--bl-scale, 1)` |
| `/work/tam-calculator` | 320 | `button` | `text-ink -mr-2.5 inline-flex size-11 items-center justify-center` | 282 | 326 | 6px | static | `<button type="button" aria-haspopup="dialog" aria-expanded="false" data-state="closed" data-slot="sheet-trigger" aria-label="Menu" class="te` |
| `/work/nileshai` | 320 | `span` | `self-start` | 40 | 327 | 7px | static | `<span class="self-start"><button type="button" data-cursor-label="For the group chat" class="inline-flex items-center py-1 text-[color:var(-` |
| `/work/nileshai` | 320 | `button` | `inline-flex items-center py-1 text-[color:var(--ink-mark,var(--color-seal))] whitespace-nowrap gap-2` | 40 | 327 | 7px | static | `<button type="button" data-cursor-label="For the group chat" class="inline-flex items-center py-1 text-[color:var(--ink-mark,var(--color-sea` |
| `/work/nileshai` | 320 | `svg` | `—` | 310 | 327 | 7px | static | `<svg viewBox="0 0 26 60" aria-hidden="true" style="display:block;width:calc(17px * var(--bl-scale, 1));height:calc(28px * var(--bl-scale, 1)` |
| `/work/nileshai` | 320 | `button` | `text-ink -mr-2.5 inline-flex size-11 items-center justify-center` | 282 | 326 | 6px | static | `<button type="button" aria-haspopup="dialog" aria-expanded="false" data-state="closed" data-slot="sheet-trigger" aria-label="Menu" class="te` |
| `/work/partypop` | 320 | `span` | `self-start` | 40 | 327 | 7px | static | `<span class="self-start"><button type="button" data-cursor-label="For the group chat" class="inline-flex items-center py-1 text-[color:var(-` |
| `/work/partypop` | 320 | `button` | `inline-flex items-center py-1 text-[color:var(--ink-mark,var(--color-seal))] whitespace-nowrap gap-2` | 40 | 327 | 7px | static | `<button type="button" data-cursor-label="For the group chat" class="inline-flex items-center py-1 text-[color:var(--ink-mark,var(--color-sea` |
| `/work/partypop` | 320 | `svg` | `—` | 310 | 327 | 7px | static | `<svg viewBox="0 0 26 60" aria-hidden="true" style="display:block;width:calc(17px * var(--bl-scale, 1));height:calc(28px * var(--bl-scale, 1)` |
| `/work/partypop` | 320 | `button` | `text-ink -mr-2.5 inline-flex size-11 items-center justify-center` | 282 | 326 | 6px | static | `<button type="button" aria-haspopup="dialog" aria-expanded="false" data-state="closed" data-slot="sheet-trigger" aria-label="Menu" class="te` |
| `/de` | 320 | `span` | `self-start` | 40 | 393 | 73px | static | `<span class="self-start"><button type="button" data-cursor-label="Für den Gruppenchat" class="inline-flex items-center py-1 text-[color:var(` |
| `/de` | 320 | `button` | `inline-flex items-center py-1 text-[color:var(--ink-mark,var(--color-seal))] whitespace-nowrap gap-2` | 40 | 393 | 73px | static | `<button type="button" data-cursor-label="Für den Gruppenchat" class="inline-flex items-center py-1 text-[color:var(--ink-mark,var(--color-se` |
| `/de` | 320 | `svg` | `—` | 376 | 393 | 73px | static | `<svg viewBox="0 0 26 60" aria-hidden="true" style="display:block;width:calc(17px * var(--bl-scale, 1));height:calc(28px * var(--bl-scale, 1)` |
| `/de` | 320 | `span` | `inline-block overflow-visible leading-none` | 65 | 368 | 48px | static | `<span class="inline-block overflow-visible leading-none"><span class="sr-only">Link zu diesem Portfolio kopieren</span><svg viewBox="0 12 40` |
| `/de` | 320 | `svg` | `—` | 65 | 368 | 48px | static | `<svg viewBox="0 12 404 40" aria-hidden="true" style="display:block;width:calc(252.9px * var(--bl-scale, 1) * var(--brush-scale, 1));height:a` |
| `/de/about` | 320 | `span` | `self-start` | 40 | 393 | 73px | static | `<span class="self-start"><button type="button" data-cursor-label="Für den Gruppenchat" class="inline-flex items-center py-1 text-[color:var(` |
| `/de/about` | 320 | `button` | `inline-flex items-center py-1 text-[color:var(--ink-mark,var(--color-seal))] whitespace-nowrap gap-2` | 40 | 393 | 73px | static | `<button type="button" data-cursor-label="Für den Gruppenchat" class="inline-flex items-center py-1 text-[color:var(--ink-mark,var(--color-se` |
| `/de/about` | 320 | `svg` | `—` | 376 | 393 | 73px | static | `<svg viewBox="0 0 26 60" aria-hidden="true" style="display:block;width:calc(17px * var(--bl-scale, 1));height:calc(28px * var(--bl-scale, 1)` |
| `/de/about` | 320 | `span` | `inline-block overflow-visible leading-none` | 65 | 368 | 48px | static | `<span class="inline-block overflow-visible leading-none"><span class="sr-only">Link zu diesem Portfolio kopieren</span><svg viewBox="0 12 40` |
| `/de/about` | 320 | `svg` | `—` | 65 | 368 | 48px | static | `<svg viewBox="0 12 404 40" aria-hidden="true" style="display:block;width:calc(252.9px * var(--bl-scale, 1) * var(--brush-scale, 1));height:a` |
| `/de/work/hotel-rennschuh` | 320 | `span` | `self-start` | 40 | 393 | 73px | static | `<span class="self-start"><button type="button" data-cursor-label="Für den Gruppenchat" class="inline-flex items-center py-1 text-[color:var(` |
| `/de/work/hotel-rennschuh` | 320 | `button` | `inline-flex items-center py-1 text-[color:var(--ink-mark,var(--color-seal))] whitespace-nowrap gap-2` | 40 | 393 | 73px | static | `<button type="button" data-cursor-label="Für den Gruppenchat" class="inline-flex items-center py-1 text-[color:var(--ink-mark,var(--color-se` |
| `/de/work/hotel-rennschuh` | 320 | `svg` | `—` | 376 | 393 | 73px | static | `<svg viewBox="0 0 26 60" aria-hidden="true" style="display:block;width:calc(17px * var(--bl-scale, 1));height:calc(28px * var(--bl-scale, 1)` |
| `/de/work/hotel-rennschuh` | 320 | `span` | `inline-block overflow-visible leading-none` | 65 | 368 | 48px | static | `<span class="inline-block overflow-visible leading-none"><span class="sr-only">Link zu diesem Portfolio kopieren</span><svg viewBox="0 12 40` |
| `/de/work/hotel-rennschuh` | 320 | `svg` | `—` | 65 | 368 | 48px | static | `<svg viewBox="0 12 404 40" aria-hidden="true" style="display:block;width:calc(252.9px * var(--bl-scale, 1) * var(--brush-scale, 1));height:a` |
| `/de` | 375 | `span` | `self-start` | 40 | 393 | 18px | static | `<span class="self-start"><button type="button" data-cursor-label="Für den Gruppenchat" class="inline-flex items-center py-1 text-[color:var(` |
| `/de` | 375 | `button` | `inline-flex items-center py-1 text-[color:var(--ink-mark,var(--color-seal))] whitespace-nowrap gap-2` | 40 | 393 | 18px | static | `<button type="button" data-cursor-label="Für den Gruppenchat" class="inline-flex items-center py-1 text-[color:var(--ink-mark,var(--color-se` |
| `/de` | 375 | `svg` | `—` | 376 | 393 | 18px | static | `<svg viewBox="0 0 26 60" aria-hidden="true" style="display:block;width:calc(17px * var(--bl-scale, 1));height:calc(28px * var(--bl-scale, 1)` |
| `/de/about` | 375 | `span` | `self-start` | 40 | 393 | 18px | static | `<span class="self-start"><button type="button" data-cursor-label="Für den Gruppenchat" class="inline-flex items-center py-1 text-[color:var(` |
| `/de/about` | 375 | `button` | `inline-flex items-center py-1 text-[color:var(--ink-mark,var(--color-seal))] whitespace-nowrap gap-2` | 40 | 393 | 18px | static | `<button type="button" data-cursor-label="Für den Gruppenchat" class="inline-flex items-center py-1 text-[color:var(--ink-mark,var(--color-se` |
| `/de/about` | 375 | `svg` | `—` | 376 | 393 | 18px | static | `<svg viewBox="0 0 26 60" aria-hidden="true" style="display:block;width:calc(17px * var(--bl-scale, 1));height:calc(28px * var(--bl-scale, 1)` |
| `/de/work/hotel-rennschuh` | 375 | `span` | `self-start` | 40 | 393 | 18px | static | `<span class="self-start"><button type="button" data-cursor-label="Für den Gruppenchat" class="inline-flex items-center py-1 text-[color:var(` |
| `/de/work/hotel-rennschuh` | 375 | `button` | `inline-flex items-center py-1 text-[color:var(--ink-mark,var(--color-seal))] whitespace-nowrap gap-2` | 40 | 393 | 18px | static | `<button type="button" data-cursor-label="Für den Gruppenchat" class="inline-flex items-center py-1 text-[color:var(--ink-mark,var(--color-se` |
| `/de/work/hotel-rennschuh` | 375 | `svg` | `—` | 376 | 393 | 18px | static | `<svg viewBox="0 0 26 60" aria-hidden="true" style="display:block;width:calc(17px * var(--bl-scale, 1));height:calc(28px * var(--bl-scale, 1)` |
| `/de` | 390 | `span` | `self-start` | 40 | 393 | 3px | static | `<span class="self-start"><button type="button" data-cursor-label="Für den Gruppenchat" class="inline-flex items-center py-1 text-[color:var(` |
| `/de` | 390 | `button` | `inline-flex items-center py-1 text-[color:var(--ink-mark,var(--color-seal))] whitespace-nowrap gap-2` | 40 | 393 | 3px | static | `<button type="button" data-cursor-label="Für den Gruppenchat" class="inline-flex items-center py-1 text-[color:var(--ink-mark,var(--color-se` |
| `/de` | 390 | `svg` | `—` | 376 | 393 | 3px | static | `<svg viewBox="0 0 26 60" aria-hidden="true" style="display:block;width:calc(17px * var(--bl-scale, 1));height:calc(28px * var(--bl-scale, 1)` |
| `/de/about` | 390 | `span` | `self-start` | 40 | 393 | 3px | static | `<span class="self-start"><button type="button" data-cursor-label="Für den Gruppenchat" class="inline-flex items-center py-1 text-[color:var(` |
| `/de/about` | 390 | `button` | `inline-flex items-center py-1 text-[color:var(--ink-mark,var(--color-seal))] whitespace-nowrap gap-2` | 40 | 393 | 3px | static | `<button type="button" data-cursor-label="Für den Gruppenchat" class="inline-flex items-center py-1 text-[color:var(--ink-mark,var(--color-se` |
| `/de/about` | 390 | `svg` | `—` | 376 | 393 | 3px | static | `<svg viewBox="0 0 26 60" aria-hidden="true" style="display:block;width:calc(17px * var(--bl-scale, 1));height:calc(28px * var(--bl-scale, 1)` |
| `/de/work/hotel-rennschuh` | 390 | `span` | `self-start` | 40 | 393 | 3px | static | `<span class="self-start"><button type="button" data-cursor-label="Für den Gruppenchat" class="inline-flex items-center py-1 text-[color:var(` |
| `/de/work/hotel-rennschuh` | 390 | `button` | `inline-flex items-center py-1 text-[color:var(--ink-mark,var(--color-seal))] whitespace-nowrap gap-2` | 40 | 393 | 3px | static | `<button type="button" data-cursor-label="Für den Gruppenchat" class="inline-flex items-center py-1 text-[color:var(--ink-mark,var(--color-se` |
| `/de/work/hotel-rennschuh` | 390 | `svg` | `—` | 376 | 393 | 3px | static | `<svg viewBox="0 0 26 60" aria-hidden="true" style="display:block;width:calc(17px * var(--bl-scale, 1));height:calc(28px * var(--bl-scale, 1)` |

## Chromium — landscape phone 844x390

| Route | Width | innerWidth | doc scrollWidth | Overflow | layout | cursor | svg | Verdict |
|---|---|---|---|---|---|---|---|---|
| `/` | 844 | 844 | 844 | 0 | 0 | 1 | 0 | clean |
| `/about` | 844 | 844 | 844 | 0 | 0 | 1 | 0 | clean |
| `/chat` | 844 | 844 | 844 | 0 | 0 | 1 | 0 | clean |

## Chromium — tablet landscape 1024x768

| Route | Width | innerWidth | doc scrollWidth | Overflow | layout | cursor | svg | Verdict |
|---|---|---|---|---|---|---|---|---|
| `/` | 1024 | 1024 | 1024 | 0 | 0 | 1 | 0 | clean |
| `/about` | 1024 | 1024 | 1024 | 0 | 0 | 1 | 0 | clean |
| `/chat` | 1024 | 1024 | 1024 | 0 | 0 | 1 | 0 | clean |

## Chromium — very wide 2560x1440

| Route | Width | innerWidth | doc scrollWidth | Overflow | layout | cursor | svg | Verdict |
|---|---|---|---|---|---|---|---|---|
| `/` | 2560 | 2560 | 2560 | 0 | 0 | 1 | 0 | clean |
| `/work/hotel-rennschuh` | 2560 | 2560 | 2560 | 0 | 0 | 1 | 0 | clean |

## WebKit — every route x 390 / 1280

| Route | Width | innerWidth | doc scrollWidth | Overflow | layout | cursor | svg | Verdict |
|---|---|---|---|---|---|---|---|---|
| `/` | 390 | 390 | 390 | 0 | 0 | 1 | 0 | clean |
| `/about` | 390 | 390 | 390 | 0 | 0 | 1 | 0 | clean |
| `/experiments` | 390 | 390 | 390 | 0 | 0 | 1 | 0 | clean |
| `/postcards` | 390 | 390 | 390 | 0 | 0 | 1 | 0 | clean |
| `/journal` | 390 | 390 | 390 | 0 | 0 | 1 | 0 | clean |
| `/chat` | 390 | 390 | 390 | 0 | 0 | 1 | 3 | clean |
| `/work/hotel-rennschuh` | 390 | 390 | 390 | 0 | 0 | 1 | 0 | clean |
| `/work/leadflo` | 390 | 390 | 390 | 0 | 0 | 1 | 0 | clean |
| `/work/tam-calculator` | 390 | 390 | 390 | 0 | 0 | 1 | 0 | clean |
| `/work/nileshai` | 390 | 390 | 390 | 0 | 0 | 1 | 0 | clean |
| `/work/partypop` | 390 | 390 | 390 | 0 | 0 | 1 | 0 | clean |
| `/de` | 390 | 390 | 393 | **+3px** | 3 | 1 | 0 | **OVERFLOW +3px** |
| `/de/about` | 390 | 390 | 393 | **+3px** | 3 | 1 | 0 | **OVERFLOW +3px** |
| `/de/work/hotel-rennschuh` | 390 | 390 | 393 | **+3px** | 3 | 1 | 5 | **OVERFLOW +3px** |
| `/this-page-does-not-exist` | 390 | 390 | 390 | 0 | 0 | 0 | 0 | clean |
| `/` | 1280 | 1280 | 1280 | 0 | 0 | 1 | 0 | clean |
| `/about` | 1280 | 1280 | 1280 | 0 | 0 | 1 | 0 | clean |
| `/experiments` | 1280 | 1280 | 1280 | 0 | 0 | 1 | 0 | clean |
| `/postcards` | 1280 | 1280 | 1280 | 0 | 0 | 1 | 0 | clean |
| `/journal` | 1280 | 1280 | 1280 | 0 | 0 | 1 | 0 | clean |
| `/chat` | 1280 | 1280 | 1280 | 0 | 0 | 1 | 0 | clean |
| `/work/hotel-rennschuh` | 1280 | 1280 | 1280 | 0 | 0 | 1 | 0 | clean |
| `/work/leadflo` | 1280 | 1280 | 1280 | 0 | 0 | 1 | 0 | clean |
| `/work/tam-calculator` | 1280 | 1280 | 1280 | 0 | 0 | 1 | 0 | clean |
| `/work/nileshai` | 1280 | 1280 | 1280 | 0 | 0 | 1 | 0 | clean |
| `/work/partypop` | 1280 | 1280 | 1280 | 0 | 0 | 1 | 0 | clean |
| `/de` | 1280 | 1280 | 1280 | 0 | 0 | 1 | 0 | clean |
| `/de/about` | 1280 | 1280 | 1280 | 0 | 0 | 1 | 0 | clean |
| `/de/work/hotel-rennschuh` | 1280 | 1280 | 1280 | 0 | 0 | 1 | 0 | clean |
| `/this-page-does-not-exist` | 1280 | 1280 | 1280 | 0 | 0 | 0 | 0 | clean |

### Offending elements (class `layout`) — WebKit — every route x 390 / 1280

| Route | Width | Tag | Classes | left | right | Over | position | outerHTML (trimmed) |
|---|---|---|---|---|---|---|---|---|
| `/de` | 390 | `span` | `self-start` | 40 | 393 | 3px | static | `<span class="self-start"><button type="button" data-cursor-label="Für den Gruppenchat" class="inline-flex items-center py-1 text-[color:var(` |
| `/de` | 390 | `button` | `inline-flex items-center py-1 text-[color:var(--ink-mark,var(--color-seal))] whitespace-nowrap gap-2` | 40 | 393 | 3px | static | `<button type="button" data-cursor-label="Für den Gruppenchat" class="inline-flex items-center py-1 text-[color:var(--ink-mark,var(--color-se` |
| `/de` | 390 | `svg` | `—` | 376 | 393 | 3px | static | `<svg viewBox="0 0 26 60" aria-hidden="true" style="display:block;width:calc(17px * var(--bl-scale, 1));height:calc(28px * var(--bl-scale, 1)` |
| `/de/about` | 390 | `span` | `self-start` | 40 | 393 | 3px | static | `<span class="self-start"><button type="button" data-cursor-label="Für den Gruppenchat" class="inline-flex items-center py-1 text-[color:var(` |
| `/de/about` | 390 | `button` | `inline-flex items-center py-1 text-[color:var(--ink-mark,var(--color-seal))] whitespace-nowrap gap-2` | 40 | 393 | 3px | static | `<button type="button" data-cursor-label="Für den Gruppenchat" class="inline-flex items-center py-1 text-[color:var(--ink-mark,var(--color-se` |
| `/de/about` | 390 | `svg` | `—` | 376 | 393 | 3px | static | `<svg viewBox="0 0 26 60" aria-hidden="true" style="display:block;width:calc(17px * var(--bl-scale, 1));height:calc(28px * var(--bl-scale, 1)` |
| `/de/work/hotel-rennschuh` | 390 | `span` | `self-start` | 40 | 393 | 3px | static | `<span class="self-start"><button type="button" data-cursor-label="Für den Gruppenchat" class="inline-flex items-center py-1 text-[color:var(` |
| `/de/work/hotel-rennschuh` | 390 | `button` | `inline-flex items-center py-1 text-[color:var(--ink-mark,var(--color-seal))] whitespace-nowrap gap-2` | 40 | 393 | 3px | static | `<button type="button" data-cursor-label="Für den Gruppenchat" class="inline-flex items-center py-1 text-[color:var(--ink-mark,var(--color-se` |
| `/de/work/hotel-rennschuh` | 390 | `svg` | `—` | 376 | 393 | 3px | static | `<svg viewBox="0 0 26 60" aria-hidden="true" style="display:block;width:calc(17px * var(--bl-scale, 1));height:calc(28px * var(--bl-scale, 1)` |

## Summary

- Route x width x engine combinations measured: **158**
- Combinations with real document-level horizontal overflow: **23**
- Combinations with errors: **0**

### The one real defect

Every document-level overflow traces to the same element: the footer's **"Copy link to this portfolio"**
`BracketLink` button (`components/copy-link.tsx` -> `components/ink/bracket-link.tsx:154`).

It carries `whitespace-nowrap`, and its label is a brush-drawn `<svg>` with a hard pixel width
(`width: calc(<N>px * var(--bl-scale, 1))`). The label can neither wrap nor shrink, so it sets a hard
minimum width for the whole page.

| Locale | Button width | Page minimum | Overflows at |
|---|---|---|---|
| EN ("Copy link to this portfolio") | 287px | 327px | 320 (+7px) |
| DE ("Link zu diesem Portfolio kopieren") | 353px | 393px | 320 (+73px), 375 (+18px), 390 (+3px) |

The German label is the more serious one: it overflows on iPhone SE (375) and iPhone 12/13/14 (390),
both mainstream viewports. At 768 and above every route is clean in both locales.

## Supporting measurements

```
WIDE home: {"mainW":1700,"mainLeft":430,"footW":1700,"footLeft":430,"pageMax":"1700px"}
WIDE work-hotel-rennschuh: {"mainW":1700,"mainLeft":430,"footW":1700,"footLeft":430,"pageMax":"1700px"}
DARK 390 home: {"prefersDark":true,"bodyBg":"rgb(237, 229, 216)","bodyFg":"rgb(28, 25, 23)","htmlCS":"normal","metaCS":"none","controls":[],"cursorMounted":true}
DARK 390 chat: {"prefersDark":true,"bodyBg":"rgb(237, 229, 216)","bodyFg":"rgb(28, 25, 23)","htmlCS":"normal","metaCS":"none","controls":[{"t":"input","type":"text","bg":"rgba(0, 0, 0, 0)","c":"rgb(246, 241, 232)","border":"rgba(28, 25, 23, 0.12)"}],"cursorMounted":true}
DARK 390 about: {"prefersDark":true,"bodyBg":"rgb(237, 229, 216)","bodyFg":"rgb(28, 25, 23)","htmlCS":"normal","metaCS":"none","controls":[],"cursorMounted":true}
DARK 1280 home: {"prefersDark":true,"bodyBg":"rgb(237, 229, 216)","bodyFg":"rgb(28, 25, 23)","htmlCS":"normal","metaCS":"none","controls":[],"cursorMounted":true}
DARK 1280 chat: {"prefersDark":true,"bodyBg":"rgb(237, 229, 216)","bodyFg":"rgb(28, 25, 23)","htmlCS":"normal","metaCS":"none","controls":[{"t":"input","type":"text","bg":"rgba(0, 0, 0, 0)","c":"rgb(246, 241, 232)","border":"rgba(28, 25, 23, 0.12)"}],"cursorMounted":true}
DARK 1280 about: {"prefersDark":true,"bodyBg":"rgb(237, 229, 216)","bodyFg":"rgb(28, 25, 23)","htmlCS":"normal","metaCS":"none","controls":[],"cursorMounted":true}
PRINT work-hotel-rennschuh: {"header":"none/visible","nav":"flex/visible","footer":"block/visible","main":"block/visible","fixedCount":1,"fixed":[{"tag":"span","cls":"pointer-events-none fixed top-0 left-0 z-[60]"}],"stickyCount":2,"imgCount":7,"imgsLoaded":7,"lazyImgs":6,"svgCount":100,"filteredSvgGroups":46,"cursorAttr":true,"bodyH":10272,"bodyBg":"rgb(237, 229, 216)"}
PRINT home: {"header":"none/visible","nav":"flex/visible","footer":"block/visible","main":"block/visible","fixedCount":1,"fixed":[{"tag":"span","cls":"pointer-events-none fixed top-0 left-0 z-[60]"}],"stickyCount":2,"imgCount":4,"imgsLoaded":4,"lazyImgs":3,"svgCount":82,"filteredSvgGroups":22,"cursorAttr":true,"bodyH":2001,"bodyBg":"rgb(237, 229, 216)"}
WEBKIT-FEATURES: {"ua":"Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/26.6 Safari/605.1.15","backdropUnprefixed":true,"backdropPrefixed":true,"stickySupport":true,"dvhSupport":true,"svgFilterDefs":15,"turbulence":19,"displacement":17,"brushSvgBoxes":[{"w":0,"h":0},{"w":0,"h":0},{"w":0,"h":0},{"w":0,"h":0},{"w":2,"h":24},{"w":269,"h":7}]}
WEBKIT-HEADER-390: {"backdropFilter":"blur(8px)","webkitBackdropFilter":"blur(8px)","position":"sticky","top":"0px","bg":"lab(91.313797 1.1752 7.37668 / 0.95)"}
WEBKIT-STICKY-RAIL 1440 /work/hotel-rennschuh: before={"pos":"sticky","top":32} afterScroll={"pos":"sticky","top":32,"scrollY":1500}
CHROMIUM-STICKY-RAIL 1440: before={"pos":"sticky","top":32} afterScroll={"pos":"sticky","top":32,"scrollY":1500}
CHROMIUM-FEATURES: {"backdropUnprefixed":true,"dvhSupport":true}
```

## Coverage notes and caveats

- **Firefox could not be measured.** Playwright's bundled Firefox (`firefox-1543`) will not start on this
  machine: `Start-Process` returns *"The application has failed to start because its side-by-side
  configuration is incorrect"*, and Playwright surfaces it as `browserType.launch: spawn UNKNOWN`. The
  binary and `mozglue.dll` are both present, so this is a Windows SxS / VC++ runtime fault on the host,
  not a site problem. No system Firefox is installed to fall back to. Firefox remains **unverified**.

- **WebKit screenshots were taken twice.** The first pass captured pages before hydration finished, so the
  `LocalClock` components rendered as bare city names with no time. That was a capture-timing artifact, not
  a WebKit bug: with a 2.5s settle the clocks populate identically in both engines
  (`Intl.DateTimeFormat` resolves every configured zone in WebKit). The files in `screenshots/webkit/`
  are the second pass, with the longer settle.

- **The 404 screenshots were re-taken.** The first pass hit an earlier server process on port 3100 that
  served the stock Next.js "This page could not be found" page. Against the verified production server
  (`next start`, Next 16.3.5) the branded `app/global-not-found.tsx` renders correctly at every width, with
  `scrollWidth === innerWidth`. `screenshots/chromium/404-*.png` are the corrected captures.

- **The splash screen** keys off `sessionStorage` (`SPLASH_SEEN_KEY = "splash_seen"` in `lib/constants.ts`),
  not `localStorage`, and only mounts on the home route. Both stores were seeded in an init script, and
  `reducedMotion: "reduce"` was set as a second guard — the splash also self-disables under reduced motion.
