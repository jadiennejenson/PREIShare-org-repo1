# PREIshare Investor Dashboard Shell — Verification Checklist

# PREIshare Investor Dashboard Shell — Verification Checklist

**Sprint:** 3 (TanStack Start UI shell)  
**Verifier:** [Your name]  
**Date:** [YYYY-MM-DD]  
**App URL tested:** http://localhost:3000  
**Sources of truth:** `docs/investor-dashboard-brief.md`, `docs/dashboard-ia.md`, `docs/component-plan.md`

## How to use this checklist

- **Pass** — requirement met; evidence describes what you saw.
- **Fail** — in-scope shell issue; fix before handoff or note the fix commit.
- **Deferred** — intentionally out of scope for this sprint; reason required.

---

## 1. Routing and information architecture

| ID | Check | Status | Evidence |
|----|--------|--------|----------|
| R1 | `/dashboard` (or agreed home) loads dashboard home inside AppShell | Pass / Fail | e.g. "Opened /dashboard — header title Dashboard, stats row visible" |
| R2 | `/dashboard/portfolio` loads portfolio page shell | Pass / Fail | |
| R3 | `/dashboard/deals` loads deals page shell | Pass / Fail | |
| R4 | `/dashboard/profile` loads profile page shell | Pass / Fail | |
| R5 | Unknown paths do not break the whole app (sensible fallback or framework 404) | Pass / Fail / Deferred | |

**IA notes:** [Any mismatch vs docs/dashboard-ia.md]

---

## 2. Navigation labels and active states

| ID | Check | Status | Evidence |
|----|--------|--------|----------|
| N1 | Sidebar/nav labels match brief/IA (Home/Dashboard, Portfolio, Deals, Profile) | Pass / Fail | |
| N2 | Active nav item highlights the current route | Pass / Fail | |
| N3 | Header page title updates when changing routes | Pass / Fail | |
| N4 | Nav links use client routing (no full page reload flash if applicable) | Pass / Fail | |

---

## 3. Layout shell and responsiveness

| ID | Check | Status | Evidence |
|----|--------|--------|----------|
| L1 | AppShell shows sidebar + header + main content on desktop | Pass / Fail | |
| L2 | Narrow viewport: nav remains usable (collapse, drawer, or stacked pattern) | Pass / Fail | |
| L3 | No permanent horizontal scroll on home/portfolio/deals/profile at ~375px width | Pass / Fail | |
| L4 | Main content remains readable; cards/tables stack or scroll intentionally | Pass / Fail | |
| L5 | Basic accessibility: buttons/links are keyboard-focusable; interactive controls have accessible names | Pass / Fail | |

---

## 4. Mock content clarity (demo readiness)

| ID | Check | Status | Evidence |
|----|--------|--------|----------|
| M1 | Dashboard home: stats cards show labeled mock investor metrics | Pass / Fail | |
| M2 | Portfolio summary / table shows clear placeholder holdings | Pass / Fail | |
| M3 | Deals list shows open-deal style placeholders | Pass / Fail | |
| M4 | Profile card shows member-style placeholder fields | Pass / Fail | |
| M5 | No raw "TODO" / empty broken panels on primary views | Pass / Fail | |

---

## 5. Out-of-scope boundaries (must stay deferred)

| ID | Check | Status | Evidence / reason |
|----|--------|--------|-------------------|
| O1 | No real authentication / login gate required for shell demo | Deferred | Shell only; auth next sprint |
| O2 | No live Supabase/PostgreSQL data — mock data only | Deferred | |
| O3 | No production deploy required for this verification | Deferred | Local dev server is enough |
| O4 | No payment, document vault, or admin tools added beyond brief | Pass / Deferred | Confirm nothing extra shipped |

---

## 6. Defects found and resolution

| Defect | Severity (blocker / polish) | Resolution | Re-check |
|--------|----------------------------|------------|----------|
| e.g. Profile nav label said "Account" | polish | Prompted agent to align NavItems with IA; updated label | Pass |
| | | | |

If no defects: write "None — all in-scope checks passed on first walkthrough."

---

## 7. Sign-off for handoff

- [ ] All **blocker** fails fixed or explicitly accepted with reason
- [ ] Deferred items only cover agreed out-of-scope work
- [ ] Shell is demoable against the PREIshare client story for Sprint 3

**Overall result:** Ready for stakeholder handoff / Not ready (list blockers)

**Verifier signature:** __________________