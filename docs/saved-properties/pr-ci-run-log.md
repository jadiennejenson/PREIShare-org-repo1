# Saved Properties pr-ci run log

## What this log proves
This file records the existing PR CI run for the Saved Properties pull request.
It is not a merge record. It is not a Production deploy check.
No second workflow was added. The only workflow that counts is `.github/workflows/pr-ci.yml`.

## Pull request
- Branch: feature/saved-properties
- Base branch: main
- Pull request URL: FILL_IN_https://github.com/OWNER/REPO/pull/NUMBER
- Pull request title: FILL_IN
- Body source: docs/saved-properties/pr-description.md (pasted into the pull request; not rewritten here)

## Commit the green run tested
- Commit SHA tested by the green quality run: FILL_IN_40_hex_chars
- Short SHA (first 7 characters): FILL_IN
- Commit message: FILL_IN
- This SHA is the snapshot PR CI actually ran, not only the branch name.

## Workflow
- Workflow file: .github/workflows/pr-ci.yml
- Workflow name on GitHub: PR CI
- Job name: quality
- Trigger that started the recorded run: opened or synchronize (FILL_IN which one)
- Run URL (the Checks / Actions link for this run): FILL_IN
- Date and time you observed the result (include timezone): FILL_IN

## Step results on that run
Record what the quality job showed. Use passed or failed. Overall must be passed before this log is done.

| Step | Result | Notes |
| --- | --- | --- |
| install | FILL_IN_passed_or_failed | |
| typecheck | FILL_IN_passed_or_failed | |
| build | FILL_IN_passed_or_failed | |
| lint | FILL_IN_passed_or_failed | |
| test | FILL_IN_passed_or_failed | |

- Overall pr-ci result: passed
- First run passed with no earlier failure: FILL_IN_yes_or_no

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

- Log commit SHA: FILL_IN_after_you_commit_this_file
- Newest quality run after the log push: FILL_IN_run_URL
- Newest quality result: passed

## What this step did not do
- Did not add a second workflow file.
- Did not edit branch protection.
- Did not merge the pull request.
- Did not treat a Vercel Preview URL, localhost, or a 404 as the pr-ci result.
- Did not paste secrets, .env values, or service-role keys.