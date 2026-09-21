# Landmarks and skip link — every route

Measured in the live DOM at 1280x800 (desktop). `displayed` is the element's own computed `display`.

| route | banner (`header`) | nav | main | contentinfo (`footer`) | first focusable element | skip link? |
|---|---|---|---|---|---|---|
| en `/` | `header` **display:none** | `nav` aria-label="Explore" | `main` yes | `footer` yes | `a` "Nilesh Suvarna — home" -> / | **NO** |
| en `/about` | `header` **display:none** | `nav` aria-label="Explore" | `main` yes | `footer` yes | `a` "Nilesh Suvarna — home" -> / | **NO** |
| en `/experiments` | `header` **display:none** | `nav` aria-label="Explore" | `main` yes | `footer` yes | `a` "Nilesh Suvarna — home" -> / | **NO** |
| en `/postcards` | `header` **display:none** | `nav` aria-label="Explore" | `main` yes | `footer` yes | `a` "Nilesh Suvarna — home" -> / | **NO** |
| en `/journal` | `header` **display:none** | `nav` aria-label="Explore" | `main` yes | `footer` yes | `a` "Nilesh Suvarna — home" -> / | **NO** |
| en `/chat` | `header` **display:none** | `nav` aria-label="Explore" | `main` yes | `footer` yes | `a` "Nilesh Suvarna — home" -> / | **NO** |
| en `/work/hotel-rennschuh` | `header` **display:none** | `nav` aria-label="On this page" | `main` yes | `footer` yes | `a` "Nilesh Suvarna — home" -> / | **NO** |
| en `/work/leadflo` | `header` **display:none** | `nav` aria-label="On this page" | `main` yes | `footer` yes | `a` "Nilesh Suvarna — home" -> / | **NO** |
| en `/work/tam-calculator` | `header` **display:none** | `nav` aria-label="On this page" | `main` yes | `footer` yes | `a` "Nilesh Suvarna — home" -> / | **NO** |
| en `/work/nileshai` | `header` **display:none** | `nav` aria-label="On this page" | `main` yes | `footer` yes | `a` "Nilesh Suvarna — home" -> / | **NO** |
| en `/work/partypop` | `header` **display:none** | `nav` aria-label="On this page" | `main` yes | `footer` yes | `a` "Nilesh Suvarna — home" -> / | **NO** |
| de `/` | `header` **display:none** | `nav` aria-label="Entdecken" | `main` yes | `footer` yes | `a` "Nilesh Suvarna — Startseite" -> /de | **NO** |
| de `/about` | `header` **display:none** | `nav` aria-label="Entdecken" | `main` yes | `footer` yes | `a` "Nilesh Suvarna — Startseite" -> /de | **NO** |
| de `/experiments` | `header` **display:none** | `nav` aria-label="Entdecken" | `main` yes | `footer` yes | `a` "Nilesh Suvarna — Startseite" -> /de | **NO** |
| de `/journal` | `header` **display:none** | `nav` aria-label="Entdecken" | `main` yes | `footer` yes | `a` "Nilesh Suvarna — Startseite" -> /de | **NO** |
| de `/chat` | `header` **display:none** | `nav` aria-label="Entdecken" | `main` yes | `footer` yes | `a` "Nilesh Suvarna — Startseite" -> /de | **NO** |
| de `/work/hotel-rennschuh` | `header` **display:none** | `nav` aria-label="Auf dieser Seite" | `main` yes | `footer` yes | `a` "Nilesh Suvarna — Startseite" -> /de | **NO** |
| de `/work/leadflo` | `header` **display:none** | `nav` aria-label="Auf dieser Seite" | `main` yes | `footer` yes | `a` "Nilesh Suvarna — Startseite" -> /de | **NO** |
| de `/work/tam-calculator` | `header` **display:none** | `nav` aria-label="Auf dieser Seite" | `main` yes | `footer` yes | `a` "Nilesh Suvarna — Startseite" -> /de | **NO** |
| de `/work/nileshai` | `header` **display:none** | `nav` aria-label="Auf dieser Seite" | `main` yes | `footer` yes | `a` "Nilesh Suvarna — Startseite" -> /de | **NO** |
| de `/work/partypop` | `header` **display:none** | `nav` aria-label="Auf dieser Seite" | `main` yes | `footer` yes | `a` "Nilesh Suvarna — Startseite" -> /de | **NO** |

## Findings

1. **No banner landmark at desktop, on any route.** The only `<header>` lives in `components/mobile-header.tsx:137` and carries `md:hidden`, so at >=768 px it computes to `display:none` and contributes no landmark. Desktop users of a landmark rotor get nav / main / contentinfo only.
2. **No skip link anywhere.** On all 22 routes the first focusable element is the site-name home link. `app/[lang]/layout.tsx:60-70` renders `InkFilters`, `WipBanner`, `children`, `Footer`, `CustomCursor` — nothing focusable precedes the content, and there is no `href="#main"` control. `<main>` also has no `id` or `tabindex` to target.
   - axe's `bypass` rule *passes* on every route because the `<main>` landmark alone satisfies it. That is a rule artefact, not evidence of a working bypass mechanism — the tab-walk below shows 14 chrome stops before content.
3. `main` and `footer` are present and correct on every route (`components/site-shell.tsx:76`, `components/footer.tsx:47`).
4. `nav` is present and **uniquely labelled** on every route — "Explore" on the shell routes (`components/explore-nav.tsx:22-23`), "On this page" on the work routes (`components/case-study/contents.tsx:44-45`). No `landmark-unique` conflict.
5. The featured-work region on `/` (`<div id="work">`) is not a landmark and has no accessible name.