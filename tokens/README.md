# Design tokens

Token sources are [DTCG 2025.10](https://www.designtokens.org/TR/2025.10/) JSON (`$value`, `$type`, optional `$description`) and build with Style Dictionary 5 into `dist/`. Every token name is lowercase camelCase or kebab-free (`onRail`, `linkDefault`): the DTCG format forbids `.`, `{` and `}` in names, so what looks like a dotted path in documentation (`color.text.link.default`) is a nested group in JSON.

## Three tiers

| Tier | Files | Contents | Rule |
| --- | --- | --- | --- |
| Primitives | `tokens/primitives/*.json` | Raw scales: seven color ramps, typography, dimensions, motion | Reference them only from semantic tokens. Products may use the non-color scales (space, radius, size, font) directly |
| Semantic | `tokens/semantic/shared/semantic.json`, `tokens/semantic/{light,dark}/theme.json` | Roles: surface, text, border, action, accent, feedback, focus, media, chart, elevation, plus text roles, layout rhythm, control sizes, motion roles, depth | The only tier product UI consumes for color. Each theme maps the same role names to different values |
| Component | none yet | Component-scoped aliases such as `button.height.md` | Add a component tier only when a component needs a value that no semantic role provides |

## Naming

```
zld.color.bg.canvas            background of the page
zld.color.text.muted           secondary text
zld.color.action.primary.bg    primary action fill
zld.color.action.primary.text  text on the primary fill
zld.color.feedback.danger.text danger text and icons
zld.elevation.2                shadow for menus and popovers
zld.space.16                   16px (spacing is named by pixel size)
zld.control.height.md          default control height
zld.text.heading.1.font-size   heading 1 size
zld.motion.duration.fast       150ms
zld.depth.modal                z-index layer for dialogs
```

Patterns: `{category}.{role}[.{state}]` for colors, `{role}.{property}` for text, `{category}.{step}` for scales. States are `hover`, `active`, `disabled`, `focus`. Background and border roles are nouns (`canvas`, `surface`, `sunken`, `default`, `strong`, `subtle`); text roles are `default`, `muted`, `subtle`, `disabled`, `inverse`.

## Themes

Themes are files, not editor metadata: `semantic/light/theme.json` and `semantic/dark/theme.json` define the same role names. The build emits `dist/tokens.css` with light on `:root` and dark on `[data-theme="dark"]`, and `dist/tokens.json` with `{ primitives, shared, light, dark }` resolved values. A product-specific theme is a new directory under `tokens/semantic/` that re-maps roles; it never requires new components.

## Build and outputs

Generated files are not committed. Build them after installing and after any token change:

```bash
pnpm build          # scripts/build-tokens.mjs then scripts/copy-assets.mjs
```

| Output | Purpose |
| --- | --- |
| `dist/tokens.css` | Semantic roles plus the non-color scales as `--zld-*` custom properties, both themes |
| `dist/primitives.css` | Every primitive, including raw color ramps, for tooling and theme authoring |
| `dist/tokens.json` | Resolved nested values for JavaScript and TypeScript |
| `dist/tailwind.css` | Tailwind v4 `@theme inline` utilities (`bg-canvas`, `text-ink`, `shadow-overlay`) and shadcn/ui variable aliases |

The build namespaces references (`{color.ink.50}` becomes `{zld.color.ink.50}`) so source files stay root-relative and portable between tools.

## Changing a token

1. Edit the source JSON. Change a primitive only when every role that uses it should change; otherwise change the role mapping in the theme file.
2. Rebuild: `node scripts/build-tokens.mjs && node scripts/copy-assets.mjs`.
3. Run `node scripts/test-tokens.mjs` (DTCG validity, references, export coverage) and `node scripts/test-contrast.mjs` (WCAG contrast for every semantic pairing).
4. Update `foundations/color.md` or the relevant foundation page when a documented value changes.

## Validation rules enforced by scripts

- Names contain no `.`, `{` or `}`; a token never also acts as a group.
- Every token has a resolvable `$type` and every alias resolves.
- Every exported token appears in `dist/tokens.css`.
- Text pairings reach 4.5:1 and control boundaries, focus rings and meaningful graphics reach 3:1 in both themes (146 pairings).
