# Saved Properties merge record

This file is the receipt for moving Saved Properties from the side branch onto main. It does not turn on branch protection. It does not deploy the site. It does not replace the pull request on GitHub.

## Sources I read before deciding

- docs/ci/branch-protection-checklist.md
- docs/saved-properties/human-review-record.md
- docs/saved-properties/pr-ci-run-log.md
- docs/saved-properties/pr-description.md

I did not ask an AI assistant to approve or merge.

## Branch protection on main

- Date I checked the checklist and GitHub: FILL_IN_DATE
- GitHub user: FILL_IN_USERNAME
- Could I change Settings on this repo: yes / no
- What the enforcement record says is actually saved for main: FILL_IN_WHAT_THE_CHECKLIST_SAYS_SAVED
- Required status check name the checklist tried to require, from the existing workflow .github/workflows/pr-ci.yml, not a new workflow: FILL_IN_CHECK_NAME
- If I could not change settings, the maintainer must confirm: FILL_IN_OR_WRITE_NOT_NEEDED

Writing this file does not turn a rule on. A rule that did not save is not enforced.

## Gate 1 — existing pr-ci check

- Pull request: FILL_IN_NUMBER and FILL_IN_URL
- Head branch: feature/saved-properties
- Base branch: main
- Result on the latest commit before I clicked Merge: green / red / not run
- Run id or run URL from GitHub, compared with docs/saved-properties/pr-ci-run-log.md: FILL_IN
- Commit id that the green check covered: FILL_IN_OR_NONE
- I merged while pr-ci was red or not run: no

## Gate 2 — human review

- Was docs/saved-properties/human-review-record.md complete before merge: yes / no
- Human reviewer name, a person and not an AI tool: FILL_IN
- Review date: FILL_IN
- Open blockers at merge time: none / FILL_IN

## Merge decision

- Both gates passed: yes / no
- I clicked Merge: yes / no
- If I did not merge, the gate that failed and why I stopped: FILL_IN_OR_NOT_APPLICABLE
- Merge method GitHub showed: merge commit / squash / rebase / not merged
- Merge commit id GitHub showed after merge: FILL_IN_REAL_ID_OR_NOT_MERGED
- If squash or rebase created a different id than the commit pr-ci checked, both ids: FILL_IN_OR_SAME_ID
- Date and time merged: FILL_IN_OR_NOT_MERGED
- How this receipt reached the repo: FILL_IN_PUSHED_TO_MAIN_OR_FOLLOW_UP_PR_NUMBER

## What this step did not do

- Did not create a new Vercel project or treat a Preview URL as the ship.
- Did not add a second workflow beside .github/workflows/pr-ci.yml.
- Did not rebuild the shortlist, the properties table, or pgvector.
- Did not paste secrets, keys, or passwords.