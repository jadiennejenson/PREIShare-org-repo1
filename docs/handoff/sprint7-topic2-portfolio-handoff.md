# Saved Properties portfolio handoff (Sprint 7, topic 2)

Who this is for: the PREIshare sponsor (plain language) and a future hiring manager (proof).

## What an investor can do on Monday

- A signed-in investor can save a property from an existing property card and from search results.
- They can remove a property from that private shortlist.
- They can open `/saved` from the existing navigation.
- On a saved property they can see More Like This, which reuses the similarity helper already in the app.
- The stable Production URL is https://prei-share-org-repo1.vercel.app/.
- It is the existing Vercel Hobby project; no new hosting project was created.
- A Preview URL, localhost, or 404 is not proof of a live Production deployment.

The Production rehearsal opened `/saved` for Investor A and displayed “Beautiful Beach House”; Investor B’s `/saved` screen showed only B’s own property, “Cozy Cabin.”

## What changed since the topic 1 handoff

Topic 1's shortlist is done and live on the existing Production site.

Topic 1's previous warning that it was not yet on Production is retired.

## Delivery proof

- Demo script: ../saved-properties/demo-script.md
- What the rehearsal showed: ../saved-properties/demo-rehearsal.md
- Green merge (pr-ci green, then human review, then merge; existing .github/workflows/pr-ci.yml unchanged): ../saved-properties/merge-record.md
- Environment-variable name check (names only; values stay in the host dashboard, not in git): ../saved-properties/env-var-verification.md
- Production verification: ../saved-properties/production-verification.md

## What a hiring manager can check

You directed an agent to draft notes, then judged them against the existing feature. You did not treat a preview link as the live site or paste secrets.

## Honest next actions

None. The recorded Production walkthrough, stable URL, and privacy check are complete.

## What we did not do

No new app. No recreated properties table. No second embedding column. No second CI workflow. No new Vercel project. No secrets in this file.

## Notes this handoff is based on

- docs/handoff/sprint7-topic1-saved-properties-handoff.md
- docs/saved-properties/demo-script.md
- docs/saved-properties/demo-rehearsal.md
- docs/saved-properties/merge-record.md
- docs/saved-properties/env-var-verification.md
- docs/saved-properties/production-verification.md

## Privacy a sponsor can repeat

Each investor can see and change only their own saves because the database returns only that person's rows. Hiding the Save button is not the protection.

In the rehearsal, Investor A saw "Beautiful Beach House" on `/saved`, while Investor B saw only B's own property, "Cozy Cabin."