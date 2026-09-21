# Fonts

## nanum-brush-script-subset.woff2

**Nanum Brush Script**, © Sandoll Communications, licensed under the
[SIL Open Font License 1.1](https://openfontlicense.org/). The OFL permits
redistribution of the font, including subsets, so long as the licence travels
with it — this file is that notice.

Source: <https://fonts.google.com/specimen/Nanum+Brush+Script>

### Why it is here rather than loaded from `next/font/google`

Nanum Brush Script is a Korean-capable face. Even its Latin cut is **58 KB**,
and it is on the critical path of every page because every heading is set in it.
This subset carries only the characters the site draws and is **17 KB**.

`next/font/google` in this version of Next has no `text` option, so the subset
is built with the Google Fonts CSS API — the same source, asking for a specific
character set — and served through `next/font/local`. Self-hosting also keeps
the promise made on `/privacy`: no request reaches Google when someone opens a
page.

### Regenerating

```
node scripts/subset-brush-font.mjs
```

Run it after adding copy that needs a character the subset does not carry.
`charset.txt` records what the current file was built from.

A missing glyph does not raise an error — the text silently falls back to
`cursive`. If a heading suddenly looks wrong, that is the first thing to check.

Postcard messages and chatbot replies are the only places a visitor's own words
appear, and both are set in the serif and mono faces, so arbitrary text never
reaches this font.
