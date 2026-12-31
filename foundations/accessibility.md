# Accessibility

WCAG 2.2 Level AA is the baseline for every product. The showcase is audited with axe-core (`pnpm test:a11y`) on every page in both themes at desktop, tablet and mobile widths; token pairings are checked by `pnpm test`. Results are recorded in `docs/validation/`.

## Contrast

- Text: at least 4.5:1 against its surface; large text at least 3:1.
- Control boundaries, focus indicators and meaningful graphics: at least 3:1 against adjacent colors.
- Both themes are tested; a role that passes in one theme and fails the other is a defect.
- Status is never carried by color alone. Pair it with text, an icon or a shape.

## Keyboard

- Every interactive element is reachable with Tab and operated with Enter or Space (buttons, links), arrow keys (tabs, menus, radio groups, sliders, segmented controls), and Escape (close the topmost overlay).
- Tab order follows the visual order. No keyboard traps except inside an open modal, which must release on close.
- Visible focus on every control: `outline: 2px solid color.focus.ring; outline-offset: 2px`. Never remove an outline without replacing it; never rely on a glow as the only focus indicator.
- Skip links are provided at the start of each product page.

## Focus management

- Dialogs and drawers move focus to their first focusable element (or the heading) on open and return it to the trigger on close.
- Menus and popovers open with focus on the first item and close on Escape, outside click or selection.
- After an action that removes content (deleting a row), move focus to a sensible neighbor, never to the page body.
- Validate on submit: summarize errors in an alert and move focus to the first invalid field.

## Semantics and screen readers

- Use native elements first (`button`, `a`, `input`, `table`, `dialog`); style them rather than re-creating them.
- Landmarks on every page: `header`, `nav` with `aria-label`, `main`, `footer`. One `h1`; headings in order.
- Labels: every field has a visible `<label>`; icon-only controls have `aria-label`; decorative icons are `aria-hidden`.
- Live regions: `role="status"` (polite) for successes and progress, `role="alert"` (assertive) for errors that need attention now. Never announce on page load.
- Images: meaningful images get descriptive `alt`; decorative ones get `alt=""`.
- Current state: `aria-current="page"` for navigation, `aria-selected` for tabs, `aria-checked` for radios and menu item radios, `aria-expanded` for disclosure triggers, `aria-busy` during loading.
- Tooltips are `role="tooltip"` and are referenced from the trigger with `aria-describedby`; they are never the only place a control is named.

## Forms

- Required fields use the `required` attribute and a visible marker; hints are linked with `aria-describedby`.
- Errors are specific and instructive ("Enter a width between 16 and 8192"), placed next to the field, and announced. Field borders alone are not enough.
- Instructions stay visible before the user acts; do not hide them behind tooltips.

## Target sizes

- Minimum target 24×24px (WCAG 2.5.8, `size.target.minimum`) everywhere; 44×44px on touch layouts (`size.target.touch`).
- Adjacent targets keep at least 8px between them (`space.8`).
- When the visual control is smaller than the target, extend the hit area without changing the visual.

## Motion and time

- Honor `prefers-reduced-motion` everywhere, including the showcase and any marketing pages.
- Timeouts (toasts, sessions) can be extended or dismissed; toasts pause on hover and focus.

## Testing checklist for a new component

1. Operate it with the keyboard only, in both themes, at 390px and 1440px.
2. Run axe-core on its page with every state visible.
3. Confirm the announcements with a screen reader (VoiceOver or NVDA): name, role, state, and the message after acting.
4. Confirm contrast with the token test when a new pairing is introduced.
5. Test with `prefers-reduced-motion: reduce`.
