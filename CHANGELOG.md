# Changelog

All notable changes to the ManifiPay website project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html) once a first release is tagged.

## [Unreleased]

### Fixed
- Replaced the placeholder `.brand-mark` "M" text in the header and footer with the real inlined `ManifiPay-mark.svg` (CLAUDE.md's outstanding logo-swap item).
- Removed a conflicting `background`/`box-shadow` on `.brand-mark` (`styles.css`) that matched the mark SVG's own fill colour and would have rendered the logo invisible.
- Corrected placeholder contact details in `index.html`: phone `+260 211 000 000` → `+260 974 579 311`; footer email `hello@manifipay.zm` → `info@manifipay.com`.
- Removed an opaque background `<rect>` from `assets/brand/ManifiPay-lockup-horizontal-dark.svg` so it is transparent like the other three lockup variants.

### Added
- Loan application modal — 3-step form (Personal info → Employment & income → Loan details), triggered from header "Apply now," calculator "Apply for K—," and apply CTA "Start your application." Calculator trigger pre-fills loan amount. Live repayment preview on step 3 (flat 25%/30-day, same calc as `calculator.js`). Fixed, disabled 30-day term display (product has one term). Per-step validation with conditional required fields (employer name, loan-purpose free text). Exit-progress warning banner on steps 2–3. Focus trap, Escape-to-close, accessible labels and input types. Dedicated confirmation section with reference number, shown on submit.
- `application-form.js` — new file, isolated modal logic (steps, validation, mock submit, repayment preview).
- Initial homepage build (`index.html`, `styles.css`, `calculator.js`) — sticky header, hero, how-it-works, accepted collateral, loan calculator, apply CTA, footer.
- `CLAUDE.md` — project orientation and build-order documentation for Claude Code.
- `UI_SPEC.md` — design system reference (colour, typography, spacing, components, brand assets).
- `assets/brand/` — six ManifiPay logo/lockup SVGs (mark, mark-mono, and four lockup variants).
- `docs/phases/` — placeholder for milestone/completion reports.
- `docs/design-reference/` — design export screenshots for reference (`lockups.png`, `lockups2.png`, `logo.png`, `mark-small.png`, `mark-v2.png`, `marks.png`).
- `.gitignore` to exclude OS-generated files (`.DS_Store`).

### Changed
- `styles.css` — new delimited section for modal/form styles, plus two visibility-bug fixes that apply site-wide: `.btn[hidden]` and the repayment-preview `[hidden]` rule (CSS specificity was overriding the native `hidden` attribute on buttons and the preview block).
- Restructured repository from a flat layout into `assets/brand/` and `docs/` folders; moved the real site files (`index.html`, `styles.css`, `calculator.js`) out of a nested `assets/brand/manifipay-site/` export folder to the repo root.
- Fixed a bare-filename reference (`ManifiPay-mark.svg`) in `UI_SPEC.md` Section 6 to use the correct `assets/brand/` path.

### Known limitations (pending real NdalamaHub endpoint)
- POST to `/api/loans/apply` has a mocked-success fallback on failure (network error/404, since the endpoint doesn't exist yet) — clearly commented in `application-form.js` for removal once the real endpoint is live.
- Reference number (`MP-XXXXXX` format) is generated client-side as a placeholder; must come from the backend response once live.

### Removed
- Claude Design export artifacts no longer needed in the live build: `ManifiPay Home.dc.html`, `ManifiPay Home-print-1xcjv98.dc.html`, `ManifiPay Logo.dc.html`, `ManifiPay Logo standalone-src.dc.html`, `ManifiPay Logo.html`, and the bundled `support.js` runtime artifact.
- `manifipay-site/README.md`, superseded by `CLAUDE.md` and `UI_SPEC.md`.
