# Human review record: Saved Properties

This file is the human gate for the open Saved Properties pull request. It does not merge the pull request. It does not replace docs/ci/human-judgment-checklist.md, docs/ci/pr-approval-roles.md, or docs/ci/ai-pr-review-prompts.md. Those files were read and not edited. Sprint 6 sample reviews were not edited.

## Pull request

- Title or link: FILL IN the real pull request title or URL
- Branch: feature/saved-properties
- Date: FILL IN
- pr-ci result copied from docs/saved-properties/pr-ci-run-log.md: FILL IN green or not green
- pr-ci run link or run id: FILL IN from that log
- Green check is permission to merge: no
- Merged in this step: no

If pr-ci is not green, stop. Write blocked here and do not mark the four sections pass.

## Roles (from docs/ci/pr-approval-roles.md)

- Author: FILL IN a person's name
- Human reviewer: FILL IN a person's name (must not be the AI assistant)
- Maintainer: FILL IN a person's name
- AI assistant: advisor only. Cannot approve. Cannot merge. Cannot declare PREIshare safe.
- Reviewer and maintainer are the same person: FILL IN yes or no
- Privacy is touched, so the author is not the only human on the privacy outcome: FILL IN yes, or mark privacy needs-info

## AI suggested — not a decision

Paste the chat-assistant reply that followed docs/ci/ai-pr-review-prompts.md. Keep its headings.

### Review limits

- role: advisor only
- can_approve: no
- can_merge: no
- can_declare_preishare_safe: no

### Findings

FILL IN one block per finding, or write: The assistant reported no findings.

- severity: low, medium, or high
- evidence: a file path or snippet from this pull request, not EXAMPLE_ONLY
- category: sign-in, money, privacy, product intent, or other
- question_for_human: the assistant's question

### Not found

FILL IN any not-found blocks the assistant returned.

## Human disposition of AI notes

The human, not the assistant, writes this section.

- Finding 1: accepted, rejected, or not applicable — human reason: FILL IN
- If there were no findings: I still walked the checklist myself. Reason: FILL IN

Do not copy EXAMPLE_ONLY lines from the prompt pack as findings about this pull request.

## Human outcomes

Marked by: FILL IN the human reviewer's name. Exactly one outcome per section: pass, fail, or needs-info.

### Sign-in

- Outcome: FILL IN pass, fail, or needs-info
- What I opened: FILL IN files or screens (for example src/routes/saved.tsx)
- Whose data a signed-in investor should see: only their own shortlist

### Money

- Outcome: FILL IN pass, fail, or needs-info
- What I opened: FILL IN
- Money words found: FILL IN none, or describe the amount and who can see it

### Privacy

- Outcome: FILL IN pass, fail, or needs-info
- Human statement: another investor must not see this shortlist
- What I opened: FILL IN at least one of the saved_properties migration, the /saved route, or the save and remove controls
- Who may see a row: the signed-in investor who owns it, not a different investor
- Second human who checked this, if outcome is pass: FILL IN a different person from the author
- AI "looks fine" used as evidence: no

### Product intent

- Outcome: FILL IN pass, fail, or needs-info
- This change is still the private Saved Properties shortlist, not a new product: FILL IN yes or no, with the sentence you compared against the feature brief

## Scope (human)

- Recreated the properties table: no (or fail and name the file)
- Added a second CI workflow: no (or fail and name the file)
- Created a new hosting project: no (or fail and name the file)
- Replaced an existing route or wrote a second pr-ci workflow: FILL IN no, or describe the problem

## Gate result

- Any section fail or needs-info: FILL IN yes or no
- Ready for the later merge step: FILL IN yes only if pr-ci is green, every section is pass, and a second human checked privacy
- Merge clicked in this step: no