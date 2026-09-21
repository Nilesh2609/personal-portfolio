# axe-core summary — section C (Accessibility, WCAG 2.2 AA)

Engine: axe-core 4.13.0 via @axe-core/playwright, Chromium (Playwright).
Tags: `wcag2a, wcag2aa, wcag21a, wcag21aa, wcag22aa`. Target: http://localhost:3100 (local production server).
Each page was given 2500 ms after `networkidle` so the splash screen finished before the scan.

## Result: 0 violations on 44/44 route x width combinations.

| route | width | HTTP | violation id | impact | nodes | failing selector | HTML snippet |
|---|---|---|---|---|---|---|---|
| en / | 1280x800 | 200 | _none_ | — | 0 | — | — |
| en /about | 1280x800 | 200 | _none_ | — | 0 | — | — |
| en /experiments | 1280x800 | 200 | _none_ | — | 0 | — | — |
| en /postcards | 1280x800 | 200 | _none_ | — | 0 | — | — |
| en /journal | 1280x800 | 200 | _none_ | — | 0 | — | — |
| en /chat | 1280x800 | 200 | _none_ | — | 0 | — | — |
| en /work/hotel-rennschuh | 1280x800 | 200 | _none_ | — | 0 | — | — |
| en /work/leadflo | 1280x800 | 200 | _none_ | — | 0 | — | — |
| en /work/tam-calculator | 1280x800 | 200 | _none_ | — | 0 | — | — |
| en /work/nileshai | 1280x800 | 200 | _none_ | — | 0 | — | — |
| en /work/partypop | 1280x800 | 200 | _none_ | — | 0 | — | — |
| de / | 1280x800 | 200 | _none_ | — | 0 | — | — |
| de /about | 1280x800 | 200 | _none_ | — | 0 | — | — |
| de /experiments | 1280x800 | 200 | _none_ | — | 0 | — | — |
| de /journal | 1280x800 | 200 | _none_ | — | 0 | — | — |
| de /chat | 1280x800 | 200 | _none_ | — | 0 | — | — |
| de /work/hotel-rennschuh | 1280x800 | 200 | _none_ | — | 0 | — | — |
| de /work/leadflo | 1280x800 | 200 | _none_ | — | 0 | — | — |
| de /work/tam-calculator | 1280x800 | 200 | _none_ | — | 0 | — | — |
| de /work/nileshai | 1280x800 | 200 | _none_ | — | 0 | — | — |
| de /work/partypop | 1280x800 | 200 | _none_ | — | 0 | — | — |
| en / | 390x844 | 200 | _none_ | — | 0 | — | — |
| en /about | 390x844 | 200 | _none_ | — | 0 | — | — |
| en /experiments | 390x844 | 200 | _none_ | — | 0 | — | — |
| en /postcards | 390x844 | 200 | _none_ | — | 0 | — | — |
| en /journal | 390x844 | 200 | _none_ | — | 0 | — | — |
| en /chat | 390x844 | 200 | _none_ | — | 0 | — | — |
| en /work/hotel-rennschuh | 390x844 | 200 | _none_ | — | 0 | — | — |
| en /work/leadflo | 390x844 | 200 | _none_ | — | 0 | — | — |
| en /work/tam-calculator | 390x844 | 200 | _none_ | — | 0 | — | — |
| en /work/nileshai | 390x844 | 200 | _none_ | — | 0 | — | — |
| en /work/partypop | 390x844 | 200 | _none_ | — | 0 | — | — |
| de / | 390x844 | 200 | _none_ | — | 0 | — | — |
| de /about | 390x844 | 200 | _none_ | — | 0 | — | — |
| de /experiments | 390x844 | 200 | _none_ | — | 0 | — | — |
| de /postcards | 390x844 | 200 | _none_ | — | 0 | — | — |
| de /journal | 390x844 | 200 | _none_ | — | 0 | — | — |
| de /chat | 390x844 | 200 | _none_ | — | 0 | — | — |
| de /work/hotel-rennschuh | 390x844 | 200 | _none_ | — | 0 | — | — |
| de /work/leadflo | 390x844 | 200 | _none_ | — | 0 | — | — |
| de /work/tam-calculator | 390x844 | 200 | _none_ | — | 0 | — | — |
| de /work/nileshai | 390x844 | 200 | _none_ | — | 0 | — | — |
| de /work/partypop | 390x844 | 200 | _none_ | — | 0 | — | — |
| de /postcards | 1280x800 | 200 | _none_ | — | 0 | — | — |

> `de /postcards` at 1280x800 timed out on the first pass (`networkidle` not reached in 45 s) and was re-run with `domcontentloaded` + 4 s settle: HTTP 200, 0 violations, 23 passes, 1 incomplete. Raw file: `axe/de-postcards-1280.json`.

## Rules that ran and passed (en / @1280, representative)

`aria-allowed-attr`, `aria-conditional-attr`, `aria-deprecated-role`, `aria-hidden-body`, `aria-hidden-focus`, `aria-prohibited-attr`, `aria-required-attr`, `aria-roles`, `aria-valid-attr-value`, `aria-valid-attr`, `avoid-inline-spacing`, `button-name`, `bypass`, `color-contrast`, `document-title`, `html-has-lang`, `html-lang-valid`, `image-alt`, `link-in-text-block`, `link-name`, `list`, `listitem`, `meta-viewport`, `nested-interactive`, `target-size`

Also 38 rules inapplicable (no matching elements).

## Incomplete (axe could not decide — needs the manual contrast table)

Every route returns exactly one incomplete rule: **`color-contrast`**, 24-31 nodes per route.

| reason | node count (en / @1280) | meaning |
|---|---|---|
| `imgNode` — "background color could not be determined because element contains an image node" | 30 | Brush SVG `<text>` and text sitting on the torn-paper / ink-filter layers. **axe cannot evaluate SVG text at all** — see `contrast.md` for the computed values. |
| `nonBmp` — "element content contains only non-text characters" | 1 | `<span aria-hidden="true">✦</span>` in the case-card meta row. Decorative, correctly `aria-hidden`. |

Representative incomplete nodes:

```
selector: .gap-2\.5[aria-label="Nilesh Suvarna — home"][data-cursor-label="That's me"] > .inline-block.leading-none > svg[viewBox="0 0 182 82"] > g[clip-path="url(#sgReve
html:     <text x="4" y="60" fill="var(--color-seal)" stroke="var(--color-seal)" stroke-width="2.2" stroke-linejoin="round" paint-order="stroke" filter="url(#sgInkRough)"
reason:   Element's background color could not be determined because element contains an image node
data:     {"contrastRatio":0,"fontSize":"46.5pt (62px)","fontWeight":"normal","messageKey":"imgNode","expectedContrastRatio":"3:1"}

selector: .\[--bl-scale\:\.8\] > a[data-cursor-label="Say hello"][data-cursor-egg="email"][data-cursor-label-egg="Just email me"] > .overflow-visible.inline-block.leading
html:     <text x="2" y="36" filter="url(#brktRoughText)" fill="var(--ink-mark, var(--color-seal))" stroke="var(--ink-mark, var(--color-seal))" stroke-width="0" stroke-li
reason:   Element's background color could not be determined because element contains an image node
data:     {"contrastRatio":0,"fontSize":"27.0pt (36px)","fontWeight":"normal","messageKey":"imgNode","expectedContrastRatio":"3:1"}

selector: .text-on-ink-muted
html:     <span aria-hidden="true" data-cursor-label="Nothing yet" class="text-on-ink-muted font-mono text-[11px] leading-none tracking-[.4em]">· · ·</span>
reason:   Element's background color could not be determined because element contains an image node
data:     {"contrastRatio":0,"fontSize":"8.3pt (11px)","fontWeight":"normal","messageKey":"imgNode","expectedContrastRatio":"4.5:1"}

selector: .text-on-ink-soft
html:     <p class="text-on-ink-soft m-0 text-sm leading-[1.45] text-pretty">Nothing logged yet — the first journal entries are being written.</p>
reason:   Element's background color could not be determined because element contains an image node
data:     {"contrastRatio":0,"fontSize":"10.5pt (14px)","fontWeight":"normal","messageKey":"imgNode","expectedContrastRatio":"4.5:1"}

selector: a[data-cursor-slug="hotel-rennschuh"] > .gap-\[13px\].px-7.pt-7 > .-mt-0\.5.text-\[18px\].flex-wrap > .items-baseline.gap-1\.5.inline-flex:nth-child(2) > .top-\
html:     <span aria-hidden="true" class="relative top-[.16em]">✦</span>
reason:   Element content contains only non-text characters
data:     {"messageKey":"nonBmp"}

selector: text[y="76"]
html:     <text x="4" y="76">Driven by passion for</text>
reason:   Element's background color could not be determined because element contains an image node
data:     {"contrastRatio":0,"fontSize":"58.5pt (78px)","fontWeight":"normal","messageKey":"imgNode","expectedContrastRatio":"3:1"}

selector: text[x="14"]
html:     <text x="14" y="168">designing a better future</text>
reason:   Element's background color could not be determined because element contains an image node
data:     {"contrastRatio":0,"fontSize":"58.5pt (78px)","fontWeight":"normal","messageKey":"imgNode","expectedContrastRatio":"3:1"}

```

## Interactive states scanned

| state | reached? | how | axe violations |
|---|---|---|---|
| Postcard composer, opened | yes | clicked the only `main button` ("Create your postcard"); input count 0 -> 3 | 0 |
| Mobile menu / sheet, opened (390x844) | yes | clicked `header button`; `[role=dialog]` count 0 -> 1 | not scanned separately — keyboard/focus behaviour recorded instead |
| About favourites tabs, each of 5 | yes | clicked each `[role=tab]` | 0, 0, 0, 0, 0 |
| Language toggle, focused | yes | tab-walk stops 12-13 on every route | 0 |
| Postcard **posted** / wall after submit | **no** | requires `POST /api/postcards` — out of scope by instruction | n/a |
| Chat with a bot reply on screen | **no** | requires `POST /api/chat` — out of scope by instruction | n/a |
| Chat error / `role=status` "thinking" indicator | **no** | only rendered while a POST is in flight | n/a |
| Composer validation error (`role=alert`) | **no** | fires on the submit path, which POSTs | n/a — verified by source read, `composer.tsx:363-378` |
| Postcard flip / `Wall` card backs | **no** | wall is empty on this server (`copy.wallEmpty` branch) | n/a |