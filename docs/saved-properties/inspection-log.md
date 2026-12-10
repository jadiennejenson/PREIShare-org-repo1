# Saved Properties portfolio handoff (Sprint 7, topic 2)

Who this is for: the PREIshare sponsor (plain language) and a future hiring manager (proof).

## What an investor can do on Monday

- A signed-in investor can save a property from an existing property card and from search results.
- They can remove a property from that private shortlist.
- They can open `/saved` from the existing navigation.
- On a saved property they can see More Like This, which reuses the similarity helper already in the app.

## Production status

- The stable Production URL is https://prei-share-org-repo1.vercel.app/.
- Production deployment and live behavior have not been verified successfully.
- A Preview URL, localhost, or 404 is not proof of a live Production deployment.
- Do not record a recorded walkthrough or privacy check until the stable Production URL is manually checked after a successful deployment of `main`.

## What changed since the topic 1 handoff

The saved-properties implementation and documentation are still awaiting final live verification.

## Delivery proof

- Demo script: ../saved-properties/demo-script.md
- What the rehearsal showed: ../saved-properties/demo-rehearsal.md
- Green merge record: ../saved-properties/merge-record.md
- Environment-variable name check: ../saved-properties/env-var-verification.md
- Production verification: ../saved-properties/production-verification.md

## What a hiring manager can check

The implementation should be judged against the feature behavior, including signed-in access, private saves, search integration, and More Like This.

Do not treat a preview link as the live site or paste secrets into this file.

## Honest next actions

- Deploy `main` successfully.
- Open the stable Production URL and record the deployed commit.
- Confirm the homepage and `/saved` behavior on the live site.
- Complete the Investor A and Investor B privacy walkthrough.
- Update this handoff only after that live verification succeeds.

## What we did not do

No new app. No recreated properties table. No second embedding column. No second CI workflow. No new Vercel project. No secrets in this file.

## Notes this handoff is based on

- docs/handoff/sprint7-topic1-saved-properties-handoff.md
- docs/saved-properties/demo-script.md
- docs/saved-properties/demo-rehearsal.md
- docs/saved-properties/merge-record.md
- docs/saved-properties/env-var-verification.md
- docs/saved-properties/production-verification.md

## Inspection notes

- Inspected `src/lib/supabase/server.ts` for the server Supabase client helper.
- Inspected `src/lib/property-search.ts` for the property similarity helper.
- Not inspected or present on `main`: `src/utils/supabaseClient.ts`.
- Not inspected or present on `main`: `src/utils/match_properties.ts`.
- Work performed on branch `pr/jadiennejenson/2`, not `feature/saved-properties`.