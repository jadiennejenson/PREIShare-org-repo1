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

### Rules enforced now

- None. GitHub Settings and branch protection were not opened, so no branch-protection rule was saved or verified.

### Documented-only rules

- Require a pull request before merging: wanted, but not attempted or saved.
- Human approval before merge: wanted at 1 approval from a Human reviewer, but not attempted or saved.
- Required status check: `quality` from the existing `.github/workflows/pr-ci.yml` workflow, but not selected or saved.
- Merge restriction: limiting merges to the Maintainer role was wanted, but not attempted or saved.

### Risk reasons

1. Pull requests may merge without GitHub requiring the existing PR CI workflow. The workflow is already set up and running and reports the exact status check name `quality`, but branch protection does not currently require that check.
2. Pull requests may merge without the 1 Human reviewer approval documented as intended.
3. A pull request can merge without GitHub enforcing a required status check.
4. GitHub does not restrict merging to maintainers with the Maintainer role.

### Topic 1: PR CI status check

The existing `.github/workflows/pr-ci.yml` workflow is already set up and running and provides the `quality` status check. It is not currently an enforced branch-protection gate because no required status check was configured or saved.

### Gaps

- Require a pull request before merging is not enforced because no setting was saved.
- Human approval by the Human reviewer role is not enforced because no setting was saved.
- The `quality` status check is not enforced because no status-check setting was saved.
- Restricting merges to the Maintainer role was not set, so GitHub does not enforce that merge restriction.
- If classic branch protection or rulesets are left Disabled, they are not enforced.

### What humans still do

People still follow `docs/ci/human-judgment-checklist.md` and `docs/ci/ai-review-orchestration.md` before merge, including when GitHub did not save the rule. The sample review in `docs/ci/sample-pr-review/critique-and-prompt-revision.md` is advice only and is not a required status check. The AI assistant does not approve or merge. The existing PR CI workflow remains set up and running and is the automated check this record intended to use as `quality`; GitHub is not currently requiring it.