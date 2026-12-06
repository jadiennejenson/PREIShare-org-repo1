# Saved Properties delivery plan
cd /Users/jade/PREIShare-org-repo1

git remote remove origin
git remote remove upstream 2>/dev/null
git remote add origin https://github.com/jadiennejenson/PREIShare-org-repo1.git
git remote add upstream https://github.com/EdTechForLearning/PREIShare-org-repo.git

git fetch --all --prune
git remote -v
git branch -vv
Status: topic 2 delivery plan. The shortlist already exists. This note does not build it again and does not merge.

## Where the work already is

- Repository: this existing PREIshare repo. Not a new app.
- Feature branch: feature/saved-properties
- Current branch: verify with `git branch --show-current`; do not assume it is the feature branch.
- This branch is not what Production serves. Save, /saved, and More Like This are not live until a later merge to main.

## Assignment workflow

- `origin` must be the contributor repository: `jadiennejenson/PREIShare-org-repo1`.
- `upstream` must be the course repository: `EdTechForLearning/PREIShare-org-repo`.
- Commit assignment work and push the topic branch directly to `origin` without needing to fork.
- **Important:** Never push secrets or `.env` values to the repository. Ensure sensitive information is kept secure.
- Opening a pull request or merging to `main` is a separate action and must not be represented as completed work.

## What this plan does not do

This file does not open a pull request, does not merge, and does not create the later demo, review, or production notes. Those are the next steps.
