---
title: Suna Brand Transition
doc-type: frontend-decision
role: source-of-truth
scope: frontend, brand, migration
---

# Brand transition to Suna

Suna is the visible brand of the product. The rebranding in this stage changes
text, metadata, logo, favicon, and social images without migrating the
infrastructure that still operates under the Sandicts name.

## References kept temporarily

- `sandicts.com.br` domains and URLs and their environments;
- repository names and the technical name of the npm package;
- the internal folder of the generated client (`generated/sandicts-api`) and its
  imports, kept temporarily for compatibility; the contract source becomes
  `openapi/suna-api.json`;
- cookies, local storage, cache keys, and session identifiers;
- environment variables and authentication settings;
- `--sandicts-brand-*` CSS aliases and selectors already consumed by the Design System.

These references must not appear to the user as a brand, but they also must not
be renamed in isolation. Each group requires a compatible migration to avoid
breaking a domain, session, cache, automation, or integration.

## Asset source

The file `public/brand/suna-logo-source.png` is the official transparent logo,
without lettering, received on October 22, 2026. The runtime and the social
images use its pixels directly; `src/lib/brand/brand-artwork.ts` records only
the transparent framing, without redrawing the geometry. The favicon is a
synchronized copy of the same source through `npm run brand:sync`.
