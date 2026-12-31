# Zoldoria Design

The design system for the Zoldoria ecosystem: brand foundations, design tokens, component specifications, UX patterns, and a runnable visual showcase. Zoldoria is a family of focused products (starting with **Zoldoria Image Tools**) that share one visual language without being forced into one interface.

**Design direction: a moonlit toolset.** The emblem (a tree with a glowing door under the moon, ringed in brass) gives the system its palette (canopy teal, lantern gold, foliage green, mist and midnight neutrals), its signature (the lantern: the one glow that marks the place to act), and its temperament (calm, precise, slightly imaginative).

| Layer | Where | What it is |
| --- | --- | --- |
| Specifications | `DESIGN.md`, `foundations/`, `components/`, `patterns/`, `brand/` | The source of truth in prose and tables: principles, roles, anatomy, states, accessibility |
| Source tokens | `tokens/` | DTCG 2025.10 JSON: primitives, theme-independent semantics, light and dark themes |
| Generated assets | `dist/` (not committed) | CSS custom properties, Tailwind v4 and shadcn/ui mappings, resolved JSON. Built by `scripts/build-tokens.mjs`; never edited |
| Demonstration code | `showcase/`, `scripts/` | A static, framework-free showcase that implements every component from tokens, plus build, test and audit scripts |
| Validation | `docs/validation/` | Contrast and accessibility results produced by the test scripts |

## Quick start

```bash
pnpm install          # tokens tooling, Playwright, axe-core, and the OFL fonts
pnpm build            # tokens/*.json → dist/ and showcase/assets/
pnpm serve            # http://127.0.0.1:4173/
```

Requirements: Node 22 or newer and pnpm. The showcase is static HTML, CSS and JavaScript; there is no framework and no bundler.

## Checks

```bash
pnpm test             # token sources are valid DTCG; every color pairing meets WCAG 2.2 contrast
pnpm test:a11y        # axe-core on every showcase page, both themes, three viewports
pnpm shots            # screenshots of the showcase into .shots/ (review aid)
```

## Using the system from another repository

`zoldoria-platform` consumes the generated assets and implements the components in React with Tailwind v4 and shadcn/ui. The shortest path:

1. Add this repository as a workspace or dependency and import `dist/tokens.css` and `dist/tailwind.css` after `@import 'tailwindcss'`.
2. Set `data-theme="light"` or `"dark"` on `<html>` before first paint.
3. Build components against semantic tokens only (`--zld-color-text-default`, `--zld-space-16`, …). Never use a raw color scale step in product UI.

See [docs/consumption.md](docs/consumption.md) for the full guide, including the shadcn/ui variable mapping and a themed Next.js setup.

## Repository layout

```
brand/        Brand foundation: personality, story, mark usage, clear space, product customization
components/   Component specifications grouped by family
DESIGN.md     Design principles and implementation guidance (start here)
docs/         Research, consumption guide, validation notes, decision records
dist/         Generated tokens, created by pnpm build (do not edit)
foundations/  Color, typography, spacing and layout, elevation and motion, accessibility
patterns/     Application shell, forms, feedback, batch workflow, theming
scripts/      Token build, asset copy, static server, tests, screenshots
showcase/     Runnable visual showcase (static site)
templates/    Tailwind v4 / shadcn mapping template used by the build
tokens/       DTCG token sources: primitives, shared semantics, light and dark themes
```

## Status

Version 0.1 establishes the direction, tokens, component specifications and the showcase. The production component library lives in `zoldoria-platform/packages/ui`; `zoldoria-hq` holds the product requirements this system is built against.

## License

MIT. Bundled fonts (Bricolage Grotesque, Hanken Grotesk, JetBrains Mono, Vazirmatn) are installed from npm under the SIL Open Font License 1.1 and are not committed.
