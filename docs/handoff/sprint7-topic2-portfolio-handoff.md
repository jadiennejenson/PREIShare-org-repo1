# Saved Properties portfolio handoff (Sprint 7, topic 2)

Who this is for: the PREIshare sponsor (plain language) and a future hiring manager (proof).

## What an investor can do on Monday

Write 4 to 6 everyday sentences. No keys, no SQL, no "it works" by itself.

- A signed-in investor can save a property from an existing property card and from search results.
- They can remove a property from that private shortlist.
- They can open /saved from the existing navigation.
- On a saved property they can see More Like This, which reuses the similarity helper that was already in the app.
- The stable Production URL has not been recorded in this evidence package, so it cannot yet be named as live proof from the existing Vercel Hobby project.
- A Preview URL, localhost, or 404 is not the proof of a live Production deployment.

## Privacy a sponsor can repeat

Each investor can see and change only their own saves because the database returns only that person's rows. Hiding the Save button is not the protection.

The rehearsal evidence is not complete: the available Production verification record shows no observed Save, Remove, /saved, More Like This, or second-account privacy result.

## What changed since the topic 1 handoff

The feature branch is not confirmed from the available merge record and must not be named until that record is checked.

Topic 1's shortlist is not yet confirmed live in the available Production evidence. The existing topic 1 handoff should be treated as historical until `docs/saved-properties/production-verification.md` records a successful walkthrough on the stable Production address.

## Delivery proof

- Demo script: ../saved-properties/demo-script.md
- What the rehearsal showed: ../saved-properties/demo-rehearsal.md
- Green merge (pr-ci green, then human review, then merge; existing .github/workflows/pr-ci.yml unchanged): ../saved-properties/merge-record.md
- Environment-variable name check (names only; values stay in the host dashboard, not in git): ../saved-properties/env-var-verification.md
- Production verification: ../saved-properties/production-verification.md

## What a hiring manager can check

Three to five sentences: you directed an agent to draft notes, then you judged them against the feature that already existed. You did not treat a preview link as the live site. You did not paste secrets.

## Honest next actions

Complete the live Production walkthrough on the existing Hobby project, then update the verification record and this handoff with the stable URL and observed Investor A and Investor B actions.

## What we did not do

No new app. No recreated properties table. No second embedding column. No second CI workflow. No new Vercel project. No secrets in this file.

## Notes this handoff is based on

- docs/handoff/sprint7-topic1-saved-properties-handoff.md
- docs/saved-properties/demo-script.md
- docs/saved-properties/demo-rehearsal.md
- docs/saved-properties/merge-record.md
- docs/saved-properties/env-var-verification.md
- docs/saved-properties/production-verification.md