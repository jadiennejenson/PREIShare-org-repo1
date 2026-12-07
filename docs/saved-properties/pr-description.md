# Pull request proposal: Saved Properties shortlist

## Proposal identity

This document is a proposal to merge the branch `feature/saved-properties` into `main`.
It is not a second copy of the PREIshare app, not a new repository, and not a new hosting project.
It does not replace `docs/onboarding/pr-description.md`. That Sprint 1 file stays as it is.

Status: not opened yet. Not merged. Not verified on the Production URL.
Opening the pull request is the next step. Merging waits until the existing checks are green and a human has reviewed.

## User-visible change

A signed-in investor can:

- [One sentence from the delivery plan or demo script. Cite a path.]
- [Save and remove — cite the component paths already on this branch.]
- [Open /saved — cite `src/routes/saved.tsx` only if that file is on this branch.]
- [More Like This — cite the component path already on this branch.]

This proposal does not add a new app, a new `properties` table, a second embedding column, a second CI workflow, or a new Vercel project.

## Privacy risk

[Plain language: one investor must not read or change another investor's saved rows. Cite the migration or server file. Do not write "safe to merge."]

Rehearsal evidence: [Quote what `docs/saved-properties/demo-rehearsal.md` actually says, or write "not observed" if it does not record this check.]

## How to demo

Follow `docs/saved-properties/demo-script.md`. Do not invent steps that file does not contain.

1. [Sign-in step from the script.]
2. [Save step from the script.]
3. [Open Saved step from the script.]
4. [Remove step from the script.]
5. [More Like This step from the script.]

Rehearsal result (from `docs/saved-properties/demo-rehearsal.md` only): [pass, fail, or blocked, plus what you saw].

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
| Investor can open a signed-in /saved page | [path] | yes / no / not in branch |
| Save and remove appear on cards and search results | [path] | yes / no / not in branch |
| Shortlist is private to the signed-in investor | [path] | yes / no / not in branch |
| Rehearsal result above | docs/saved-properties/demo-rehearsal.md | yes / no |
| Required checks are install, typecheck, build, lint, test | .github/workflows/pr-ci.yml | yes / no |

## Out of scope

This file does not open the pull request, merge it, or prove the Production URL.