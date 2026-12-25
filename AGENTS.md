# Agent instructions

Claude Code and Codex are supported. Read [CLAUDE.md](CLAUDE.md) for the repository rules, starting with its [Playbook section](CLAUDE.md#playbook), which locates the roadmap and the shared standards.

In Codex, delegate a task delivery directly to the native `fradelli` agent in [its repository definition](.codex/agents/fradelli.toml). In Claude Code, invoke the native `fradelli` agent. [Delivery pipeline](CLAUDE.md#delivery-pipeline) lists what to send.

Repository skills for Codex live in `.agents/skills/`.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
