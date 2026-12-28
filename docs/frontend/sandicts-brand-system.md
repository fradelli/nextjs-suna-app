# Suna Brand System

The [Suna Solid brand guide](https://github.com/fradelli/playbook/blob/main/brands/suna/variants/suna-brand-kit-solid/README.md) defines the approved identity and supplies the source assets.

## Ownership

| Concern | Authoritative source |
| --- | --- |
| Active variant, display name, themes | `src/config/brand.ts` |
| Interface symbol and header hover artwork | `public/brand/suna-symbol.png` (Solid), `public/brand/suna-symbol-vivid.png` (Vivid) |
| Transparent framing | `src/lib/brand/brand-artwork.ts` |
| Runtime mark, name, lockups, link | `src/components/shared/brand/**` |
| Browser icons and social images | `src/app/icon.png`, `apple-icon.png`, `favicon.ico`, `opengraph-image.png`, and `twitter-image.png` |
| Runtime and prototype brand CSS | `scripts/sync-brand-system.mjs` |
| Visual reference | `/prototypes/brand` |

Run `pnpm brand:sync` after changing brand configuration. Copy logo assets directly from the approved exports.

## Components

- `BrandMark` renders the symbol. Pass `label` when it is the only accessible representation of the brand.
- `BrandName` renders the lowercase wordmark as text.
- `BrandLockup` composes horizontal or stacked lockups.
- `BrandLink` is the accessible home link used by product shells. It shows the Solid symbol and crossfades to Vivid while the pointer is over the symbol. With reduced motion enabled, the symbol switches without a transition.

When text already names the brand, keep the mark decorative. The components render the symbol without shadows or glow.

## Adding a seasonal variant

1. Add a new entry to `brandVariants` in `src/config/brand.ts`.
2. Reuse `suna-grains` unless the campaign has approved replacement artwork.
3. If geometry changes, register it once in
   `src/lib/brand/brand-artwork.ts`.
4. Define light and dark theme values.
5. Inspect the new variant at `/prototypes/brand`.
6. Run `pnpm visual-system:sync`.
7. Change `activeBrandVariantId` only after product approval.

Feature screens must not be edited to activate the variant.

`celebration-fixture` is a non-product test fixture. It proves propagation and
must not be selected as the active production identity.
