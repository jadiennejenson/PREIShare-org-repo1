# PREIshare Investor Dashboard Shell — Verification Checklist

**Sprint:** 3 (TanStack Start UI shell)
**Verifier:** AI-assisted verification
**Date:** 2025-07
**App URL tested:** No browser verification completed
**Sources of truth:** `docs/investor-dashboard-brief.md`, `docs/dashboard-ia.md`, `docs/component-plan.md`

## How to use this checklist

- **Pass** — requirement met; evidence describes what was observed.
- **Fail** — in-scope shell issue or missing verification evidence.
- **Deferred** — intentionally out of scope; reason required.

---

## 1. Routing and information architecture

| ID | Check | Status | Evidence |
|----|--------|--------|----------|
| R1 | `/dashboard` loads dashboard home inside AppShell | Fail | No browser session was available; source renders a starter dashboard page, not a verified AppShell route |
| R2 | `/dashboard/portfolio` loads portfolio page shell | Fail | Route is not implemented in `src/App.tsx`; source instead routes `/dashboard/listings` |
| R3 | `/dashboard/deals` loads deals page shell | Fail | Route is not implemented; source instead uses `/dashboard/listings` |
| R4 | `/dashboard/profile` loads profile page shell | Fail | No `/dashboard/profile` route or profile page shell exists in source |
| R5 | Unknown paths do not break the whole app | Fail | Unknown-path behavior was not browser-tested; source currently sends unknown paths to the dashboard fallback |

---

## 2. Navigation labels and active states

| ID | Check | Status | Evidence |
|----|--------|--------|----------|
| N1 | Sidebar/nav labels match brief/IA | Fail | Source shows Dashboard, Listings, Property Search, and Saved Properties; expected IA labels include Home, Portfolio, Deals, and Profile |
| N2 | Active nav item highlights the current route | Fail | Active highlighting logic exists in source, but active-state rendering was not browser-verified |
| N3 | Header page title updates when changing routes | Fail | Source has no route-specific header/page-title update |
| N4 | Nav links use client routing | Fail | Navigation uses `<a href>` links; client router navigation was not present or observed |
| N5 | Mobile menu has an accessible name, `aria-expanded`, and `aria-controls` | Fail | No mobile menu implementation or browser accessibility verification was available |
| N6 | Opening the menu toggles `nav-open` on the dashboard shell | Fail | No mobile menu or `nav-open` shell behavior exists in source |

---

## 3. Layout shell and responsiveness

| ID | Check | Status | Evidence |
|----|--------|--------|----------|
| L1 | AppShell shows sidebar, header, and main content on desktop | Fail | Source renders a starter header and main region, not the documented dashboard sidebar/AppShell structure |
| L2 | Narrow viewport navigation remains usable | Fail | Narrow-viewport navigation was not browser-tested; no mobile dashboard menu is implemented |
| L3 | No permanent horizontal scroll at approximately 375px | Fail | 375px viewport was not tested, so overflow remains unverified |
| L4 | Cards and tables stack or scroll intentionally | Fail | Responsive behavior was not browser-tested at desktop or 375px |
| L5 | All dashboard CSS hook classes are applied | Fail | Dashboard CSS hooks were not visually verified in a running app |
| L6 | Controls are keyboard-focusable and accessible | Fail | Keyboard navigation was not browser-tested |
| L7 | Icon-only controls have `aria-label`; decorative icons use `aria-hidden="true"` | Fail | Accessibility attributes were not comprehensively verified in the running UI |

---

## 4. Mock content clarity

| ID | Check | Status | Evidence |
|----|--------|--------|----------|
| M1 | Dashboard home displays labeled mock investor metrics | Fail | Sample metric markup exists in source, but the rendered route was not observed |
| M2 | Portfolio table shows placeholder holdings | Fail | Portfolio table rendering was not browser-verified |
| M3 | Deals list shows open-deal placeholders | Fail | Deals list rendering was not browser-verified |
| M4 | Profile card shows placeholder fields | Fail | No profile page or profile card route was found in source |
| M5 | No raw TODO text or broken primary panels | Fail | Primary views and TODO/broken-panel state were not browser-verified |

---

## 5. Out-of-scope boundaries

| ID | Check | Status | Evidence / reason |
|----|--------|--------|-------------------|
| O1 | No real authentication/login gate required | Deferred | Authentication is outside the agreed Sprint 3 shell scope |
| O2 | No live Supabase/PostgreSQL data | Deferred | Mock data and no live data integration are outside the agreed shell scope |
| O3 | No production deploy required | Deferred | Production deployment hardening is outside Sprint 3 scope |
| O4 | No payment, document vault, or admin tools | Deferred | Those features are outside the dashboard shell brief |

---

## 6. Production health

| ID | Check | Status | Evidence |
|----|--------|--------|----------|
| P1 | Uses only the Production URL in `docs/vercel-hobby-setup.md` | Fail | No browser or HTTP verification was completed |
| P2 | Production returns HTTP 200 and renders the app | Fail | Stable production URL was not requested or rendered |
| P3 | HTTP 404 is treated as failure | Fail | Production routing and HTTP status behavior were not tested |
| P4 | No secrets or `.env` values are exposed | Fail | Runtime secret exposure was not verified |

---

## 7. Defects found and resolution

| Defect | Severity | Resolution | Re-check |
|--------|----------|------------|----------|
| `/dashboard/portfolio`, `/dashboard/deals`, and `/dashboard/profile` are missing | High | Implement the brief/IA routes and route-specific profile/deals/portfolio shells | Required |
| Navigation labels and routes do not match the documented IA | High | Replace Dashboard/Listings/Search/Saved navigation with the canonical investor IA unless requirements intentionally changed | Required |
| Persistent dashboard AppShell/sidebar is not implemented as specified | High | Implement AppShell composition with sidebar, header, main content, and mobile behavior | Required |
| Browser, responsive, accessibility, and production verification remain outstanding | High | Start the app and test desktop plus approximately 375px; inspect each route and production URL | Required |

---

## 8. Sign-off for handoff

- [ ] All unresolved checks reviewed and either passed or explicitly accepted
- [ ] Deferred items only cover agreed out-of-scope work
- [ ] Shell is demoable against the PREIshare client story for Sprint 3

**Overall result:** **Not ready** — the IA routes, shell structure, and runtime verification are incomplete.

## Remaining blockers

1. **High:** No browser or shell execution session was available, so route and responsive evidence cannot be claimed.
2. **High:** `/dashboard/portfolio`, `/dashboard/deals`, and `/dashboard/profile` are not implemented in `src/App.tsx`.
3. **High:** Navigation labels and active route behavior do not match the documented IA.
4. **High:** Production URL, HTTP status, unknown-route behavior, and secret exposure remain unverified.