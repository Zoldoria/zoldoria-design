# Zoldoria Brand Foundation

The parent brand is **Zoldoria**; products are named **Zoldoria [Product]** (`Zoldoria Image Tools`) unless a documented decision in `zoldoria-hq` establishes an exception.

## Personality

Modern and professional. Distinctive and recognizable. Elegant, refined and slightly imaginative. Friendly without being childish. Technically sophisticated without feeling cold. Minimal without becoming generic.

In practice: calm surfaces, precise typography, one warm accent, and a single imaginative gesture (the emblem and its lantern) rather than scattered whimsy. Avoid gaming aesthetics, neon, heavy gradients, glassmorphism, visual clutter, and generic dashboard styling.

## The story in the emblem

The emblem is a tree with a glowing door in its trunk, under a moon, ringed in brass with four diamond nodes. It says: a quiet doorway into a well-made place. Each product is a door; the tree is the ecosystem they grow from; the moon is the clarity people come for. The system borrows the emblem's palette and its lantern, and nothing else: no pixel art, no medieval typography, no ornamental frames reach the interface.

## Visual identity principles

1. **Night is home, day is welcome.** The dark theme is the brand's native setting; the light theme is the same world in morning mist. Both are designed, tested and shipped together.
2. **Warm against cool.** Teal, green and ink are cool; lantern gold is the one warm note. Keep the ratio high: a screen should be mostly cool with small, deliberate warm moments.
3. **Borders before shadows.** Depth is drawn with 1px borders and surface steps; shadows appear only for overlays.
4. **Type carries the character.** Bricolage Grotesque at heading sizes is where the brand's personality lives. Body text stays quiet.
5. **One glow.** The lantern marks the place to act. Nothing else glows.

## The mark

| Asset | Status | Use |
| --- | --- | --- |
| Original emblem (raster, pixel art) | Canonical brand asset; supplied by the owner | Product icons, social avatars, press, splash moments. The owner should add the file to `brand/emblem/` |
| `brand/glyph/zoldoria-glyph.svg` | Derived vector glyph for interface sizes | Navigation bars, favicons, list items at 16–48px where the raster emblem becomes illegible |

The glyph keeps the emblem's three readable ideas: the ring, the canopy and the lit door. It is drawn on a 24-unit grid with a 1.5-unit ring stroke and uses two colors: `currentColor` for ring, canopy and trunk, and `accent.bg` for the door. In interface use the glyph sits on the canopy rail in the on-rail color, or on a surface in `text.brand`.

The glyph is a proposal derived from the emblem and should receive the owner's approval before products ship it.

### Clear space and minimum sizes

- Clear space around the emblem or glyph: at least one quarter of the mark's width on every side.
- Minimum emblem size: 32px. Minimum glyph size: 16px. Below 16px use nothing.
- The glyph may be scaled freely. The raster emblem must be scaled in whole multiples (2×, 3×) when rendered with pixel-crisp rendering to keep its pixels square.

### Do not

- Rotate, skew, add shadows or glows to the mark, recolor it, place it on busy photography, or crop it.
- Set the wordmark in any face other than Bricolage Grotesque.
- Reconstruct the emblem from the glyph or present the glyph as the logo.

### Wordmark and lockup

The wordmark is "Zoldoria" in Bricolage Grotesque, weight 700, with tracking of -0.01em. In a product lockup the glyph sits to the start of "Zoldoria", followed by the product name in Hanken Grotesk regular: `Zoldoria Image Tools`. Keep 8px between glyph and wordmark and never place the wordmark on two lines.

## Color philosophy

Color is borrowed from the emblem and organized into roles, not preferences:

- **Canopy teal** is the primary hue: actions by day, links, brand text, selection.
- **Lantern gold** is the accent and the signature: the active destination, the slider thumb, progress, highlights, and the primary action by night.
- **Foliage green** means success. **Castle slate** means information. **Warning amber** and **error red** are earthy, never neon, and amber is kept more orange than gold so the two never read as the same signal.
- **Ink** neutrals carry a blue-green cast so that even gray surfaces belong to the world.

Exact values live in `tokens/primitives/color.json`; usage rules live in [foundations/color.md](../foundations/color.md).

## Consistency guidelines

- Every product uses the same tokens, type roles, radii, motion durations and focus indicator.
- Every product shows the glyph, a theme switch at the end of the top bar, and the privacy line where files or data are handled.
- Every product keeps one primary action per view and never adds a second glow.
- Copy is plain, active and specific: "Apply resize", "12 files ready", "Your images never leave the browser."

## Product-specific customization

Products own their layout, navigation model, density and workflow (see [patterns/app-shell.md](../patterns/app-shell.md)). To express product identity without breaking the ecosystem, a product may:

- Choose a default theme and a product name in the lockup.
- Prefer a secondary hue for data series from the approved chart palette.
- Add product-specific semantic roles in its own theme file under `tokens/semantic/` when a genuine need exists, documenting them in `foundations/color.md`.

A product may not introduce a new hue, change the typefaces, restyle the focus ring, or add visual effects the system does not define.
