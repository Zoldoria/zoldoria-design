# Actions

## Button

**Anatomy.** Optional leading icon, label, optional trailing icon or chevron. Height from `control.height.*`, horizontal padding from `control.padding.x.*`, radius `control.radius`, type `text.label` (14/500), gap `control.gap`.

**Variants.**

| Variant | Rest | Hover | Active | Use |
| --- | --- | --- | --- | --- |
| `primary` | `action.primary.bg` / `.text` | `.hover` | `.active` | The single next step in a view |
| `secondary` | `action.secondary.bg` / `.text`, border `.border` | `.hover` | `.active` | Alternatives, cancel, edit |
| `quiet` | transparent, `action.quiet.text` | `.hover` tint | `.active` tint | Actions inside cards, rows, toolbars |
| `danger` | `action.danger.bg` / `.text` | `.hover` | `.active` | Irreversible actions; confirm in a dialog |

**Sizes.** `sm` 32px, `md` 40px (default), `lg` 48px for the primary page action and touch-first layouts. `xs` 28px only in dense tables.

**States.** Hover changes fill within `motion.duration.feedback`. Active deepens one step. Focus-visible draws the ring. Disabled uses `action.disabled.*`, removes the glow, sets `cursor: not-allowed` and is skipped by keyboard. Loading shows a spinner in place of the label, disables the button, sets `aria-busy="true"` and keeps the label in the accessibility tree (opacity, not visibility). Toggle buttons use `aria-pressed`.

**Signature.** At night the primary button carries `elevation.lantern`; the glow strengthens slightly on hover. By day the primary button has no glow.

**Interaction.** Enter and Space activate. A loading button cannot be activated again. Labels name the result ("Apply resize"), never "Submit" or "OK".

**Accessibility.** The label is the accessible name. Icon-only buttons set `aria-label` and stay square (`width` equals height).

**Responsive.** Full-width primary actions at the bottom of a phone layout; inline elsewhere. Button groups wrap with `control.gap`.

**Tokens.** `color.action.*`, `color.focus.ring`, `control.height.*`, `control.padding.x.*`, `control.padding.y.*`, `control.radius`, `control.gap`, `text.label`, `motion.duration.feedback`, `elevation.lantern`.

## Icon button

A `button` with a single 20px icon (`control.icon`), square, variants `quiet` (default), `secondary`, `primary`. Requires `aria-label`. Show a tooltip with the same name when the meaning is not obvious from context. A visible "more" menu uses `aria-haspopup="menu"` and `aria-expanded`.

## Badge

**Anatomy.** Optional 8px dot or 16px icon, text, 8px horizontal padding, 24px height, `radius.full`, `text.caption` at weight 500, 1px border.

**Variants.** `neutral` (draft, off), `accent` (plans, highlights), `success`, `warning`, `danger`, `info`, and `solid` (primary fill; use sparingly for "new" or counts).

**Rules.** A badge always contains a word; the dot is supplementary. Never rely on a badge alone to report an error that needs action: use an alert or an inline message. Badges are not interactive; an actionable status is a button with a badge-like appearance.

**Tokens.** `color.feedback.*.{text,bg,border}`, `color.accent.*`, `color.bg.sunken`, `color.text.muted`, `color.action.primary.*`, `radius.full`, `text.caption`.

## Status dot

An 8px circle (`radius.full`) in the tone's text color with a text label beside it ("Ready", "Degraded", "Offline"). Used in lists, avatars and table cells where a badge would be too heavy. The label is required; the dot is `aria-hidden`.
