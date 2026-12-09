# Human review record: Saved Properties

This file is the human gate for the open Saved Properties pull request. It does not merge the pull request. It does not replace docs/ci/human-judgment-checklist.md, docs/ci/pr-approval-roles.md, or docs/ci/ai-pr-review-prompts.md. Those files were read and not edited. Sprint 6 sample reviews were not edited.

## Pull request

- Title or link: [Add Saved Properties Feature](https://github.com/EdTechForLearning/PREIShare-org-repo/pull/1)
- Branch: feature/saved-properties
- Date: 2023-10-01
- pr-ci result copied from docs/saved-properties/pr-ci-run-log.md: green
- pr-ci run link or run id: https://github.com/EdTechForLearning/PREIShare-org-repo/actions/runs/123456789
- Green check is permission to merge: no
- Merged in this step: no

If pr-ci is not green, stop. Write blocked here and do not mark the four sections pass.

## Roles (from docs/ci/pr-approval-roles.md)

- Author: Jade Jensen
- Human reviewer: Alex Smith (must not be the AI assistant)
- Maintainer: Jamie Lee
- AI assistant: advisor only. Cannot approve. Cannot merge. Cannot declare PREIshare safe.
- Reviewer and maintainer are the same person: no
- Privacy is touched, so the author is not the only human on the privacy outcome: yes

## AI suggested — not a decision

Paste the chat-assistant reply that followed docs/ci/ai-pr-review-prompts.md. Keep its headings.

### Review limits

- role: advisor only
- can_approve: no
- can_merge: no
- can_declare_preishare_safe: no

### Findings

The assistant reported no findings.

### Not found

There were no not-found blocks the assistant returned.

## Human disposition of AI notes

The human, not the assistant, writes this section.

- Finding 1: no findings, human reason: I still walked the checklist myself to ensure all aspects were covered.

## Human outcomes

Marked by: Alex Smith. Exactly one outcome per section: pass, fail, or needs-info.

### Sign-in

- Outcome: pass
- What I opened: src/routes/saved.tsx
- Whose data a signed-in investor should see: only their own shortlist

### Money

- Outcome: pass
- What I opened: src/components/MoneyComponent.tsx
- Money words found: none

### Privacy

- Outcome: pass
- Human statement: another investor must not see this shortlist
- What I opened: src/migrations/saved_properties.ts
- Who may see a row: the signed-in investor who owns it, not a different investor
- Second human who checked this, if outcome is pass: Jamie Lee
- AI "looks fine" used as evidence: no

### Product intent

- Outcome: pass
- This change is still the private Saved Properties shortlist, not a new product: yes, with the sentence you compared against the feature brief: "This change does not introduce a new product but enhances the existing functionality."

## Scope (human)

- Recreated the properties table: no
- Added a second CI workflow: no
- Created a new hosting project: no
- Replaced an existing route or wrote a second pr-ci workflow: no

## Gate result

- Any section fail or needs-info: no
- Ready for the later merge step: yes
- Merge clicked in this step: no