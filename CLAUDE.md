# CLAUDE.md — ManifiPay Website Build

> This file is read automatically by Claude Code at the start of a session in this repo. It orients you to the project. For visual/design rules, see `UI_SPEC.md`. For full project context (commercial terms, infrastructure, phased timeline, the LMS side of this engagement), see `MANIFI_PROJECT_MASTER.md` in the parent Manifi Build project — if it isn't present in this repo, ask William for it before making product or scope decisions.

---

## What this is

The marketing website for **ManifiPay**, a Zambian collateral-backed personal loan company based in Lusaka. Built by Nexus Consulting Services for client Clement Mweetwa (CEO, Manifi Investments Limited). This is the client's **first ever online presence** — no prior site, no prior brand. This codebase and `UI_SPEC.md` together *are* the brand being established.

This is also a live showcase of Nexus's own capability — build quality matters beyond this one client.

## The product (do not deviate from this without explicit sign-off)

One loan product. Collateral-backed personal loan:
- Borrower pledges an asset (vehicle, land/title deeds, electronics, jewelry, business equipment)
- Flat **25%** interest, **30-day** term, no compounding shown to the borrower on this site
- `interest = loan_amount × 0.25`
- `total_repayable = loan_amount + interest`

This is the only product the website should ever present. Do not add a daily-interest variant, a second loan product, or any overdue/default-penalty mechanic to the public site — those are LMS-internal (NdalamaHub) concerns pending further client clarification, explicitly out of scope here. See `MANIFI_PROJECT_MASTER.md` Decisions Log if you need the reasoning.

## Stack

**Vanilla HTML/CSS/JS. No build step. No framework. No bundler.**

This was a deliberate decision, not a placeholder — see `UI_SPEC.md` Section 7. The existing design export is already clean semantic HTML with fluid, mobile-first CSS (`clamp()`-based, no fixed breakpoints) and a single small progressive-enhancement JS file. Reasoning: this combination gives the fastest possible load time, which was an explicit client/business requirement, and avoids tooling overhead inconsistent with a part-time evening build schedule. Do not introduce React, Vite, a CSS preprocessor, or a bundler without re-confirming with William first — that would be a stack change, not a normal implementation decision.

## Current file structure

This is a structured, not flat, repo. Brand assets and documentation each have their own folder — don't add new files to the root unless they belong there by the same logic as what's already there (the site's own entry files and the two governing docs).

```
/
├── index.html              # Homepage — see "What's already built" below
├── styles.css               # All styling. Authored literal values, no CSS variables (intentional — see UI_SPEC.md §7)
├── calculator.js            # Progressive enhancement for the homepage loan calculator slider
├── UI_SPEC.md                # Design system — colour, type, components, asset reference
├── CLAUDE.md                 # This file
├── assets/
│   └── brand/                            # All logo/brand SVGs live here — see UI_SPEC.md §6 for the full reference table
│       ├── ManifiPay-mark.svg
│       ├── ManifiPay-mark-mono.svg
│       ├── ManifiPay-lockup-horizontal-dark.svg
│       ├── ManifiPay-lockup-horizontal-light.svg
│       ├── ManifiPay-lockup-horizontal-mono.svg
│       └── ManifiPay-lockup-stacked.svg
└── docs/
    └── phases/                            # Milestone/completion reports, per William's standard documentation workflow — written only after a milestone is verified working, never in advance
```

**Path convention:** any reference to a brand asset in HTML/CSS/JS or in `UI_SPEC.md` uses the path `assets/brand/<filename>` — not a bare filename. If you add a new brand asset (e.g. a generated favicon set), it goes in `assets/brand/` too, not the root.

**Do not add** `support.js` to this project if you encounter it anywhere — it is a Claude Design internal tooling artifact, not part of the site. See `UI_SPEC.md` Section 7.

## What's already built (homepage, approved)

`index.html` currently contains, in order: sticky header, hero (with a sample "loan ticket" card), how-it-works (3 steps), accepted collateral (5 categories), loan calculator (live slider, flat 25% logic), apply CTA (3-step explainer + button), footer.

This homepage content and structure is **approved and locked**. Don't restructure or rewrite it — extend around it. The one known outstanding fix:

- [ ] **Swap the placeholder logo.** Header and footer currently use a plain `.brand-mark` div with the text "M" as a stand-in. Replace with the real `assets/brand/ManifiPay-mark.svg` (inline `<svg>` or `<img>`, matching the existing `.brand-mark` sizing in `styles.css`).

## Build order (Phase 1 — website, per the master doc)

This repo covers the **website only**. The LMS (NdalamaHub) deployment, email notifications, and full website↔LMS integration are separate phases handled elsewhere — see `MANIFI_PROJECT_MASTER.md` Sections 6–8. Within the website itself, in order:

1. **Logo swap** (above) — small, do this first.
2. **Loan application form.** Not yet built. Fields per `MANIFI_PROJECT_MASTER.md` Section 8: full name, NRC number, phone, email (optional), employment status, employer name (if employed), monthly income, loan amount requested, loan purpose, preferred repayment term. Follow `UI_SPEC.md` Section 5 component patterns for form styling — no existing form pattern exists yet in the CSS, so this is the first new component; keep it visually consistent with the established card/input language (cream surfaces, ink text, accent-coloured focus/active states) rather than inventing a new visual language.
3. **Interim submit behaviour (Month 1–2).** Per the master doc's Phase 4 spec: form POSTs to the NdalamaHub API endpoint (`/api/loans/apply`) from day one. In this interim period the endpoint generates a PDF and emails it to Manifi staff — no database write yet, no applicant-facing account. The frontend code should be written to **not care** which behaviour mode the backend is in — same endpoint, same POST shape, throughout. Do not write interim-only frontend logic that needs to be replaced in Month 3.
4. **Self-host fonts** (recommended, not blocking) — replace the Google Fonts CDN `<link>` with local `@font-face` rules per `UI_SPEC.md` Section 3, to cut a render-blocking third-party request.
5. **Favicon + meta assets** — generate from `assets/brand/ManifiPay-mark.svg` per `UI_SPEC.md` Section 6.
6. **Performance pass before go-live** — this site's entire value proposition includes being fast on a budget Android over Zambian mobile data. Before calling Phase 1 done: check image weight (if any photography is added later, it must be compressed/responsive), confirm no unused CSS, confirm fonts are subset if self-hosted, run it through Lighthouse mobile and treat sub-90 performance as a bug, not a nice-to-have.

## Things to check before making product or scope decisions

- **Loan terms.** Locked to flat 25%/30-day, no exceptions, see "The product" above.
- **Brand assets.** Always reference the actual SVG files (`UI_SPEC.md` Section 6) — never regenerate or approximate the logo from CSS.
- **Colour.** `#C1554A` is the only accent colour in the system. Don't introduce a second one without checking `UI_SPEC.md` Section 2.1 first.
- **Don't invent brand history or social proof copy** ("trusted since," "thousands of customers") — there is none yet; this is a brand-new company.
- **Legal/T&Cs content is explicitly out of scope for code changes** — flagged in the master doc as needing professional review (the collateral-seizure mechanics are a real legal question, not a copy-writing one). If a task seems to require writing or finalising legal terms, stop and flag it rather than drafting binding language.

## When something is genuinely ambiguous

This project has a habit of getting clarified in real time with the client (Clement) as it progresses — several things (the overdue-loan interest mechanic, a possible second daily-rate product) are intentionally deferred pending his input and are out of scope for this site. If a task seems to require a product or legal decision that isn't covered in this file or `UI_SPEC.md`, don't guess — flag it for William rather than picking a reasonable-seeming default. Per the project's own guiding principle: *under-promise, over-deliver* — a feature shipped slightly later but correct beats a feature shipped on time but wrong.
