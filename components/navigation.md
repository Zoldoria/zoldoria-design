# Navigation and Data

## Tabs

**Anatomy.** A `tablist` of 2–5 `tab` buttons above a 1px rule; the selected tab is `text.default` with a 2px `accent.bg` indicator (with `accent.border` outline on light surfaces) sitting on the rule. Panels follow.

**Behavior.** One tab in the tab order (the selected one); arrow keys move and select, Home and End jump. Panels toggle with `hidden`. The list scrolls horizontally instead of wrapping.

**Use.** Switching views of one subject (operations on the same files). Not for navigation between pages.

## Segmented control

Two to five mutually exclusive views rendered as icons or short labels in a sunken track (`bg.sunken`), with the pressed option on a raised surface. `aria-pressed` on each button; icon-only segments need `aria-label`. Use for view density or mode switches.

## Navigation rail

**Anatomy.** 256px (`layout.rail.width.expanded`) column in `bg.rail` with `text.on.rail.*`; brand lockup at the top; optional section labels (`text.caption`, `on.rail.muted`); items 40px tall with a 20px icon and a 14/500 label, `radius.md`.

**States.** Rest `on.rail.muted`; hover `bg.hover` tint and `on.rail.default`; current item a 8% white tint plus the lantern: a 6px `accent.bg` dot with `elevation.lantern` at the inline-start edge. Set `aria-current="page"`.

**Responsive.** Below the lg breakpoint the rail becomes a drawer from the inline-start edge opened by a menu button in the top bar (a modal with scrim and focus trap). From lg it shows icons only (`width.collapsed`, 72px) with tooltips; from xl it expands.

## Navigation bar

Horizontal links for products without a rail: 14/500 labels, `radius.sm` hover tint, current page `bg.selected` with `text.brand` and `aria-current="page"`. Scrolls horizontally on phones.

## Breadcrumb

The path from the ecosystem to the current page: links in `text.muted`, chevrons in `text.subtle`, the current page in `text.default` semibold with `aria-current="page"`. Collapse the middle of long paths into a single "…" menu rather than wrapping onto two lines.

## Pagination

Previous and next icon buttons (disabled at the ends), numbered pages with the current page on `bg.selected` in `text.brand`, and a summary line ("Showing 1–12 of 48"). Every button has an accessible name including the page number.

## Card

**Anatomy.** Surface (`bg.surface`, 1px `border.default`, `radius.lg`, padding `layout.card.padding`), optional header (title left, action or badge right), body, optional footer after a `border.subtle` rule.

**Variants.** Default, raised (`bg.raised` with `elevation.1`), interactive (border darkens and `elevation.1` appears on hover; the whole card is focusable and activated with Enter), sunken (`bg.sunken` for wells and summaries inside a surface), flat (no border, for panels inside a raised demo frame).

**Rules.** Cards group related content. Do not wrap every section in a card; prefer dividers and whitespace when grouping is obvious.

## Table

**Anatomy.** Header row on `bg.sunken` with `text.muted` 14/500 labels; rows with `border.subtle` dividers; cell padding 8×16; `text.body.sm`.

**Rules.** Numbers right-align with tabular figures. Row hover is the only row affordance unless the entire row acts (then it is a link or button with the hover tint and a focus ring). The table scrolls inside its container (which is keyboard focusable) instead of squeezing columns. Below the md breakpoint prefer a stacked list of the same attributes.

**Accessibility.** `<th scope="col">` for headers, `<caption>` or an `aria-label` for the table's purpose, and status cells that contain text, not just a colored dot.

## Empty state

**Anatomy.** 48px icon in a `bg.selected` circle in `text.brand`, title (`text.title`), one sentence in `text.muted` (maximum about 36 characters per line), then actions with the first step as the primary button and a quiet alternative.

**Rules.** Name what is missing, say what to do, and offer the first step. Never leave a blank panel. Distinguish "nothing yet" (this component) from "no results" (offer to clear filters) and from an error (alert).

**Tokens.** `color.bg.rail|surface|sunken|selected|hover`, `color.text.on.rail.*|brand|muted|subtle|default`, `color.accent.bg|border`, `color.border.*`, `layout.rail.width.*`, `control.height.*`, `radius.sm|md|lg`, `elevation.1|lantern`, `text.label|caption|body.sm|title`, `space.8|12|16|24`.
