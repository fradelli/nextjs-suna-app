---
title: Suna Web Task Finalization Workflow
doc-type: delivery-workflow
role: source-of-truth
priority: high
canonical: docs/ai/task-finalization-workflow.md
related:
  - docs/ai/ci-cd/security-audit-remediation.md
  - fradelli/playbook:standards/general/pull-requests.md
  - .github/pull_request_template.md
scope: git, github, commits, pull-requests, validation, frontend
read-when:
  - finishing a task
  - preparing commits for a completed frontend task
  - opening or updating a pull request
  - writing a PR title, PR description, commit message, or delivery summary
do-not-read-when:
  - planning tasks before implementation
---

# Suna Web Task Finalization Workflow

How to validate, commit, and propose a finished task in this repository. The
[playbook pull request standard](https://github.com/fradelli/playbook/blob/main/standards/general/pull-requests.md)
defines titles, branches, commits, bodies, and merge methods; this document adds
only what is specific to the frontend.

## Before committing

1. Read the task ID and scope in the playbook.
2. Confirm the branch is `claude/<task ID>-<description>` or
   `codex/<task ID>-<description>`.
3. Inspect `git status --short` and the diff of each changed file.
4. Leave changes that do not belong to the task unstaged.
5. Run the validation of the change type.

## Validation

| Change | Commands |
| --- | --- |
| Documentation only | `git diff --check` |
| Application, configuration, or setup | `npm run lint`, `npm run typecheck`, `npm run test:ci`, `npm run build`, and `npm audit --audit-level=moderate` |
| API client | The row above, and `npm run api:check` |

When an unrelated task reveals an audit failure that already exists on
`developer`, keep that task's diff unchanged. Follow
`docs/ai/ci-cd/security-audit-remediation.md` in its own task and pull request.
Never remove the audit job or lower its threshold.

## Pull request

- Use the title `[SU-E00-T00] type(scope): summary` and
  `.github/pull_request_template.md`, with its headings in the same order.
- Write the same task ID in the `Task` line of `Notes`. Governance rejects a
  different one.
- Target `developer`. Only promotions target `staging` and `master`.
- Check only validation items that ran and passed.
- Do not use `gh pr create --fill`; it does not produce a valid title.

## Status

Change the task status only in the playbook, following its
[integration standard](https://github.com/fradelli/playbook/blob/main/standards/general/playbook-integration.md#status-changes-from-another-repository).
