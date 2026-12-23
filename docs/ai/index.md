---
title: Sandicts Web AI Context Index
doc-type: ai-routing-index
role: routing-index
priority: high
canonical: docs/ai/index.md
scope: ai-routing, docs, skills, context-selection, frontend
read-when:
  - starting any Sandicts Web AI-assisted task
  - deciding which frontend or operating docs to read
  - auditing docs or skills for AI context usage
do-not-read-when:
  - a more specific frontend repository skill has already selected the exact docs needed
---

# Sandicts Web AI Context Index

Use this file as the routing entry point for AI-assisted work in the frontend
repository.

## Reading Rules

- Start here or with `.agents/skills/sandicts-frontend-project-context/SKILL.md`.
- Prefer focused docs before long page, screen, or roadmap specs.
- Treat `docs/frontend/discovery/` as historical input only.
- Keep shared product scope, entity glossary, business rules, and the roadmap
  in `fradelli/playbook`.
- Keep backend API contracts and backend architecture in
  `fradelli/nestjs-suna-api`.
- Use cross-repo references in `repository:path/to/file.md` format.

## Local Operating Docs

| Document | Role |
| --- | --- |
| `fradelli/playbook:docs/engineering/code-semantics.md` | Shared naming criteria and prototype/API vocabulary boundaries |
| `docs/ai/project-context.md` | Frontend repository setup, ownership, and boundaries |
| `docs/ai/ci-cd/security-audit-remediation.md` | Isolated frontend dependency-security remediation workflow |
| `docs/ai/task-finalization-workflow.md` | Commit, PR, and validation workflow |
| `fradelli/playbook:standards/general/pull-requests.md` | Shared PR title, body, validation, and no-blank-body standard |

## Local Codex Skills

| Skill | Role |
| --- | --- |
| `.agents/skills/sandicts-frontend-project-context/SKILL.md` | Routes Codex to frontend repository context |

## Frontend Product And Planning Docs

| Document | Role |
| --- | --- |
| `docs/frontend/sandicts-frontend-context.md` | Product feel, UX direction, and frontend positioning |
| `docs/frontend/sandicts-frontend-tech-decisions.md` | Frontend stack and architecture decisions |
| `docs/frontend/sandicts-deployment-environments.md` | Vercel environment tiers, preview policy, CORS, cookies, and deployed authentication |
| `docs/frontend/sandicts-expired-session-experience.md` | Expired-session classification, safe return route, draft, and forbidden behavior |
| `docs/frontend/sandicts-post-login-routing.md` | Provider-independent routing after authentication, context fallback, and Player profile completion |
| `docs/frontend/sandicts-google-one-tap-experience.md` | Google One Tap placement, suppression, fallback, browser, and privacy behavior |
| `docs/frontend/sandicts-local-ui-state.md` | State ownership, Zustand entry criteria, lifecycle, and review rules |
| `docs/frontend/sandicts-mobile-navigation.md` | Responsive navigation, context switching, route selection, and accessibility |
| `docs/frontend/sandicts-mvp-visual-system.md` | MVP token, component, state, icon, and accessibility direction |
| `docs/frontend/sandicts-frontend-planning.md` | Frontend start criteria and fullstack delivery model |
| `docs/frontend/sandicts-mvp-delivery-roadmap.md` | Frontend and fullstack MVP delivery roadmap |
| `docs/frontend/sandicts-page-functional-spec.md` | Page inventory, routes, permissions, and flow behavior |
| `docs/frontend/sandicts-mvp-screens-spec.md` | Detailed MVP screen and state notes |

## Shared And Backend References

Read shared docs from `fradelli/playbook` when a frontend task depends on
product scope, entity names, or the roadmap:

1. `fradelli/playbook:docs/product/sandicts-product-context.md`
2. `fradelli/playbook:docs/product/sandicts-mvp-scope.md`
3. `fradelli/playbook:projects/suna/README.md`

For business rules, follow [Business Rules](../../README.md#business-rules) in the
root README.

Read backend docs from `fradelli/nestjs-suna-api` only when API contracts,
backend architecture, validation, errors, or implementation behavior matter.

For API contract integration, also read:

1. `fradelli/playbook:docs/decisions/api-contract-governance.md`
2. `fradelli/nestjs-suna-api:docs/ai/api/semantic-api-contracts.md`
3. `docs/frontend/sandicts-frontend-tech-decisions.md`

## Common Reading Paths

For frontend setup or architecture work, read:

1. `docs/ai/project-context.md`
2. `docs/frontend/sandicts-frontend-tech-decisions.md`
3. `docs/frontend/sandicts-frontend-planning.md`

For deployment, environment, CORS, or cookie work, read:

1. `docs/frontend/sandicts-deployment-environments.md`
2. `docs/frontend/sandicts-frontend-tech-decisions.md`
3. `fradelli/playbook:docs/decisions/frontend-deployment-target.md`

For local UI state or Zustand work, read:

1. `docs/frontend/sandicts-frontend-tech-decisions.md`
2. `docs/frontend/sandicts-local-ui-state.md`

For app-shell navigation or context-switcher work, read:

1. `docs/frontend/sandicts-frontend-context.md`
2. `docs/frontend/sandicts-mobile-navigation.md`
3. `docs/frontend/sandicts-page-functional-spec.md` when route details matter

For authentication routing or session-lifecycle work, read:

1. `docs/frontend/sandicts-frontend-tech-decisions.md`
2. `docs/frontend/sandicts-expired-session-experience.md`
3. `docs/frontend/sandicts-post-login-routing.md`
4. `docs/frontend/sandicts-google-one-tap-experience.md` when Google One Tap is
   in scope
5. `docs/frontend/sandicts-page-functional-spec.md` when page details matter

For visual tokens, shared UI components, or common UI states, read:

1. `docs/frontend/sandicts-frontend-context.md`
2. `docs/frontend/sandicts-mvp-visual-system.md`
3. `docs/frontend/sandicts-frontend-tech-decisions.md` for ownership boundaries

For a roadmap task, read:

1. `fradelli/playbook:projects/suna/ACTIVE.md`, then the selected task
2. `docs/frontend/sandicts-mvp-delivery-roadmap.md` when sequencing matters
3. `docs/frontend/sandicts-page-functional-spec.md` only when page behavior matters

For finishing a task, read `docs/ai/task-finalization-workflow.md`.

For a dependency audit failure, read:

1. `fradelli/playbook:standards/general/dependency-security-remediation.md`
2. `docs/ai/ci-cd/security-audit-remediation.md`
3. `docs/ai/task-finalization-workflow.md`

For page, route, permission, or flow behavior, read:

1. `docs/frontend/sandicts-frontend-context.md`
2. `docs/frontend/sandicts-page-functional-spec.md`
3. `docs/frontend/sandicts-mvp-screens-spec.md` only when detailed screen state matters
