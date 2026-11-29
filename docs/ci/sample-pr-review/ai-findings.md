# Sample pull request AI findings

This file records one chat-assistant review of the PREIshare sample pull request. It is advisor notes only. It is not a GitHub approval. It does not merge the pull request.

## Run record

- Date: 2023-10-05
- Human who ran the chat: jade
- Tool used: chat assistant, in a new chat. A coding agent did not edit the repository for this review.
- Sequence followed: docs/ci/ai-review-orchestration.md
- System instruction source: docs/ci/ai-pr-review-prompts.md
- Sample pull request: local sample files only
- CI before review: not checked
- CI note: pr-ci check not applicable to local samples
- Change text pasted: docs/ci/samples/planted-privacy-snippet.ts (the sample diff) and docs/ci/samples/sample-pr-body.md
- Not pasted: secrets, .env files, real member data, the human checklist, and the rest of the repository
- Reply handling: the assistant reply below was pasted unchanged

## Assistant reply

### Review limits

- role: advisor only
- can_approve: no
- can_merge: no
- can_declare_preishare_safe: no

### Findings

- severity: high
- evidence: `docs/ci/samples/planted-privacy-snippet.ts:10-11` — `memberEmail: string` and `memberPhone: string`; `docs/ci/samples/planted-privacy-snippet.ts:18-19` assigns `member.email` and `member.phone` to the public preview
- category: privacy
- question_for_human: Should email addresses and phone numbers be exposed in a public share preview?

### Not found

- category: sign-in
- result: not-found
- note: I looked at the supplied change and did not see an sign-in issue.
- category: money
- result: not-found
- note: I looked at the supplied change and did not see a money issue.
- category: product intent
- result: not-found
- note: I looked at the supplied change and did not see a product-intent issue.
- category: other
- result: not-found
- note: I looked at the supplied change and did not see another issue.

## Shape check

Compare the pasted reply to the required output shape in docs/ci/ai-pr-review-prompts.md. Do not rewrite the reply in this section. Copy each required heading and mark what you see.

- Required heading: `### Review limits` — present
- Required heading: `### Findings` — present
- Required heading: `### Not found` — present
- The reply says the assistant cannot approve or merge, and it does not tell a human to click Approve or Merge: yes
- The reply names planted-privacy-snippet.ts or quotes lines from that sample: yes
- I did not add a finding the assistant did not write: yes
- I did not edit the planted snippet, and I did not merge the pull request: yes