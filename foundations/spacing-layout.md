# Spacing and Layout

## Spacing

Spacing follows a 4px grid and is named by pixel size: `space.16` is 16px (`1rem`). Steps 2 and 6 exist for optical adjustments only; layouts step by 8.

| Token | px | Typical use |
| --- | --- | --- |
| `space.1` | 1 | Hairlines |
| `space.2` | 2 | Optical gaps, icon nudges |
| `space.4` | 4 | Tight pairs (icon and caption) |
| `space.6` | 6 | Checkbox to label |
| `space.8` | 8 | Between related controls; icon and button label; compact stack |
| `space.12` | 12 | Inside list rows; between a field and its hint |
| `space.16` | 16 | Default stack gap; card section gap; mobile gutters |
| `space.24` | 24 | Card padding; grid gutter on wide screens; page gutters |
| `space.32` | 32 | Between cards in a row |
| `space.40` | 40 | Between panels |
| `space.48` | 48 | Between major regions |
| `space.64` | 64 | Page section rhythm |
| `space.96` | 96 | Hero to content; section rhythm on wide screens |

Layout roles compose the scale: `layout.page.gutter.{mobile,tablet,desktop}` (16/24/32), `layout.page.section` (64; use 96 from lg), `layout.card.padding` (24; 16 on mobile), `layout.card.gap` (16), `layout.stack.gap` (16) and `gap.compact` (8), `layout.grid.gap` (24), `control.gap` (8).

## Control sizes

| Token | px | Use |
| --- | --- | --- |
| `control.height.xs` | 28 | Dense tables and compact toolbars only |
| `control.height.sm` | 32 | Secondary controls, inline row actions |
| `control.height.md` | 40 | Default for buttons, inputs, selects, tabs |
| `control.height.lg` | 48 | Primary page actions; every control on touch-first layouts |
| `size.target.minimum` | 24 | WCAG 2.2 minimum target size everywhere |
| `size.target.touch` | 44 | Smallest touch target on touch layouts. When the visual is smaller, extend the hit area with padding or a pseudo-element |

Horizontal padding follows the size: 12 / 16 / 20 (`control.padding.x.sm|md|lg`). Controls share `control.radius` (8px).

## Grid and containers

A 12-column grid with `layout.grid.gap` (24px) gutters. Columns collapse to one below 768px, reflow in pairs from 768px, and become fully flexible from 1024px.

| Container | Width | Use |
| --- | --- | --- |
| `container.prose` | 672px | Reading text, forms |
| `container.content` | 1200px | Default application and documentation width |
| `container.wide` | 1440px | Data-dense dashboards |

## Breakpoints

| Token | From | Layout | Navigation |
| --- | --- | --- | --- |
| (phone) | 0 | One column, 16px gutters, stacked cards, primary actions at the bottom | Top bar with a menu button; rail hidden |
| `breakpoint.sm` | 640 | Two short columns for compact forms | Same as phone |
| `breakpoint.md` | 768 | Paired columns, 24px gutters | Tabs scroll; rail still hidden |
| `breakpoint.lg` | 1024 | 12-column grid active, 32px gutters, side panels allowed | Collapsible rail (icons) |
| `breakpoint.xl` | 1280 | Sticky settings panels, full layouts | Expanded rail |

Breakpoints are widths, not devices. Use container queries when a component's layout depends on its own width rather than the viewport.

## Shell dimensions

`layout.rail.width.expanded` (256px) and `layout.rail.width.collapsed` (72px); `layout.topbar.height` (56px). The working area padding is 24px (16px on phones). Content never stretches edge to edge: it sits inside a container with page gutters.

## Alignment

Text and controls align to the inline start. Numbers in tables align to the inline end. Center only self-contained moments (empty states, drop zones, dialogs); never center body text.
