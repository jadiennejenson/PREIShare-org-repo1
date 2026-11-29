## Intended branch-protection checklist

Before merge, confirm the following intended controls:

- Require a pull request before merging: Wanted: yes.
- Require human approval before merge: 1 approval from an approver with the Human reviewer role.
- Require the exact existing PR CI status check: `quality`, from `.github/workflows/pr-ci.yml`.
- Limit merging to maintainers with the Maintainer role.

Record whether GitHub actually saved each control. Intended settings do not constitute enforced rules.

## Enforcement record

This section records what GitHub actually saved. Branch protection is a GitHub website setting, not code. Writing this file does not turn a rule on. A rule that did not save is not enforced. Do not describe it as on.

- Date: 2026-11-29
- GitHub user who tried: EdTechForLearning
- Repository visibility seen on the repo page: not sure
- Could open Settings and change rules: no, Settings was not attempted
- Screen used: could not open either
- Branch name pattern: main
- Paid upgrade: No paid GitHub upgrade was purchased.

### Intended rules versus what saved

- Require a pull request before merging. Wanted: yes. Result: not attempted. What I saw after refresh: Settings and branch protection were not opened, so no result was available after refresh.
- Human approvals before merge. Count and approver roles from docs/ci/pr-approval-roles.md: 1 approval; Human reviewer. Count is at least 1. The AI assistant is not an approver. Result: not attempted. What I saw after refresh: No approval setting was opened or changed.
- Required status check from the existing workflow .github/workflows/pr-ci.yml. Exact check name selected, or exact name searched if it was not listed: quality. No new workflow was added. Result: not attempted. What I saw after refresh: No status-check setting was opened or changed.
- Who may merge, from docs/ci/pr-approval-roles.md: Maintainer. Did GitHub limit merge to those people? could not set. This limit is not enforced by GitHub.

### Gaps

- Require a pull request before merging is not enforced because no change was attempted and no setting was saved.
- Human approval by the Human reviewer role is not enforced because no change was attempted and no setting was saved.
- The quality status check is not enforced because no change was attempted and no setting was saved.
- Restricting merges to the Maintainer role was not set, so GitHub does not enforce that merge restriction.
- If either classic branch protection or rulesets are left Disabled, they are not enforced.

### What humans still do

People still follow docs/ci/human-judgment-checklist.md and docs/ci/ai-review-orchestration.md before merge, including when GitHub did not save the rule. The sample review in docs/ci/sample-pr-review/critique-and-prompt-revision.md is advice only and is not a required status check. The AI assistant does not approve or merge. The existing pr-ci workflow remains the only automated check this record tried to require.