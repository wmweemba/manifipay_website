# ManifiPay — UI Specification

> **Status:** Locked — homepage direction approved, ready for build extension.
> **Source of truth for:** colour, typography, spacing, component patterns, and asset references for the ManifiPay website.
> **Companion document:** `CLAUDE.md` (project context, build instructions, file structure). This document defines *what things look like and how they're built*; `CLAUDE.md` defines *what to build and in what order*.
> **Origin:** Design produced in Claude Design (claude.ai/design), exported as static HTML/CSS, then locked as the visual reference for the live build. The exported `index.html` / `styles.css` are not just a mockup — they are the literal starting point for Phase 1 development.

---

## 1. Design Principles

- **Modern fintech, not NGO-microfinance.** ManifiPay should read closer to confident African mobile-lending products (Branch, Fido) than to traditional development-finance institutions. Sharp, digital-first, mobile-first.
- **One product, total clarity.** There is exactly one loan product on this site — collateral-backed, flat 25%, 30-day term. Every section reinforces this rather than implying breadth the business doesn't have.
- **No invented brand history.** ManifiPay has no prior online presence. Copy should never imply an established history ("trusted for years," "thousands served") that doesn't exist yet.
- **The numbers are the hero.** Loan amount, interest, and repayment figures are always the most visually prominent element in any card or panel that shows them — large, bold, `Bricolage Grotesque`, never competing with body text for attention.

---

## 2. Colour

All values are authored hex, used directly (no CSS custom properties in the current export — see Section 7 for a note on this).

| Token | Hex | Usage |
|---|---|---|
| Ink (near-black) | `#1A1714` | Primary dark background (hero, calculator, footer), primary text on light backgrounds |
| Ink panel | `#241E18` | Calculator card surface (sits on top of Ink background) |
| Ink hairline | `#34291F` | Borders on dark surfaces (calculator stat cards) |
| Ink hairline (footer) | `#2C231B` | Footer bottom-row divider |
| Canvas (warm cream) | `#F5F1EA` | Primary light background (how-it-works, header), primary text on dark backgrounds |
| Card surface (cream) | `#FCFAF6` | White-ish card backgrounds (hero ticket, step cards, collateral cards) — slightly lighter than Canvas for layering |
| Collateral band | `#EFE8DC` | Background for the "what we accept" section — sits between Canvas and Card Surface in value |
| **Accent (terracotta-rose)** | `#C1554A` | **The single accent colour.** CTAs, highlighted figures, dots, eyebrows, top borders, slider fill. Used exactly once per design system — see Section 2.1. |
| Text-on-accent | `#F0ECE4` | Text/icons sitting on top of `#C1554A` fills |
| Positive (forest green) | `#2F6B4F` | "Approved" status badge only — the one semantic-success colour in the system |
| Body muted | `#6B6155` | Secondary/body text on light backgrounds |
| Muted on dark (level 1) | `#C9C0B4` | Secondary text on dark backgrounds (hero lede, footer blurb) |
| Muted on dark (level 2) | `#9A9082` | Tertiary text on dark backgrounds (labels, ticket sub-values) |
| Muted on dark (level 3) | `#7E7567` | Quaternary text on dark backgrounds (disclaimers, footer legal) |
| Card border | `#E8DFD2` | Default border on cream card surfaces |
| Header border | `#E5DCD0` | Sticky header bottom border |

### 2.1 — The accent rule

`#C1554A` is **the only saturated colour in the entire system.** Everything else is ink, cream, or a muted derivative of one of those two. This is deliberate and should not drift: if a new component needs a second accent (e.g. a warning or error state), reach for a desaturated/muted version of an existing neutral first, and only introduce a new hue if the meaning genuinely cannot be expressed in ink/cream/accent. The one existing exception is the forest green `#2F6B4F` "Approved" badge — a deliberate semantic-success colour, not a second decorative accent. Do not add a second decorative accent colour without revisiting this document.

### 2.2 — Why this colour, not copper

The original Claude Design draft used a copper/burnt-orange accent. It was replaced with `#C1554A` (terracotta-rose) because the original copper was visually too close to the palette of an unrelated Nexus product (Chama360), and ManifiPay needed its own distinct identity. Do not reintroduce copper/burnt-orange tones.

---

## 3. Typography

Three families, each with one job. Loaded via Google Fonts (see exact `<link>` in Section 7).

| Family | Weights used | Role |
|---|---|---|
| **Bricolage Grotesque** | 500–800 (variable, opsz 12–96) | Display / headings / brand wordmark / large figures (hero loan amount, calculator totals) |
| **Hanken Grotesk** | 400, 500, 600, 700 | Body text, UI labels, buttons |
| **Space Mono** | 400, 700 | Eyebrows/kickers, badges, step numbers, monospaced figures (`.mono` class), disclaimers, footer legal text |

**Import:**
```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500..800&family=Hanken+Grotesk:wght@400;500;600;700&family=Space+Mono:wght@400;700&display=swap" rel="stylesheet">
```

To self-host instead (recommended for production — removes a third-party render-blocking request and improves the "fast, lightweight" goal): download the three families via a tool like google-webfonts-helper and replace the `<link>` with local `@font-face` rules pointing at `/assets/fonts/`.

### Type scale (fluid, via `clamp()`)

The design does not use fixed breakpoints for type size — every large heading uses `clamp(min, preferred, max)` so it scales continuously with viewport width rather than jumping at specific breakpoints. This is already correct mobile-first behaviour; preserve this pattern for any new headings rather than introducing fixed-size + media-query overrides.

| Element | Size |
|---|---|
| Hero title (`h1`) | `clamp(40px, 7vw, 74px)`, weight 800, line-height 1.0, letter-spacing -0.025em |
| Section title (`h2`) | `clamp(30px, 4.6vw, 54px)`, weight 700, line-height 1.04, letter-spacing -0.02em |
| Apply CTA title | `clamp(34px, 5.5vw, 64px)`, weight 800, line-height 1.0 |
| Hero lede / lead paragraph | `clamp(17px, 2.2vw, 20px)`, line-height 1.55 |
| Body text | 16px, line-height 1.55–1.6 |
| Eyebrow/kicker | 12–13px, `Space Mono`, letter-spacing 0.16em, uppercase |

---

## 4. Spacing & Layout

- **Container:** max-width `1180px`, centred, horizontal padding `clamp(20px, 5vw, 40px)`.
- **Section vertical padding:** fluid via `clamp()`, generally `clamp(56px, 8–9vw, 104–110px)` top and bottom depending on section.
- **No fixed breakpoint media queries in the current design.** Responsiveness comes from `flex-wrap`, `grid-template-columns: repeat(auto-fit, minmax(...))`, and `clamp()` throughout. New components should follow this pattern before reaching for `@media` rules — only add explicit breakpoints where fluid/auto-fit layout genuinely cannot produce the right behaviour (e.g. a data table, or the eventual multi-field application form).
- **Border radius:** 10–12px on buttons, 14–16px on cards/stat blocks, 18–22px on larger panels (hero ticket, calculator panel). Larger surface = larger radius, consistently.

---

## 5. Components

This section documents the established patterns so new sections (application form, future pages) stay visually consistent. Reference class names from the existing `index.html`/`styles.css`.

### Buttons
Four variants exist — reuse these, don't invent a fifth without a clear reason:
- `.btn-ink` — dark fill, cream text. Used for the header "Apply now" and the final "Start your application."
- `.btn-accent` — accent fill, cream text, soft accent-coloured shadow. The primary, highest-emphasis CTA (hero "Apply now").
- `.btn-ghost` — transparent, light border, used only on dark backgrounds as a secondary action next to `.btn-accent`.
- `.btn-cream` — cream fill, ink text. Used specifically inside dark panels (the calculator's "Apply for K—" button) where a light button needs to pop against a dark card.

### Cards
- **Loan ticket / calculator panel:** dark or cream surface, generous radius (18–22px), internal "figure block" pattern — a small uppercase mono label above a large Bricolage Grotesque number. This label-above-figure pattern is the system's signature for presenting any money value and should be reused for any future money display (e.g. an application form's live repayment preview).
- **Step / collateral cards:** cream surface, 1px border in the card-border colour, mono step number, Bricolage Grotesque title, muted body text. One step card per section may use the `-ink` dark variant as a visual accent (currently step 03 — "Repay in 30 days") — this dark-card-among-light-cards pattern is used once per grid for emphasis, not as a recurring rule for "the important one."

### Status badges
Pill-shaped, small mono uppercase text, coloured dot + matching text colour, low-opacity background tint of the same colour (e.g. `rgba(47, 107, 79, 0.1)` background with `#2F6B4F` text/dot for "Approved"). This pattern should be reused for any future status states (e.g. a support ticket status, or an application status on a future client-facing tracking page) rather than introducing a different badge style.

### Eyebrows/kickers
Small uppercase `Space Mono` label above every section heading, optionally with a leading coloured dot (`.eyebrow-accent`) or plain accent-coloured text (`.eyebrow-rust`). Every major section should have one — it's a consistent wayfinding device across the page.

---

## 6. Logo & Brand Assets

All logo assets are pre-exported, flat, single-`<path>` SVGs — no nested groups, no thin strokes, no bundled/interactive wrapper. They have been stress-tested at favicon size (16px) and confirmed legible. They live in `assets/brand/` — see `CLAUDE.md`'s file structure section. **Do not regenerate or re-derive the mark from the website's CSS** — always reference the actual SVG files below.

| File | Use |
|---|---|
| `assets/brand/ManifiPay-mark.svg` | Standalone mark, colour (rose). Use for nav bar, favicon source, anywhere the mark appears alone in colour. |
| `assets/brand/ManifiPay-mark-mono.svg` | Standalone mark, single colour (uses `fill="currentColor"` — set colour via CSS). Use where a one-colour reproduction is needed. |
| `assets/brand/ManifiPay-lockup-horizontal-dark.svg` | Mark + wordmark, for dark backgrounds. |
| `assets/brand/ManifiPay-lockup-horizontal-light.svg` | Mark + wordmark, for light/white backgrounds. |
| `assets/brand/ManifiPay-lockup-horizontal-mono.svg` | Mark + wordmark, single colour, for coloured backgrounds or one-colour print. |
| `assets/brand/ManifiPay-lockup-stacked.svg` | Mark above wordmark, centred — for square contexts (social profile photo, app icon). |

**Known outstanding item:** the current `index.html` header and footer use a placeholder — a plain `.brand-mark` div with the letter "M" — instead of the real `ManifiPay-mark.svg`. This must be swapped before go-live. See `CLAUDE.md` build checklist.

**Favicon:** generate from `assets/brand/ManifiPay-mark.svg` (or `-mono.svg` on a solid `#C1554A` background tile) at standard sizes (32×32, 180×180 for `apple-touch-icon`, etc.) — do not hand-redraw.

---

## 7. Technical Notes for Implementation

- **No CSS custom properties (variables) in the current export.** Colours and sizes are authored as literal values throughout `styles.css`, matching how the design was originally built in Claude Design. This is a deliberate choice carried over from the export — do not silently refactor into CSS variables without flagging it, since it changes the file from "authored as designed" to "refactored," and any future visual diffing against the original export becomes harder. If introducing variables later (e.g. for a multi-theme need that doesn't currently exist), do it as a clearly separate, documented change.
- **No build step.** Stack is vanilla HTML/CSS/JS — see `CLAUDE.md` Section "Stack" for the full rationale. Don't introduce a bundler, framework, or preprocessor for the sake of convenience; the current approach is the deliberate choice, not a placeholder waiting to be replaced.
- **`calculator.js` is progressive enhancement only.** The page must render correct default figures in raw HTML even with JavaScript disabled — `calculator.js` only makes the slider interactive. Any new interactive component (e.g. the application form's live repayment preview) should follow this same pattern: correct static defaults in markup, JS only enhances.
- **`support.js` is not part of this project.** It is a Claude Design internal runtime artifact (`dc-runtime`) that was bundled into an export by mistake. It is not referenced by `index.html` and must not be included in the live site.
- **Calculator logic (authoritative):**
  ```js
  const RATE = 0.25; // flat 25% over the fixed 30-day term
  const interest = amount * RATE;
  const total = amount + interest;
  ```
  This must match NdalamaHub's loan calculation engine exactly for this product (per `MANIFI_PROJECT_MASTER.md` Section 5). If NdalamaHub's flat-rate calculation ever changes, this file and the LMS must be updated together.
- **Fonts:** currently loaded from Google Fonts CDN. Recommend self-hosting for production (see Section 3) to reduce external requests and improve load time, in line with the "fast, lightweight" brief.

---

## 8. What This Document Does Not Cover

- Page-by-page content for pages beyond the homepage (application form fields are specified in `MANIFI_PROJECT_MASTER.md` Section 8, not here).
- Backend/API behaviour, environment variables, hosting — see `MANIFI_PROJECT_MASTER.md` Sections 4 and 8, and `CLAUDE.md`.
- Legal/T&Cs copy — flagged in `MANIFI_PROJECT_MASTER.md` as requiring review before publication; not a design concern.

---

*This document should be updated whenever a locked visual decision changes — new component pattern, new colour, new asset. Treat it as living, the same way `MANIFI_PROJECT_MASTER.md` is treated for the project as a whole.*
