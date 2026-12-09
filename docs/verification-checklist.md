# PREIshare Investor Dashboard Shell — Verification Checklist

**Sprint:** 3 (TanStack Start UI shell)
**Verifier:** AI-assisted verification
**Date:** 2025-07
**App URL tested:** Production URL recorded in `docs/vercel-hobby-setup.md` — not browser-verified
**Sources of truth:** `docs/investor-dashboard-brief.md`, `docs/dashboard-ia.md`, `docs/component-plan.md`

## How to use this checklist

- **Pass** — requirement met; evidence describes what was observed.
- **Fail** — in-scope shell issue or missing verification evidence.
- **Deferred** — intentionally out of scope; reason required.

---

## 1. Routing and information architecture

| ID | Check | Status | Evidence |
|----|--------|--------|----------|
| R1 | `/dashboard` loads dashboard home inside AppShell | Fail | Not opened or browser-verified |
| R2 | `/dashboard/portfolio` loads portfolio page shell | Fail | Not opened or browser-verified |
| R3 | `/dashboard/deals` loads deals page shell | Fail | Not opened or browser-verified |
| R4 | `/dashboard/profile` loads profile page shell | Fail | Not opened or browser-verified |
| R5 | Unknown paths do not break the whole app | Deferred | Framework 404 behavior was not browser-tested |

---

## 2. Navigation labels and active states

| ID | Check | Status | Evidence |
|----|--------|--------|----------|
| N1 | Sidebar/nav labels match brief/IA | Fail | Browser verification was not available |
| N2 | Active nav item highlights the current route | Fail | Browser verification was not available |
| N3 | Header page title updates when changing routes | Fail | Browser verification was not available |
| N4 | Nav links use client routing | Fail | Browser verification was not available |
| N5 | Mobile menu has an accessible name, `aria-expanded`, and `aria-controls` | Pass | Added in `src/components/dashboard/Header.tsx` |
| N6 | Opening the menu toggles `nav-open` on the dashboard shell | Pass | Added in `src/components/dashboard/AppShell.tsx` |

---

## 3. Layout shell and responsiveness

| ID | Check | Status | Evidence |
|----|--------|--------|----------|
| L1 | AppShell shows sidebar, header, and main content on desktop | Fail | Desktop rendering was not browser-tested |
| L2 | Narrow viewport navigation remains usable | Fail | Narrow viewport rendering was not browser-tested |
| L3 | No permanent horizontal scroll at approximately 375px | Fail | 375px viewport was not tested |
| L4 | Cards and tables stack or scroll intentionally | Fail | Responsive behavior was not browser-tested |
| L5 | All dashboard CSS hook classes are applied | Pass | Added to AppShell, Sidebar, Header, and table markup |
| L6 | Controls are keyboard-focusable and accessible | Fail | Keyboard navigation was not browser-tested |
| L7 | Icon-only controls have `aria-label`; decorative icons use `aria-hidden="true"` | Pass | Menu and decorative brand/avatar icons have the requested attributes |

---

## 4. Mock content clarity

| ID | Check | Status | Evidence |
|----|--------|--------|----------|
| M1 | Dashboard home displays labeled mock investor metrics | Fail | Dashboard home was not browser-tested |
| M2 | Portfolio table shows placeholder holdings | Fail | Portfolio route was not browser-tested |
| M3 | Deals list shows open-deal placeholders | Fail | Deals route was not browser-tested |
| M4 | Profile card shows placeholder fields | Fail | Profile route was not browser-tested |
| M5 | No raw TODO text or broken primary panels | Fail | Primary views were not browser-verified |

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
| P1 | Uses only the Production URL in `docs/vercel-hobby-setup.md` | Fail | No Production URL was opened or verified |
| P2 | Production returns HTTP 200 and renders the app | Fail | No HTTP or browser check was performed |
| P3 | HTTP 404 is treated as failure | Pass | Checklist requires 404 to be recorded as failure |
| P4 | No secrets or `.env` values are exposed | Fail | Repository/runtime secret exposure was not verified |

---

## 7. Defects found and resolution

| Defect | Severity | Resolution | Re-check |
|--------|----------|------------|----------|
| Route rendering and desktop/mobile behavior were not browser-verified | blocker | Run the app, inspect every route and viewport, and record observed evidence | Fail |
| Production HTTP status and app rendering were not verified | blocker | Check the URL recorded in `docs/vercel-hobby-setup.md` and recheck after deployment | Fail |

---

## 8. Sign-off for handoff

- [ ] All blocker fails fixed or explicitly accepted with reason
- [ ] Deferred items only cover agreed out-of-scope work
- [ ] Shell is demoable against the PREIshare client story for Sprint 3

**Overall result:** Not ready — browser and Production verification are incomplete.