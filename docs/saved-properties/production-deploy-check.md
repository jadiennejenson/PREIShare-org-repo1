# Production deploy check — existing Hobby project

## Result

- Result: FAIL
- Merge commit: `dcbd5b1`
- Deployment commit: not verified
- Checked after a successful deployment of `main`: no
- Stable URL: https://prei-share-org-repo1.vercel.app/

## Evidence

- Commit `11d5960` was listed in an earlier draft but is not in this repository.
- Merge commit `dcbd5b1` was not deployed because Vercel reported "Deployment rate limited."
- The live site was not observed to render the PREIshare homepage.

## Not claimed

- No deployment ID or git commit is claimed.
- No HTTP 200 result is claimed.
- No homepage rendering is claimed.
- This is not proof of a successful or current Production deployment.
- Preview URLs, localhost, dashboard URLs, and build logs are not accepted as evidence.

## Files reviewed

- `docs/vercel-hobby-setup.md`
- `docs/saved-properties/production-readiness.md`
- `docs/saved-properties/merge-record.md`

## Next check

After `main` has deployed successfully:

1. Open the stable Production URL directly.
2. Record the exact deployment commit.
3. Record the HTTP status and exact visible page content.
4. Mark this document PASS only if the stable URL renders PREIshare rather than a 404 or host error.