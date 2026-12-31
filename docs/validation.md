# Validation

Everything below is produced by scripts in `scripts/` and can be re-run locally. Results in this file were recorded on 2026-12-30 with Node 24.24.0, pnpm 12.29.0, Chromium 143 (Playwright 1.57.0) and axe-core 4.14.1.

## Token integrity: `pnpm test`

`scripts/test-tokens.mjs` checks every token file against DTCG 2025.10 rules: valid names (no `.`, `{`, `}`), no token that is also a group, a resolvable `$type` for every token, every alias resolving, and every exported token present in `dist/tokens.css`. Result: 343 tokens and 110 references, 0 errors.

## Contrast: `pnpm test`

`scripts/test-contrast.mjs` computes WCAG 2.2 contrast for 146 semantic pairings (text on surfaces, text on fills, control boundaries, focus rings, status text and icons, chart series) in both themes. Result: 0 failures. Pairings that needed palette tuning during development: subtle text on sunken surfaces (ink 500 darkened), disabled text (ink 400 darkened), dark-theme strong borders (moved to ink 400) and dark-theme danger fills (moved to red 400 for 4.5:1 with midnight text).

## Accessibility audit: `pnpm test:a11y`

`scripts/test-a11y.mjs` runs axe-core with the `wcag2a`, `wcag2aa` and `wcag22aa` tag sets on all ten showcase pages in both themes at 1440, 820 and 390px, with the Image Tools flow completed before scanning. It also opens the delete dialog by keyboard and verifies that focus moves into the dialog and returns to the trigger.

Result: 60 combinations audited, 0 violations; keyboard focus behavior verified. The machine-readable report is `docs/validation/a11y-report.json`.

Issues found and fixed during the audit: icon-only buttons without names (segmented controls, loading buttons whose labels were hidden with `visibility`), `aria-label` on a generic container, `aria-valuenow` on a non-progressbar element, and scrollable regions (tables, code blocks) that were not keyboard focusable.

## Visual review

Pages were inspected as screenshots at desktop, tablet and phone widths in both themes. Fixes that came out of the review: the generated CSS header closed its comment early because a glob contained `*/` (which hid the entire light theme), the documentation navigation sat inside the header grid cell, file rows overflowed on phones, the shell rail rule was overridden by a later rule, and semantic role swatches were unreadable for dark roles.

## Not covered

- Screen-reader testing with VoiceOver or NVDA was not performed; announcements were verified structurally (roles, labels, live regions) and with axe-core.
- Browser coverage was Chromium only. Firefox and WebKit should be added to the audit before the production component library ships.
- Automated contrast covers token pairings, not every rendered composite (for example text over an image); those must be reviewed by hand.
