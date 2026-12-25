<!--
Required title:
[SU-E00-T00] chore(release): Promote develop to main

Replace every REPLACE_WITH_ value. Governance rejects unresolved placeholders.
-->

## Summary

Promotes the reviewed release from `develop` to `main`, which deploys
production.

## Problem

Production must receive one auditable, immutable commit range only
after the source branch passes the complete repository CI.

## Root cause

`develop` contains changes approved for production, and `main` does not contain
that release yet.

## Changes

- Release type: `REPLACE_WITH_standard_security_or_rollback`
- Promotion path: `develop -> main`
- Source commit: `REPLACE_WITH_FULL_GIT_SHA`
- Target environment: `production`
- Included tasks: `REPLACE_WITH_TASK_IDS`

## Files added or updated

- Compare range: `REPLACE_WITH_COMPARE_URL_OR_GIT_RANGE`
- Application files are unchanged by this promotion PR; it promotes the exact
  source-branch state.

## Impact

### Fixed

- Delivers the approved source commit to production.
- Preserves the `develop -> main` promotion order.

### Not changed

- No direct commit is made to the target branch.
- No deployment occurs before this PR is merged and post-merge CI succeeds.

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
- Related tasks: `REPLACE_WITH_RELATED_TASK_IDS_OR_NONE`
- Tracking exception: none
- Rollback: `REPLACE_WITH_LAST_HEALTHY_DEPLOYMENT_OR_REVERT_PLAN`
- Preview deployment: `REPLACE_WITH_URL`
- Preview validation: `REPLACE_WITH_EVIDENCE`
- Merge method: merge commit; never squash a protected-branch promotion
- Branch cleanup: protected promotion branches are retained
- After the merge: bring `main` back into `develop`, as `docs/frontend/sandicts-deployment-environments.md` describes
- Known gaps or skipped validation: `REPLACE_WITH_GAPS_OR_NONE`
