---
title: Sandicts MVP Visual System
doc-type: frontend-visual-system
role: source-of-truth
canonical: docs/frontend/sandicts-mvp-visual-system.md
scope: frontend, tokens, components, accessibility
---

# Suna visual system

## Source of truth

The interface uses `@fradelli/ui@0.10.0`, with the same foundation as the
portfolio: dark theme, IBM Plex Sans and Figtree, light neutral primary and focus ring, semantic
colors, and glass/solid surfaces. The adoption was authorized on 2026-10-19, and
the update to 0.10.0 on 2026-12-24. The code and this document describe the
current contract.

- Suna follows the design pattern of Kaizen in everything. Before writing
  interface code, read the
  [Kaizen style guide](https://github.com/fradelli/nextjs-kaizen-app/blob/developer/docs/product/telas/guia-de-estilo.md):
  titles, spacing, action tones, states, and "Component patterns". When a rule
  here differs from that guide, the guide wins.
- Import components through public subpaths (`@fradelli/ui/button`, `/card`,
  `/field`, `/input`, `/sheet`, `/popover`, `/alert-dialog`, `/radio-group`).
  The package root entrypoint is intentionally empty.
- Import `@fradelli/ui/styles.css` once in globals; keep the package `@source`
  so that Tailwind compiles its classes.
- Do not generate local primitives or duplicate tokens, glass formulas, shadows,
  focus, or type scales. The previous component generator was removed.
- Layouts, routes, content, integrations, i18n, artwork, and rules stay in the
  application. RHF/Zod and TanStack Query/Orval keep their responsibilities.

## Typography, materials, and geometry

`src/app/fonts.ts` loads IBM Plex Sans for the interface and Figtree for the
titles of cards, dialogs, and empty states, as Kaizen does. Public roles:
`fd-text-display`, `fd-text-section`, `fd-text-card`, `fd-text-body`,
`fd-text-interface`, and `fd-text-label`. Roboto is exclusive to the Suna wordmark.

Use glass `Card` by default; use `surface="solid"` for dense panels or inner
cards. Card defines padding at the root (24px default, 16px sm), slots without
additional side padding, and identical geometry across materials. Do not
compensate with `p-0`, negative margins, or additional padding in the slots.

Chrome may use `fd-surface-glass-elevated`; geometry and positioning belong to
the local layout. Do not nest blur in list rows. Legal text uses a solid
surface. The fallback without blur/color-mix, forced colors, and reduced
transparency belong to the package; `data-fd-transparency="reduce"` on html
disables glass.

Colors and spacing come from `--fd-*`. Use `bg-surface`, `bg-surface-elevated`,
`text-muted-foreground`, and `text-status-success`/other semantic colors. Do not
confuse `--fd-color-primary` with the brand color. Local artwork uses the
temporary technical aliases `--sandicts-brand-*` and
does not change the package primary, focus, or navigation.

## Components and behavior

- `Button`/`PendingButton`: actions and pending state with an accessible label;
  prevent duplicate submission. Links use `asChild` with a single Next Link.
- `Field`/`Input`: persistent labels, RHF refs, and explicitly associated ids and
  descriptions/errors. Copy and validation belong to the consumer.
- `Alert`/`StatusBadge`: color plus text; explicit announcement only when
  necessary. Never infer a domain state from color. The `Alert`
  places the title and description in the same column, and the authentication
  E2E protects the vertical separation of the beta notice at 320, 390, 768, and
  1440 px.
- `NavigationItem`: public style/focus/active state. The current item is yellow,
  from the navigation tone of the package, not from the primary color. The URL,
  the destinations, and the bottom bar on phones stay in the app.
- `Sheet` and `Dialog`: native dialog, title/description, safe focus,
  Escape, and focus return; verify in a real browser.
- `Popover`: account menu and sport search. Keep logic and labels local.
- `RadioGroup`: shared keyboard/selection, local option content and
  rules. Do not convert fixture IDs into real API codes.
- `AppShellFrame`, `PageLayout`, `PageHeader`, `SectionHeader`, `LinkCard`, `Marker`,
  `ConfirmDialog`, `LoadError`, `RouteError`, `RouteLoading`, `PageState`, `AreaPlaceholder`, and `ControlTooltip` are local
  compositions with the structure and sizes of Kaizen. Every page is one column of at most 768px with 24px between its
  blocks. `PageState` is built on the package `Empty`. The background is uniformly dark, without stars or decoration copied from the portfolio.
- A page has no label above its title. A card that opens a page is a `LinkCard`:
  the whole card is the link. Something that failed to load is a `LoadError`,
  or a `RouteError` when it is the whole page.
- The action that submits a form uses `tone="start"`, and the one that discards
  something uses `tone="danger"`.
- The Google button remains controlled by the SDK. Do not recreate its rendering.

The combobox search remains local. Do not add tables, toasts, or new flows where only
placeholders exist. Interactive components cannot contain nested links/buttons.

## Motion and accessibility

The background uses the package's public dark color, without stars, parallax, or
meteors, following explicit user guidance. `suna-static-motion` on `<html>` stops
every transition and animation, as in Kaizen, except dialogs.

Validate composite contrast, keyboard, zoom/reflow, long text, mobile/tablet/
desktop, safe area, and all existing states. The package controls the focus of
the controls: do not add a second ring on the wrapper. Local native elements use
the public focus fallback. The only active language is pt-BR.

## Common State Matrix

| State                    | Default treatment                                                     |
| ------------------------ | --------------------------------------------------------------------- |
| Initial page loading     | Skeleton shaped like the expected content; preserve layout            |
| Action loading           | Spinner or progress inside the initiating control; prevent duplicates |
| Empty                    | Shared empty-state composition with a relevant next action            |
| Success                  | Persistent updated UI plus optional inline success confirmation       |
| Field validation         | Message beside the field and invalid control treatment                |
| Business-rule error      | Message near the blocked action with a safe next step                 |
| Service or network error | Alert or error boundary with retry when retry is safe                 |
| Forbidden                | Simple explanation and safe route back to the correct context         |
| Not found                | Neutral state that does not disclose private resource existence       |
| Disabled                 | Lower emphasis while retaining readable label and state               |

Loading, error, and empty states must occupy the same structural region as the
content they replace. Avoid full-screen blocking spinners for local reads or
mutations.

## Icon Direction

Use `lucide-react` as the interface icon set, as Kaizen does.

Rules:

- use named imports
- use `14px` icons in navigation and header controls
- keep the icon size that each package component sets
- import each icon by its canonical name and use the `LucideIcon` / `LucideProps` types
- keep the default stroke; the selected state comes from the navigation tone of the
  package
- mark decorative icons with `aria-hidden="true"`
- give icon-only controls an accessible name
- pair status icons with text
- do not use a Lucide icon as the Suna logo
- do not mix a second general-purpose icon set into MVP product UI

## Accessibility Baseline

- Meet WCAG AA contrast for text, controls, and meaningful state indicators.
- Validate text pairs at `4.5:1` and UI/focus boundaries at `3:1` whenever the
  shared package version change.
- Keep keyboard focus visible through the package focus indicator.
- Do not remove outlines without an equivalent visible focus treatment.
- Use semantic HTML before adding ARIA.
- Keep labels and error relationships programmatically discoverable.
- Do not communicate status, selection, or validation with color alone.
- Respect reduced-motion preferences.
- Keep touch targets practical on mobile.
- Ensure dialogs, menus, and popovers can be completed with a keyboard.
- Keep muted text readable; muted does not mean low contrast.

## Generation and validation

`npm run visual-system:sync` regenerates the artwork, sprites, and CSS of the
prototypes from the installed package. `prototype-theme.css` keeps only
vocabulary aliases for the static HTML; it is not part of the Next runtime. Do
not edit generated CSS.

Run `npm run quality`, `npm test`, `npm run build`, and `npm run test:e2e`.
Update the evidence and record environment limitations; Chromium does not prove
Safari/iOS or Firefox. Do not update snapshots without reviewing the visual change.
