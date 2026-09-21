# German localisation review

Reviewed 2026-09-19. Judged as a native German speaker reading a designer's portfolio in a
professional/business context (German hiring manager, first visit).

Scope: `app/[lang]/dictionaries/de.ts`, `app/[lang]/dictionaries/cursor/de.ts`,
`lib/projects/*/de.ts`, `lib/favourites.ts`, `lib/experiments.ts`, `lib/time-of-day.ts`,
`components/wip-banner.tsx`. Rendered output checked at `http://localhost:3100/de/*`.

Ratings: **OK** = a native would write this · **awkward** = understood but reads translated ·
**wrong** = grammar error, false friend, or changes the meaning.

---

## 1. Untranslated strings

### 1.1 `lib/projects/partypop/de.ts` — the whole page is English

The `card` is translated; the `page` object is verbatim English, flagged by a TODO at line 16.
Rendered at `/de/work/partypop` the page shows German section headings (`Überblick`,
`Warum ich es gebaut habe`) wrapped around English body copy, plus two English headings
(`The idea`, `How it works`, `What I took from it`) coming from the dictionary — see 1.2.

| Line | String |
|---|---|
| 16 | `// TODO(de): translate this page. It carries the English copy until then.` |
| 18 | `headline: "My First Build"` |
| 20 | `link.label: "Try it"` |
| 22 | `link.mark.text: "Try it"` |
| 24 | `lead: "An AI that turns a budget and a theme into a kids' party plan. My first time designing something and then building it myself."` |
| 25 | `role: ["Just me, designing and vibe coding"]` |
| 27 | `details: [{ label: "status", value: "Live" }]` — label also lowercase |
| 29–30 | `idea.heading: "A birthday party is a multi-week project and gets tough for parents to handle."` |
| 31 | `idea.emphasis: ["multi-week project"]` |
| 33 | `idea.body[0]: "Pinterest boards, WhatsApp RSVPs, vendor calls, …"` |
| 37–38 | `why.heading: "I'd never taken anything past a prototype. This one just had to get live."` |
| 39 | `why.emphasis: ["get live"]` |
| 41 | `why.body[0]: "I kept stalling on what to build, …"` |
| 46 | `steps[0].label: "Budget and theme in"` |
| 47 | `steps[0].body: "You tell it what you're spending …"` |
| 50 | `steps[1].label: "Perplexity does the research"` |
| 51 | `steps[1].body: "It pulls real options rather than …"` |
| 54 | `steps[2].label: "Convex holds it together"` |
| 55 | `steps[2].body: "Picked it to move fast. …"` |
| 59 | `takeaway.heading: "I stopped designing for a handoff."` |
| 61 | `takeaway.body[0]: "Knowing I'd be the one building it changed what I designed. …"` |

**21 untranslated strings on one page.**

### 1.2 `app/[lang]/dictionaries/de.ts` — three section headings

These render as the table-of-contents entries and section titles on **every side-project page**
(partypop and nileshai), so they are visible even once partypop itself is translated.

| Line | String | Suggested |
|---|---|---|
| 191 | `// TODO(de): translate the idea, steps and takeaway labels.` | remove after fixing |
| 192 | `idea: "The idea"` | `"Die Idee"` |
| 194 | `steps: "How it works"` | `"So funktioniert es"` |
| 196 | `takeaway: "What I took from it"` | `"Was ich mitgenommen habe"` |

### 1.3 `lib/favourites.ts` — image credits

`cropped` left English in the German block (7 occurrences). German: `Ausschnitt`.

| Line | String |
|---|---|
| 225 | `"jasontheexploder · CC BY 3.0 · cropped"` |
| 231 | `"Анна Нэсси · CC BY-SA 3.0 · cropped"` |
| 237 | `"Austin Osuide · CC BY 2.0 · cropped"` |
| 267 | `"SriSriChinmaya · CC BY-SA 4.0 · cropped"` |
| 273 | `"Dietmar Rabich · CC BY-SA 4.0 · cropped"` |
| 279 | `"Diliff · CC BY-SA 3.0 · cropped"` |
| 285 | `"Pudelek (Marcin Szala) · CC BY-SA 3.0 · cropped"` |

### 1.4 English product jargon left in German copy

| File:line | String | Verdict |
|---|---|---|
| `lib/projects/leadflo/de.ts:23` | `"0 to 1"` (hero tag) | Untranslated **and** inconsistent — see 5. Use `"0 → 1"`. |
| `lib/projects/tam-calculator/de.ts:24` | `"0 to 1"` (hero tag) | Same. The card at line 12 already says `"0 → 1"`. |
| `lib/projects/leadflo/de.ts:52` | `… ∙ Designsystem ∙ Handoff` | `Handoff` untranslated while the card tag at line 11 says `Übergabe`. Use `Entwickler-Übergabe`. |
| `lib/projects/tam-calculator/de.ts:312` | `… das strukturierte Design und der Handoff …` | Same term, third rendering. |
| `lib/projects/leadflo/de.ts:234` | `alt: "Client Management"` | Alt text, English. → `Kundenverwaltung` |
| `lib/projects/leadflo/de.ts:246` | `alt: "Account-Insights in RightLeads"` | Half-translated. → `Account-Einblicke in RightLeads` |
| `lib/projects/leadflo/de.ts:252` | `alt: "Gift-Card-Überblick"` | Half-translated. → `Übersicht der Gutscheine` |
| `lib/projects/tam-calculator/de.ts:282` | `alt: "Eingaben für den Serviceable Available Market"` | Acceptable (term of art), but note. |

### 1.5 Deliberate English (no action)

- `app/[lang]/dictionaries/de.ts:175,178` — `readAction: "Read in English"` is the *target*
  language's own label on the switch link. Correct by design.
- `app/[lang]/dictionaries/cursor/de.ts:51–52` — `switchLanguage` is intentionally identical in
  both dictionaries (see the comment in `cursor/en.ts:50`). It does mean a German reader gets the
  English cursor label `"Same thing, in English"`; that is the joke, and it works.
- `app/[lang]/dictionaries/cursor/de.ts:55` — `"Ja, wirklich"` is German on purpose in both.
- `Design Engineer`, `Product Designer`, `Demand Generation`, `Business Development Reps`,
  `RevOps`, `Cursor`, `Convex`, `Claude Code`, `Stack`, `Reviews` — established loanwords or
  proper nouns. Fine.

---

## 2. du / Sie

**Verdict: the German copy uses `du` throughout, and it is 100 % consistent.** A grep for
`Sie / Ihnen / Ihre / Ihr` across every DE file returns only third-person-plural pronouns
(`hotel-rennschuh/de.ts:180,236`, `leadflo/de.ts:169,280`,
`tam-calculator/de.ts:104,175,239`, `de.ts:257`), never an address form. There is **not a single
Sie-form to fix.** This is the strongest single result in the audit.

Register judgement: `du` is the right call. German product-design and startup culture is
overwhelmingly `du`, and the site's voice — first person, dry, self-deprecating — would break
under `Sie`. A hiring manager at a Berlin or Hamburg product company will not blink.

The case-study body copy is descriptive and addresses nobody, so it reads as neutral business
German regardless. That is the standard pattern and not an inconsistency.

### 2.1 Real inconsistencies within the `du` register

| File:line | Problem |
|---|---|
| `de.ts:117` vs `de.ts:202` | The **same English sentence** is rendered two different ways. L117: `"Zeig der Welt, dass du hier warst — Stadt wählen, unterschreiben, an die Wand hängen."` mixes a du-imperative (`Zeig`) with three infinitive-imperatives (`wählen, unterschreiben, hängen`). L202 renders it correctly throughout: `"… wähl deine Stadt, unterschreib sie und häng sie an die Wand."` Make L117 match L202. |
| `de.ts:214` | `signatureHint: "Auf der Karte unterschrieben"` — the English is an instruction (`Sign on the card`), the German is a past participle, i.e. a statement. Mood error. → `"Auf der Karte unterschreiben"` |
| `de.ts:208` | `name: "Unterschrieben"` as the label of a *name input*. Past participle used as a field label. → `"Unterschrift"` |
| `cursor/de.ts:44` | `partypop: "Plan eine Party"` — bare-stem imperative reads as the noun `Plan`. → `"Plane eine Party"` |
| `cursor/de.ts:45` | `"hotel-rennschuh": "Buch ein Zimmer"` — reads as the noun `Buch` (book). → `"Buche ein Zimmer"` |
| `nileshai/de.ts:35` | `"Wechsel den Operator-Modus"` — the preferred imperative is `Wechsle`. Minor. |

---

## 3. Naturalness & register — string by string

Only non-OK strings are listed. Everything not listed here was read and rated OK; the explicit
pass list is in section 9.

### 3.1 `app/[lang]/dictionaries/de.ts`

| Line | Current | Rating | Why it fails | Suggested rewrite |
|---|---|---|---|---|
| 6 | `Produktdesigner, der die Sache auch zu Ende baut.` | **wrong** | Calque. German idiom is *etwas zu Ende bringen* / *zu Ende denken*; **`eine Sache zu Ende bauen` is not German**. `die Sache` is also vague where the English `the whole thing` is concrete. This string is the `<meta description>` — it is what Google shows. | `Produktdesigner, der es nicht beim Entwurf lässt.` — or plainer: `Produktdesigner, der seine Entwürfe auch selbst baut.` |
| 12 | `Angetrieben von der Leidenschaft, eine bessere Zukunft zu gestalten — ich glaube, Design schafft Kultur, …` | awkward | Grammatical, but the em dash splices two unrelated clauses; German prefers a full stop or a colon here. The comma before `und Werte bestimmen` is superfluous. | `Angetrieben von der Leidenschaft, eine bessere Zukunft zu gestalten. Ich glaube: Design schafft Kultur, Kultur prägt Werte und Werte bestimmen unsere Zukunft.` |
| 15 | `auf der Suche nach dem Nächsten` | **wrong** | Two problems. (1) `der Nächste` capitalised is, in German, first and foremost *one's neighbour/fellow man* — `Liebe deinen Nächsten`. The biblical reading fires before the intended one. (2) It never says *job*, so even on the charitable reading it is vague where the English is concrete. Sits directly under the role line in the hero — the second thing a recruiter reads. | Poetic, keeps the tone: **`auf der Suche nach dem nächsten Kapitel`**. Unambiguous for recruiters: `offen für die nächste Rolle`. |
| 35, 65 | `Mit Bot chatten` | awkward | Missing article — telegram-style English word order. German needs one. | `Mit dem Bot chatten` |
| 30, 60 | `Meine Arbeit` | awkward | `Arbeit` (singular) means *my job / my labour*. A German portfolio labels its body of work `Arbeiten` or `Projekte`. | `Meine Arbeiten` (or `Projekte`) |
| 80 | `von Hand gemacht` | **wrong** | The English is `human generated work` — the claim is *human, not AI*. `von Hand gemacht` means *artisanal, handcrafted*, which is a different claim and mildly odd for software. It also sits one scroll below a banner announcing that the words were machine-assisted. | **`von Menschenhand`** — keeps the poetry and restores the human-vs-AI sense. |
| 81 | `erstellt in Deutschland` | awkward | `erstellen` is Amtsdeutsch (you *erstellst* a form, an invoice, a report). Flat next to the rest of the footer. | `in Deutschland entstanden` |
| 92 | `… in Hotellerie, B2B-SaaS und E-Commerce gebaut …` | **wrong** | **Missing article**: German requires `in der Hotellerie`. | `… in der Hotellerie, im B2B-SaaS-Bereich und im E-Commerce gebaut …` |
| 94 | `Wohnhaft in Göttingen, …` | awkward | `wohnhaft` is registration-office German. It appears on Meldebescheinigungen, not portfolios. | `Zu Hause in Göttingen, …` |
| 94 | `… einem M.Sc. in UX Management & Design der PFH.` | awkward | Bare genitive after a compound title is ambiguous. | `… einem M.Sc. in UX Management & Design von der PFH.` |
| 94 | `Offen für Rollen in Produkt, UX und Design Engineering` | awkward | `Rollen` is an anglicism; German job ads say `Positionen` or `Stellen`. `in Produkt` also needs a noun. This sentence is the single most load-bearing one for a German recruiter (work permit + relocation) and should be the cleanest on the site. | `Offen für Positionen im Produkt-, UX- und Design-Engineering-Bereich` |
| 131 | `Wissen zuletzt aktualisiert · 15. Mai` | awkward | Word-for-word calque of `Last Knowledge updated`. German has a fixed idiom for this. | `Wissensstand · 15. Mai` |
| 140 | `Frag mich zur Arbeit, zum Prozess oder danach, was als Nächstes kommt.` | **wrong** | **Wrong preposition.** `fragen` governs `nach`; `jemanden zu etwas fragen` is business jargon at best and does not work with this list. | `Frag nach der Arbeit, dem Prozess oder danach, was als Nächstes kommt.` |
| 162 | `Antworten stammen aus meinen eigenen Notizen — er sagt es, wenn er etwas nicht weiß` | awkward | First person (`meinen`) then `er` with no antecedent in the sentence; in German `er` will be read as pointing back to a masculine noun and there isn't one. | `Antworten stammen aus meinen eigenen Notizen — und der Bot sagt es, wenn er etwas nicht weiß` |
| 166, 168 | `zurück zur Arbeit` | **wrong** | **`Zurück zur Arbeit!` is a fixed German idiom meaning "stop slacking, get back to work."** It will read as a joke at the reader's expense. The intended sense is *back to the portfolio*. This is the back-link on every single case-study page. | `zurück zu den Arbeiten` — or `zurück zur Übersicht` |
| 198 | `nextLead: "Sieh dir an: "` | awkward | Prefixes a full main clause, producing `Sieh dir an: Ich habe Website und Buchungsstrecke … neu gestaltet.` The colon is a workaround for a construction German does not share. | `Als Nächstes: ` — or drop the lead-in and let the one-liner stand. |
| 202 | `Lass die Welt wissen, dass du hier warst` | awkward | Calque of *let the world know*. Understood, but audibly translated. | `Zeig, dass du hier warst` |
| 206 | `city: "Von wo du schreibst"` | awkward | `von wo` is colloquial/regional; standard German is `woher`. | `Woher du schreibst` |
| 211 | `message: "Teile einen Gedanken"` | awkward | Calque of *share a thought*. `teilen` in German is for links and posts, not thoughts. | `Schreib einen Gedanken` |
| 221 | `messageHeader: "Dieser Raum für Mitteilungen"` | **wrong** | Ungrammatical as a standalone caption — a demonstrative with no predicate. A real German postcard is printed `Raum für Mitteilungen`. | `Raum für Mitteilungen` |
| 224 | `card.from: "Von"` | awkward | Correct, but the printed convention on a German postcard is `Absender`. | `Absender` |
| 227 | `Trag ein, von wo du schreibst, bevor du sie abschickst.` | **wrong** | `von wo` (see 206) plus a **dangling `sie`** — no feminine antecedent anywhere in the sentence. | `Trag ein, woher du schreibst, bevor du die Karte abschickst.` |
| 228 | `Vergiss nicht zu unterschreiben, bevor du sie abschickst.` | awkward | Same dangling `sie`. | `… bevor du die Karte abschickst.` |
| 257 | `reviewNote: "Sie kommt sofort an die Wand."` | awkward | Same dangling `Sie`, and sentence-initial `Sie` will be read as the formal address for a beat — the one place in the site where the `du/Sie` question even arises. | `Die Karte kommt sofort an die Wand.` |
| 279 | `notFound.body: "Hier ist noch nichts gebaut"` | awkward | Zustandspassiv without an agent reads incomplete. | `Hier ist noch nichts entstanden` |

### 3.2 `app/[lang]/dictionaries/cursor/de.ts`

| Line | Current | Rating | Why it fails | Suggested rewrite |
|---|---|---|---|---|
| 8 | `Du hast alle gesehen` | awkward | Missing object pronoun; German wants `sie` to close the phrase. | `Du hast sie alle gesehen` |
| 13 | `Die längere Version von mir` | awkward | Calque of *The longer me*. `Version von mir` suggests a software release of a person. | `Die lange Fassung` |
| 23 | `Vernetzen, schätze ich` | awkward | `schätze ich` as a sentence tag is a direct import of *I guess*; German uses `vermutlich` / `wohl`. | `Vernetzen, vermutlich` |
| 29 | `Anscheinend am Arbeiten` | awkward | `am + Infinitiv` is the Rheinische Verlaufsform — regional and colloquial; in a portfolio it reads careless rather than playful. | `Arbeitet offenbar` |
| 36–38 | `Dort ist Morgen` / `Dort ist Nachmittag` / `Dort ist Abend` | **wrong** | **Missing expletive `es`.** German says `Dort ist es Morgen`. Without it the line parses as a nominal fragment, and `Morgen` briefly reads as the adverb *tomorrow*. | `Dort ist es Morgen` / `… Nachmittag` / `… Abend` |
| 47 | `Zurück zur Arbeit` | **wrong** | Same idiom collision as `de.ts:166`. | `Zurück zu den Arbeiten` |
| 60 | `Danke fürs Verständnis` | awkward (strategic) | Grammatically fine. But it is the hover label on the translation disclaimer — a second apology stacked on the first. | Remove with the banner (see section 7). |
| 64 | `Guter Tag war das` | **wrong** | Word-order calque of *Good day, that*. German does not front an adjective-noun phrase this way; it reads broken, not casual. | `War ein guter Tag` |
| 70 | `Da gewesen, oder bald` | awkward | Fragment calque of *Been, or going*. The two halves do not share a structure in German. | `War da, oder will hin` |

### 3.3 `lib/projects/hotel-rennschuh/de.ts`

The strongest of the three case studies. Most of it reads as written-in-German.

| Line | Current | Rating | Why it fails | Suggested rewrite |
|---|---|---|---|---|
| 122 | `Die Buchungsstrecke erzeugte unnötige kognitive Last.` | **wrong** | `cognitive load` is **`kognitive Belastung`** in German. `kognitive Last` is a calque and is not the term of art. | `Die Buchungsstrecke erzeugte unnötige kognitive Belastung.` |
| 134 | `label: "Ziele + Nordstern"` | **wrong** | `North Star metric` does not translate as `Nordstern`, which is the astronomical object (and, in Germany, an insurance brand). Renders in the table of contents. Same error at `leadflo/de.ts:119`, `tam-calculator/de.ts:134`. | `Ziele + Leitstern` — or keep the loan: `Ziele + North Star` |
| 186 | `Eine Website, die Gästen hilft, das Wichtige zu finden und mit Zuversicht zu buchen.` | **wrong** | **False friend.** `Zuversicht` is optimism about the future, not confidence in a decision. *Book with confidence* → `sicher buchen`. This is a section pull quote. | `… das Wichtige zu finden und sicher zu buchen.` |
| 234 | `Ein reibungsloserer Weg zur Buchung.` | awkward | `reibungsloserer` — a stacked comparative that is legal but very hard to read. | `Ein reibungsloser Weg zur Buchung.` |
| 250 | `label: "Reflexionen"` | awkward | Calque of *Reflections*. In German `Reflexion` is the optical phenomenon or academic self-reflection; as a case-study section it reads translated. Also at `leadflo:257`, `tam-calculator:316`, and in each page's contents rail. | `Rückblick` — or `Was ich mitgenommen habe` |
| 21 | `Lokale Unternehmen durch bessere digitale Erlebnisse stärken` | borderline | `digitale Erlebnisse` (plural) is a calque, though it has currency in German UX writing. Acceptable. | optionally `… durch ein besseres digitales Erlebnis stärken` |
| 71, 170, 207 | `Gap-Analyse` | borderline | Used in German consulting; `Lückenanalyse` also exists. Consistent, so leave it. | — |

### 3.4 `lib/projects/leadflo/de.ts`

| Line | Current | Rating | Why it fails | Suggested rewrite |
|---|---|---|---|---|
| 20, 32, 78, 179, 187, 194 | `vereint` / `vereinter Arbeitsbereich` / `ein vereintes Tool` | **wrong** (×6) | `vereint` means *united* in the political/human sense — *Vereinte Nationen*, *ein vereintes Deutschland*. Systems and tools are `vereinheitlicht`, `zusammengeführt` or simply `einheitlich`. Line 20 is the **hero headline of the case study**, the largest type on the page. | headline: `BDR-Workflows in einem zusammengeführten Kampagnen-Arbeitsbereich beschleunigen`; L78 `Tools zusammengeführt`; L194 `Ein zusammengeführtes Tool`; alt texts `Der zusammengeführte …` |
| 64 | `Ein Arbeitsbereich, durchdacht verbunden.` | **wrong** | `durchdacht verbunden` is not a German collocation — an adverb-plus-participle pair that does not license. Summary heading. | `Ein Arbeitsbereich, sinnvoll verknüpft.` |
| 108 | `BDRs verloren Zeit durch Tool-Hopping.` | **wrong** | `Tool-Hopping` is not a German word and is barely an English one. Section heading. | `BDRs verloren Zeit beim ständigen Wechsel zwischen Tools.` |
| 128 | `… in einer verbundenen Erfahrung zusammenführen.` | **wrong** | `Erfahrung` is the *product experience* calque — see 5.3. In German `Erfahrung` means personal experience or seniority; the product sense is `Erlebnis`, and this construction (`eine verbundene Erfahrung`) does not exist. | `… in einem zusammenhängenden Erlebnis zusammenführen.` |
| 143, 199 | `Ich habe den Kampagnenablauf … kartiert` / `Diese Beziehungen zu kartieren` | **wrong** | `kartieren` is cartography (or biology). *Mapping a process* is `nachzeichnen`, `aufzeichnen` or `abbilden`. L143 is a section heading. | `Ich habe den Kampagnenablauf gemeinsam mit den Menschen nachgezeichnet, die ihn nutzten.` / `Diese Beziehungen abzubilden …` |
| 114 | `Datensätze waren doppelt.` | awkward | Thin; German wants a verb of existence. | `Datensätze lagen doppelt vor.` |
| 280 | `… leichter verständlich und leichter erledigbar zu machen.` | awkward | `erledigbar` is a coined adjective that no German writes. | `… leichter verständlich zu machen und leichter zu erledigen.` |
| 44 | `{ label: "Rolle", value: "Product Designer" }` | awkward | English job title in a German details table while the hero says `Produktdesigner`. See 5.1. | `Produktdesigner` |

### 3.5 `lib/projects/tam-calculator/de.ts`

The weakest of the three case studies — it carries the most calques and the only outright
grammar errors.

| Line | Current | Rating | Why it fails | Suggested rewrite |
|---|---|---|---|---|
| 61 | `Marktdimensionierung war langsam und schwer zu vertrauen.` | **wrong** | **Grammar error.** `vertrauen` takes the dative and cannot be turned inside out this way — German has no tough-movement construction here. `X war schwer zu vertrauen` is English grammar in German words. It is a summary heading. | `Marktdimensionierung war langsam, und den Zahlen war schwer zu trauen.` |
| 62 | `… die aufwendig zu pflegen und leicht kaputtzumachen waren.` | awkward | `kaputtmachen` is nursery-register; wrong for a case study about board-level analysis. | `… die aufwendig zu pflegen und leicht zu beschädigen waren.` — better: `… aufwendig zu pflegen und fehleranfällig waren.` |
| 136 | `Marktdimensionierung leichter recherchierbar, verständlich und teilbar machen.` | **wrong** | `teilbar` in German means *divisible* (maths) before it means *shareable*; `recherchierbar` is a strained coinage. Section heading. | `Marktdimensionierung leichter zu recherchieren, zu verstehen und weiterzugeben.` |
| 163 | `Ich habe damit begonnen zu verstehen, wie Teams Märkte heute berechnen.` | **wrong** | **Missing comma.** With the correlate `damit`, the `zu`-infinitive clause must be set off: `Ich habe damit begonnen, zu verstehen, …`. Section heading. | `Ich habe damit begonnen zu verstehen, …` → `Zuerst wollte ich verstehen, wie Teams Märkte heute berechnen.` (cleaner than fixing the comma) |
| 184 | `… die Lücke zwischen Daten finden und Daten nutzen zu verkleinern.` | **wrong** | **Capitalisation error.** Substantivised infinitives must be capitalised — as written, `Daten finden` parses as a verb phrase and the sentence breaks. | `… die Lücke zwischen dem Finden und dem Nutzen von Daten zu verkleinern.` |
| 191 | `Kostenlose und bezahlte Erfahrung mussten sich … verbunden anfühlen` | **wrong** | `bezahlte Erfahrung` reads as *paid work experience* — an unfortunate false friend in a job-hunting context. Plus the `Erfahrung` calque. | `Die kostenlose und die kostenpflichtige Variante mussten sich von Anfang an zusammenhängend anfühlen` |
| 210 | `alt: "Die Oberfläche des TAM Calculator"` | **wrong** | **Missing genitive -s.** German requires `des TAM Calculators` (or recast). | `Die Oberfläche des TAM Calculators` |
| 239 | `… ohne dass sich die Erfahrung zersplittert anfühlt.` | awkward | `Erfahrung` calque + `zersplittert anfühlen` does not collocate. | `… ohne dass das Produkt in Einzelteile zerfällt.` |
| 311 | `… seien in Reviews „deutlich vertrauenswürdiger“.` | awkward | `vertrauenswürdig` describes people's character. Figures are `verlässlich` or `nachvollziehbar`. (The quotation marks themselves are correct — see 4.1.) | `… seien in Reviews „deutlich nachvollziehbarer“.` |
| 344 | `Analytics machen Iteration fundierter.` | awkward | `Analytics` is treated as a German plural; it is a neuter singular loan (`das Analytics`) if used at all. Agreement is off. | `Nutzungsdaten machen Iteration fundierter.` |
| 10, 21 | `Rechner-App` / `interaktive Rechner-App` | borderline | `Rechner` alone means *computer* or *pocket calculator* in German; the compound is odd but the rest of the page uses plain `Rechner` consistently and it reads fine in context. | optionally `Kalkulations-Tool` |
| 39, 91, 156, 311 | `board-tauglich` / `Board-reif` | awkward | A coinage, in two spellings. | `präsentationsreif` throughout |
| 105 | `… in eine strukturiertere Produkterfahrung zu verwandeln` | awkward | `Produkterfahrung` calque. | `… in ein strukturierteres Produkterlebnis zu verwandeln` |

### 3.6 `lib/projects/nileshai/de.ts`

Best-translated file on the site after the dictionary's strongest passages. One real problem.

| Line | Current | Rating | Why it fails | Suggested rewrite |
|---|---|---|---|---|
| 16 | `Ein Portfolio, das zurückredet` | **wrong** | `zurückreden` in German means *to talk back insolently* — what a child does to a parent. The English *talks back* is playful; the German is a reprimand. It is the page headline. | `Ein Portfolio, das antwortet` — or, keeping the wink, `Ein Portfolio, das zurückfragt` |

### 3.7 `lib/favourites.ts`, `lib/experiments.ts`, `lib/time-of-day.ts`

All German strings OK apart from `cropped` (1.3). `time-of-day.ts:37`
`["Guten Morgen", "Guten Tag", "Guten Abend", "Noch wach?"]` is idiomatic and well chosen.

---

## 4. Typography & orthography

### 4.1 Quotation marks — PASS

Exactly one quoted phrase exists in the German corpus,
`tam-calculator/de.ts:311`, and it correctly uses German `„ … “`. No straight quotes,
no English `" … "`, no French guillemets anywhere. Clean.

### 4.2 Dashes — inconsistent

German sets the Gedankenstrich as an **en dash (–)** with spaces. The corpus uses an
**em dash (—)** 25 times and an en dash twice.

| Character | Count | Where |
|---|---|---|
| `—` em dash | 25 | `de.ts` ×12, `hotel-rennschuh/de.ts` ×7, `tam-calculator/de.ts` ×3, `leadflo/de.ts` ×2, `partypop/de.ts` ×1 |
| `–` en dash | 2 | `de.ts:7` (the WIP banner), `hotel-rennschuh/de.ts:92` |

This is inherited from the English copy, where the em dash is correct. For German it should be
normalised to `–` throughout — or left as `—` deliberately as a house style, but **not both**.
The two current en dashes are the odd ones out and at minimum should match their neighbours.

### 4.3 Noun capitalisation

| File:line | Error |
|---|---|
| `tam-calculator/de.ts:184` | `zwischen Daten finden und Daten nutzen` — substantivised infinitives not capitalised. The only true capitalisation error found. |
| `partypop/de.ts:27` | `label: "status"` — lowercase, and English. |

Everything else checked out, including the traps: `dem Nächsten` (de.ts:15),
`als Nächstes` (de.ts:140, leadflo:169), `das Wichtige` (hotel:186),
`Für das Kommende` (leadflo:135), and the genitive `Nileshs` **without an apostrophe**
(de.ts:132) — the single most common machine-translation tell in German, and it is correct here.

### 4.4 ß vs ss — PASS

Every ß/ss word in the corpus is correct: `Schließen`, `schließen`, `größten`, `größer`,
`außerdem`, `Außerdem`, `Engpass`, `dass`, `sodass`, `dasselbe`, `desselben`, `muss`,
`musste`, `mussten`, `weiß`, `Fußballer`, `Fußballtrainer`, `Fußnoten`, `floss`, `hieß`,
`ließ`, `saß`, `Vergiss`, `hinterlass`, `Lass`, `passt`, `passte`. No errors.

### 4.5 Dates and numbers

| File:line | String | Verdict |
|---|---|---|
| `de.ts:131` | `15. Mai` | **Correct** German date form (day, period, month). |
| `de.ts:96` | `Aug. 2026` | Correct with the period. Spelling out `August 2026` would read better in a caption. |
| `hotel-rennschuh/de.ts:89` | `5 → 3` | Fine. |
| `tam-calculator/de.ts:79` | `4 → <1` | Fine. |
| `leadflo/de.ts:83` | `100+` | Anglo-convention but widely used in German tech. Fine. |
| — | — | **No number in the DE corpus is large enough to need a thousands separator**, so the `1.234,56` rule is never exercised. No errors, but also no evidence the rule is understood — worth watching if metrics are ever added. |

### 4.6 Separator glyphs — cosmetic

Details rows use `∙` (U+2219 bullet operator) while the footer and image credits use
`·` (U+00B7 middle dot). Mixed, but identical in the English files, so not a localisation fault.

---

## 5. Terminology consistency

### 5.1 Inconsistent

| English term | German renderings | Locations |
|---|---|---|
| product designer | `Produktdesigner` / `Product Designer` | `de.ts:6,10` vs `leadflo:44`, `tam:45,106` |
| unified | `vereint` / `vereinheitlichen` / `zusammengeführt` / `verbunden` | `leadflo:20,32,78,179,187,194` vs `215` vs `65` vs `181` |
| experience (product sense) | `Erfahrung` / `Erlebnis` | `tam` ×12 + `leadflo` ×2 use `Erfahrung`; `hotel-rennschuh` ×12 uses `Erlebnis`. **Two case studies on the same site use opposite words for the same concept.** `Erlebnis` is correct; `Erfahrung` is the calque. |
| handoff | `Übergabe` / `Handoff` | `leadflo:11` vs `leadflo:52`, `tam:312` |
| 0→1 | `0 to 1` / `0 → 1` / `0→1` | `leadflo:23`, `tam:24` vs `tam:12` vs `de.ts:92` — *inherited from the English files, which have the same three-way split* |
| board-ready | `board-tauglich` / `Board-reif` | `tam:39,156,311` vs `tam:91` |

### 5.2 Consistent — PASS

`Arbeitsbereich` (workspace), `Buchungsstrecke` (booking journey — an excellent, genuinely
German choice), `Fallstudie`, `Designsystem`, `Erkenntnis` (insight), `Überblick`, `Wirkung`
(impact — better than leaving `Impact`), `Umfang` (scope), `Oberfläche` (surface),
`Nebenprojekt` (side project), `Prozess + zentrale Erkenntnisse`, `Design im Detail`,
`Marktdimensionierung` (a coinage, but applied consistently 11 times).

### 5.3 The `Erfahrung` problem, in detail

`Erfahrung` renders *experience* 14 times across `tam-calculator/de.ts` (88, 105, 128, 168, 191,
202, 221, 239, 253, 270, 310 and others) and `leadflo/de.ts` (128, 272). In German
`Erfahrung` = personal experience or professional seniority. The product/UX sense is `Erlebnis`,
which `hotel-rennschuh/de.ts` uses correctly throughout. Constructions like
`eine verbundene Erfahrung` and `Getrennte Produkterfahrungen` do not exist in German and are
the most audible translationese in the whole corpus. **This single term accounts for roughly a
fifth of all the awkwardness in the case studies.** Fixing it is a find-and-replace plus a
handful of recasts.

---

## 6. Completeness

### 6.1 Structural completeness — PASS

- `app/[lang]/dictionaries/de.ts` is typed `: Dictionary` (the type derived from `en.ts`), so
  TypeScript enforces every key. Same for `cursor/de.ts` (`: CursorLabels`) and each
  `lib/projects/*/de.ts` (`: CaseStudyEntry` / `: SideProjectEntry`).
- A key-by-key diff of all five project pairs returns **no differences**. Every EN key has a DE
  counterpart.
- No empty strings (`: ""`) anywhere in the DE files.
- `nav.logs: []` is empty in both languages by design.
- `lib/knowledge.ts` has no locale dimension — the chatbot's knowledge base is English-only
  Markdown in `content/`. `app/api/chat/route.ts:81` instructs the model to reply in the page's
  language regardless, so the DE chat answers in German from English sources. Working as
  designed, but every DE chat answer is live machine translation — worth knowing when judging
  the disclaimer.

### 6.2 Are the DE case studies thinner than the EN ones? — No

| Project | EN chars | DE chars | Δ |
|---|---|---|---|
| hotel-rennschuh | 11 932 | 12 467 | +4.5 % |
| leadflo | 12 064 | 13 007 | +7.8 % |
| tam-calculator | 16 443 | 17 104 | +4.0 % |
| nileshai | 3 000 | 3 296 | +9.9 % |
| partypop | 2 810 | 2 908 | +3.5 % (card only — page is the English text) |

German runs 4–10 % longer than English as a matter of course, so these are faithful
full-length translations, not summaries. **No content was dropped.** The only completeness
failure is partypop's page, which is not shorter — it is simply not translated.

---

## 7. Verdict

### Recommendation: **(b) — remove the banner and do a native-speaker pass first.**

Not (a), and not (c).

**Why not (c), ship EN-only.** The German is already good. Three of the four translated case
studies read as written-in-German for long stretches — `Das Hotel Rennschuh hatte mehr zu bieten,
als seine Website zeigte.`, `Die größten Bremsen standen nicht immer in der Dokumentation.`,
`Ich habe nur aufgehört, der Engpass zu sein.` — and the `du` register is flawlessly consistent
across ~600 strings. Throwing that away would discard real work, and for a candidate whose pitch
includes a German work permit and a German M.Sc., having no German version at all is a louder
signal than having an imperfect one.

**Why not (a), keep the banner and ship.** Three reasons, in order of severity.

1. **The banner does not cover what is actually broken.** `nicht jedes Wort sitzt` promises
   imperfect word choice. It does not prepare a reader for an **entire case-study page in
   English** under German headings. A recruiter who clicks partypop from the Experiments page
   does not conclude "ah, the translation is a work in progress" — they conclude the site is
   half-finished. The same goes for `The idea` / `How it works` / `What I took from it` sitting
   in the contents rail of every side project.
2. **On a design portfolio the banner is the error.** It is a sticky, full-width, seal-red,
   uppercase strip above every page. It is the first thing rendered and the highest-contrast
   element on screen. A hiring manager evaluating *craft* reads it as: this person shipped
   something they knew wasn't right and labelled it instead of fixing it. That is a judgement
   about the designer, not about the German. And the hover label doubles down —
   `Danke fürs Verständnis`.
3. **It contradicts the footer.** Four lines from the bottom the site says `von Hand gemacht`.
   The banner says the words were not. Whichever one the reader believes, the other one is a lie
   — and `von Hand gemacht` is itself mistranslated (section 3.1, line 80).

**What the German hiring manager actually experiences today.** They land on `/de`. Red strip
apologising for the text. Hero: `Produktdesigner & Design Engineer`, then
`auf der Suche nach dem Nächsten` — which reads, for a beat, as *looking for my neighbour*.
They open Hotel Rennschuh: genuinely good German for 1 200 words, spoiled by one pull quote
promising guests will book `mit Zuversicht`. They click back and the link says
`zurück zur Arbeit` — *get back to work*. They open LeadFlo: the hero headline offers a
`vereinter Kampagnen-Arbeitsbereich`, a *united* workspace, like a treaty. They open partypop
from Experiments: the page is in English.

Removing the banner without fixing anything would be worse than the status quo. Fixing the list
below and then removing the banner produces a German site that needs no apology.

### Scope of the pass

| Bucket | Count | Effort |
|---|---|---|
| Untranslated — partypop page | 21 strings | ~2 h (it is 350 words) |
| Untranslated — dictionary labels, `cropped`, `0 to 1`, alt texts | 14 strings | ~20 min |
| **wrong** — grammar, false friends, idiom collisions | 31 strings | ~3 h |
| awkward — calques and register slips | 34 strings | ~2 h |
| `Erfahrung` → `Erlebnis` sweep + recasts | 14 occurrences | ~45 min |
| Dash normalisation | 27 occurrences | mechanical |
| **Total needing a native hand** | **≈ 100 strings of ~600** | **1 focused day** |

Of those 100, **25 are what a recruiter sees in the first two minutes** — section 8. Those alone
are a half-day, and they are what determines whether the banner can come down.

### Sequencing

1. Fix the 25 strings in section 8 and translate the partypop page.
2. Remove `wipBanner` from `de.ts:7` and `cursor.banner` from `cursor/de.ts:60`.
   `components/wip-banner.tsx` already no-ops on a null value (`if (!dict.wipBanner) return null`),
   so no component change is needed — set it to `null` exactly as `en.ts:7` does.
3. Run the remaining ~75 strings past a native speaker before or after launch; none of them are
   embarrassing on their own.

---

## 8. Priority list — what a recruiter sees first

Ordered by damage per second of exposure.

| # | File:line | Current | Fix | Why first |
|---|---|---|---|---|
| 1 | `lib/projects/partypop/de.ts:17–63` | entire page in English | translate (21 strings) | An untranslated page is not a translation flaw, it is a broken page. |
| 2 | `de.ts:166,168` + `cursor/de.ts:47` | `zurück zur Arbeit` | `zurück zu den Arbeiten` | Back-link on **every** case-study page; currently reads *stop slacking*. |
| 3 | `de.ts:15` | `auf der Suche nach dem Nächsten` | `auf der Suche nach dem nächsten Kapitel` | Second line of the hero, on every page. Biblical misread. |
| 4 | `leadflo/de.ts:20` | `… durch einen vereinten Kampagnen-Arbeitsbereich …` | `… in einem zusammengeführten Kampagnen-Arbeitsbereich …` | Largest type on the LeadFlo page. |
| 5 | `de.ts:192,194,196` | `The idea` / `How it works` / `What I took from it` | `Die Idee` / `So funktioniert es` / `Was ich mitgenommen habe` | English in the contents rail of every side project. |
| 6 | `de.ts:6` | `Produktdesigner, der die Sache auch zu Ende baut.` | `Produktdesigner, der es nicht beim Entwurf lässt.` | This is the `<meta description>` — the Google snippet. |
| 7 | `de.ts:94` | `Wohnhaft in Göttingen …` / `Offen für Rollen in Produkt …` | `Zu Hause in Göttingen …` / `Offen für Positionen im Produkt-, UX- und Design-Engineering-Bereich` | The hiring paragraph. Work permit + relocation is the most-read sentence on the site for a German recruiter. |
| 8 | `de.ts:80` | `von Hand gemacht` | `von Menschenhand` | Footer, every page. Mistranslation that contradicts the banner. |
| 9 | `hotel-rennschuh/de.ts:186` | `… und mit Zuversicht zu buchen.` | `… und sicher zu buchen.` | Pull quote in the lead case study. False friend. |
| 10 | `tam-calculator/de.ts:61` | `Marktdimensionierung war langsam und schwer zu vertrauen.` | `… und den Zahlen war schwer zu trauen.` | Summary heading. Outright grammar error. |
| 11 | `nileshai/de.ts:16` | `Ein Portfolio, das zurückredet` | `Ein Portfolio, das antwortet` | Page headline. Means *talks back insolently*. |
| 12 | `de.ts:35,65` | `Mit Bot chatten` | `Mit dem Bot chatten` | Nav item + footer, every page. Missing article. |
| 13 | `de.ts:30,60` | `Meine Arbeit` | `Meine Arbeiten` | First nav item, every page. |
| 14 | `leadflo/de.ts:108` | `BDRs verloren Zeit durch Tool-Hopping.` | `… beim ständigen Wechsel zwischen Tools.` | Section heading; non-word. |
| 15 | `hotel/134`, `leadflo/119`, `tam/134` | `Ziele + Nordstern` | `Ziele + Leitstern` | Contents rail of all three case studies. |
| 16 | `hotel/250`, `leadflo/257`, `tam/316` | `Reflexionen` | `Rückblick` | Contents rail of all three case studies. |
| 17 | `leadflo/de.ts:143` | `… den Kampagnenablauf … kartiert` | `… nachgezeichnet` | Section heading. |
| 18 | `tam-calculator/de.ts:136` | `… recherchierbar, verständlich und teilbar machen.` | `… leichter zu recherchieren, zu verstehen und weiterzugeben.` | Section heading. |
| 19 | `leadflo/de.ts:64` | `Ein Arbeitsbereich, durchdacht verbunden.` | `Ein Arbeitsbereich, sinnvoll verknüpft.` | Summary card, above the fold. |
| 20 | `de.ts:140` | `Frag mich zur Arbeit, …` | `Frag nach der Arbeit, …` | Chat page intro. Wrong preposition. |
| 21 | `de.ts:131` | `Wissen zuletzt aktualisiert · 15. Mai` | `Wissensstand · 15. Mai` | Chat page, above the fold. |
| 22 | `de.ts:92` | `… in Hotellerie, B2B-SaaS …` | `… in der Hotellerie, im B2B-SaaS-Bereich …` | About page lead. Missing article. |
| 23 | `de.ts:81` | `erstellt in Deutschland` | `in Deutschland entstanden` | Footer, every page. |
| 24 | `leadflo:44`, `tam:45,106` | `Product Designer` | `Produktdesigner` | Details table on two case studies; clashes with the hero. |
| 25 | `de.ts:7` + `cursor/de.ts:60` | `Aus dem Englischen übersetzt – nicht jedes Wort sitzt` / `Danke fürs Verständnis` | `null` | Remove **after** 1–24 land. |

---

## 9. What passed

Listed because it is most of the site, and because a rewrite should not touch it.

**Register and grammar, site-wide**
- `du` used consistently across every string in every file. Not one `Sie`-form to reconcile.
- No ß/ss errors anywhere.
- German quotation marks `„ … “` used correctly in the one place quotes appear.
- The genitive `Nileshs` (de.ts:132) correctly written **without** an apostrophe.
- Substantivised adjectives correctly capitalised: `dem Nächsten`, `als Nächstes`,
  `das Wichtige`, `Für das Kommende`.
- `15. Mai` in correct German date form.
- No missing keys, no empty strings, no English fallbacks outside the two files noted.

**Dictionary strings that read as written-in-German**
- `de.ts:91` `Drei Jahre Produkte gestaltet — und inzwischen auch gebaut.`
- `de.ts:92` `… die unscheinbaren internen Werkzeuge, in denen Menschen den ganzen Tag arbeiten.`
- `de.ts:94` `… ein Umzug ist jederzeit möglich.`
- `de.ts:96` `Sonne tanken in Bayern ✦ Aug. 2026` — `Sonne tanken` is genuinely idiomatic.
- `de.ts:110` `Dinge, die an ein, zwei Abenden mit KI entstanden sind — kleiner als eine Fallstudie, trotzdem veröffentlicht.` — and `KI`, not `AI`.
- `de.ts:124` `Notizen zum Prozess, halbfertige Meinungen und Dinge, die es wert sind, aufgeschrieben zu werden.`
- `de.ts:132–138` `Hey — ich bin Nileshs persönlicher Chatbot.`
- `de.ts:145` `Was hast du bei Nexsales bewirkt?` — an excellent rendering of *impact*.
- `de.ts:153` `Beim Zugriff auf meine Notizen ist etwas schiefgelaufen. Versuch es gleich noch einmal — oder schreib mir, dann antworte ich selbst.`
- `de.ts:174` `Lieber auf Englisch lesen?`
- `de.ts:188` `Wirkung` for *Impact* — better than leaving the loanword.
- `de.ts:42` `Noch nichts protokolliert — die ersten Journal-Einträge entstehen gerade.`
- `de.ts:57` `Mit Leidenschaft für eine bessere Zukunft gestalten.`
- `de.ts:75` `Anderswo` for *Elsewhere*.
- `de.ts:255` `Das sind schon ein paar Postkarten — in einer Stunde geht die nächste.`
- `de.ts:253` `Das hat nicht geklappt. Versuch es gleich nochmal.`
- `de.ts:213` `Vergilbt` / `Luftpost`, `de.ts:222` `Anschrift`, `de.ts:226` `Pflichtfeld` — correct postal and form German.

**Cursor labels that land**
- `cursor/de.ts:9` `Such dir eine aus`, `:11` `Sieh, was draus wurde`, `:17` `Woran ich gerade bin`,
  `:18` `Frag ihn was`, `:21` `Sag hallo`, `:25` `Lass dir Zeit`, `:26` `Für den Gruppenchat`,
  `:28` `Lass uns reden`, `:30` `Gute Leute`, `:32–33` `Hier bin ich` / `Da komme ich her`,
  `:49` `Na los, hinterlass eine`, `:56` `Das bin ich`, `:57` `Noch da?`,
  `:58` `Du hast das Papier gefunden`, `:69` `In Dauerschleife`, `:73–78` the whole items array.

**Case-study prose that a native would sign off**
- `hotel-rennschuh/de.ts:104` `Das Hotel Rennschuh hatte mehr zu bieten, als seine Website zeigte.`
- `hotel-rennschuh/de.ts:114` `Gäste brauchten länger, um sich zu entscheiden.`
- `hotel-rennschuh/de.ts:117` `Das Buchungserlebnis spiegelte nicht wider, wie Gäste tatsächlich einen Aufenthalt auswählen.`
- `hotel-rennschuh/de.ts:167` `Erst den Markt verstehen. Dann genauer auf die Menschen schauen.`
- `hotel-rennschuh/de.ts:236` `Gäste buchen nicht geradlinig. Sie vergleichen, prüfen Details und suchen nach Sicherheit, bevor sie sich festlegen.`
- `hotel-rennschuh/de.ts:254` `Weniger Klicks bedeuten mehr als Tempo.`
- `hotel-rennschuh/de.ts:270` `Auch die Menschen hinter der Rezeption zählen.`
- `hotel-rennschuh/de.ts:44` `Ich habe Website und Buchungsstrecke daran ausgerichtet, wie Gäste Entscheidungen treffen.`
- `leadflo/de.ts:59` `Fünf Tools, eine Kampagne.`
- `leadflo/de.ts:147` `… wo der Ablauf ins Stocken geriet`
- `leadflo/de.ts:169` `Die größten Bremsen standen nicht immer in der Dokumentation.`
- `leadflo/de.ts:200` `… weil jedes Tool seine eigene Version der Wahrheit führte.` — a better line than the English.
- `leadflo/de.ts:272` `… nicht darauf, wie das System funktionieren sollte.`
- `tam-calculator/de.ts:100` `Marktdimensionierung ist mehr als eine Zahl.`
- `tam-calculator/de.ts:111` `Die Tabelle musste zu viel leisten.`
- `tam-calculator/de.ts:115` `Je größer die Datei wurde, desto aufwendiger wurde ihre Pflege.`
- `tam-calculator/de.ts:172` `Eine Zahl ist nur so nützlich wie ihre Erklärung.`
- `tam-calculator/de.ts:320` `Klarheit ist eine Produktentscheidung.`
- `tam-calculator/de.ts:39` `… ohne mit komplexen Tabellen zu ringen.`
- `nileshai/de.ts:35` `… und mir den Look von Alien Isolation geklaut.`
- `nileshai/de.ts:45` `Ich habe nur aufgehört, der Engpass zu sein.`
- `nileshai/de.ts:54` `Ein blinkender Prompt stellt dir eine Frage. Eine scrollende Seite bittet dich nur, weiterzuscrollen.`
- `nileshai/de.ts:62` `Fragst du etwas, das dort nicht steht, sagt er das und schickt dich zu meinem Postfach.`

**Terminology choices worth keeping**
`Buchungsstrecke`, `Arbeitsbereich`, `Wirkung`, `Erkenntnis`, `Nebenprojekt`, `Umfang`,
`Oberfläche`, `Fallstudie`, `Designsystem`, `Design im Detail`,
`Prozess + zentrale Erkenntnisse`.
