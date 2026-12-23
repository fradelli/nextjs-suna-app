# Agent instructions

Claude Code and Codex are supported. Read [CLAUDE.md](CLAUDE.md) for the repository rules, starting with its [Playbook section](CLAUDE.md#playbook), which locates the roadmap and the shared standards.

In Codex, delegate a task delivery directly to the native `fradelli` agent in [its repository definition](.codex/agents/fradelli.toml). In Claude Code, invoke the native `fradelli` agent. [Delivery pipeline](CLAUDE.md#delivery-pipeline) lists what to send.

Repository skills for Codex live in `.agents/skills/`.
