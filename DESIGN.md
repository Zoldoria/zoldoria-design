# Zoldoria Design System

This document is the implementation guide for everything visual and interactive in the Zoldoria ecosystem. It pairs with `zoldoria-hq`, which defines why products exist and what they must do; this repository defines how they look, feel and behave. `zoldoria-platform` implements the components described here.

## 1. Direction

**A moonlit toolset.** The emblem is a tree with a glowing door under the moon, ringed in brass. From it the system takes exactly four things:

- **Palette.** Canopy teal (the night sky), lantern gold (the door and the ring), foliage green (the tree), mist and midnight neutrals (the field). No hue exists in the system that is not in the emblem.
- **Type.** Bricolage Grotesque for headings gives the system its slight imaginative character; Hanken Grotesk keeps interfaces calm and legible; JetBrains Mono for file names and code-like values; Vazirmatn for Persian.
- **Density.** Comfortable and unhurried: a 4px grid, 16px between related things, 24px between groups, generous page gutters.
- **One signature: the lantern.** A single warm glow that marks the place to act. At night the primary action is lit gold; by day the lantern is a small gold marker on the active destination, the slider thumb, the progress fill and the selected moment. Everything around it stays quiet.

The brief asked for modern and professional, distinctive, elegant and slightly imaginative, friendly without being childish, technically sophisticated without feeling cold, minimal without being generic, and free of gaming aesthetics, excessive gradients, glassmorphism and dashboard clutter. The direction answers each: the emblem supplies distinctiveness without pixel art or neon reaching the interface; the palette is warm against cool rather than saturated; restraint comes from borders and whitespace before shadows; the signature is the only ornament.

Night is the brand's home (the emblem is a night scene), so the dark theme is designed first and the light theme is the same world in morning mist. Both are first-class; neither is an inversion of the other.

## 2. Principles

1. **The task is the interface.** Open a product and the next step is obvious. Chrome recedes; the working area leads.
2. **Light is for acting.** One primary action per view. The lantern marks it; nothing else glows.
3. **Two themes, one world.** Colors are chosen per theme so contrast holds in both; components never branch on the theme.
4. **Nothing leaves the device.** Privacy is designed, not stated: processing is local, files are not retained, and the interface says so at the moment of trust.
5. **Accessible by construction.** WCAG 2.2 AA for every pairing, keyboard and screen-reader behavior for every control, reduced motion respected. Scripts fail the build when a pairing falls below threshold.
6. **Shared foundation, distinct products.** Tokens, type, motion and components are shared. Layouts, navigation models and workflows belong to each product.

## 3. Foundations

| Foundation | Specification | Key tokens |
| --- | --- | --- |
| Color | [foundations/color.md](foundations/color.md) | `color.bg.*`, `color.text.*`, `color.border.*`, `color.action.*`, `color.accent.*`, `color.feedback.*`, `color.focus.ring` |
| Typography | [foundations/typography.md](foundations/typography.md) | `font.family.*`, `text.display`, `text.heading.1–4`, `text.body.*`, `text.label`, `text.caption`, `text.metric`, `text.code` |
| Spacing and layout | [foundations/spacing-layout.md](foundations/spacing-layout.md) | `space.*` (pixel-named), `layout.*`, `control.*`, `breakpoint.*`, `container.*` |
| Elevation, motion, depth | [foundations/elevation-motion.md](foundations/elevation-motion.md) | `radius.*`, `elevation.1–4`, `elevation.lantern`, `motion.duration.*`, `motion.ease.*`, `depth.*` |
| Accessibility | [foundations/accessibility.md](foundations/accessibility.md) | thresholds, keyboard model, focus, announcements, targets, reduced motion |
| Icons | [foundations/typography.md#icons](foundations/typography.md#icons) | 24-grid stroke set, 16 / 20 / 24px |

Rules that apply everywhere:

- Use semantic tokens in product UI. Raw color scales (`color.teal.700`) are for theme authoring only. Scales for space, radius, size and type may be used directly.
- Text sits on `bg.surface`, `bg.canvas`, `bg.sunken` or `bg.overlay`. Never place text on an accent or feedback fill except through the paired `on` role (`text.on.accent`, `action.primary.text`).
- Lantern fills on light surfaces always carry the `accent.border` outline; gold alone cannot reach 3:1 on white.
- Status is never carried by color alone: every status badge has a word, every error an icon and a sentence.

## 4. Components

Specifications live in `components/` grouped by family. Every specification covers anatomy, variants, sizes, states, interaction, accessibility, responsive behavior and tokens.

| Family | Components | Specification |
| --- | --- | --- |
| Actions | Button, icon button, badge, status dot | [components/actions.md](components/actions.md) |
| Forms | Text input, textarea, select, checkbox, radio, switch, slider, field and validation | [components/forms.md](components/forms.md) |
| Overlays and feedback | Tooltip, popover and menu, dialog, drawer, alert, toast, progress, spinner, skeleton | [components/overlays.md](components/overlays.md) |
| Navigation and data | Tabs, segmented control, navigation rail, navigation bar, breadcrumb, pagination, card, table, empty state | [components/navigation.md](components/navigation.md) |
| Files and media | Drop zone, file row, image preview, before/after comparison | [components/media.md](components/media.md) |

Component rules:

- Controls share `control.height.md` (40px) and `control.radius` (8px) so they align inside toolbars and input groups. Sizes `sm` (32) and `lg` (48) exist; `xs` (28) is for dense tables and compact toolbars only.
- Every interactive element has rest, hover, active, focus-visible, disabled and (when applicable) loading states. Focus is always the 2px `focus.ring` outline with a 2px offset; never remove an outline without replacing it.
- Buttons name their result ("Apply resize", "Download all (.zip)"), not the mechanism ("Submit").
- Loading state disables the control and sets `aria-busy`; the label stays in the accessibility tree.

## 5. Patterns

| Pattern | Specification |
| --- | --- |
| Application shells: ecosystem, focused tool, documentation; what is shared and what products customize | [patterns/app-shell.md](patterns/app-shell.md) |
| Forms: immediate versus committed settings, validation timing, numeric ranges, privacy-relevant choices | [patterns/forms.md](patterns/forms.md) |
| Feedback: choosing between inline errors, alerts, toasts and dialogs; loading timing | [patterns/feedback.md](patterns/feedback.md) |
| Batch workflow: select, review, choose, compare, download | [patterns/batch-workflow.md](patterns/batch-workflow.md) |
| Theming: attribute, persistence, first paint, product themes | [patterns/theming.md](patterns/theming.md) |

## 6. Interaction and motion

- **Hover** changes background or border within `duration.instant` (75ms). **Active** deepens one step. **Disabled** uses the muted disabled roles, removes the lantern glow and keeps `cursor: not-allowed`.
- **Keyboard.** Every action is reachable with Tab and activated with Enter or Space. Arrow keys move within tabs, menus, radio groups and sliders. Escape closes the topmost overlay and returns focus to its trigger.
- **Focus.** One indicator for the whole system: `outline: 2px solid color.focus.ring; outline-offset: 2px`. Overlays move focus inside on open and return it on close.
- **Motion.** Durations `instant` 75ms, `fast` 150ms, `base` 250ms, `slow` 400ms. `ease.standard` for elements that enter and stay, `ease.exit` for elements that leave. Elements entering come from 4–8px away and fade; nothing bounces, nothing loops except loading indicators.
- **Reduced motion.** `prefers-reduced-motion: reduce` collapses transitions and animations to near zero and replaces indeterminate progress with a static bar. State is never communicated by motion alone.

## 7. Theming

The theme is a single attribute, `html[data-theme="light"|"dark"]`. Set it before first paint from the stored choice or the system preference, persist the user's choice, and declare `color-scheme` so native controls follow. Components reference semantic tokens only, so a new theme is a new mapping file under `tokens/semantic/`, never a fork of the components. Details in [patterns/theming.md](patterns/theming.md).

## 8. Working on the system

1. Change token sources in `tokens/`, rebuild, and run `pnpm test`. The token validator and the contrast test must pass before anything else is reviewed.
2. Keep `showcase/assets/showcase.css` in step with the specification; it is the reference implementation that the audit runs against.
3. Run `pnpm test:a11y` after any component change and inspect the showcase at desktop, tablet and mobile widths in both themes.
4. Update the relevant specification page in the same change. Documentation and implementation move together.
5. Record consequential decisions in `docs/decisions/` and propose product-level changes through `zoldoria-hq` first.

## 9. Reserved for the owner

- The original raster emblem is the canonical brand asset. This repository ships a derived vector glyph for interface sizes and documents where the emblem belongs; the raster file itself should be added to `brand/emblem/` by the repository owner.
- The glyph is a derivation proposed for interface use and benefits from the owner's approval before products ship it.
