# Suna frontend rules

Rules for working in `fradelli/nextjs-suna-app`, the Next.js frontend of Suna. Shared rules live in the playbook; this file holds what is specific to this repository.

## Playbook

The roadmap and the shared standards live in [`fradelli/playbook`](https://github.com/fradelli/playbook), cloned locally at `../../pb/playbook`. Tasks of this repository use the `SU-` prefix.

- Before implementing, read the playbook [`CLAUDE.md`](https://github.com/fradelli/playbook/blob/main/CLAUDE.md), then [`projects/suna/ACTIVE.md`](https://github.com/fradelli/playbook/blob/main/projects/suna/ACTIVE.md), then only the selected task and its Inputs.
- Follow the standards the task cites, and always the [writing](https://github.com/fradelli/playbook/blob/main/standards/general/writing.md) and [pull request](https://github.com/fradelli/playbook/blob/main/standards/general/pull-requests.md) standards.
- Change roadmap tasks, status, and `ACTIVE.md` only in the playbook, following its [integration standard](https://github.com/fradelli/playbook/blob/main/standards/general/playbook-integration.md).
- Put a new rule where the integration standard's placement table says.

## Context route

- The playbook path is relative to the main checkout. In a linked worktree, find the main checkout with `git worktree list` first.
- Choose documents through [`docs/ai/index.md`](docs/ai/index.md). Read only the ones the task needs.
- Read [`docs/ai/project-context.md`](docs/ai/project-context.md) for the stack, commands, and boundaries.

## Delivery pipeline

Deliver a task through the native `fradelli` agent, which reads the shared stages from the playbook clone.

- In Claude Code, invoke the `fradelli` agent of [`.claude/agents/fradelli.md`](.claude/agents/fradelli.md) directly. In Codex, delegate to the agent of [`.codex/agents/fradelli.toml`](.codex/agents/fradelli.toml).
- Send the request, this checkout path, the stopping point, prior decisions, and authorization.
- Give the session access to the playbook clone as the integration standard's [local setup](https://github.com/fradelli/playbook/blob/main/standards/general/playbook-integration.md#local-setup) describes.
- Keep the facts of [`docs/agents/repository-map.json`](docs/agents/repository-map.json) current. After changing the map or a definition, run `npm run skill:check -- <this checkout>` in the playbook clone.

## Git and validation

- Start from `develop`, which deploys the preview. `main` is production. Name the branch `claude/<task ID>-<description>` or `codex/<task ID>-<description>`.
- Follow [`docs/ai/task-finalization-workflow.md`](docs/ai/task-finalization-workflow.md) to validate, commit, and open the pull request.
- Install the [pre-commit hook](README.md#pre-commit-hook) in each worktree. Fix hook failures before committing. Never use `git commit --no-verify`.
- Never commit credentials, tokens, or local environment files. This repository is public.
- Never edit `src/lib/api/generated/` by hand; run `pnpm api:generate`.
