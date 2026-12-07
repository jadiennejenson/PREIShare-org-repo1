# Sprint 3 Handoff — PREIshare Investor Dashboard Shell

## Stakeholder summary
We built a responsive investor dashboard **shell** for PREIshare members.
Investors can move between Dashboard Home, Portfolio, Deals, and Profile
without hunting through cluttered pages. Numbers and lists use **mock data**
so the UI can be demoed before live backend integration.

## What shipped
- React 19 and Vite application
- Dashboard routes:
  - `/dashboard` (home)
  - `/dashboard/portfolio`
  - `/dashboard/deals`
  - `/dashboard/profile`
- Shared layout: `AppShell`, `Sidebar`, `Header`, central navigation configuration
- Home widgets: stats cards, portfolio summary, recent activity
- Area shells: portfolio table, deals list, profile card
- Responsive + basic accessibility polish (`src/styles/dashboard.css`)
- Verification checklist: `docs/verification-checklist.md`

## How to run locally
1. Install dependencies with `npm install`.
2. Start the app with `npm run dev`.
3. Open the local URL printed by Vite and visit `/dashboard`.
4. Use the sidebar or mobile navigation menu to visit Portfolio, Deals, and Profile.

## Short demo script
1. Land on Dashboard Home — point out portfolio value and open deals at a glance.
2. Use the sidebar to open Portfolio, Deals, and Profile.
3. Resize the browser to approximately 375px to check mobile navigation and layout.
4. Say clearly: values and listings are mock placeholders for Sprint 3.

## Known limitations
- No real authentication or authorization yet
- Portfolio, deals, and profile content are mock/static
- No live Supabase or PostgreSQL data in this sprint
- Production deployment and URL confirmation are deferred to the delivery topic
- No real payments, document vault, or admin tools
- Deeper accessibility and production error-state audits remain future work

## Recommended next-sprint work
1. Supabase auth and protected dashboard routes
2. Replace mock widgets with live portfolio and deals queries
3. Add pgvector-backed search after the existing data model is integrated
4. Keep the existing pull-request CI workflow as the release gate
5. Add loading, empty, and error states for each data widget

## References
- Client brief: `docs/investor-dashboard-brief.md`
- IA: `docs/dashboard-ia.md`
- Components: `docs/component-plan.md`
- Verification: `docs/verification-checklist.md`
- Architecture decisions: `docs/architecture-decisions.md`
- Existing CI workflow: `.github/workflows/pr-ci.yml`
- Production setup: `docs/vercel-hobby-setup.md`

---

# Architecture Decisions — PREIshare Dashboard Shell (Sprint 3)

## ADR-001: React and Vite with route components
- **Context:** Need clear investor URLs and room to grow without replacing the existing application.
- **Decision:** Keep the React 19 and Vite application and add dashboard route components under `src/routes/`.
- **Consequences:** Navigation matches the IA; later route loaders or data access can be added without rewriting the app shell.

## ADR-002: Shared AppShell layout
- **Context:** Every investor page needs the same chrome (sidebar, header, main).
- **Decision:** Implement `AppShell`, `Sidebar`, and `Header`, then wrap dashboard routes with the shared frame.
- **Consequences:** Page files stay focused on content; layout fixes happen in one place.

## ADR-003: Central navigation configuration
- **Context:** Labels, paths, and active states must stay consistent.
- **Decision:** Keep navigation items in shared configuration and render them through shared navigation components.
- **Consequences:** Adding a route requires a config and route-file update rather than separate sidebar changes.

## ADR-004: Mock data boundary for the shell
- **Context:** Sprint 3 should provide a trustworthy UI shell, not live finance data.
- **Decision:** Components accept mock props and data; no hidden fake API layer should pretend to be production.
- **Consequences:** Live portfolio, deals, and profile data can replace mocks at clear component boundaries.

## ADR-005: Responsive CSS and accessibility baseline
- **Context:** Investors use desktop and mobile, and unclear layouts reduce trust.
- **Decision:** Add dashboard-specific responsive rules and basic labels, keyboard focus, touch targets, and reduced-motion support.
- **Consequences:** The shell demonstrates responsive behavior now; deeper accessibility audits remain a later task.

## Explicit non-goals for Sprint 3
- Real money movement, trading, or compliance workflows
- Final visual brand system
- Production deployment confirmation
- Live backend integration
- New GitHub repositories or Vercel projects
- Creating a second CI workflow