/**
 * Rebuilds the brush face subset in app/fonts/.
 *
 *   node scripts/subset-brush-font.mjs
 *
 * Nanum Brush Script is a Korean-capable face; even its Latin cut is 58 KB, and
 * it sits on the critical path of every page because every heading uses it. The
 * site draws a known, finite set of characters in it — postcard and chat text,
 * the only places a visitor's own words appear, are set in the serif and mono
 * faces — so it can be subset down to what is actually drawn.
 *
 * Run this after adding copy that needs a character the subset does not carry.
 * A missing glyph does not error: the text quietly falls back to `cursive`, so
 * check the headings after any change to the charset.
 *
 * The charset is every printable ASCII character (so digits and punctuation are
 * covered whatever the copy does), plus German and accented letters, plus every
 * non-ASCII character found anywhere in the dictionaries and lib/. That is a
 * deliberate superset: it costs a few hundred bytes and removes a whole class
 * of silent breakage.
 */
import fs from "node:fs";
import path from "node:path";

const OUT = "app/fonts/nanum-brush-script-subset.woff2";
const CHARSET_OUT = "app/fonts/charset.txt";
const ROOTS = ["app/[lang]/dictionaries", "lib"];
const UA =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36";

function sourceFiles() {
  const out = [];
  const walk = (dir) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const p = path.join(dir, entry.name);
      if (entry.isDirectory()) walk(p);
      else if (entry.name.endsWith(".ts") || entry.name.endsWith(".tsx"))
        out.push(p);
    }
  };
  for (const r of ROOTS) if (fs.existsSync(r)) walk(r);
  return out;
}

function charset() {
  const chars = new Set();
  for (let i = 0x20; i <= 0x7e; i++) chars.add(String.fromCharCode(i));
  for (const c of "äöüÄÖÜß") chars.add(c);
  for (const c of "áàâéèêíìîóòôúùûñçÁÀÂÉÈÊÍÓÚÑÇ") chars.add(c);
  for (const c of "—–…‘’“”„«»·•✦→←×°©®™") chars.add(c);
  for (const file of sourceFiles()) {
    for (const c of fs.readFileSync(file, "utf8")) {
      if (c.codePointAt(0) > 126) chars.add(c);
    }
  }
  return [...chars]
    .sort((a, b) => a.codePointAt(0) - b.codePointAt(0))
    .join("");
}

const text = charset();
const cssUrl =
  "https://fonts.googleapis.com/css2?family=Nanum+Brush+Script&text=" +
  encodeURIComponent(text);

const css = await fetch(cssUrl, { headers: { "User-Agent": UA } }).then((r) => {
  if (!r.ok) throw new Error(`Google Fonts CSS returned ${r.status}`);
  return r.text();
});

const match = css.match(/src:\s*url\(([^)]+)\)/);
if (!match) throw new Error("no font URL in the returned CSS");

const res = await fetch(match[1], { headers: { "User-Agent": UA } });
const buf = Buffer.from(await res.arrayBuffer());
if (buf.subarray(0, 4).toString("latin1") !== "wOF2") {
  throw new Error("downloaded file is not a woff2");
}

const previous = fs.existsSync(OUT) ? fs.statSync(OUT).size : 0;
fs.writeFileSync(OUT, buf);
fs.writeFileSync(CHARSET_OUT, text);

console.log(`${text.length} characters -> ${OUT}`);
console.log(`${buf.length} bytes${previous ? ` (was ${previous})` : ""}`);
