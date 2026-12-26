# Suna Web

Frontend web application for Suna, built as a separate sibling repository to
the Nest API.

## Stack

- Next.js App Router
- React
- TypeScript
- Tailwind CSS
- `@fradelli/ui@0.10.0`
- Lucide icons
- pnpm

## Business Rules

The approved rules live in the
[Suna business rules index](https://github.com/fradelli/playbook/blob/main/projects/suna/business-rules/README.md)
in the playbook.

- The API enforces the rules. The frontend reads available actions from the API
  contract and handles API refusals, so this link follows `main` without a
  pinned revision.
- Rule IDs look like `SU-BR-001`. Cite them in the tests and pull requests that
  enforce or change a rule.

## UI Foundation

The interface consumes the Fradelli Design System through the public exports of
`@fradelli/ui@0.10.0`, with IBM Plex Sans and Figtree, a dark theme, and the same foundation as the
portfolio. Import primitives from `@fradelli/ui/<component>`; keep product
compositions in `src/components/shared` and screens/forms in `src/features`.

The package comes from public npm and needs no token, locally, in CI, or in Vercel
builds. `.npmrc` maps the `@fradelli` scope to `https://registry.npmjs.org/`, which
also overrides a user-level mapping to another registry.

Use `docs/frontend/sandicts-mvp-visual-system.md` for materials, typography,
states, ownership, and validation. Do not generate local copies of package
primitives.

## Runtime

Use pnpm 11 as the package manager, with Node.js 24 LTS. Corepack provides the
version that `package.json` pins: run `corepack enable` once.

```bash
node -v
pnpm -v
```

The expected local baseline is:

- Node.js `24.20.0` or higher within 24.x
- pnpm `11.25.0`

## Suna Development Workstation

This repository is one part of the Fradelli multi-repository development
workspace. Codex, GitHub, backend, frontend, local environments, and
optional Vercel operator access are documented once in the shared guide:

```text
../../pb/playbook/docs/engineering/development-workstation-onboarding.md
```

The canonical GitHub location is:

```text
https://github.com/fradelli/playbook/blob/main/docs/engineering/development-workstation-onboarding.md
```

Vercel is not required for frontend development or for CD to run after a merge.
This README owns only the frontend-specific setup below.

## Local Frontend Setup

Start the application after installing dependencies and creating `.env.local`:

```bash
pnpm dev
```

The web app runs on:

```text
http://localhost:3001
```

The local API is expected at:

```text
http://localhost:3000
```

Configure the API URL with:

```env
NEXT_PUBLIC_APP_ENV=local
NEXT_PUBLIC_API_BASE_URL=http://localhost:3000
NEXT_PUBLIC_AUTH_ENABLED=true
NEXT_PUBLIC_GOOGLE_CLIENT_ID=
NEXT_PUBLIC_GOOGLE_ONE_TAP_ENABLED=false
```

Configure the absolute web origin used by canonical URLs, social metadata,
`robots.txt`, and `sitemap.xml` with:

```env
WEB_ORIGIN=http://localhost:3001
SEO_INDEXING_ENABLED=false
```

Indexing is disabled by default. Enable it only for the public production
deployment, together with a non-local HTTPS `WEB_ORIGIN`. Preview, test, and
local environments should keep `SEO_INDEXING_ENABLED=false`.

`NEXT_PUBLIC_APP_ENV` accepts `local`, `pr-preview`, `preview`, or
`production`. Browser authentication is intentionally disabled in
`pr-preview`; complete magic-link, Google, refresh-cookie, and logout validation
runs against local or the stable preview environment.

## Scripts

```bash
pnpm dev
pnpm lint
pnpm lint:fix
pnpm typecheck
pnpm format
pnpm format:check
pnpm quality
pnpm test
pnpm test:ci
pnpm test:watch
pnpm test:e2e
pnpm test:e2e:ui
pnpm build
pnpm api:generate
pnpm api:check
pnpm start
```

## Code Quality

TypeScript runs in strict mode. ESLint owns correctness rules, while Prettier
owns code formatting. Run the complete local quality gate with:

```bash
pnpm quality
```

Use `pnpm lint:fix` for safe ESLint fixes and `pnpm format` for mechanical
formatting. Generated Orval output is excluded from linting and formatting
because `pnpm api:generate` owns those files.

### Pre-commit Hook

Run `pnpm install --frozen-lockfile` in each Git worktree to activate the hook.
On every commit it runs:

1. ESLint with `--fix` and zero warnings, then Prettier, on the staged files
   that `.lintstagedrc.json` selects.
2. `pnpm typecheck` on the whole working tree, so an unstaged type error also
   rejects the commit.

Without installed dependencies the hook does not run, and CI remains the
required gate. The [Git rules](CLAUDE.md#git-and-validation) apply when the hook
rejects a commit.

Use the `@/*` alias for stable imports from `src/*` when crossing folders. Keep
sibling implementation and type imports relative.

## Testing

Install the local Chromium binary once before the first E2E run:

```bash
pnpm exec playwright install chromium
```

If Windows Application Control blocks Playwright-managed executables, use the
installed Chrome channel without hardcoding a machine path:

```powershell
$env:PLAYWRIGHT_BROWSER_CHANNEL = "chrome"
pnpm test:e2e
```

Use Vitest for fast unit, contract, component, and hook behavior:

```bash
pnpm test
pnpm test:watch
```

Use Playwright for user-visible flows across real routes:

```bash
pnpm test:e2e
pnpm test:e2e:ui
```

Run the deterministic auth happy path by itself with:

```bash
pnpm test:e2e e2e/auth-happy-path.spec.ts
```

The auth E2E fixture in `e2e/fixtures/auth.fixture.ts` replaces Google Identity
Services and the browser auth API contract inside Playwright. It uses only
clearly fake credentials, account data, access tokens, and session IDs. The
test never requires a real Google account, OAuth client secret, refresh cookie,
API process, or committed environment file. Keep real credentials and captured
production tokens out of E2E fixtures and artifacts.

For a CI-like run, install the managed browser and enable Playwright's CI
retries and single-worker behavior before running the same spec:

```bash
pnpm exec playwright install --with-deps chromium
CI=1 pnpm test:e2e e2e/auth-happy-path.spec.ts
```

On Windows, if Application Control blocks the managed browser, use the
installed Chrome fallback shown above. The fake public client ID configured by
`playwright.config.ts` is only a local web-server placeholder that lets the
intercepted provider UI initialize; it is not a credential or a deployable
OAuth client ID.

`pnpm test:e2e` starts or reuses the Next.js app at
`http://localhost:3001` and runs the local Chromium project. Unit, component,
and hook files stay beside their source as `*.test.ts` or `*.test.tsx`. E2E
specs live in `e2e` as `*.spec.ts`. Keep one-off setup inside its spec and add
shared builders, fixtures, or render helpers to `test/support` only after more
than one spec needs them.

Prefer accessible roles, names, labels, and observable behavior over CSS
selectors, implementation details, or snapshots. Async Server Component flows
belong in E2E coverage rather than jsdom component tests.

Set `PLAYWRIGHT_BASE_URL` to run the same suite against an existing stable
preview or production deployment without starting the local Next.js server.

## API Client

API types and TanStack Query hooks are generated from the Nest API OpenAPI
contract with Orval.

The default schema sources are tried in order:

```text
../nodejs-sandicts-api/openapi/suna-api.json
https://raw.githubusercontent.com/fradelli/nestjs-suna-api/developer/openapi/suna-api.json
```

Generate the client with:

```bash
pnpm api:generate
```

Use `OPENAPI_SCHEMA_URL` to override the schema source:

```bash
OPENAPI_SCHEMA_URL=http://localhost:3000/docs-json pnpm api:generate
```

Verify that committed generated output is current with:

```bash
pnpm api:check
```

Generated files live under:

```text
src/lib/api/generated/sandicts-api
```

Do not edit generated files manually. Application code should use semantic
feature hooks or adapters instead of importing generated operations directly
from screens.

## CI

Pull requests targeting `develop` or `main` run the GitHub Actions `CI PR`
workflow. The same workflow is reusable by the deployment workflows so the exact
post-merge SHA is validated before deployment without copying test commands into
CD.

The workflow uses Node.js from `.nvmrc` and pnpm from `package.json`, and
validates:

- branch name and pull request target branch
- lint
- TypeScript typecheck
- Prettier formatting
- Vitest unit, contract, component, and hook tests
- generated API contract drift
- production build
- dependency audit for moderate or higher vulnerabilities

```bash
pnpm install --frozen-lockfile
pnpm lint
pnpm typecheck
pnpm format:check
pnpm test:ci
pnpm api:check
pnpm build
pnpm audit --audit-level=moderate
```

Task branches start with the agent that creates them and carry the playbook
task ID:

```text
(claude|codex)/SU-E00-T00-short-description
```

Pull request titles use `[SU-E00-T00] type(scope): summary`, and the `Task` line
of the body repeats the ID.

Pull requests use:

```text
.github/pull_request_template.md
```

Environment promotions use
`.github/PULL_REQUEST_TEMPLATE/release-promotion.md`; dependency-security
remediations use
`.github/PULL_REQUEST_TEMPLATE/vulnerability-remediation.md`. Governance
enforces `develop -> main`, the exact promotion title, the source commit,
rollback evidence, and Preview evidence before Production.

## Deployment

Vercel is the selected MVP frontend provider.

- pushes to task branches do not create deployments
- a successful reusable CI run for a `develop` push creates a Vercel Preview
  deployment and assigns `preview.sandicts.com.br`
- a successful reusable CI run for a `main` push creates a Vercel Production
  deployment for `sandicts.com.br`
- GitHub Actions is the only CI/CD orchestrator; the Vercel Git integration and
  automatic Git deployments remain disabled
- CD uses Vercel CLI `58.4.4`, `vercel pull`, `vercel build`, and prebuilt
  deployments

The deployment workflows are:

```text
.github/workflows/cd-vercel-preview.yml
.github/workflows/cd-vercel-production.yml
```

Normal releases, security corrections, and recovery changes enter through
`develop`. A merge to `develop` deploys Preview; Production is promoted only
after that exact release is validated and merged from `develop` to `main`. A
hotfix branch may target `main` when `develop` holds changes that are not ready
to release.

Create GitHub Environments named `preview` and `production`. Store
`VERCEL_TOKEN` as an environment secret, and configure `VERCEL_ORG_ID` and
`VERCEL_PROJECT_ID` as GitHub variables. Runtime and build variables remain in
the corresponding Vercel Preview and Production environments; do not commit
their deployed values or generated `.vercel` files.

The complete URL, CORS, cookie, variable, authentication, validation, and
rollback contract lives in:

```text
docs/frontend/sandicts-deployment-environments.md
```

The current application does not require `vercel.json`. Keep platform
configuration in Vercel project settings unless a reviewed requirement needs a
versioned provider-specific file.

## Documentation

Agents start with `CLAUDE.md` or `AGENTS.md`. The roadmap, the business rules,
and the shared standards live in
[`fradelli/playbook`](https://github.com/fradelli/playbook).

Frontend AI routing and task workflow docs live in:

```text
docs/ai
```

Frontend planning, architecture, page, and roadmap docs live in:

```text
docs/frontend
```

Start with `docs/README.md` when deciding which frontend document to read.

## Repository Decision

The frontend lives in `fradelli/nextjs-suna-app`, separate from
`fradelli/nestjs-suna-api`.

This keeps frontend CI, deployment, package management, and preview environments
independent. Shared product and business rules live in
`fradelli/playbook`; backend API contracts live in
`fradelli/nestjs-suna-api`.
