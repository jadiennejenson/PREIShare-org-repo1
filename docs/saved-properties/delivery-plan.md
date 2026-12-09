# Saved Properties delivery plan

Status: topic 2 delivery plan. The shortlist already exists. This note does not build it again and does not merge.

## Where the work already is

- Repository: this existing PREIshare repo. Not a new app.
- Feature branch: `feature/saved-properties`
- Current branch: verify with `git branch --show-current`; do not assume it is the feature branch.
- This branch is not what Production serves. Save, `/saved`, and More Like This are not live until a later merge to `main`.

## Assignment workflow

- `origin` must be the contributor repository: `jadiennejenson/PREIShare-org-repo1`.
- `upstream` must be the course repository: `EdTechForLearning/PREIShare-org-repo`.
- Commit assignment work and push the topic branch directly to `origin` without needing to fork.
- Opening a pull request or merging to `main` is a separate action and must not be represented as completed work.
- Never push secrets or `.env` values to the repository.

## Delivery order

1. Demo the completed sponsor-facing feature to the sponsor.
2. Open one pull request from `feature/saved-properties` to `main`.
3. Confirm the existing `.github/workflows/pr-ci.yml` finishes green.
4. Complete human review using the guidance in `docs/ci`.
5. Merge only after both the green CI check and human review are complete.
6. Confirm the same Hobby Production URL remains live after merge.

## Existing CI workflow

`.github/workflows/pr-ci.yml` already runs install, typecheck, build, lint, and test. Do not edit it in this topic. Do not add or duplicate a second CI workflow.

## Existing documentation confirmation

| Documentation | What it is confirmed for |
| --- | --- |
| `docs/saved-properties/topic-1-handoff.md` | Records the topic 1 handoff and the feature's completed scope. |
| `docs/saved-properties/feature-brief.md` | Defines the shortlist requirements and topic 1 boundaries. |
| `docs/saved-properties/verification-checklist.md` | Records the delivery checks and acceptance evidence required before and after merge. |
| `docs/saved-properties/production-readiness.md` | Defines production readiness and release confirmation for the existing deployment. |
| `docs/vercel-hobby-setup.md` | Records the one existing Vercel Hobby project and its Production URL. |

## Forbidden actions

Do not perform any of the following:

- Create a new app or scaffold another application.
- Rebuild or create a second `saved_properties` table.
- Rename or recreate the existing listings/properties table.
- Add or enable another CI workflow.
- Edit or duplicate `.github/workflows/pr-ci.yml`.
- Create a new Vercel project.
- Create a new GitHub repository.

## Production ship target

The ship target is only the Production URL recorded in `docs/vercel-hobby-setup.md`.

- Do not ship to, verify, or claim success through `localhost`.
- Do not use a Preview URL as the Production target.
- Do not use the Vercel or hosting dashboard URL instead of the recorded Production URL.
- Do not create another Vercel project or replace the existing Production domain.
- Do not paste secrets or environment values into documentation or Git.
- Before and after merge, verify the same existing URL.

## Health check

Use the documented Hobby Production URL and check an existing application route.

- A healthy Production check requires HTTP `200` and the app rendering visibly.
- HTTP `404` is a failure, not success. A status below `500` does not make a missing route successful.
- Recheck the same URL after merge to confirm the existing Production deployment remains healthy.

## What this plan does not do

This file does not open a pull request, merge changes, create a demo, or replace the existing Production deployment. Those are separate delivery steps.
