# Manifi Build Project — Master Reference Document

> **Project:** Manifi Investments Limited — Website & Loan Management System
> **Client:** Clement Mweetwa, CEO — Manifi Investments Limited
> **Delivery Partner:** Nexus Consulting Services Limited
> **Lead:** William Mweemba
> **Document Status:** Living Document — update continuously throughout the project
> **Created:** June 2026
> **Last Updated:** June 2026

---

## Table of Contents

1. [Project Overview](#1-project-overview)
2. [Commercial Summary](#2-commercial-summary)
3. [Contacts & Stakeholders](#3-contacts--stakeholders)
4. [Infrastructure & Hosting](#4-infrastructure--hosting)
5. [Phase 1 — Website Build](#5-phase-1--website-build)
6. [Phase 2 — LMS Deployment (NdalamaHub)](#6-phase-2--lms-deployment-ndalamahub)
7. [Phase 3 — Email Notifications](#7-phase-3--email-notifications)
8. [Phase 4 — Website × LMS Integration](#8-phase-4--website--lms-integration)
9. [Support & Subscription System](#9-support--subscription-system)
10. [Delivery Timeline & Milestones](#10-delivery-timeline--milestones)
11. [Decisions Log](#11-decisions-log)
12. [Outstanding Items & Blockers](#12-outstanding-items--blockers)
13. [Changelog](#13-changelog)

---

## 1. Project Overview

### What This Project Is

Manifi Investments Limited is an SME lender in Zambia currently managing its loan portfolio manually. Nexus Consulting Services has been engaged to:

1. Design and build a professional, high-quality marketing website at **manifipay.com**
2. Deploy and configure **NdalamaHub** — Nexus's cloud-hosted Loan Management System — on a monthly subscription basis
3. Connect the two: loan applications submitted via the website eventually feed directly into the LMS

This is a phased, multi-month engagement. The website comes first, then the LMS goes live, then features are layered on top over three months.

### Why This Project Matters (Beyond Manifi)

Every website Nexus builds is a live showcase of what the company can do. The manifipay.com site is not just a client deliverable — it is a public billboard for Nexus's design and development capability. It should be built to that standard.

The NdalamaHub deployment is Nexus's first paying SaaS/LMS customer. Getting this right — delivery, support, feedback loop, pricing evolution — sets the template for every future LMS client.

### Guiding Principles

- **Under-promise, over-deliver.** Commit to conservative timelines, then beat them.
- **Real feedback over assumptions.** Manifi's day-to-day usage will surface bugs and gaps that no spec document can anticipate. Treat their feedback as product development fuel.
- **Build once, reuse.** Every feature built for Manifi (email alerts, support system, subscription flow) feeds back into the core NdalamaHub product and benefits all future tenants.
- **Zambia-first pragmatism.** Mobile money is the primary payment rail. Email is the primary communication channel. SMS is desirable but out of scope for now. Design decisions should reflect Zambian SME realities.

---

## 2. Commercial Summary

### Website Build

| Item | Detail |
|---|---|
| Domain | manifipay.com (purchased by Nexus on behalf of Manifi) |
| Domain Cost | ZMW 500 (paid by client) |
| Web Design Fee | ZMW 5,000 (50% down = ZMW 2,500 paid; 50% due on delivery) |
| Annual Hosting Fee | ZMW 4,000 (included in down payment; covers first year) |
| Down Payment Received | ZMW 5,000 total (ZMW 500 domain + ZMW 4,500 = 50% web fee + hosting) |
| Balance Due on Delivery | ZMW 2,500 |

> **Note:** Clarify the exact breakdown of the ZMW 4,500 down payment with Clement before final invoice — confirm whether the ZMW 4,000 hosting was fully settled in the down payment or if a portion remains.

### NdalamaHub LMS Subscription

| Item | Detail |
|---|---|
| Monthly Subscription | ZMW 300 / month |
| Setup / Onboarding Fee | Waived |
| Minimum Commitment | 3 months |
| Billing | Monthly |
| Payment Methods | MTN Mobile Money / Airtel Money / Bank Transfer |
| Contract Review Point | End of Month 3 — pricing and scope reviewed jointly |
| First Payment Due | On contract signing / go-live |

### Pricing Philosophy

The ZMW 300/month starting price is intentionally accessible. The intent is to grow with Manifi as their portfolio grows. Pricing will be reviewed transparently — always with notice and agreement before any change. Feedback from Manifi during the first 3 months will directly shape product improvements that benefit both parties.

---

## 3. Contacts & Stakeholders

### Client

| Role | Name | Contact |
|---|---|---|
| CEO / Primary Contact | Clement Mweetwa | TBC — obtain on onboarding |
| Other Staff (LMS users) | TBC | Obtain on onboarding |

> **Action:** Get full contact details, staff names, and email addresses for all LMS users from Clement before go-live.

### Nexus / Delivery

| Role | Name | Contact |
|---|---|---|
| Lead Developer & PM | William Mweemba | info@mynexusgroup.com |
| Company | Nexus Consulting Services Limited | https://mynexusgroup.com |
| Phone | +260 954 056 156 | |

---

## 4. Infrastructure & Hosting

### Overview

| Asset | Location | Notes |
|---|---|---|
| manifipay.com (website) | Coolify / Hetzner VPS | Nexus-managed |
| NdalamaHub LMS (app) | Coolify / Hetzner VPS | Nexus-managed, multi-tenant |
| NdalamaHub database | MongoDB on Hetzner VPS | Manifi tenant isolated |
| Manifi email (MX) | Hosting.com | Nexus-managed, separate from VPS |

### Domain

- **Registrar:** TBC — confirm where manifipay.com was registered
- **DNS:** Point A records to Coolify VPS IP
- **SSL:** Let's Encrypt via Coolify (auto-renew)
- **Email MX:** Point to Hosting.com mail servers for Manifi staff email

### Coolify Deployment Notes

- Create a dedicated Coolify project: `manifi-investments`
- Website and LMS should be separate Coolify apps within the same project
- Environment variables (DB connection strings, email credentials, Telegram tokens) must be set per-app in Coolify — never hardcoded
- Backups: configure automated daily MongoDB backups before go-live

### Environment Variables Required

**Website app:**
```
RESEND_API_KEY=
CONTACT_FORM_TO=          # Manifi staff email
LOAN_APP_NOTIFY_EMAIL=    # email that receives PDF loan applications
```

**NdalamaHub LMS app (Manifi tenant):**
```
MONGODB_URI=
JWT_SECRET=
RESEND_API_KEY=
SUPPORT_FROM_EMAIL=
ADMIN_EMAIL=              # William's email
SUPER_ADMIN_EMAIL=        # fallback
TELEGRAM_BOT_TOKEN=
TELEGRAM_CHAT_ID=
TENANT_ID=manifi
```

> Fill these in as the project progresses. Never commit real values to this document — use it as a reference for which vars are needed.

---

## 5. Phase 1 — Website Build

### Objective

Deliver a professional, high-quality marketing website for Manifi Investments at manifipay.com. The site must:

- Build trust with prospective borrowers
- Clearly communicate Manifi's loan products and eligibility
- Provide a working loan calculator
- Capture loan applications via a form
- Be visually impressive — this is a live Nexus showcase

### Design Direction

The website is a live billboard for Nexus's design capability. Aim for:

- Scroll-driven animations and motion (GSAP, Lenis, or vanilla CSS depending on final stack choice)
- Clean, modern financial services aesthetic — trust, professionalism, approachability
- Mobile-first (most Zambian users will access on mobile)
- Fast load times — no bloated frameworks unless justified

> **Stack Decision:** Not locked. Options are Vanilla JS/HTML/CSS (maximum performance, full control), or a lightweight React/Vite build. Decision depends on complexity of animations and features required. **Get client brief on desired features before committing to stack.**

### Pages / Sections Required

| Section | Content | Status |
|---|---|---|
| Hero | Tagline, CTA to apply | Not started |
| About Manifi | Who they are, mission | Not started |
| Loan Products | Loan types, amounts, terms, rates | Awaiting client brief |
| Loan Calculator | Interactive calculator — flat/reducing balance | Not started |
| How It Works | Step-by-step application process | Not started |
| Loan Application Form | Captures applicant details — feeds PDF interim, then LMS | Not started |
| Contact / Footer | Address, phone, email, social | Not started |

### Loan Calculator Requirements

- Input: Loan amount, interest rate, term (months)
- Support both flat rate and reducing balance calculation methods
- Output: Monthly instalment, total interest, total repayable
- Mobile-friendly UI
- Should match NdalamaHub's calculation logic exactly (so figures are consistent across both platforms)

### Loan Application Form — Interim Flow (Month 1–2)

Until the LMS integration is live (Phase 4), the form will:

1. Collect applicant details (name, NRC, phone, email, employment, loan amount requested, purpose)
2. On submission — generate a filled PDF application form
3. Email the PDF to the designated Manifi staff email address
4. Show the applicant a confirmation message with a reference number

**No applicant data is stored in a database at this stage.** The PDF email is the record.

> See Phase 4 for the full integration spec.

### Client Brief — Outstanding

Before design begins, get the following from Clement:

- [ ] Manifi brand colours and any existing logo/brand assets
- [ ] Loan products: names, amounts (min/max), interest rates, terms, eligibility criteria
- [ ] Existing marketing copy or about-us text (or confirm Nexus will write it)
- [ ] Desired pages or sections beyond the above list
- [ ] Any reference sites they like (for design direction)
- [ ] Staff email address(es) to receive loan application PDFs

---

## 6. Phase 2 — LMS Deployment (NdalamaHub)

### Objective

Deploy NdalamaHub for Manifi as a live, configured tenant. Staff are onboarded and begin recording new loans from go-live date.

### Scope at Go-Live (Month 1)

- Full loan lifecycle: application → approval → disbursement → repayment tracking
- Repayment schedule generation (flat rate and reducing balance)
- Role-based access (configure roles based on Manifi staff structure)
- Dashboard: portfolio overview, active loans, upcoming repayments
- PDF and Excel export
- In-app support ticket system (see Section 9)
- Subscription payment flow (see Section 9)

### Out of Scope at Go-Live

- Email reminders (Month 2 — Section 7)
- Website integration (Month 3 — Section 8)
- Historical loan data migration (not in scope — Manifi starts fresh from go-live)
- SMS notifications (future add-on)

### Onboarding Requirements

Gather the following from Clement before configuring the Manifi tenant:

- [ ] Staff names, email addresses, and roles (who approves? who disburses? who views only?)
- [ ] Loan product catalogue: product names, interest rate type (flat/reducing), default terms
- [ ] Preferred go-live date
- [ ] Manifi's logo and brand colours (for tenant customisation within NdalamaHub if applicable)

### NdalamaHub Audit

Before Manifi goes live, run a full Claude Code audit of the NdalamaHub codebase against this checklist:

- [ ] Multi-tenant isolation confirmed (no data leakage between tenants)
- [ ] Loan calculation logic verified (flat rate + reducing balance)
- [ ] Role-based access working correctly for all routes
- [ ] PDF export functional
- [ ] Excel export functional
- [ ] Support system wired up (Section 9)
- [ ] Subscription/payment flow wired up (Section 9)
- [ ] Environment variables documented and all secrets out of codebase
- [ ] Error handling reviewed — no raw stack traces exposed to users
- [ ] Mobile responsiveness confirmed

> **Prompt for Claude Code audit:** *"Audit the NdalamaHub codebase against the Manifi go-live checklist in MANIFI_PROJECT_MASTER.md Section 6. For each item, confirm pass/fail and note any gaps or recommended fixes before production deployment."*

---

## 7. Phase 3 — Email Notifications

### Objective

Activate automated email communications to borrowers and Manifi staff. Target delivery: Month 2 (ahead of committed Month 2 schedule).

### Notification Types

| Trigger | Recipient | Channel | Notes |
|---|---|---|---|
| Repayment due in X days | Borrower | Email | Configure X (e.g. 7 days, 3 days, 1 day) |
| Payment received | Borrower | Email | Confirmation of recorded repayment |
| Loan overdue | Borrower + Manifi staff | Email | Day 1 overdue, Day 7, Day 30 escalation |
| New loan approved | Borrower | Email | Confirmation of approval and disbursement |
| Support ticket received | William (admin) + Manifi (submitter) | Email + Telegram | See Section 9 |
| Subscription renewal due | Manifi admin | Email | See Section 9 |

### Technical Approach

- Use **Resend** for all transactional email (already integrated in NdalamaHub notificationService.js)
- Reminder job: use a **cron job** (node-cron) running daily to check upcoming repayment dates and fire emails
- All email templates must be mobile-friendly HTML
- Zambian context: keep email copy plain, clear, and professional — avoid jargon

### Reminder Schedule Logic

```
Daily cron at 08:00 CAT:
  - Find all active loans with next_payment_date = today + 7 days → send 7-day reminder
  - Find all active loans with next_payment_date = today + 3 days → send 3-day reminder
  - Find all active loans with next_payment_date = today + 1 day  → send 1-day reminder
  - Find all loans where next_payment_date < today and status = active → mark overdue, send alert
```

> Reminder intervals are configurable. Default above is a starting point — adjust based on Manifi feedback.

---

## 8. Phase 4 — Website × LMS Integration

> **✅ Executed — status update 2026-07-28.** The website-side swap described in `docs/LMS_INTEGRATION_PLAN.md` is live: `application-form.js` posts JSON directly to NdalamaHub's public intake API (`POST /api/public/manifipay/applications` on `https://api.ndalamahub.nxhub.online`), per the authoritative contract at `ndalamahub_lms_app/docs/INTEGRATION_CONTRACT_MANIFIPAY.md` (LMS Phase 22). Submit Sentinel is retired for this form — hard swap, no dual-send. Verified live: a real test submission (`APP20260001`, cleanup pending on the LMS side) and a live honeypot check (200, fake reference, no record created). The flow diagrams and "same endpoint from day one" rationale directly below predate this design and no longer describe the build — see the 2026-07-22 entry further down for why (prospect-record model, PDF dropped).

> **⚠ Superseded in part — status update 2026-07-22.** The integration is **pulled forward from Month 3 into the launch build** (LMS demo succeeded 2026-07-21; launch target 1 Aug). The design below is revised by the LMS repo's locked decisions (`ndalamahub_lms_app/docs/DECISIONS.md`, "Manifi launch decisions (2026-07-22)" — authoritative): the endpoint is a **public intake API** (`POST /api/public/<slug>/applications`) creating a reviewable **prospect record** (no User/Loan until Manifi staff approve — Manifi lends direct-to-consumer, so approval converts the prospect into a customer account + pending loan + collateral record); the interim-PDF mode is **dropped** (the LMS record is the artifact; system-generated documents are a post-launch enhancement); the authoritative field contract will live at `ndalamahub_lms_app/docs/INTEGRATION_CONTRACT_MANIFIPAY.md` (created by LMS Phase 22); the website-side implementation plan is this repo's `docs/LMS_INTEGRATION_PLAN.md`. The flow diagrams and "same endpoint from day one" rationale below are kept for history but no longer describe the build.

### Objective

Connect the manifipay.com loan application form directly to NdalamaHub so that a completed web application creates a loan record in the system automatically. ~~Target delivery: Month 3.~~ **Revised: delivered with the LMS launch build (phases 22 + website swap), targeting the 1 Aug 2026 launch window.**

### Interim Flow (Active from Month 1 — Phase 1)

```
Applicant fills form on manifipay.com
        ↓
POST to /api/loans/apply (NdalamaHub endpoint)
        ↓
Endpoint generates filled PDF application
        ↓
PDF emailed to Manifi staff (Resend)
        ↓
Applicant sees confirmation + reference number
        ↓
[No database record created yet]
```

### Full Integration Flow (Month 3)

```
Applicant fills form on manifipay.com
        ↓
POST to /api/loans/apply (same endpoint — expanded behaviour)
        ↓
Endpoint creates LoanApplication record in NdalamaHub DB (status: pending_review)
        ↓
Manifi staff notified via email — new application in system
        ↓
Applicant receives confirmation email with reference number
        ↓
PDF also generated and attached to the application record
        ↓
Manifi staff review and action in NdalamaHub dashboard
```

### Key Design Decision

**The API endpoint is the same from day one.** In Month 1 it generates a PDF and sends email. In Month 3 it additionally writes to the database. This means:

- No throwaway frontend code — the form posts to the same URL throughout
- The endpoint's behaviour is extended, not replaced
- CORS must be configured to allow POST requests from manifipay.com to the NdalamaHub API

### Application Form Fields

| Field | Required | Notes |
|---|---|---|
| Full Name | Yes | |
| NRC Number | Yes | National Registration Card |
| Phone Number | Yes | |
| Email Address | No | Needed for automated comms |
| Employment Status | Yes | Employed / Self-employed / Other |
| Employer Name | If employed | |
| Monthly Income | Yes | |
| Loan Amount Requested | Yes | |
| Loan Purpose | Yes | |
| Preferred Repayment Term | Yes | In months |

> Confirm final field list with Clement — these are standard Zambian micro-lender fields based on market practice.

---

## 9. Support & Subscription System

### Support Ticket System

Ported from Chama360. To be integrated into NdalamaHub before Manifi go-live.

**How it works:**
- Floating support button visible at all times within the NdalamaHub UI
- Opens a drawer/modal with a support form (category, description, optional phone)
- On submission:
  - Ticket saved to `SupportRequest` collection in MongoDB
  - William receives: Telegram message + email (via Resend)
  - Manifi user receives: email confirmation with ticket reference number
- Status transitions: `open → in_progress → resolved → closed`

**Files already built (from Chama360 — port these):**
- `notificationService.js` — Telegram + Resend dispatcher (best-effort, never fails ticket)
- `supportController_jwt.js` — Express controller (JWT variant — use this for NdalamaHub)
- `SupportRequest_model.js` — Mongoose schema
- `SupportDrawer.jsx` — React drawer component (floating FAB trigger)

**Integration checklist:**
- [ ] Copy and adapt `SupportRequest_model.js` into NdalamaHub `/models/`
- [ ] Copy and adapt `notificationService.js` into NdalamaHub `/services/`
- [ ] Copy and adapt `supportController_jwt.js` into NdalamaHub `/controllers/`
- [ ] Wire up routes: `POST /api/support/request`, `GET /api/support`, `PATCH /api/support/:id`
- [ ] Add `SupportDrawer.jsx` to NdalamaHub frontend shell (always-visible FAB)
- [ ] Set env vars: `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID`, `RESEND_API_KEY`, `ADMIN_EMAIL`
- [ ] Test: submit ticket → confirm Telegram message fires → confirm email to William → confirm email to user
- [ ] **Critical:** do NOT gate the support route behind trial/subscription middleware — expired users must still reach support

### Subscription & Payment Flow

The mechanism for monthly billing is manual-assisted (not automated Stripe-style billing).

**How it works:**
1. NdalamaHub sends Manifi admin a **subscription renewal reminder email** X days before the next payment is due
2. Email contains a **payment link / call-to-action** directing them to pay via Mobile Money or bank transfer
3. Manifi admin makes payment, then clicks **"I've Paid"** within the app
4. This triggers:
   - Email to William: "Manifi has submitted payment — please verify and activate"
   - Telegram message to William: same
5. William verifies payment received (MTN/Airtel confirmation or bank statement)
6. William manually activates the Manifi account for another billing cycle in NdalamaHub admin
7. Manifi admin receives confirmation email: account active for another month

> **Note:** Full payment documentation (payment details, mobile money numbers, bank account) to be added to this document once provided by William.

**Payment reminder schedule:**
- 7 days before due date: first reminder email to Manifi admin
- 3 days before due date: second reminder
- Due date: final reminder + "your access will be suspended if payment is not received"
- Grace period: TBD (recommend 3–5 days)

---

## 10. Delivery Timeline & Milestones

| Month | Week | Target | Status |
|---|---|---|---|
| 0 | Now | Proposal accepted, contract signed, first LMS payment received | 🟡 In progress |
| 0 | Now | Client brief obtained (brand, loan products, staff details) | ⬜ Not started |
| 1 | Week 1–2 | Website design — wireframes / mockups shared with Clement | ⬜ Not started |
| 1 | Week 2–3 | Website build — core pages, calculator, interim application form | ✅ Done |
| 1 | Week 3–4 | NdalamaHub — support system port, subscription flow added | ⬜ Not started |
| 1 | Week 4 | NdalamaHub — Manifi tenant configured, staff onboarded | ⬜ Not started |
| 1 | End | **Milestone: Website live + LMS live** | ⬜ Not started |
| 2 | Week 5–6 | Email notification system built and tested | ⬜ Not started |
| 2 | Week 7 | Notifications deployed and live for Manifi | ⬜ Not started |
| 2 | End | **Milestone: Email alerts active** | ⬜ Not started |
| 3 | Week 9–10 | Website × LMS API integration built and tested | ⬜ Not started |
| 3 | Week 11 | Full integration deployed | ⬜ Not started |
| 3 | End | **Milestone: End-to-end integration live** | ⬜ Not started |
| 3 | End | **Milestone: Contract review with Clement** | ⬜ Not started |

**Status key:** ✅ Done · 🟡 In progress · ⬜ Not started · 🔴 Blocked

> **Note on "Website build" row above:** frontend build is functionally complete — homepage, calculator, self-hosted fonts, favicon/OG meta assets, and the loan application modal are all built and verified (including a mobile Lighthouse performance pass). The NdalamaHub API integration (Section 8) is deferred to a later stage — it is not built, mocked, or in progress. For now, loan applications are sent directly to Manifi (ManifiPay) staff via email, using Submit Sentinel; this is the live interim flow, not a placeholder. This dependency is tracked in Section 12's Known Technical Gaps and is **not** resolved by this "Done" status. "Milestone: Website live + LMS live" below remains unstarted since it also requires the LMS half, which hasn't begun.

---

## 11. Decisions Log

A running record of key decisions made during the project. Update this whenever a meaningful decision is taken.

| Date | Decision | Rationale | Decided By |
|---|---|---|---|
| Jun 2026 | Use existing NdalamaHub (Option A) rather than building a new lite version | Avoids split codebase; Manifi's needs fit the existing MVP; features they need were already planned | William |
| Jun 2026 | Start at ZMW 300/month, waive setup fee | Prioritise getting first paying LMS customer over maximising initial revenue; feedback > upfront profit | William |
| Jun 2026 | 3-month minimum commitment, monthly billing | Protects Nexus's time investment in setup and onboarding while keeping barrier to entry low | William |
| Jun 2026 | Manifi starts with new loans only — no historical data migration | Clean slate avoids data quality issues; manual data import is out of scope | William + Clement (agreed) |
| Jun 2026 | Website API endpoint designed for both interim (PDF only) and full (DB write) flow from day one | Avoids throwaway code; same endpoint, expanding behaviour at Month 3 | William |
| Jun 2026 | Website and LMS hosted on Nexus Coolify/Hetzner VPS; Manifi email on Hosting.com | Standard Nexus hosting architecture | William |
| Jun 2026 | Website tech stack not locked — decision pending client brief on features and animation needs | Site quality is a Nexus showcase; stack should serve the design, not the other way around | William |
| Jun 2026 | Website stack locked: vanilla HTML/CSS/JS, no build step, no framework | Existing Claude Design export was already clean semantic HTML with fluid `clamp()`-based CSS and one small progressive-enhancement script; adding a framework would cost performance to convert something that already works well. Matches "fast, lightweight" brief and fits evening-only build schedule with no tooling overhead. Supersedes the earlier "not locked" entry above. | William |
| Jun 2026 | Public-facing brand name locked as "ManifiPay" (not "Manifi Investments") | Matches the manifipay.com domain, matches Clement's own company profile draft, and avoids dual-name confusion for borrowers. Manifi Investments Limited remains the legal entity name for contracts/invoicing; ManifiPay is the product/site brand. | William |
| Jun 2026 | Loan application form built as an in-page modal (not a separate page), triggered from three entry points (header, calculator, apply CTA); calculator entry pre-fills loan amount | Avoids a page navigation/router on a no-build-step vanilla site; reuses existing single-page anchor pattern; calculator pre-fill removes redundant re-entry for users who already sized their loan | William |
| Jun 2026 | Self-hosted Google Fonts (Bricolage Grotesque, Hanken Grotesk, Space Mono) locally as variable woff2 files; removed CDN `<link>` tags | Removes a render-blocking third-party request per UI_SPEC.md Section 3's recommendation; required for the mobile Lighthouse performance bar in CLAUDE.md | William |
| Jun 2026 | Deferred script loading (`calculator.js`, `application-form.js`) to fix mobile Lighthouse Performance score (89 → 97) | Both scripts query a parsed DOM already; `defer` preserves execution timing while removing the render-blocking penalty under throttled mobile conditions | William |
| Jun 2026 | PDF generation for loan applications deferred; interim flow simplified to email-only notification via Submit Sentinel, bypassing the NdalamaHub `/api/loans/apply` endpoint entirely for now | Submit Sentinel has no PDF generation capability and building it would meaningfully delay shipping; an email with all applicant fields gives Manifi staff everything needed to act, without the added complexity. Ships faster, full PDF/LMS integration still arrives at Month 3 per the original phased plan | William |
| Jun 2026 | Removed the NdalamaHub `/api/loans/apply` call from `application-form.js` entirely (not commented out) rather than parking it inactive | Cleanest file state; the original spec is preserved in this document and in git history, so nothing is lost — re-implementing at Month 3 is a fresh, deliberate build against the (by-then) real endpoint, not a resurrection of dead code | William |
| Jun 2026 | Loan application modal submits via Submit Sentinel (`https://forms.nxhub.online/submit/manifipay`) as `multipart/form-data`, with human-readable field labels as FormData keys | Submit Sentinel already handles multi-tenant CORS, rate limiting, and Resend-based email delivery; reusing it avoided building a parallel notification system. Field labels (not raw HTML values) are used as both keys and values so Manifi staff see plain English in their inbox, not internal form codes | William |
| Jun 2026 | Submit Sentinel email deliverability fixed: added DMARC record, added plain-text MIME alongside HTML, added `SMTP_REPLY_TO`, and disabled Resend Open/Click tracking on mynexusgroup.com | Test emails to info@manifipay.com were landing in spam. Raw header inspection traced ~100% of the spam score to Resend's click-tracking redirect domain (resend-clicks-a.com) being listed on the invaluement ivmURI blocklist — not a DKIM/DMARC/SPF issue, those were already correct. Disabling tracking in the Resend dashboard was the actual fix; the DMARC/text-part changes were good practice but not the root cause. Documented in Submit Sentinel's own README for reuse on future client domains | William |
| 2026-07-21 | NdalamaHub demo delivered to Clement — successful; Manifi confirmed as launch client, target 1 Aug 2026 (William holds +1–3 weeks flex) | Full UI rebuild (LMS phases 12–17) landed before the demo; Clement approved and surfaced his real operating requirements on the call | William + Clement |
| 2026-07-22 | LMS launch scope locked (LMS repo `docs/DECISIONS.md` "Manifi launch decisions" — authoritative; phase docs 19–26): Manifi operates **direct-to-consumer** (no employer/MOU layer, configured not forked), NRC-first borrower identity (email optional), Clement's confirmed **rollover** default mechanic (14-day grace, then outstanding capitalizes at 25% per new 30-day term anchored to the prior due date), collateral with verification-blocks-approval + letter-of-sale-blocks-disbursement, public website intake with staff review (supersedes this doc's §8 Month-3 design), auth migration to server-side sessions, production on Coolify with a fresh DB | Demo call requirements from Clement + William's planning session with the LMS planning agent | William + Clement |
| 2026-07-22 | Website×LMS integration pulled forward from Month 3 into the launch build; interim-PDF mode dropped entirely; website-side change scoped as a Sentinel→intake-API submit swap per `docs/LMS_INTEGRATION_PLAN.md` (gated on LMS Phase 22) | Launch needs the funnel live; the prospect-record design removes the PDF step's reason to exist; keeping the website change small preserves the locked vanilla/no-build stack | William |
| 2026-07-28 | Sentinel → LMS intake swap executed: `application-form.js` now posts JSON to NdalamaHub's public intake API instead of Submit Sentinel; hard swap (Sentinel retired for this form, no dual-send period) | LMS Phase 22 shipped and the `manifipay` tenant's public intake was enabled in production; verified end-to-end (real test submission + honeypot check) before cutover | William |

---

## 12. Outstanding Items & Blockers

Update this section continuously. Move items to the Decisions Log or Changelog once resolved.

### Awaiting from Client (Clement)

- [ ] Signed proposal / written acceptance
- [ ] First LMS monthly payment (ZMW 300)
- [ ] Manifi brand assets: logo, colours, any existing marketing material
- [ ] Loan product details: product names, amounts, rates, terms, eligibility
- [ ] Staff list for LMS access: names, emails, roles
- [ ] Reference websites for design direction
- [ ] Preferred go-live date for LMS
- [ ] Confirmation of staff email address(es) to receive PDF loan applications (interim flow)

### Awaiting from William

- [ ] Payment details to add to subscription flow section (mobile money numbers, bank account)
- [ ] Confirm manifipay.com domain registrar and DNS access
- [ ] NdalamaHub Claude Code audit (run before go-live — see Section 6)
- [ ] Decision on website tech stack (post client brief)
- [x] Submit Sentinel's `manifipay` client config — **kept intentionally, not removed** (decided 2026-07-28, alongside the LMS intake swap). The stale `https://manifipay.nxhub.online` staging origin is still in `allowedOrigins`, but Sentinel itself is being kept as a deliberate fallback: if Manifi ever stops using the LMS, loan applications can be switched back to Sentinel without rebuilding the client config from scratch. Revisit only if that fallback need goes away.

### Known Technical Gaps (NdalamaHub — pre Manifi go-live)

> **Status update 2026-07-22:** the LMS caught up and passed this list long ago — support tickets (LMS Phase 08), email notifications + reminder crons (Phase 09), and subscription gating (Phase 10) are all built, tested, and were demonstrated in the successful 2026-07-21 demo. The LMS repo's `CLAUDE.md` is the authoritative state doc. What genuinely remains is the launch build (LMS phases 19–26): direct-lending config, rollover engine, collateral, the public intake API, auth sessions migration, and Coolify production.

- [x] Support ticket system — built (LMS Phase 08), incl. owner alerts (Phase 11)
- [x] Subscription/trial gating + reminder flow — built (LMS Phase 10)
- [x] Email notification crons — built (LMS Phase 09; Resend)
- [x] Website × LMS intake endpoint — **done 2026-07-28.** Website-side swap executed; Sentinel retired for this form.
- [x] CORS for manifipay.com → NdalamaHub intake — confirmed working as part of the 2026-07-28 live verification (per-route, pinned to the site origin)
- [ ] Accessibility pass deferred — Lighthouse Accessibility score is 90/100 on the homepage; three items flagged (missing `<main>` landmark, definition-list semantics, color-contrast) deliberately not fixed during the performance pass since color-contrast requires a UI_SPEC.md colour decision, not just a markup fix. Not blocking Phase 1 sign-off; revisit as a standalone task.

---

## 13. Changelog

A running log of meaningful changes to this document and the project.

| Date | Change | Author |
|---|---|---|
| Jun 2026 | Document created — initial structure and content from project planning session | William + Claude |
| Jun 2026 | Website stack locked (vanilla HTML/CSS/JS) and brand name locked (ManifiPay) — added to Decisions Log. Brand identity established from scratch: colour palette (terracotta-rose `#C1554A`), full logo/SVG asset set, approved homepage design built in Claude Design and exported as production HTML/CSS. `CLAUDE.md` and `UI_SPEC.md` created as companion governing documents for the website build. | William + Claude |
| Jun 2026 | Logo swap, real contact details, and dark-lockup SVG fix completed on the website. Loan application modal built — 3-step form, calculator pre-fill, live repayment preview, per-step validation, exit-progress warning, accessible focus/labels, mocked submit pending the NdalamaHub endpoint. Verified in-browser via Playwright; three CSS/JS bugs caught and fixed during verification (button visibility, preview visibility, prefill-recalc). | William + Claude |
| Jun 2026 | Phase 1 (website) build completed: self-hosted fonts, favicon/meta assets including a generated Open Graph social preview image, and a mobile performance pass (Lighthouse Performance 89 → 97 via deferred script loading). Website build order in CLAUDE.md is now fully complete; remaining open items are the real NdalamaHub API endpoint (currently mocked) and a deferred accessibility pass. | William + Claude |
| Jun 2026 | Loan application modal connected to live email notifications: PDF generation deferred, NdalamaHub endpoint call removed, modal now submits to Submit Sentinel (forms.nxhub.online) for email delivery to info@manifipay.com. End-to-end tested successfully from the live staging site (manifipay.nxhub.online). Resolved a spam-foldering issue in Submit Sentinel along the way (Resend click-tracking redirect domain was blocklisted) — documented in Submit Sentinel's own README/changelog for reuse on future client domains. | William + Claude |
| Jul 2026 | Site officially migrated from the temporary staging domain (`manifipay.nxhub.online`) to the live domain `manifipay.com`. Staging origin still needs removing from Submit Sentinel's `allowedOrigins` (see Awaiting from William, Section 12). | William + Claude |
| 2026-07-22 | Post-demo update sweep: NdalamaHub demo succeeded (2026-07-21), Manifi confirmed for a ~1 Aug launch. Launch scope and Clement's operating requirements (direct lending, NRC identity, rollover mechanic, collateral rules) recorded in the Decisions Log; §8's Month-3 integration design marked superseded (pulled forward, prospect-record model, PDF dropped); §12 LMS gaps corrected (tickets/email/subscriptions built long since). New `docs/LMS_INTEGRATION_PLAN.md` added as the gated website-side implementation plan; `NDALAMAHUB_MANIFI_ROADMAP.md` rewritten to current reality; `CLAUDE.md` Phase-1 section marked complete with the integration gate documented. | William + Claude |

---

*This document is the single source of truth for the Manifi Build Project. All decisions, outstanding items, technical specs, and commercial details should be recorded here. When in doubt, update this document first.*
