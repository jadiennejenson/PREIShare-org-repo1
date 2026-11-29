## Enforcement record

This section was added after the existing checklist. The sections above stay in this file. They describe the rules we intended. This section records what GitHub actually saved. Branch protection is a GitHub website setting, not code. Writing this file does not turn a rule on. A rule that did not save is not enforced. Do not describe it as on.

- Date: 2026-11-29
- GitHub user who tried: PREIShare-org-repo1
- Repository visibility seen on the repo page: [public / private / not sure]
- Could open Settings and change rules: [yes, I am an admin / no, Settings was missing or save was refused]
- Screen used: [classic branch protection / ruleset / could not open either]
- Branch name pattern: main
- Paid upgrade: No paid GitHub upgrade was purchased.

### Intended rules versus what saved

Copy approver role names, merger role names, and the approval count from docs/ci/pr-approval-roles.md. Do not invent roles. A bullet list with the same facts is fine if you do not want a table. Result must be one of: saved, blocked by plan, blocked by missing admin, not shown, not attempted.

- Require a pull request before merging. Wanted: yes. Result: [saved / blocked by plan / blocked by missing admin / not shown / not attempted]. What I saw after refresh: [e.g., Checkbox remained checked on main / Rule did not save due to free private repo plan].
- Human approvals before merge. Count and approver roles from docs/ci/pr-approval-roles.md: 1 approval; Human reviewer / Actual Reviewer Name. Count is at least 1. The AI assistant is not an approver. Result: [saved / blocked by plan / blocked by missing admin / not shown / not attempted]. What I saw after refresh: [e.g., Required approving reviews set to 1 / Not enforced because branch protection is blocked].
- Required status check from the existing workflow .github/workflows/pr-ci.yml. Exact check name selected, or exact name searched if it was not listed: quality. No new workflow was added. Result: [saved / blocked by plan / blocked by missing admin / not shown / not attempted]. What I saw after refresh: [e.g., quality appeared under required status checks / Could not save check].
- Who may merge, from docs/ci/pr-approval-roles.md: Maintainer / Actual Maintainer Name. Did GitHub limit merge to those people? [yes / no / could not set]. If no, this limit is not enforced by GitHub.

### Gaps

List every rule that is not enforced and why. If a ruleset was left Disabled, say it is not enforced. If every rule you attempted saved, write that, and still list any control the page did not show, such as restricting who can merge.

- [e.g., Branch protection could not be saved because the repository is private on a free GitHub plan, so PR requirement, 1 human approval, quality status check, and merge restrictions are not enforced by GitHub.]

### What humans still do

People still follow docs/ci/human-judgment-checklist.md and docs/ci/ai-review-orchestration.md before merge, including when GitHub did not save the rule. The sample review in docs/ci/sample-pr-review/critique-and-prompt-revision.md is advice only and is not a required status check. The AI assistant does not approve or merge. The existing pr-ci workflow remains the only automated check this record tried to require.