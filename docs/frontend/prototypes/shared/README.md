# Visual foundation of the prototypes

`sandicts-visual-tokens.css` is compiled from `@fradelli/ui/styles.css` of the
installed version. It includes package utilities, materials, and their
fallbacks. Do not edit the output: run `npm run visual-system:sync` and
`npm run visual-system:check`.

`prototype-theme.css` keeps vocabulary aliases only for static HTML; its values
reference public tokens. It is not imported by the Next runtime. The brand is
generated from `src/config/brand.ts` with the `--sandicts-brand-*` prefix and
cannot override the DS primary/focus/navigation. IBM Plex Sans and Figtree belong to the interface;
Roboto is exclusive to the wordmark. Google fonts have an offline system fallback.

Inline sprites are generated from the Lucide manifest, preserving opening from
a file. Do not edit `visual-system:icons` blocks manually. Layout and scenarios
remain local in app-shells, global-states, auth-sign-in, and auth-magic-link.
