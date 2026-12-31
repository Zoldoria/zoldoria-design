# Overlays and Feedback

## Tooltip

**Anatomy.** Inverted bubble (`text.default` background, canvas text), `text.caption`, padding 4×8, `radius.sm`, `elevation.2`, optional arrow omitted by design. Positioned above the trigger by default.

**Behavior.** Shows after 300ms on hover and immediately on keyboard focus; hides on leave, blur, Escape or when the trigger is activated. Never interactive. Maximum width 18rem; wrap long text.

**Accessibility.** `role="tooltip"`, referenced from the trigger by `aria-describedby`. Tooltips clarify; they never carry the only name of a control or required instructions.

## Popover and menu

**Anatomy.** Floating surface (`bg.overlay`, 1px `border.default`, `radius.lg`, `elevation.2`, padding `space.8`), minimum width 14rem, items 32px tall with `radius.sm` hover.

**Variants.** Menu (items with optional leading icon; `menuitemradio` with a check for single choice), popover with arbitrary content (a compact form or a filter set).

**Behavior.** Opens on click or Enter on the trigger (`aria-expanded`, `aria-haspopup` when it is a menu). Focus moves to the first item. Arrow keys move, Enter selects, Escape or outside click closes and returns focus to the trigger. Positioned below the trigger, flipped above when there is no room, kept inside the viewport.

## Dialog

**Anatomy.** Scrim (`bg.scrim`), centered surface (`bg.overlay`, `radius.xl`, `elevation.3`, padding `space.24`), title (`heading.3`), close icon button, body, footer with actions at the inline end. Width 30rem, maximum height the viewport minus 2rem with internal scroll.

**Behavior.** Opens on the trigger, moves focus to the first focusable element, traps focus inside, closes on Escape, scrim click, close button or a footer action, and returns focus to the trigger. Enters over `motion.duration.base` with a fade and an 8px rise. The primary action of a destructive dialog is `danger`; the safe action is `quiet` or `secondary` and comes first in reading order.

**Accessibility.** Use the native `<dialog>` element with `showModal()`, `aria-labelledby` pointing at the title, and `aria-modal="true"`. Never set `display` on a closed dialog without `[open]`.

**Use.** A decision that blocks progress and cannot be made inline. Not for forms that could live on the page.

## Drawer

A dialog anchored to the inline-end edge: width 24rem (full width on phones), full height, same surface tokens as a dialog, enters over `motion.duration.slow` from the edge. Content is a scrolling column with a sticky footer of actions. Use for a secondary task that needs the page context behind it (batch settings, details of a selected row). Same focus behavior as a dialog.

## Alert

**Anatomy.** Tone icon, title (`semibold`), body, optional action or dismiss. Tinted background and border from `feedback.{tone}.*`, `radius.md`, padding 12×16.

**Variants.** `info`, `success`, `warning`, `danger`. Body text stays `text.default` for readability; the tone colors the icon and the title.

**Use.** In the flow, where the user is looking, for something that affects the whole panel or form. Persists until resolved or dismissed. Announce with `role="status"` for info and success, `role="alert"` for warning and danger.

## Toast

**Anatomy.** Tone icon, title, optional body, dismiss button. `bg.raised`, 1px border, `radius.lg`, `elevation.4`, width up to 24rem, stacked at the bottom inline-end corner.

**Behavior.** Confirms a completed action. Auto-dismisses after about 4.5s, pauses while hovered or focused, and can be dismissed. Enters with a fade and an 8px rise, exits with a short fade. Never the only copy of information the user needs later.

**Accessibility.** Container is `role="status"` with `aria-live="polite"`. Keep to one or two visible toasts; queue the rest.

## Progress

**Anatomy.** Optional label row (left text, right value), 8px track in `bg.active`, fill in `action.primary.bg`. The lantern variant fills with `accent.bg` and the `accent.border` outline for use on light surfaces.

**Variants.** Determinate (set `aria-valuenow`), indeterminate (a 35% bar sliding at constant rate; becomes a static full bar under reduced motion).

**Rules.** Show counts for batches ("8 of 12"). Animate width over `motion.duration.base`. Always offer a way to cancel long work.

## Spinner

A 20px ring with a 2px stroke in `currentColor`, one quarter transparent, rotating at 0.8s per turn. Used inside the button that started the work, in rows and badges (12–16px) and as a 32px standalone indicator for unknown waits over one second. Always accompanied by a text status for screen readers when standing alone.

## Skeleton

Blocks in `bg.active` with a gentle pulse, shaped like the content they replace. The container sets `aria-busy="true"` and includes a visually hidden status ("Loading files"); the blocks themselves are `aria-hidden`. Use only when the loading shape is known.

**Tokens.** `color.bg.overlay`, `color.bg.raised`, `color.bg.scrim`, `color.bg.active`, `color.text.default`, `color.border.default`, `color.feedback.*`, `color.accent.*`, `color.action.primary.bg`, `radius.sm|lg|xl`, `elevation.2|3|4`, `depth.dropdown|modal|toast|tooltip`, `motion.duration.*`, `motion.ease.*`, `text.caption`.
