# LMS Integration Plan — website side (execute after NdalamaHub Phase 22)

**Written:** 2026-07-22. **Status updated 2026-07-28: ✅ DONE — implemented and working in production.** The website form now posts to `POST https://api.ndalamahub.nxhub.online/api/public/manifipay/applications` (slug `manifipay`, origin-pinned to `https://manifipay.com`) and a submission auto-creates a loan application in NdalamaHub — confirmed by a real production submission on 2026-07-28. This document is retained as the record of the change and the contract reference; the steps below describe what was done. Re-verify against the live form during the final launch review.

**The authoritative interface spec** lives in the NdalamaHub repo (it defines the API, so it owns the contract):
`/Users/williammweemba/Dev_Projects/ndalamahub_lms_app/docs/INTEGRATION_CONTRACT_MANIFIPAY.md`
Read it in full before touching code. Until Phase 22 lands, its draft field mapping is in that repo's `docs/22-public-intake-api.md` Step 5. **On any conflict between this plan and the contract, the contract wins — stop and flag.**

## What changes (and what must not)

This site is locked vanilla HTML/CSS/JS — no build step, no framework (CLAUDE.md). The integration is a **submit-flow swap inside `application-form.js` plus one confirmation-copy touch**, nothing more:

1. **Replace the Submit Sentinel POST** (`SUBMIT_SENTINEL_URL`, `multipart/form-data`) with a `fetch` POST to the NdalamaHub public intake endpoint (URL from the contract; production is the Coolify domain, there will also be a dev URL for testing). Body becomes **JSON** (`Content-Type: application/json`), field names exactly per the contract's mapping table (`applicant.*`, `loanRequest.*`, `collateral.*`). Include the honeypot field the contract names, always empty.
2. **Response handling:** `201 { success, reference }` → show the returned `reference` in the existing confirmation UI (`confirmation-ref-value` — today it shows a locally generated ref; the LMS reference replaces it). Non-2xx `{ message }` → the existing `modal-submit-error` path with the server's message where user-safe, generic copy otherwise. Keep the existing 202-style tolerance logic only if the contract specifies an equivalent; otherwise remove Sentinel-specific handling.
3. **Do not remove Submit Sentinel as fallback silently** — the cutover decision (hard swap vs. temporary dual-send) belongs to William at execution time; ask, don't assume. Default expectation: hard swap, Sentinel retired for this form afterwards.
4. **No other behavior changes**: steps, validation, conditional fields, and the repayment preview (flat 25% maths) stay exactly as they are. The applicant-facing product story doesn't change.
5. **Field-value normalization:** the contract may require enum values (e.g. collateral type) rather than display labels — map at submit time; keep the visible labels untouched.

## Verification (all three, in order)

1. Local/dev: submit against the dev intake URL; confirm the application appears in the NdalamaHub review queue (Customers → Applications) with every field intact, and the reference shown on-site matches the record.
2. Error paths: force a validation failure (e.g. bad amount) and confirm the inline error renders; confirm the honeypot-filled case shows success to the "user" but creates nothing.
3. Production (launch window, coordinated with NdalamaHub Phase 26): one clearly-marked test submission end-to-end, then the record is cleaned per the launch runbook.

## Documentation close-out

Update `CHANGELOG.md` and `MANIFI_PROJECT_MASTER.md` (Section 8 status + Decisions Log row: Sentinel → LMS intake swap executed; Section 12: retire the CORS/endpoint gap items). If Submit Sentinel's `manifipay` client is fully retired by this change, remove the site's origins from Sentinel's config (there's a standing cleanup note about the stale staging origin — close both together).
