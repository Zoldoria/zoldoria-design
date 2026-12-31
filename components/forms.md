# Forms

## Field

**Anatomy.** Label (always visible, `text.label`), control, optional hint, optional error (icon + sentence, `text.caption`). Vertical gap `space.8`.

**Rules.** Never replace the label with a placeholder. Required fields use the `required` attribute and show a marker. Hints are linked with `aria-describedby` and stay visible before the user acts. Invalid fields set `aria-invalid="true"` and reference their error message. Disabled fields use the disabled roles and keep their label; explain why nearby when the reason is not obvious.

**Layout.** Labels above controls. Side-by-side labels are allowed only in dense settings tables from the md breakpoint. Fields in a row wrap on phones; paired columns from 768px.

## Text input and textarea

**Anatomy.** Optional leading icon inside a `z-input-group`, the field, optional trailing unit or addon. Height `control.height.md` (32/48 for sm/lg), padding `control.padding.x.md`, 1px `border.strong`, `radius.md`, `text.body.sm`.

**States.** Hover darkens the border to `text.subtle`. Focus draws a 2px ring and the border turns `focus.ring`. Invalid uses `feedback.danger.text` as the border and keeps it on focus. Disabled uses `bg.sunken` and `text.disabled`. Placeholder uses `text.subtle`.

**Sizes.** `sm` 32px, `md` 40px, `lg` 48px. Textareas grow vertically with `resize: vertical` and a 6rem minimum height.

**Interaction.** Validate on blur and on submit, never while typing. Numeric inputs use `inputmode="numeric"`.

## Select

A native `<select>` styled with the same height, border and radius as inputs and a custom chevron drawn as a masked pseudo-element so it inherits `text.subtle`. Native keyboard and screen-reader behavior is preserved. For more than about 15 options, or when search is needed, use a listbox popover instead (follows the popover and menu specification).

## Checkbox

**Anatomy.** 18px box with 1.5px `border.strong` and `radius.xs`, label to the inline end with `space.10`, row height at least `control.height.sm` (the whole label is the click target).

**States.** Checked fills with `action.primary.bg` and draws the check in `action.primary.text`. Indeterminate shows a dash. Disabled uses `action.disabled.*`. Focus draws the ring on the box.

**Use.** Independent options; "Select all" with an indeterminate parent when some children are selected.

## Radio

Same anatomy as the checkbox with `radius.full` and a filled dot when checked. Use for a set of two to five mutually exclusive options shown at once; use a select beyond five. Arrow keys move within the group; the group is one tab stop.

## Switch

**Anatomy.** 40×24 track with a 18px thumb, label to the inline end. The track is `border.strong` when off and `action.primary.bg` when on; the thumb is `text.inverse` (ink at night on gold).

**Use.** Immediate on/off effects that apply without a save ("Overwrite existing files"). Do not use for things that need a commit. Labels describe the effect when on.

**States and accessibility.** The native input stays in the DOM (visually hidden) for keyboard and screen readers; focus draws the ring on the track. Disabled greys the track.

## Slider

**Anatomy.** 4px track in `bg.active`, filled portion in `accent.bg`, 20px thumb in `accent.bg` with a 2px `action.secondary.border` so it reads on both themes, value at the inline end in tabular figures.

**Interaction.** Arrow keys step by 1, Page Up and Down by 10, Home and End jump to the ends. Pointer drag with capture. Disabled keeps the value visible at reduced opacity. Pair with a number input when precision matters.

## Validation pattern

1. On blur, validate the field. On submit, validate everything.
2. Show the first error inline; summarize all errors in a `role="alert"` alert above the form ("2 changes needed").
3. Move focus to the first invalid field.
4. Keep the user's input. Never clear a field because it was invalid.

Error copy names the problem and the fix: "Enter a width between 16 and 8192." Not "Invalid input".

**Tokens.** `color.border.strong`, `color.focus.ring`, `color.text.subtle`, `color.text.disabled`, `color.bg.sunken`, `color.feedback.danger.*`, `color.action.primary.*`, `color.accent.bg`, `control.*`, `radius.*`, `text.label`, `text.caption`, `text.body.sm`, `space.8`, `space.10`.
