# Component Specifications

Every component is specified with the same sections so implementers and agents get the same information in the same place:

- **Anatomy**: the parts that always exist and the parts that are optional.
- **Variants and sizes**: only those with a concrete use case in a Zoldoria product.
- **States**: rest, hover, active, focus-visible, disabled, loading, invalid, selected, expanded as applicable.
- **Interaction**: pointer, keyboard and timing behavior.
- **Accessibility**: semantics, names, announcements, focus.
- **Responsive**: what changes at phone, tablet and desktop widths.
- **Tokens**: every value the component consumes.

The reference implementation is `showcase/assets/showcase.css` (class prefix `z-`); each family has a showcase page that demonstrates every state. The production library lives in `zoldoria-platform/packages/ui` and must match these specifications.

| Family | Components | Page |
| --- | --- | --- |
| [Actions](actions.md) | Button, icon button, badge, status dot | `showcase/components-actions.html` |
| [Forms](forms.md) | Field, text input, textarea, select, checkbox, radio, switch, slider, validation | `showcase/components-forms.html` |
| [Overlays and feedback](overlays.md) | Tooltip, popover and menu, dialog, drawer, alert, toast, progress, spinner, skeleton | `showcase/components-overlays.html` |
| [Navigation and data](navigation.md) | Tabs, segmented control, navigation rail, navigation bar, breadcrumb, pagination, card, table, empty state | `showcase/components-navigation.html` |
| [Files and media](media.md) | Drop zone, file row, image preview, before/after comparison | `showcase/components-media.html` |

## Rules for every component

- Consume semantic tokens only. Colors come from `color.*` roles, dimensions from `space.*`, `control.*`, `radius.*`, motion from `motion.*`, layers from `depth.*`.
- One focus indicator: the 2px `color.focus.ring` outline with a 2px offset.
- Minimum hit area 44px on touch layouts; adjacent targets 8px apart.
- State changes are announced through the appropriate attribute or live region, never by color alone.
- Every variant and state is demonstrated on the family's showcase page and covered by the accessibility audit.
