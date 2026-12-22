<!--
PR title format required by CI Governance:
[SU-E00-T00] type(scope): short summary

Example:
[SU-E00-T00] refactor(app-shell): Split PublicShell styles

PR description required by CI Governance:
- Keep the template headings and order unchanged.
- Replace raw placeholders before opening or updating the PR.
- Set Task to the same task ID used in the PR title.

Standard: https://github.com/fradelli/playbook/blob/main/standards/general/pull-requests.md

Specialized templates:
- Environment promotion: .github/PULL_REQUEST_TEMPLATE/release-promotion.md
- Dependency vulnerability: .github/PULL_REQUEST_TEMPLATE/vulnerability-remediation.md
-->

## Summary

Describe clearly what this pull request changes and the intended scope.

## Problem

Explain the issue, need, or workflow gap this pull request addresses.

## Root cause

Explain the cause identified in code, flow, documentation, or configuration.
For docs-only or setup work, describe why the repository needed this change.

## Changes

- item 1
- item 2
- item 3

## Files added or updated

- `path/to/file`
- `path/to/file`

## Impact

### Fixed

- item
- item

### Not changed

- item
- item

## Validation

- [ ] branch governance (CI: Governance)
- [ ] lint (CI: Quality)
- [ ] typecheck (CI: Quality)
- [ ] tests (CI: Test)
- [ ] contract (CI: Contract)
- [ ] build (CI: Build)
- [ ] dependency audit (CI: Dependency audit)
- [ ] manual validation completed

## Notes

- Task: `SU-E00-T00`
- Related tasks: none
- Branch cleanup: delete branch after merge enabled
- Known gaps or skipped validation: none
