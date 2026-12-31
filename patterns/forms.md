# Form Patterns

## Immediate versus committed settings

| Situation | Pattern | Confirmation |
| --- | --- | --- |
| The effect is visible at once and reversible | Switch, segmented control or slider with no save button; the setting applies on change | The result itself; a quiet toast only if the effect is not visible |
| The effect needs processing or affects other data | Form with a primary button that names the result; the button loads and disables itself | A success toast that repeats the outcome ("12 files ready") |
| The effect is destructive or costly | Form with a confirmation dialog when irreversible | Dialog first, then the result |

## Validation timing

- Validate a field when it loses focus after a change, and validate everything on submit. Never validate while the user is still typing a value.
- On submit, summarize problems in an alert above the form and move focus to the first invalid field.
- Keep the user's input. Clearing a field because it was invalid is never acceptable.

## Numeric ranges

For a value the user will scrub, offer a slider and a number input bound to the same value. Show the unit in the input's trailing slot. Clamp to the allowed range and explain the range in the hint before the user reaches the limit.

## Privacy-relevant choices

Explain consequences where the choice is made, in the hint under the control ("Files never leave this device"), not in a separate notice. Default to the private option. Never pre-select a sharing or upload option.

## Layout

- Labels above controls. Hints and errors below. One column on phones; paired columns from 768px when the fields are short.
- Group long forms with `heading.3` titles and keep each group's fields together.
- Place the primary action at the end of the form in reading order. On phones it sits at the bottom of the viewport within thumb reach.
- Keep the scroll position after submit; do not jump to the top of the page.
