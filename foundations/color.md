# Color

Colors come from the emblem and reach the interface only through semantic roles. Scales live in `tokens/primitives/color.json`; role mappings live in `tokens/semantic/light/theme.json` and `tokens/semantic/dark/theme.json`.

## Scales

| Scale | Steps | From the emblem | Used for |
| --- | --- | --- | --- |
| `ink` | 0, 50–975 | the near-black field and the mist | Surfaces and text in both themes |
| `teal` | 50–950 | the night sky | Primary actions (day), links, brand text, selection, info data |
| `green` | 50–950 | the canopy | Success |
| `gold` | 50–900 | the door and the ring | Accent, signature, primary action (night) |
| `amber` | 50–900 | warmer than gold by design | Warning |
| `red` | 50–900 | earthy, not neon | Errors and destructive actions |
| `slate` | 50–900 | the castle | Information |

Steps follow a 50–950 ramp where 50–100 are tints for soft backgrounds, 300–400 are dark-theme text and fills, 500–700 are light-theme text and fills, 800–950 are deep surfaces.

## Roles

| Group | Roles | Notes |
| --- | --- | --- |
| `color.bg` | `canvas`, `surface`, `raised`, `sunken`, `overlay`, `rail`, `topbar`, `hover`, `active`, `selected`, `selection`, `scrim` | `rail` is teal 950 in both themes: the one surface that does not change between day and night |
| `color.text` | `default`, `muted`, `subtle`, `disabled`, `inverse`, `on.rail.default`, `on.rail.muted`, `on.accent`, `link.default`, `link.hover`, `brand` | `subtle` is the lowest contrast permitted for text (still AA). `disabled` is exempt from AA but kept at 3:1 |
| `color.border` | `subtle`, `default`, `strong`, `focus`, `on.rail` | `strong` meets 3:1 and is the only border for inputs and control outlines |
| `color.action` | `primary`, `secondary`, `quiet`, `danger`, `disabled`, each with `bg`, `hover`, `active`, `text`, `border` as applicable | `primary` is teal 700 by day and lantern gold 400 by night |
| `color.accent` | `bg`, `hover`, `text`, `soft`, `border` | The lantern. `text` is the only gold permitted as text |
| `color.feedback` | `success`, `warning`, `danger`, `info`, each with `text`, `bg`, `border` | Soft tinted backgrounds with dark (day) or light (night) text |
| `color.focus` | `ring`, `halo` | `ring` is the focus outline; `halo` is the glow color |
| `color.media` | `canvas.default`, `canvas.alt` | Checkerboard behind image previews |
| `color.chart` | `1`–`5` | teal, gold, green, slate, red in an order that stays distinguishable in both themes |

## Contrast rules (enforced by `scripts/test-contrast.mjs`)

- Text on its surface: at least 4.5:1. Large text (24px or 18.66px semibold and above): at least 3:1.
- Control boundaries, focus indicators and meaningful graphics: at least 3:1 against adjacent colors.
- Disabled text: at least 3:1 for legibility, although WCAG exempts it.
- 146 pairings are checked in both themes. A failing pairing fails the build.

Consequences worth knowing:

- Gold cannot reach 3:1 on light surfaces. Lantern fills on light surfaces therefore always carry a 1px `accent.border` outline (gold 700, 4.9:1), and gold text uses `accent.text` (gold 800 by day, gold 300 by night).
- The light-theme chart gold is gold 700 for the same reason.
- Primary buttons invert between themes: teal with white text by day, gold with midnight text by night. Both pairings exceed 7:1.

## Using color

- Do: `color: var(--zld-color-text-muted)`, `background: var(--zld-color-bg-surface)`.
- Do not: `color: var(--zld-color-teal-700)`, `#155863`, `rgb(21, 88, 99)` in product code.
- Do not communicate state with color alone; every status pairs color with a word or icon.
- Do not place text on `accent.bg` or `action.primary.bg` with any role other than the paired `on` or `text` role.
- Transparency is allowed only where a token already includes it (`bg.scrim`, `border.on.rail`, shadows). Do not invent alpha overlays over text.

## Adding a role

Add a role when a component needs a color that no existing role provides. Define it in both theme files, reference a scale step, add the pairing to the contrast test if text or a control boundary sits on it, and document it here.
