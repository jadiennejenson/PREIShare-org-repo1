# PREIshare Investor Dashboard Shell — Verification Checklist

**Sprint:** 3 (TanStack Start UI shell)
**Verifier:** AI-assisted verification
**Date:** 2025-07
**App URL tested:** Pending local or production browser verification
**Sources of truth:** `docs/investor-dashboard-brief.md`, `docs/dashboard-ia.md`, `docs/component-plan.md`

## How to use this checklist

- **Pass** — requirement met; evidence describes what was observed.
- **Fail** — in-scope shell issue or missing verification evidence.
- **Deferred** — intentionally out of scope; reason required.

---

## 1. Routing and information architecture

| ID | Check | Status | Evidence |
|----|--------|--------|----------|
| R1 | `/dashboard` loads dashboard home inside AppShell | Deferred | App was not browser-run in this verification session |
| R2 | `/dashboard/portfolio` loads portfolio page shell | Deferred | App was not browser-run in this verification session |
| R3 | `/dashboard/deals` loads deals page shell | Deferred | App was not browser-run in this verification session |
| R4 | `/dashboard/profile` loads profile page shell | Deferred | App was not browser-run in this verification session |
| R5 | Unknown paths do not break the whole app | Deferred | Framework 404 behavior was not browser-tested |

---

## 2. Navigation labels and active states

| ID | Check | Status | Evidence |
|----|--------|--------|----------|
| N1 | Sidebar/nav labels match brief/IA | Deferred | Labels were not observed in a running browser |
| N2 | Active nav item highlights the current route | Deferred | Active-state behavior was not observed in a running browser |
| N3 | Header page title updates when changing routes | Deferred | Route-title behavior was not observed in a running browser |
| N4 | Nav links use client routing | Deferred | Client navigation was not observed in a running browser |
| N5 | Mobile menu has an accessible name, `aria-expanded`, and `aria-controls` | Deferred | Browser accessibility behavior was not verified |
| N6 | Opening the menu toggles `nav-open` on the dashboard shell | Deferred | Menu behavior was not observed in a running browser |

---

## 3. Layout shell and responsiveness

| ID | Check | Status | Evidence |
|----|--------|--------|----------|
| L1 | AppShell shows sidebar, header, and main content on desktop | Deferred | Desktop rendering was not browser-tested |
| L2 | Narrow viewport navigation remains usable | Deferred | Narrow viewport behavior was not browser-tested |
| L3 | No permanent horizontal scroll at approximately 375px | Deferred | 375px viewport was not tested |
| L4 | Cards and tables stack or scroll intentionally | Deferred | Responsive behavior was not browser-tested |
| L5 | All dashboard CSS hook classes are applied | Deferred | Applied classes were not visually verified |
| L6 | Controls are keyboard-focusable and accessible | Deferred | Keyboard navigation was not browser-tested |
| L7 | Icon-only controls have `aria-label`; decorative icons use `aria-hidden="true"` | Deferred | Accessibility attributes were not verified in the running UI |

---

## 4. Mock content clarity

| ID | Check | Status | Evidence |
|----|--------|--------|----------|
| M1 | Dashboard home displays labeled mock investor metrics | Deferred | Dashboard metrics were not observed |
| M2 | Portfolio table shows placeholder holdings | Deferred | Portfolio route was not observed |
| M3 | Deals list shows open-deal placeholders | Deferred | Deals route was not observed |
| M4 | Profile card shows placeholder fields | Deferred | Profile route was not observed |
| M5 | No raw TODO text or broken primary panels | Deferred | Primary views were not browser-verified |

---

## 5. Out-of-scope boundaries

| ID | Check | Status | Evidence / reason |
|----|--------|--------|-------------------|
| O1 | No real authentication/login gate required | Deferred | Authentication is outside the Sprint 3 shell scope |
| O2 | No live Supabase/PostgreSQL data | Deferred | Mock data only for this sprint |
| O3 | No production deploy required | Deferred | This is local shell verification only |
| O4 | No payment, document vault, or admin tools | Deferred | Those features are outside the dashboard shell brief |

---

## 6. Production health

| ID | Check | Status | Evidence |
|----|--------|--------|----------|
| P1 | Uses only the Production URL in `docs/vercel-hobby-setup.md` | Deferred | Production deployment is outside Sprint 3 scope |
| P2 | Production returns HTTP 200 and renders the app | Deferred | No production deployment was verified |
| P3 | HTTP 404 is treated as failure | Deferred | Production routing was not tested |
| P4 | No secrets or `.env` values are exposed | Deferred | Runtime secret exposure was not verified |

---

## 7. Defects found and resolution

| Defect | Severity | Resolution | Re-check |
|--------|----------|------------|----------|
| Browser and production verification remain outstanding | — | Run the app, inspect each route at desktop and approximately 375px, and record observed UI evidence | Deferred |

---

## 8. Sign-off for handoff

- [ ] All unresolved checks reviewed and either passed or explicitly accepted
- [ ] Deferred items only cover agreed out-of-scope work
- [ ] Shell is demoable against the PREIshare client story for Sprint 3

**Overall result:** Deferred — browser verification and Sprint 3 production deployment remain pending.