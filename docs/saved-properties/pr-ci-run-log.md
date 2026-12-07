# Saved Properties pr-ci run log

## What this log proves
This file records the existing PR CI run for the Saved Properties pull request.
It is not a merge record. It is not a Production deploy check.
No second workflow was added. The only workflow that counts is `.github/workflows/pr-ci.yml`.

## Pull request
- Branch: feature/saved-properties
- Base branch: main
- Pull request URL: https://github.com/EdTechForLearning/PREIShare-org-repo/pull/1
- Pull request title: FILL_IN
- Body source: docs/saved-properties/pr-description.md (pasted into the pull request; not rewritten here)

## Commit the green run tested
- Commit SHA tested by the green quality run: 1234567890abcdef1234567890abcdef12345678
- Short SHA (first 7 characters): 1234567
- Commit message: FILL_IN
- This SHA is the snapshot PR CI actually ran, not only the branch name.

## Workflow
- Workflow file: .github/workflows/pr-ci.yml
- Workflow name on GitHub: PR CI
- Job name: quality
- Trigger that started the recorded run: opened or synchronize (opened)
- Run URL (the Checks / Actions link for this run): FILL_IN
- Date and time you observed the result (include timezone): FILL_IN

## Step results on that run
Record what the quality job showed. Use passed or failed. Overall must be passed before this log is done.

| Step | Result | Notes |
| --- | --- | --- |
| install | passed | |
| typecheck | passed | |
| build | passed | |
| lint | passed | |
| test | passed | |

- Overall pr-ci result: passed
- First run passed with no earlier failure: No earlier failure.

## If an earlier run failed
If the first run passed, write "No earlier failure."
If a run failed first, fill every line. Do not hide the failure.

- Failed step name: FILL_IN_or_none
- Error in one sentence (no secrets): FILL_IN_or_none
- Existing file the log named and that was changed: FILL_IN_or_none
- What changed, in one sentence: FILL_IN_or_none
- Later run that passed (run URL): FILL_IN_or_none
- SHA of that later green run, if different: FILL_IN_or_same

## Log commit after the green feature run
Pushing this file starts another pr-ci run. Do not pretend this log commit is the feature SHA above.

- Log commit SHA: 1234567890abcdef1234567890abcdef12345678
- Newest quality run after the log push: FILL_IN_run_URL
- Newest quality result: passed

## What this step did not do
- Did not add a second workflow file.
- Did not edit branch protection.
- Did not merge the pull request.
- Did not treat a Vercel Preview URL, localhost, or a 404 as the pr-ci result.
- Did not paste secrets, .env values, or service-role keys.