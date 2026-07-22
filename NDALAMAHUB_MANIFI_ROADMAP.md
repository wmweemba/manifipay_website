# NdalamaHub — Manifi Go-Live Roadmap

> **Rewritten 2026-07-22** (previous version was a 2026-07-09 snapshot from before the UI build — fully superseded).
>
> **Source of truth:** the `ndalamahub_lms_app` repo — `docs/README.md` (phase index), `docs/DECISIONS.md` (locked decisions, including "Manifi launch decisions (2026-07-22)"), `CLAUDE.md` (living state doc). This file is a **derived summary for planning conversations outside that repo**. If this file and the repo disagree, the repo wins — update this file.

---

## Status snapshot (2026-07-22)

- **ManifiPay website:** ✅ Live at manifipay.com. Applications currently flow via Submit Sentinel email (interim, by design).
- **NdalamaHub backend:** ✅ All hardening/feature phases 01–11 done. Server suite 261 tests and growing.
- **NdalamaHub UI:** ✅ Full design-system rebuild done (phases 12–17): tokens/brand, per-role dashboards, loans workflow, borrower mobile register, admin surfaces.
- **Client demo:** ✅ **Succeeded 2026-07-21.** Clement is in — Manifi confirmed as launch client.
- **Launch:** 🟡 Target **1 Aug 2026**, William managing Clement with +1–3 weeks of flex. Launch build = phases 19–26 (below), none executed yet.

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
| 19 | Direct-lending config + NRC-first borrower identity | 1 | ⬜ |
| 20 | Rollover engine (riskiest — test-first) | 1 | ⬜ |
| 21 | Collateral register & enforcement | 1 | ⬜ |
| 22 | Public intake API + `INTEGRATION_CONTRACT_MANIFIPAY.md` | 1 | ⬜ |
| 23 | Customers surface (client) | 1 | ⬜ |
| 24 | Application review queue (client) — completes the full operating loop | 1 | ⬜ |
| 25 | Auth migration → server-side sessions | 2 | ⬜ |
| 26 | Coolify production stand-up + launch smoke + runbook | 2 | ⬜ |

## Integration gate (website side)

The website's Sentinel→LMS submit swap is planned in **this repo: `docs/LMS_INTEGRATION_PLAN.md`** — executable only after LMS Phase 22 merges (which creates the authoritative contract at `ndalamahub_lms_app/docs/INTEGRATION_CONTRACT_MANIFIPAY.md`). Small change by design: JSON POST swap + confirmation reference display; the site stays vanilla/no-build.

## Open items

- Clement (non-blocking): after how many rollovers does he move to selling collateral? (Tunes an attention threshold only.)
- William: Coolify provisioning decisions land during Phase 26 (domain layout, env vars, Clement's real email for his invite).
- Post-launch backlog (deliberately deferred): staff MFA, system-generated loan agreements, collateral document uploads, SMS/WhatsApp notifications, intake-config admin UI, UI punch list (`docs/18-…`).
