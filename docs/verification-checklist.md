# PREIshare Investor Dashboard Shell — Verification Checklist

**Sprint:** 3 (TanStack Start UI shell)  
**Verifier:** [Your name]  
**Date:** [YYYY-MM-DD]  
**App URL tested:** Production URL recorded in `docs/vercel-hobby-setup.md`  
**Sources of truth:** `docs/investor-dashboard-brief.md`, `docs/dashboard-ia.md`, `docs/component-plan.md`

## How to use this checklist

- **Pass** — requirement met; evidence describes what you saw.
- **Fail** — in-scope shell issue; fix before handoff or note the fix commit.
- **Deferred** — intentionally out of scope for this sprint; reason required.

---

## 1. Routing and information architecture

| ID | Check | Status | Evidence |
|----|--------|--------|----------|
| R1 | `/dashboard` loads dashboard home inside AppShell | Pass / Fail | |
| R2 | `/dashboard/portfolio` loads portfolio page shell | Pass / Fail | |
| R3 | `/dashboard/deals` loads deals page shell | Pass / Fail | |
| R4 | `/dashboard/profile` loads profile page shell | Pass / Fail | |
| R5 | Unknown paths do not break the whole app (sensible fallback or framework 404) | Pass / Fail / Deferred | |

---

## 2. Navigation labels and active states

| ID | Check | Status | Evidence |
|----|--------|--------|----------|
| N1 | Sidebar/nav labels match brief/IA | Pass / Fail | |
| N2 | Active nav item highlights the current route | Pass / Fail | |
| N3 | Header page title updates when changing routes | Pass / Fail | |
| N4 | Nav links use client routing | Pass / Fail | |
| N5 | Mobile menu button has an accessible name, `aria-expanded`, and `aria-controls` | Pass / Fail | |
| N6 | Opening the menu toggles `nav-open` on the dashboard shell | Pass / Fail | |

---

## 3. Layout shell and responsiveness

| ID | Check | Status | Evidence |
|----|--------|--------|----------|
| L1 | AppShell shows sidebar + header + main content on desktop | Pass / Fail | |
| L2 | Narrow viewport: navigation remains usable through the menu/drawer pattern | Pass / Fail | |
| L3 | No permanent horizontal scroll on primary views at approximately 375px width | Pass / Fail | |
| L4 | Main content remains readable; cards and tables stack or scroll intentionally | Pass / Fail | |
| L5 | `dash-shell`, `dash-sidebar`, `dash-header`, `dash-content`, `dash-nav`, `dash-card-grid`, and `dash-table-wrap` are applied in the rendered markup | Pass / Fail | |
| L6 | Basic accessibility: buttons and links are keyboard-focusable and controls have accessible names | Pass / Fail | |
| L7 | Icon-only controls have `aria-label`; decorative icons use `aria-hidden="true"` | Pass / Fail | |

---

## 4. Mock content clarity (demo readiness)

| ID | Check | Status | Evidence |
|----|--------|--------|----------|
| M1 | Dashboard home displays labeled mock investor metrics | Pass / Fail | |
| M2 | Portfolio table shows clear placeholder holdings | Pass / Fail | |
| M3 | Deals list shows open-deal style placeholders | Pass / Fail | |
| M4 | Profile card shows member-style placeholder fields | Pass / Fail | |
| M5 | No raw TODO text or broken primary panels | Pass / Fail | |

---

## 5. Out-of-scope boundaries

| ID | Check | Status | Evidence / reason |
|----|--------|--------|-------------------|
| O1 | No real authentication/login gate required for the shell demo | Deferred | Shell only; auth next sprint |
| O2 | No live Supabase/PostgreSQL data | Deferred | |
| O3 | No production deploy required for this verification | Deferred | |
| O4 | No payment, document vault, or admin tools added beyond the brief | Pass / Deferred | |

---

## 6. Production health

| ID | Check | Status | Evidence |
|----|--------|--------|----------|
| P1 | Uses only the Production URL in `docs/vercel-hobby-setup.md` | Pass / Fail | |
| P2 | Production check returns HTTP 200 and the app renders | Pass / Fail | |
| P3 | HTTP 404 is recorded as failure, even when the status is below 500 | Pass / Fail | |
| P4 | No secrets or `.env` values are exposed in the UI or repository | Pass / Fail | |

---

## 7. Defects found and resolution

| Defect | Severity | Resolution | Re-check |
|--------|----------|------------|----------|
| | blocker / polish | | Pass / Fail |

If no defects: write "None — all in-scope checks passed on first walkthrough."

---

## 8. Sign-off for handoff

- [ ] All blocker fails fixed or explicitly accepted with reason
- [ ] Deferred items only cover agreed out-of-scope work
- [ ] Shell is demoable against the PREIshare client story for Sprint 3

**Overall result:** Ready for stakeholder handoff / Not ready (list blockers)

**Verifier signature:** __________________