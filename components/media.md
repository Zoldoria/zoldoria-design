# Files and Media

These components make up the Image Tools core flow and any future product that accepts files and shows results.

## Drop zone

**Anatomy.** A `<label>` wrapping the file `<input>` (visually hidden but focusable): 48px upload icon in a `bg.selected` circle, title (`text.title`), supporting line in `text.muted` stating accepted formats, limits and the privacy promise. 1.5px dashed `border.strong`, `radius.lg`, `bg.surface`, padding 24.

**States.** Hover and focus-visible turn the border to `focus.ring`; drag-over adds `bg.selected` and keeps the focus-colored border. The zone stays visible and reachable after files have been added so more can be dropped.

**Behavior.** Clicking anywhere opens the picker. Dropping anywhere on the working area also adds files. Unsupported files are not silently rejected: they appear in the list as error rows with the reason.

**Accessibility.** The input's accessible name describes the action ("Add images"). The formats and limits are real text, not only a tooltip.

## File row

**Anatomy.** 48px thumbnail (or a placeholder icon), name in `font.family.mono` at `text.caption` size, metadata line with dimensions and sizes in tabular figures (`text.caption`, `text.muted`), status badge, then quiet icon actions (download when ready, remove).

**States.** Ready (neutral badge), processing (warning badge with a 12px spinner), done (success badge; the metadata shows "before → after"; a download action appears), error (danger text with the reason and a remove action; no thumbnail).

**Behavior.** Selecting a row shows it in the preview. Rows are removed without confirmation; clearing the whole batch asks only when results would be lost.

**Responsive.** On phones the row becomes two lines: thumbnail, name and metadata on the first, status and actions at the inline end of the second.

## Image preview

**Anatomy.** The image at its true aspect on a 16px checker (`media.canvas.default` / `media.canvas.alt`) so transparency is visible, inside a 1px `border.default`, `radius.lg` container.

**Rules.** Never stretch or crop a preview to fill its container; show the true aspect so decisions about cropping are honest. Cap height at 32rem on wide screens; let the image scale down on phones.

## Before and after comparison

**Anatomy.** Two images stacked: the original below and the result clipped to the inline-end side of a 2px handle; a 40px round grip on the handle; "Original" and "Result" tags in inverted chips at the top corners; a summary line with both sizes and the saving as a percentage.

**Behavior.** Drag with a pointer (pointer capture, no text selection) or focus the handle and use arrow keys (step 5%). The handle is `role="slider"` with `aria-valuemin`, `aria-valuemax`, `aria-valuenow` and a label. Touch works with `touch-action: none` on the container.

**Rules.** The first result opens automatically once processing completes. The saving percentage is clamped at zero and the copy changes to "converted" when a result is larger than the original.

## Download

Per-row download as a quiet icon button with the file name in its accessible name, and "Download all (.zip)" as a secondary button in a summary bar with the file count and a "Clear all" action. A success toast repeats the count. Output names are predictable: `{name}-{width}x{height}.{ext}`.

**Tokens.** `color.border.strong|default`, `color.focus.ring`, `color.bg.surface|selected|sunken`, `color.text.muted|subtle`, `color.feedback.*`, `color.media.canvas.*`, `radius.lg|sm|full|xs`, `font.family.mono`, `text.caption|title|body.sm`, `space.12|16|24`, `control.height.sm`.
