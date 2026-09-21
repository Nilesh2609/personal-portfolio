# Heading hierarchy — every route, EN and DE

Extracted from the live DOM at 1280x800. For brush-rendered SVG headings the `.sr-only` span text is captured (that is what a screen reader gets) — see `components/ink/brush-heading.tsx:26`.

## Summary

| route | levels in document order | verdict |
|---|---|---|
| en `/` | 2 | **no h1** |
| en `/about` | 1, 2 | ok |
| en `/experiments` | 1, 2 | ok |
| en `/postcards` | 1, 2 | ok |
| en `/journal` | 1, 2 | ok |
| en `/chat` | 1, 1, 2 | **2 h1s** |
| en `/work/hotel-rennschuh` | 1, 3, 3, 3, 3, 3, 3, 2, 2, 2, 2, 2, 3, 3, 3, 3, 3, 3, 2 | **skips h1 -> h3** |
| en `/work/leadflo` | 1, 3, 3, 3, 3, 3, 3, 2, 2, 2, 2, 2, 3, 3, 3, 3, 3, 2 | **skips h1 -> h3** |
| en `/work/tam-calculator` | 1, 3, 3, 3, 3, 3, 3, 2, 2, 2, 2, 2, 3, 3, 3, 3, 2, 3, 3, 3, 3, 2 | **skips h1 -> h3** |
| en `/work/nileshai` | 1, 3, 3, 3, 3, 3, 2, 2, 2 | **skips h1 -> h3** |
| en `/work/partypop` | 1, 3, 3, 2, 2, 2, 2 | **skips h1 -> h3** |
| de `/` | 2 | **no h1** |
| de `/about` | 1, 2 | ok |
| de `/experiments` | 1, 2 | ok |
| de `/journal` | 1, 2 | ok |
| de `/chat` | 1, 1, 2 | **2 h1s** |
| de `/work/hotel-rennschuh` | 1, 3, 3, 3, 3, 3, 3, 2, 2, 2, 2, 2, 3, 3, 3, 3, 3, 3, 2 | **skips h1 -> h3** |
| de `/work/leadflo` | 1, 3, 3, 3, 3, 3, 3, 2, 2, 2, 2, 2, 3, 3, 3, 3, 3, 2 | **skips h1 -> h3** |
| de `/work/tam-calculator` | 1, 3, 3, 3, 3, 3, 3, 2, 2, 2, 2, 2, 3, 3, 3, 3, 2, 3, 3, 3, 3, 2 | **skips h1 -> h3** |
| de `/work/nileshai` | 1, 3, 3, 3, 3, 3, 2, 2, 2 | **skips h1 -> h3** |
| de `/work/partypop` | 1, 3, 3, 2, 2, 2, 2 | **skips h1 -> h3** |
| de `/postcards` | _not captured_ | the desktop pass timed out; EN equivalent is `1, 2` (ok) |

## Routes with no h1

- `en /` and `de /` — the homepage has **exactly one heading in the whole document**, and it is the footer `<h2>`.
  - `app/[lang]/page.tsx` renders `SiteShell` with no `PageTitle`, so no `<h1>` is emitted (compare `app/[lang]/about/page.tsx` which does use `PageTitle`).
  - The featured-work grid is `<div id="work">` (`app/[lang]/page.tsx:34-37`) with no heading of any level.
  - `components/page-title.tsx:66` is the only `<h1>` producer for the shell routes.

## Routes with more than one h1

- `en /chat` and `de /chat` — two `<h1>`s:
  1. `app/[lang]/chat/page.tsx:23` -> `PageTitle` -> `<h1>` "Chatbot" (brush SVG + sr-only)
  2. `app/[lang]/chat/page.tsx:25-38` -> a second literal `<h1>` carrying the headline "chatbot..."

## Routes with skipped levels

All five work routes, in both languages, jump **h1 -> h3**:

| route | first three levels | the h3 that follows the h1 |
|---|---|---|
| en `/work/hotel-rennschuh` | h1, h3, h3 | "ProductHotel Website" |
| en `/work/leadflo` | h1, h3, h3 | "ProductLeadFlo" |
| en `/work/tam-calculator` | h1, h3, h3 | "ProductTAM Calculator" |
| en `/work/nileshai` | h1, h3, h3 | "Side projectnileshai" |
| en `/work/partypop` | h1, h3, h3 | "Side projectpartypop" |
| de `/work/hotel-rennschuh` | h1, h3, h3 | "ProduktHotelwebsite" |
| de `/work/leadflo` | h1, h3, h3 | "ProduktLeadFlo" |
| de `/work/tam-calculator` | h1, h3, h3 | "ProduktTAM Calculator" |
| de `/work/nileshai` | h1, h3, h3 | "Nebenprojektnileshai" |
| de `/work/partypop` | h1, h3, h3 | "Nebenprojektpartypop" |

Root cause: the case-study section labels ("Process", "Solution", "Branding", "Deep dives", "Gallery") are rendered by `components/section-heading.tsx:99-107`, which emits a **`<span>`, not a heading element**. The `<h3>`s produced by `BlockTitle` (`components/case-study/primitives.tsx:50`) therefore sit directly under the page `<h1>` with no `<h2>` between them.

The same component is why `/` has no section headings at all, and why the "On this page" in-page nav (`components/case-study/contents.tsx:44`) links to anchors that are not headings.

## Full ordered listing (EN)

### `/`

- `h2` (level 2) — Driven by passion for designing a better future

### `/about`

- `h1` (level 1) — Three years designing products, now building them too.
- `h2` (level 2) — Driven by passion for designing a better future

### `/experiments`

- `h1` (level 1) — Experiments
- `h2` (level 2) — Driven by passion for designing a better future

### `/postcards`

- `h1` (level 1) — Postcards
- `h2` (level 2) — Driven by passion for designing a better future

### `/journal`

- `h1` (level 1) — Journal
- `h2` (level 2) — Driven by passion for designing a better future

### `/chat`

- `h1` (level 1) — Chatbot
- `h1` (level 1) — chatbot
- `h2` (level 2) — Driven by passion for designing a better future

### `/work/hotel-rennschuh`

- `h1` (level 1) — Strengthening local businesses through better digital experiences
- `h3` (level 3) — ProductHotel Website
- `h3` (level 3) — Details
- `h3` (level 3) — ProblemA digital gap.
- `h3` (level 3) — SolutionDesigned around guests.
- `h3` (level 3) — ResultFewer steps. Clearer choices.
- `h3` (level 3) — Impact
- `h2` (level 2) — Hotel Rennschuh had more to offer than its website showed.
- `h2` (level 2) — Guests were taking longer to decide.
- `h2` (level 2) — Redesign the booking journey around how guests decide.
- `h2` (level 2) — Start with the market. Then look closer at the people.
- `h2` (level 2) — A website that helps guests find what matters and book with confidence.
- `h3` (level 3) — Navigation
- `h3` (level 3) — Visual Language
- `h3` (level 3) — Booking Journey
- `h3` (level 3) — Fewer clicks are about more than speed.
- `h3` (level 3) — Personas shape the path.
- `h3` (level 3) — The people behind the desk matter too.
- `h2` (level 2) — Driven by passion for designing a better future

### `/work/leadflo`

- `h1` (level 1) — Accelerating BDR workflows through a unified campaign workspace
- `h3` (level 3) — ProductLeadFlo
- `h3` (level 3) — Details
- `h3` (level 3) — ProblemFive tools, one campaign.
- `h3` (level 3) — SolutionOne workspace, connected by design.
- `h3` (level 3) — ResultA clearer foundation for campaign work.
- `h3` (level 3) — Impact
- `h2` (level 2) — Nexsales helps businesses reach the right audiences.
- `h2` (level 2) — BDRs were losing time to tool-hopping.
- `h2` (level 2) — One tool, from targeting to reporting.
- `h2` (level 2) — I mapped the campaign workflow from the people who used it.
- `h2` (level 2) — LeadFlo connects the campaign into one workspace.
- `h3` (level 3) — A Unified Tool
- `h3` (level 3) — The Design System
- `h3` (level 3) — Start with the basics.
- `h3` (level 3) — Design with real users.
- `h3` (level 3) — Improve in small steps.
- `h2` (level 2) — Driven by passion for designing a better future

### `/work/tam-calculator`

- `h1` (level 1) — Accelerating data discovery with an interactive calculator app
- `h3` (level 3) — ProductTAM Calculator
- `h3` (level 3) — Details
- `h3` (level 3) — ProblemMarket sizing was slow and difficult to trust.
- `h3` (level 3) — SolutionA calculator built around clarity.
- `h3` (level 3) — ResultFrom four weeks of data discovery to less than one.
- `h3` (level 3) — Impact
- `h2` (level 2) — Market sizing is more than a number.
- `h2` (level 2) — The spreadsheet was doing too much.
- `h2` (level 2) — Make market sizing easier to discover, understand, and share.
- `h2` (level 2) — I started by understanding how teams size markets today.
- `h2` (level 2) — A calculator that makes the work visible.
- `h3` (level 3) — Making the math understandable
- `h3` (level 3) — A clearer information architecture
- `h3` (level 3) — From TAM to a broader market-sizing system
- `h3` (level 3) — A design system for a complex product
- `h2` (level 2) — Faster discovery, clearer decisions.
- `h3` (level 3) — Clarity is a product decision.
- `h3` (level 3) — Design and development need shared definitions.
- `h3` (level 3) — Design for the next stage, not just the first release.
- `h3` (level 3) — Analytics can make iteration more grounded.
- `h2` (level 2) — Driven by passion for designing a better future

### `/work/nileshai`

- `h1` (level 1) — A Portfolio That Talks Back
- `h3` (level 3) — Side projectnileshai
- `h3` (level 3) — Details
- `h3` (level 3) — ProblemPeople kept asking me the same things
- `h3` (level 3) — SolutionSo I made it answer back
- `h3` (level 3) — ResultIt's live
- `h2` (level 2) — People were already asking me questions. I just stopped being the bottleneck.
- `h2` (level 2) — It's live, and this site's chatbot runs on the same files.
- `h2` (level 2) — Driven by passion for designing a better future

### `/work/partypop`

- `h1` (level 1) — My First Build
- `h3` (level 3) — Side projectpartypop
- `h3` (level 3) — Details
- `h2` (level 2) — A birthday party is a multi-week project and gets tough for parents to handle.
- `h2` (level 2) — I'd never taken anything past a prototype. This one just had to get live.
- `h2` (level 2) — I stopped designing for a handoff.
- `h2` (level 2) — Driven by passion for designing a better future

## Full ordered listing (DE)

### `/`

- `h2` (level 2) — Mit Leidenschaft für eine bessere Zukunft gestalten.

### `/about`

- `h1` (level 1) — Drei Jahre Produkte gestaltet — und inzwischen auch gebaut.
- `h2` (level 2) — Mit Leidenschaft für eine bessere Zukunft gestalten.

### `/experiments`

- `h1` (level 1) — Experimente
- `h2` (level 2) — Mit Leidenschaft für eine bessere Zukunft gestalten.

### `/journal`

- `h1` (level 1) — Journal
- `h2` (level 2) — Mit Leidenschaft für eine bessere Zukunft gestalten.

### `/chat`

- `h1` (level 1) — Chatbot
- `h1` (level 1) — Chatbot
- `h2` (level 2) — Mit Leidenschaft für eine bessere Zukunft gestalten.

### `/work/hotel-rennschuh`

- `h1` (level 1) — Lokale Unternehmen durch bessere digitale Erlebnisse stärken
- `h3` (level 3) — ProduktHotelwebsite
- `h3` (level 3) — Details
- `h3` (level 3) — ProblemEine digitale Lücke.
- `h3` (level 3) — LösungRund um die Gäste gestaltet.
- `h3` (level 3) — ErgebnisWeniger Schritte. Klarere Entscheidungen.
- `h3` (level 3) — Wirkung
- `h2` (level 2) — Das Hotel Rennschuh hatte mehr zu bieten, als seine Website zeigte.
- `h2` (level 2) — Gäste brauchten länger, um sich zu entscheiden.
- `h2` (level 2) — Die Buchungsstrecke daran ausrichten, wie Gäste entscheiden.
- `h2` (level 2) — Erst den Markt verstehen. Dann genauer auf die Menschen schauen.
- `h2` (level 2) — Eine Website, die Gästen hilft, das Wichtige zu finden und mit Zuversicht zu buchen.
- `h3` (level 3) — Navigation
- `h3` (level 3) — Bildsprache
- `h3` (level 3) — Buchungsstrecke
- `h3` (level 3) — Weniger Klicks bedeuten mehr als Tempo.
- `h3` (level 3) — Personas prägen den Weg.
- `h3` (level 3) — Auch die Menschen hinter der Rezeption zählen.
- `h2` (level 2) — Mit Leidenschaft für eine bessere Zukunft gestalten.

### `/work/leadflo`

- `h1` (level 1) — BDR-Workflows durch einen vereinten Kampagnen-Arbeitsbereich beschleunigen
- `h3` (level 3) — ProduktLeadFlo
- `h3` (level 3) — Details
- `h3` (level 3) — ProblemFünf Tools, eine Kampagne.
- `h3` (level 3) — LösungEin Arbeitsbereich, durchdacht verbunden.
- `h3` (level 3) — ErgebnisEine klarere Grundlage für Kampagnenarbeit.
- `h3` (level 3) — Wirkung
- `h2` (level 2) — Nexsales hilft Unternehmen, die richtigen Zielgruppen zu erreichen.
- `h2` (level 2) — BDRs verloren Zeit durch Tool-Hopping.
- `h2` (level 2) — Ein Tool, von der Zielgruppe bis zum Reporting.
- `h2` (level 2) — Ich habe den Kampagnenablauf mit den Menschen kartiert, die ihn nutzten.
- `h2` (level 2) — LeadFlo verbindet die Kampagne in einem Arbeitsbereich.
- `h3` (level 3) — Ein vereintes Tool
- `h3` (level 3) — Das Designsystem
- `h3` (level 3) — Mit den Grundlagen beginnen.
- `h3` (level 3) — Mit echten Nutzern gestalten.
- `h3` (level 3) — In kleinen Schritten verbessern.
- `h2` (level 2) — Mit Leidenschaft für eine bessere Zukunft gestalten.

### `/work/tam-calculator`

- `h1` (level 1) — Datenrecherche mit einer interaktiven Rechner-App beschleunigen
- `h3` (level 3) — ProduktTAM Calculator
- `h3` (level 3) — Details
- `h3` (level 3) — ProblemMarktdimensionierung war langsam und schwer zu vertrauen.
- `h3` (level 3) — LösungEin Rechner, der auf Klarheit baut.
- `h3` (level 3) — ErgebnisVon vier Wochen Datenrecherche auf unter eine.
- `h3` (level 3) — Wirkung
- `h2` (level 2) — Marktdimensionierung ist mehr als eine Zahl.
- `h2` (level 2) — Die Tabelle musste zu viel leisten.
- `h2` (level 2) — Marktdimensionierung leichter recherchierbar, verständlich und teilbar machen.
- `h2` (level 2) — Ich habe damit begonnen zu verstehen, wie Teams Märkte heute berechnen.
- `h2` (level 2) — Ein Rechner, der die Arbeit sichtbar macht.
- `h3` (level 3) — Die Rechnung verständlich machen
- `h3` (level 3) — Eine klarere Informationsarchitektur
- `h3` (level 3) — Von TAM zu einem umfassenderen System
- `h3` (level 3) — Ein Designsystem für ein komplexes Produkt
- `h2` (level 2) — Schnellere Recherche, klarere Entscheidungen.
- `h3` (level 3) — Klarheit ist eine Produktentscheidung.
- `h3` (level 3) — Design und Entwicklung brauchen gemeinsame Begriffe.
- `h3` (level 3) — Für die nächste Stufe gestalten, nicht nur für das erste Release.
- `h3` (level 3) — Analytics machen Iteration fundierter.
- `h2` (level 2) — Mit Leidenschaft für eine bessere Zukunft gestalten.

### `/work/nileshai`

- `h1` (level 1) — Ein Portfolio, das zurückredet
- `h3` (level 3) — Nebenprojektnileshai
- `h3` (level 3) — Details
- `h3` (level 3) — ProblemDie Leute fragten mich immer wieder dasselbe
- `h3` (level 3) — LösungAlso hab ich es antworten lassen
- `h3` (level 3) — ErgebnisEs ist live
- `h2` (level 2) — Die Leute haben mir sowieso schon Fragen gestellt. Ich habe nur aufgehört, der Engpass zu sein.
- `h2` (level 2) — Es ist live, und der Chatbot dieser Seite läuft auf denselben Dateien.
- `h2` (level 2) — Mit Leidenschaft für eine bessere Zukunft gestalten.

### `/work/partypop`

- `h1` (level 1) — My First Build
- `h3` (level 3) — Nebenprojektpartypop
- `h3` (level 3) — Details
- `h2` (level 2) — A birthday party is a multi-week project and gets tough for parents to handle.
- `h2` (level 2) — I'd never taken anything past a prototype. This one just had to get live.
- `h2` (level 2) — I stopped designing for a handoff.
- `h2` (level 2) — Mit Leidenschaft für eine bessere Zukunft gestalten.

## Note on the trailing h2

Every route ends with `h2` "Driven by passion for designing a better future". That is the footer pull-quote (`components/footer.tsx:50-82`), a brush SVG inside an `<h2>` with an `.sr-only` transcript. It is decorative copy promoted to a heading, so every page's heading outline ends on a section that has no content under it.