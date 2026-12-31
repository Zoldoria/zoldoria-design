# Elevation, Motion and Depth

## Radius

| Token | px | Use |
| --- | --- | --- |
| `radius.xs` | 4 | Checkboxes, tags, thumbnails |
| `radius.sm` | 6 | Tooltips, menu items, small chips |
| `radius.md` | 8 | All controls (`control.radius`) |
| `radius.lg` | 12 | Cards, file rows, drop zones, image previews |
| `radius.xl` | 16 | Dialogs, drawers, large panels |
| `radius.full` | 9999px | Avatars, badges, pills, dots |

Controls share one radius so buttons, inputs and selects align inside toolbars and input groups. Containers are softer than controls; overlays are softer still. Nested radii relate: a child's radius equals the parent's radius minus the parent's padding when the edges are concentric.

## Elevation

Depth is drawn with borders and surface steps first. Shadows mark layers that float above the page.

| Token | Layer | Use |
| --- | --- | --- |
| `elevation.1` | Raised cards, hovered list items | A whisper: 1–2px offset, 2px blur |
| `elevation.2` | Menus, popovers, autocomplete | 4–12px blur, noticeable edge |
| `elevation.3` | Dialogs and drawers | Large, soft, far |
| `elevation.4` | Toasts | Above dialogs |
| `elevation.lantern` | The signature glow | Primary action at night; active navigation marker in both themes |

Shadow colors are the ink scale at low alpha in the light theme and black at higher alpha in the dark theme, where shadows barely show and the raised surface step does more work. Do not invent shadows; do not apply `elevation.3` or `4` to inline content.

## Motion

| Token | Value | Use |
| --- | --- | --- |
| `motion.duration.feedback` | 75ms | Color and opacity on hover, press, focus |
| `motion.duration.fast` | 150ms | Tooltips, small reveals, control state changes |
| `motion.duration.base` | 250ms | Expand and collapse, menus, dialogs entering |
| `motion.duration.slow` | 400ms | Drawers, page transitions, large layout shifts |
| `motion.ease.standard` | `cubic-bezier(0.2, 0, 0, 1)` | Elements that enter and stay |
| `motion.ease.exit` | `cubic-bezier(0.4, 0, 1, 1)` | Elements that leave |

Patterns:

- **Enter:** fade from 0 and move 4–8px from the direction of origin (down for menus, up for toasts, inline-end for drawers) over `fast` or `base`.
- **Exit:** fade out over `fast` with `ease.exit`. Exits are shorter than entrances.
- **Feedback:** hover and press change color within `feedback` time; no movement.
- **Progress:** determinate bars animate width over `base`; indeterminate bars slide at a constant rate and are the only repeating animation besides spinners.
- **Loading delay:** below 150ms show nothing; between 150ms and 1s delay the indicator so quick work does not flash.

Motion never decorates. There are no scroll-triggered reveals, no parallax, no looping illustrations.

### Reduced motion

Under `prefers-reduced-motion: reduce` transitions and animations collapse to 0.01ms, the indeterminate progress bar becomes a static full bar, and no element moves more than it must to change state.

## Depth (stacking order)

| Token | Value | Layer |
| --- | --- | --- |
| `depth.base` | 0 | Page content |
| `depth.sticky` | 20 | Sticky headers, table headers |
| `depth.rail` | 30 | Navigation rail |
| `depth.dropdown` | 40 | Menus, popovers, autocomplete |
| `depth.overlay` | 50 | Scrims and sheets |
| `depth.modal` | 60 | Dialogs and drawers |
| `depth.toast` | 70 | Toasts |
| `depth.tooltip` | 80 | Tooltips |

Always use these tokens; never write a literal `z-index` in product code. An overlay never covers the control that opened it.
