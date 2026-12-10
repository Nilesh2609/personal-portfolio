# Questions I need answered

Answer inline under each **→**. Anything you leave blank, I'll leave untouched rather than guess.
Batches blocked by each question are marked.

---

## Q1 — NDA and client permission · *blocks Batch 6*

All of this is **already live**. I'm not asking whether it's good work — I'm asking whether you're allowed to show it.

### 1a. Hotel Muster
Currently published: the client **named**, **linked** (`the hotel's website`), a **before/after screenshot of their real website**, an internal **guest-segment artefact from a design review**, and booking-funnel figures.

- Do you have permission from the owner to publish these? Written, or verbal?
- The "before" screenshot shows their old site unflatteringly. Are they fine with that?

**→**

### 1b. Nexsales
Currently: **named outright** in the LeadFlo case study (`lib/projects/leadflo/en.ts:98`) and in a chat suggested prompt — while the **same company** is anonymised as *"a data company"* in TAM Calculator. Plus 15 screenshots of internal B2B tooling in `public/`.

- Did your Nexsales contract carry an NDA or confidentiality clause?
- Are you permitted to show the LeadFlo and TAM Calculator interfaces?

**→**

### 1c. Pick one and I'll make it consistent
The anonymisation is already defeated — a reader can connect "a data company" to Nexsales from the same site. So it protects nothing while looking inconsistent.

- [ ] Name Nexsales everywhere
- [ ] Anonymise everywhere (and remove the name from the chat prompt and knowledge base)

**→**

### 1d. Gusto
It's in the chatbot's knowledge (`content/projects.md`) but published nowhere on the site. I've marked it "no public page" for now.

- [ ] Add it to the site  · [ ] Remove it from the bot's knowledge · [ ] Leave as is

**→**

---

## Q2 — Where each number came from · *blocks Batch 6*

**I will not invent, adjust or soften any figure.** For each, I need: **who measured it, by what method, sample size, over what period, and whether there's a before/after baseline.** If something was an estimate rather than a measurement, say so — I'll label it honestly, which is stronger than an unsourced number.

### 2a. "NPS >50" — the first sentence a recruiter reads
The caption says guests were willing to recommend **the hotel**. The headline says your redesign *"consistently delivered"* it.

- Was NPS tracked **before** the redesign? What was it?
- Who ran the survey — the hotel, Booking.com, Google reviews, something else?
- Over what period, and how many responses?
- Is it the hotel's NPS or the website's?

**→**

### 2b. "5 → 3 booking clicks"
- Is this **you counting steps in your own design** (fully attributable to you — the stronger framing), or measured user behaviour?

**→**

### 2c. "9/10 testers" vs "20+ guests and internal staff"
These can't both be the denominator, and that's the detail a sceptical reader notices.

- Was it 9 out of 10 **people**, or a 9-out-of-10 **rating**?
- How many participants in total? How many guests vs staff?

**→**

### 2d. "4 weeks → under 1" (TAM Calculator)
- Measured after launch, or estimated beforehand?
- By whom — you, the PM, the data team?
- Across how many market-sizing exercises?

**→**

### 2e. "5 → 1 tools consolidated" (LeadFlo)
The caption names only **four**: targeting, enrichment, campaign execution, reporting.

- Name the five. (Or should it read 4 → 1?)

**→**

### 2f. "100+ design system components"
- Components **you** built, or including ones that already existed?

**→**

### 2g. The Nexsales figures in the chatbot
`content/experience.md` has: 400+ enterprise users · task completion −50% · data discovery +35% · handoff −30% · dev rework −30% · 25+ interviews · campaign setup +35% · report requests −30%.

The bot **quotes these to recruiters**, and some (campaign setup, report requests) appear **nowhere on the site** — so bot and site disagree.

- Same questions: source and method for each. Which would you stand behind in an interview?
- Any you'd rather the bot simply didn't volunteer?

**→**

---

## Q3 — German · *blocks Batch 8*

You said **"Ship"**. I read that as *ship the German site* (not EN-only). Two things still open:

### 3a. Fix the errors first?
The review found ~100 of ~600 strings needing work. Some are not stylistic:

| Where | Current | Problem |
|---|---|---|
| Every case-study page | `zurück zur Arbeit` | **`Zurück zur Arbeit!` is a fixed idiom: "stop slacking, get back to work."** |
| Hero, second line | `auf der Suche nach dem Nächsten` | Capitalised `der Nächste` means **one's neighbour**, not "the next job" |
| `<meta description>` | `…die Sache auch zu Ende baut` | Calque — German says *zu Ende bringen* |
| The hiring paragraph | `Wohnhaft in Musterstadt` / `Offen für Rollen` | Registration-office German; `Rollen` = physical rolls |
| Whole page | `lib/projects/partypop/de.ts` | **Still entirely in English** under German headings |

- [ ] Fix the ~25 a recruiter sees first (≈half a day), then ship
- [ ] Fix all ~100 (≈one day), then ship
- [ ] Ship exactly as-is, fix later

**→**

### 3b. The banner
Every German page carries a sticky, full-width, seal-red strip: *"Aus dem Englischen übersetzt – nicht jedes Wort sitzt."* It's the highest-contrast element on screen, and it contradicts the footer's `von Hand gemacht` four lines below.

- [ ] Keep it · [ ] Remove it · [ ] Remove it **after** the fixes land

**→**

---

## Q4 — Domain · *blocks the final step of Batch 2, and Batch 4*

Everything is already domain-agnostic — one env var (`NEXT_PUBLIC_SITE_URL`) repoints canonicals, hreflang, sitemap and share cards.

- Which domain? (e.g. `nileshsuvarna.com`, `nilesh.design`, `suvarna.design`)
- Bought already, or still deciding?
- Apex (`nilesh.design`) or `www`? **I'd suggest apex, with `www` redirecting to it** — shorter on a CV.
- Keep the `.vercel.app` URL working as a redirect? (Recommended — anything already shared keeps working.)

**→**

---

## Q5 — Positioning · *blocks Batch 6*

These are judgement calls about how you want to be read. There's no wrong answer, but the site should pick one.

### 5a. "Vibe coding"
Appears in the site copy (`"Just me, designing and vibe coding"`), in the chatbot's self-description (*"Product Designer · Vibe Coder · Product Builder"*), and in its **first answer** to "Tell me about yourself".

At an AI-forward startup this lands well. At a German Mittelstand or enterprise it can read as unserious.

- [ ] Keep everywhere · [ ] Keep in side projects, drop from the bot's self-description · [ ] Replace with plainer wording ("designing and building it myself")

Separately: `content/skills.md` volunteers *"without a traditional dev background"*. **I'd cut that clause regardless** — it's a limitation nobody asked about. Agree?

**→**

### 5b. Canonical job title
Four different labels currently:

| Where | Says |
|---|---|
| Site profile | Product designer & design engineer |
| Hotel Muster details | UX Designer (Werkstudent) |
| Hotel Muster card | Working student |
| Chatbot knowledge | Werkstudent, Product Designer |

- Which is the headline title? (I'd keep **Product designer & design engineer** at the top and let the case study state the Werkstudent role in its own Details block — that's accurate without leading with it.)

**→**

### 5c. "Three years"
Counting the roles in `content/experience.md`: GVJ **graphic** design 6mo · Webenetics 5mo · Nexsales 16mo · Hotel Muster 9mo (Werkstudent, part-time) ≈ **2.5 years**, ~2 full-time, and only ~2.5 if graphic design counts as product design.

- [ ] Keep "3+ years" (counting GVJ)
- [ ] Say "3 years across design roles" (accurate, still says three)
- [ ] Lead with something exactly true: "two years in product design plus a shipped master's project"

**→**

### 5d. The gap
Nothing explains **Jul 2024 → Jul 2025**. Your M.Sc. ran Oct 2024 – Mar 2026.

- Was Jul 2024 – Oct 2024 job-hunting, relocating, something else?
- Want a line on the site making the study period explicit? A German hiring manager *will* map the timeline.

**→**

---

## Q6 — Chatbot · *already changed in Batch 1 — please confirm*

### 6a. Confirm what I removed
The bot used to answer, verbatim: *"Nilesh holds a valid German **work residence permit valid until September 30, 2027**, and is eligible for an EU Blue Card…"* — a permit expiry date, to any anonymous visitor. And it volunteered salary positioning.

It now says only: valid work permit, no sponsorship required, specifics by email. Salary → "open to discussion, best covered in a conversation."

- [ ] Correct, keep it that way · [ ] I want it to say more

**→**

### 6b. §16b AufenthG — please verify with your Ausländerbehörde
`content/goals.md` called it a *"work residence permit (§16b AufenthG)"*. **§16b is the residence permit for studies.** You graduated March 2026, so you're likely on §20 (post-study job seeking) or §18b now.

I've removed the paragraph reference entirely, so nothing wrong is published. But **check your actual status** — it matters for your CV and interviews, not just the site. *(Not legal advice.)*

**→**

### 6c. Calendly
The bot offers `calendly.com/nileshsuvarna4/design-discovery-call` in most answers. It appears **nowhere** on the site, and it's a third-party service no privacy policy currently covers.

- [ ] Add it to the site properly · [ ] Remove it from the bot · [ ] Leave it bot-only

**→**

---

## Q7 — Journal · *blocks Batch 6*

Nav item **05** and the home sidebar's "Latest logs" both lead to a page reading *"Coming soon"*. Two of six nav destinations currently go nowhere.

- [ ] I'll write two short entries before launch
- [ ] Hide Journal from the nav and sidebar until it has content
- [ ] Leave it

**→**

---

## Q9 — Résumé · *blocks Batch 6*

`lib/constants.ts` links to a Google Doc **`/edit`** URL. That invites a recruiter into an editable document and exposes your revision history.

- [ ] I'll export a PDF → put it in `public/` (best: portable, no Google account prompt)
- [ ] Switch `/edit` → `/preview` (quick fix, still Google-hosted)
- [ ] Leave it

Also: the knowledge base had a **second, different** résumé link (a Drive file). I've pointed it at the same one — confirm which is current.

**→**

---

## Batch 4 — the short version

You said this was complicated. It is really **three facts plus one decision**. I write everything else.

### The three facts

1. **Your full legal name** (as on your ID) — **→**
2. **A postal address** where you could receive a registered letter. Not a Packstation or PO box. — **→**
3. **A phone number** — or say "no phone" and I will put a contact-form promise instead. — **→**

### The one decision

4. **Do you want to keep offering freelance work on the site?**
   Your chatbot currently says *"Available for freelance and contract projects."* Saying that makes the Impressum clearly required and raises what it has to contain. If you only want a job, I drop the line and your obligations get lighter.
   - [ ] Keep freelance · [ ] Drop it (simpler)

   **→**

### What I do without asking you

- Draft both `/impressum` and `/datenschutz`, in English and German, linked from every page footer.
- Write the whole privacy section myself. I already audited exactly what the site does: Vercel logs in Frankfurt, Convex storing postcard fields plus a salted IP hash, chat sent to Google and Groq in the US, local/sessionStorage, and fonts self-hosted so there is no Google Fonts problem.
- Set the IP hash to delete after 24 hours. It only exists for a one-hour rate limit, so nothing is lost.
- Add no analytics, so you need no cookie banner at all.

### One warning before you answer

Your address becomes **public and permanently archived**. If you would rather not publish a home address, the normal fix is a *c/o* or a business-address service, a few euros a month. Decide that before we publish, not after.

### Not urgent, but worth a lawyer's eye eventually

The About page shows **12 copyrighted book covers, film posters and album covers**. Germany has no broad fair-use doctrine. Replacing them with typographic cards in your own ink style would remove the question entirely, and would probably look better.

---

## One I'm acting on already

**The clock.** You said Berlin because more people recognise it than Musterstadt — sound. But the cursor label reads **"Where I am"**, which is untrue. Since Musterstadt is on `Europe/Berlin` anyway, I'll keep the city and relabel it as a time zone, leaving About saying Musterstadt. No contradiction, no false claim, and it stays recognisable. Say if you'd rather it read "Musterstadt" or "Germany".
