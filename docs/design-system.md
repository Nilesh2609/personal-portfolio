# Design system — "Ink, paper, and one gesture"

Source: Claude Design project `547a3dfb-1bdf-4ddc-ab66-aecf97999009`
("Portfolio brand identity design"), artboard `Brand Style Tile.dc.html`.
Pull updates with the `DesignSync` tool (`get_file`).

Reference: sumi-e · warm editorial.

## Palette

Paper and ink carry ~90% of any screen. Target ink-to-paper ratio 62 / 22 / 12 / 4.

| Token | Hex | Role |
|---|---|---|
| Rice paper | `#F6F1E8` | base surface |
| Paper deep | `#EFE8DB` | quiet sections |
| Canvas | `#EDE5D8` | outer backdrop |
| Sumi ink | `#1C1917` | type, the stroke |
| Ink soft | `#4A423B` | body copy |
| Warm taupe | `#9C8E7E` | labels, meta |
| Dusty terracotta | `#B07C63` | case study tint |
| Muted olive | `#77785C` | second tint |
| Seal red | `#9E3B2E` | accent — **< 2% of surface** |

Seal red alternates: `#8B3A33`, `#B04A33`, `#7C3A2F`.

## Typography

- **Newsreader** 300/400 (serif) — display only: case study titles, pull quotes. 52 / 46 / 40 / 34 / 28 / 21.
- **Nunito Sans** 400/600 — the voice. Body 17 / 15, line-height 1.7. Section labels 13 caps, `.12em`.
- **DM Mono** 400/500 — labels and marginalia. 11 / 10, `.16em` or `.1em`.

Marginalia set: `[ 01 / 06 ]` `→` `· · ·` `~` `{ read 6 min }` `<- back`

## Motifs

**Signature mark** — one vertical brushstroke SVG beside the name. Draws top → bottom
over 1.4–1.8s, once per session. Ink only, never an accent colour. Minimum height 28px;
below that use the seal alone. Lockups: 240px primary, 34px nav + seal, 22px footer at 75% ink.

**Brushstroke dividers** — replace every horizontal rule. Three weights only:
heavy (16px, chapter break), medium (9px, `.72` opacity, section), hairline (6px, `.5` opacity, 46% width, caption).

**Seal stamp** — the only red. Rotated square, −4° to −9°, sizes 10 / 16 / 34px.
Never outlined. Marks a case study as read. Opacity 1 on paper, `.9` on tint.

**Hover trace** — nav links only; a brush underline wipes in over `.42s cubic-bezier(.22,.68,.14,1)`.
Cards use the seal instead. One interactive element type per surface.

Do NOT use the stroke for: hero backgrounds, full-bleed texture, repeats,
or more than one stroke per viewport.

## SVG filters

Roughen edges via `feTurbulence` + `feDisplacementMap`:

- `fray` — baseFrequency `0.045 0.7`, octaves 3, seed 7, scale 5 (main strokes)
- `frayDry` — baseFrequency `0.09 1.1`, octaves 4, seed 21, scale 8 (dry-brush overlay)
- `frayFine` — baseFrequency `0.14 0.9`, octaves 3, seed 4, scale 3 (seals, hairlines)

## Motion

- `drawDown` — `scaleY(0)` → `scaleY(1)`, `cubic-bezier(.22,.68,.14,1)`, clip-path driven
- `sealIn` — fade + `scale(.85) rotate(-9deg)` → `scale(1) rotate(-4deg)`, 1s
- `fadeUp` — 6px rise
