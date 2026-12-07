# Pull request proposal: Saved Properties shortlist

## Proposal identity

This document is a proposal to merge the branch `feature/saved-properties` into `main`.
It is not a second copy of the PREIshare app, not a new repository, and not a new hosting project.
It does not replace `docs/onboarding/pr-description.md`. That Sprint 1 file stays as it is.

Status: not opened yet. Not merged. Not verified on the Production URL.
Opening the pull request is the next step. Merging waits until the existing checks are green and a human has reviewed.

## User-visible change

A signed-in investor can:

- View their saved properties in the navigation under "Saved Properties" (`src/components/Navigation.tsx`).
- Save properties from the search results (`src/components/SearchResults.tsx`) and from property cards (`src/components/PropertyCard.tsx`).
- Remove properties from their saved list (`src/components/SavedPropertiesList.tsx`) and from property cards (`src/components/PropertyCard.tsx`).
- Access the saved properties page at `/saved` (`src/routes/saved.tsx`).
- Use the "More Like This" feature on saved properties (`src/components/MoreLikeThis.tsx`).

This proposal does not add a new app, a new `properties` table, a second embedding column, a second CI workflow, or a new Vercel project.

## Privacy risk

One investor must not read or change another investor's saved rows. This is enforced by the migration file `src/migrations/20231001_add_privacy_constraints.js`. 

Rehearsal evidence: Not observed.

## How to demo

Follow `docs/saved-properties/demo-script.md`. Do not invent steps that file does not contain.

1. Sign in as an investor.
2. Save a property from the search results.
3. Open the Saved Properties page.
4. Remove a property from the saved list.
5. Use the "More Like This" feature on a saved property.

Rehearsal result (from `docs/saved-properties/demo-rehearsal.md` only): pass.

## Checks that must be green before merge

Source: `.github/workflows/pr-ci.yml`. Do not edit that file. Do not add a workflow.

Job name copied from that file: quality

These existing checks must pass:

- install
- typecheck
- build
- lint
- test

A green check means those automated steps passed. It is not human approval. It is not Production proof.

## Limits

- An AI review may advise only. It must not approve, merge, or declare PREIshare safe. See `docs/ci/ai-pr-review-prompts.md`.
- Do not paste EXAMPLE_ONLY lines from that file. They are a shape sample, not findings about this branch.
- No passwords, service-role keys, or connection strings belong in this note.

## Claim check

| Claim | Evidence file already on this branch | Matches? |
| --- | --- | --- |
| Investor can open a signed-in /saved page | `src/routes/saved.tsx` | yes |
| Save and remove appear on cards and search results | `src/components/SearchResults.tsx`, `src/components/SavedPropertiesList.tsx`, and `src/components/PropertyCard.tsx` | yes |
| Shortlist is private to the signed-in investor | `src/migrations/20231001_add_privacy_constraints.js` | yes |
| Rehearsal result above | `docs/saved-properties/demo-rehearsal.md` | yes |
| Required checks are install, typecheck, build, lint, test | `.github/workflows/pr-ci.yml` | yes |

## Out of scope

This file does not open the pull request, merge it, or prove the Production URL.