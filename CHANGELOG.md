# Changelog

All notable changes to the ManifiPay website project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html) once a first release is tagged.

## [Unreleased]

### Changed
- `application-form.js` — retired Submit Sentinel entirely. The loan application modal now submits a JSON `POST` directly to NdalamaHub's public intake API (`https://api.ndalamahub.nxhub.online/api/public/manifipay/applications`), per `docs/LMS_INTEGRATION_PLAN.md` and the authoritative contract at `ndalamahub_lms_app/docs/INTEGRATION_CONTRACT_MANIFIPAY.md` (LMS Phase 22). Submissions now create a reviewable `CustomerApplication` prospect record in the LMS instead of an email; a Manifi staff member reviews and approves/rejects it there. The applicant-facing confirmation now shows the server-issued reference (e.g. `APP20260001`) instead of the old client-generated `MP-XXXXXX` code. Collateral categories not in the LMS's fixed enum (`electronics`, `jewelry`) map to `other` with the original label preserved in `otherDescription`; `vehicle`/`business_equipment` map directly, `land_title` maps to `title_deed`. Added a hidden honeypot field (`form-website`, always empty) required by the contract. Non-success responses now surface the server's validation message inline (400) or a generic fallback (404/429/503/network error) via the existing `modal-submit-error` banner. Verified end-to-end: local payload/response handling (success, 400 validation, honeypot) via Playwright, then a live production smoke test against the real endpoint (`APP20260001`, cleanup pending) plus a live honeypot check (200, fake reference, no record created).

### Added
- SEO / AI search visibility pass (per `online-visibility` skill): added `robots.txt` (allows Googlebot, Bingbot, and AI crawlers — GPTBot, ClaudeBot, PerplexityBot, GoogleOther, Amazonbot, Applebot — with a `Sitemap:` directive), `sitemap.xml` (single-URL, anchor-based one-page site), and `llms.txt` (plain-English summary of the product, collateral categories, loan terms, and contact info for AI systems).
- Added `<link rel="canonical">` and Schema.org `FinancialService` JSON-LD structured data to `index.html` (name, url, telephone, email, address, areaServed, opening hours) to support rich results and local/AI search.
- Added the business phone number (`+260 974 579 311`, already used elsewhere on the page) to the footer "Visit us" column as a `tel:` link, for NAP (name/address/phone) consistency with the new structured data.

### Fixed
- Replaced the placeholder `.brand-mark` "M" text in the header and footer with the real inlined `ManifiPay-mark.svg` (CLAUDE.md's outstanding logo-swap item).
- Removed a conflicting `background`/`box-shadow` on `.brand-mark` (`styles.css`) that matched the mark SVG's own fill colour and would have rendered the logo invisible.
- Corrected placeholder contact details in `index.html`: phone `+260 211 000 000` → `+260 974 579 311`; footer email `hello@manifipay.zm` → `info@manifipay.com`.
- Removed an opaque background `<rect>` from `assets/brand/ManifiPay-lockup-horizontal-dark.svg` so it is transparent like the other three lockup variants.

### Added
- Self-hosted fonts: `assets/fonts/bricolage-grotesque-variable-latin.woff2`, `hanken-grotesk-variable-latin.woff2`, `space-mono-400-latin.woff2`, `space-mono-700-latin.woff2` — latin-subset woff2 files (CLAUDE.md build order item 4). Removes the third-party Google Fonts CDN request.
- Favicon and social preview assets generated from `assets/brand/ManifiPay-mark.svg` (CLAUDE.md build order item 5): `favicon.ico` (root, multi-size 16/32/48), `assets/brand/favicon-32x32.png`, `assets/brand/favicon-16x16.png`, `assets/brand/apple-touch-icon.png`.
- `assets/brand/og-image.png` — static 1200×630 social/WhatsApp link-preview image. Ink background, `ManifiPay-lockup-horizontal-dark.svg`, hero headline ("Pledge an asset. Get cash today.") with "today." in the accent colour, and the hero's pill-row copy (flat 25% interest / 30-day term / same-day cash) reusing the existing component styling. Built from the self-hosted fonts already in `assets/fonts/`, no new copy.
- Loan application modal — 3-step form (Personal info → Employment & income → Loan details), triggered from header "Apply now," calculator "Apply for K—," and apply CTA "Start your application." Calculator trigger pre-fills loan amount. Live repayment preview on step 3 (flat 25%/30-day, same calc as `calculator.js`). Fixed, disabled 30-day term display (product has one term). Per-step validation with conditional required fields (employer name, loan-purpose free text). Exit-progress warning banner on steps 2–3. Focus trap, Escape-to-close, accessible labels and input types. Dedicated confirmation section with reference number, shown on submit.
- `application-form.js` — new file, isolated modal logic (steps, validation, mock submit, repayment preview).
- Initial homepage build (`index.html`, `styles.css`, `calculator.js`) — sticky header, hero, how-it-works, accepted collateral, loan calculator, apply CTA, footer.
- `CLAUDE.md` — project orientation and build-order documentation for Claude Code.
- `UI_SPEC.md` — design system reference (colour, typography, spacing, components, brand assets).
- `MANIFI_PROJECT_MASTER.md` — full project master reference (commercial terms, infrastructure, phased timeline, LMS side of the engagement), added to the repo root. Sections 10–13 updated to reflect Phase 1 (website build) as functionally complete: build-order rows marked Done, font self-hosting and deferred-script decisions logged, accessibility-pass deferral and mocked-endpoint dependency flagged as open items.
- `assets/brand/` — six ManifiPay logo/lockup SVGs (mark, mark-mono, and four lockup variants).
- `docs/phases/` — placeholder for milestone/completion reports.
- `docs/design-reference/` — design export screenshots for reference (`lockups.png`, `lockups2.png`, `logo.png`, `mark-small.png`, `mark-v2.png`, `marks.png`).
- `.gitignore` to exclude OS-generated files (`.DS_Store`).

### Changed
- `index.html` — removed Google Fonts `<link>`/`preconnect` tags in favour of self-hosted `@font-face` rules; added `<link rel="icon">` (ico, svg, 32px/16px png) and `<link rel="apple-touch-icon">` tags; added Open Graph meta tags (`og:title`, `og:description`, `og:type`, `og:url`, `og:image`, `og:image:width`, `og:image:height`) and Twitter card meta tags (`twitter:card`, `twitter:title`, `twitter:description`, `twitter:image`).
- `styles.css` — new delimited `@font-face` section for the three self-hosted type families, plus the existing new delimited section for modal/form styles, and two visibility-bug fixes that apply site-wide: `.btn[hidden]` and the repayment-preview `[hidden]` rule (CSS specificity was overriding the native `hidden` attribute on buttons and the preview block).
- Restructured repository from a flat layout into `assets/brand/` and `docs/` folders; moved the real site files (`index.html`, `styles.css`, `calculator.js`) out of a nested `assets/brand/manifipay-site/` export folder to the repo root.
- Fixed a bare-filename reference (`ManifiPay-mark.svg`) in `UI_SPEC.md` Section 6 to use the correct `assets/brand/` path.
- `index.html` — added `defer` to the `calculator.js` and `application-form.js` `<script>` tags. Mobile Lighthouse Performance score: 89 → 97. Root cause: both scripts were loading as blocking `<script>` tags; `defer` preserves existing execution timing (both scripts already assume a parsed DOM) while removing the render-blocking penalty. Speed Index improved 7.4s → 2.0s.
- `application-form.js` — replaced the placeholder `/api/loans/apply` NdalamaHub call (and its mocked-success-on-failure fallback) with a real submission to **Submit Sentinel** (`https://forms.nxhub.online/submit/manifipay`), a separately-hosted Nexus form-relay service, as `multipart/form-data` with human-readable field labels (`Full Name`, `NRC Number`, `Phone Number`, `Email Address`, `Employment Status`, `Employer Name`, `Monthly Income`, `Loan Amount Requested`, `Loan Purpose`, `Repayment Term`) since those keys render directly into the email Manifi staff receive. Deliberate, documented scope simplification for this phase — PDF generation and the full NdalamaHub LMS integration remain deferred to Month 3 per `MANIFI_PROJECT_MASTER.md` Section 8; for now the form's only job is getting applicant details into Manifi staff's inbox as a readable email.
- `index.html` / `styles.css` — added a `.modal-submit-error` banner inside the application modal, shown only when the Submit Sentinel request genuinely fails (network error, CORS rejection, non-success response) — surfaces a real, visible error with the fallback phone number instead of the old behaviour of silently treating any failure as a success.
- Loan application form — made email mandatory (was optional) and added a required "Residential address" field to step 1 (Personal info). Added a required "Collateral category" dropdown (matching the homepage's five accepted-collateral types) and a required "Describe your collateral" free-text field to step 3 (Loan details). `application-form.js`'s `buildFormData()` updated to include `Residential Address`, `Collateral Category`, and `Collateral Description` in the Submit Sentinel payload.

### Known limitations
- Superseded: the client-generated `MP-XXXXXX` reference number is replaced by the LMS's server-issued reference (see "Changed" above) — no longer a limitation.
- Accessibility audit (Lighthouse score: 90) flagged three pre-existing items, deliberately deferred to a separate pass: missing `<main>` landmark, definition-list semantics, and colour-contrast (the last one requires a `UI_SPEC.md` colour decision, not just a markup fix).

### Removed
- Claude Design export artifacts no longer needed in the live build: `ManifiPay Home.dc.html`, `ManifiPay Home-print-1xcjv98.dc.html`, `ManifiPay Logo.dc.html`, `ManifiPay Logo standalone-src.dc.html`, `ManifiPay Logo.html`, and the bundled `support.js` runtime artifact.
- `manifipay-site/README.md`, superseded by `CLAUDE.md` and `UI_SPEC.md`.
