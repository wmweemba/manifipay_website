# NdalamaHub — Manifi Go-Live Roadmap

> **Rewritten 2026-07-22** (previous version was a 2026-07-09 snapshot from before the UI build — fully superseded).
>
> **Source of truth:** the `ndalamahub_lms_app` repo — `docs/README.md` (phase index), `docs/DECISIONS.md` (locked decisions, including "Manifi launch decisions (2026-07-22)"), `CLAUDE.md` (living state doc). This file is a **derived summary for planning conversations outside that repo**. If this file and the repo disagree, the repo wins — update this file.

---

## Status snapshot (updated 2026-07-28)

- **ManifiPay website:** ✅ Live at manifipay.com. **The LMS-intake swap is done** — a submitted application now auto-creates a loan application in NdalamaHub (the desired client behaviour), confirmed by a real production submission on 2026-07-28 (which surfaced and got a CORS preflight bug fixed on the LMS side). Submit Sentinel is superseded for this form.
- **NdalamaHub backend + UI:** ✅ Phases 01–17 done; **launch build phases 19–25 all done and merged** (direct lending, rollover engine, collateral, public intake API, customers surface, review queue, auth→server-side sessions). Server suite 343 tests, client 73.
- **Phase 26 (Coolify production):** 🟡 **In progress.** Manifi's production tenant is stood up on Coolify (`ndalamahub.nxhub.online` / `api.ndalamahub.nxhub.online`), fresh DB, Manifi seeded as a direct lender with the single product and public-intake config (`slug: manifipay`, origin `https://manifipay.com`). A first real website test-submission already reached production and surfaced (then fixed) a CORS preflight bug. Remaining: finish the launch smoke, the runbook, and Clement's handover.
- **Client demo:** ✅ Succeeded 2026-07-21. Manifi confirmed as launch client.
- **Launch:** 🟡 Target **1 Aug 2026** (1–2 days out). William managing Clement with +1–3 weeks of flex.

## What the demo changed (headline requirements from Clement)

Manifi lends **direct to consumers** — no employer/MOU layer. That reshaped the plan (all locked in the LMS repo's `docs/DECISIONS.md`, 2026-07-22):

1. **Direct lending** as lender-level configuration (`lendingModel: 'direct'`); Customers tab replaces Companies; loan officers approve, admins disburse.
2. **NRC-first identity** — NRC required for every borrower (unique per lender); email optional so walk-ins are never turned away.
3. **Rollover mechanic** (Clement's confirmed default terms): 25% flat, 30-day term; 14-day grace after due date, then the outstanding balance capitalizes as a new principal with fresh 25%, new term anchored to the prior due date; repeats until paid or a human marks the loan defaulted (collateral recovery).
4. **Collateral**: recorded with value + verification status; verification **blocks approval**; a letter-of-sale-on-file flag **blocks disbursement**. Collateral register page. Text-only at launch (uploads post-launch).
5. **Website intake**: manifipay.com applications post into the LMS as reviewable prospects; staff approval creates the customer + pending loan + collateral. See "Integration gate" below.
6. **Auth migration** to server-side sessions before launch (instant revocation; MFA post-launch).
7. **Production = Coolify/Hetzner, fresh DB.** Render/Netlify/Atlas remain permanent dev/demo.

## Launch phases (LMS repo `docs/`, execute in order)

| # | Phase | Sessions | Status |
|---|---|---|---|
| 19 | Direct-lending config + NRC-first borrower identity | 1 | ✅ Done |
| 20 | Rollover engine (riskiest — test-first) | 1 | ✅ Done |
| 21 | Collateral register & enforcement | 1 | ✅ Done |
| 22 | Public intake API + `INTEGRATION_CONTRACT_MANIFIPAY.md` | 1 | ✅ Done |
| 23 | Customers surface (client) | 1 | ✅ Done |
| 24 | Application review queue (client) — completes the full operating loop | 1 | ✅ Done |
| 25 | Auth migration → server-side sessions | 2 | ✅ Done |
| 26 | Coolify production stand-up + launch smoke + runbook | 2 | 🟡 In progress (tenant + intake configured; smoke/runbook/handover remain) |

## Integration gate (website side) — ✅ done

The contract (`ndalamahub_lms_app/docs/INTEGRATION_CONTRACT_MANIFIPAY.md`) is implemented on the website: `application-form.js` posts to `https://api.ndalamahub.nxhub.online/api/public/manifipay/applications` and a submission auto-creates a loan application in the LMS. Confirmed working in production 2026-07-28. `docs/LMS_INTEGRATION_PLAN.md` is the record of that change (kept for reference; verify against the live form in the final launch review).

## Open items

- **LMS (Phase 26 remaining):** launch smoke test on production, `PRODUCTION_RUNBOOK.md`, Clement handover; plus a pre-launch fix pass planned in the LMS repo's `docs/27-pre-launch-fixes.md` (loan-officer approve buttons missing in UI; dev Render/Netlify auth broken by the cookie migration; production cron + backup readiness checks).
- Clement (non-blocking): after how many rollovers does he move to selling collateral? (Tunes an attention threshold only.)
- Post-launch backlog (deferred): staff MFA, system-generated loan agreements, collateral document uploads, SMS/WhatsApp notifications, intake-config admin UI, UI punch list (`docs/18-…`).
