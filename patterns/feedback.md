# Feedback Patterns

## Choosing the channel

| Channel | Use when | Announcement | Lifespan |
| --- | --- | --- | --- |
| Inline error under a field | One field is wrong | `aria-describedby` from the field | Until fixed |
| Alert in flow | A problem or notice affects the whole panel or form | `role="alert"` for problems, `role="status"` for notices | Until resolved or dismissed |
| Toast | An action the user took has completed | `role="status"`, polite | About 4.5s, dismissible, pauses on hover and focus |
| Dialog | A decision blocks progress and cannot be made inline | Focus moves into the dialog | Until decided |
| Optimistic update with undo | A reversible action would otherwise feel slow (rename, move) | `role="status"` with an Undo action | About 5s |

Never use a toast for an error the user must fix to continue; use an alert or an inline error. Never use a dialog to confirm a success.

## Loading timing

| Expected work | Indicator |
| --- | --- |
| Under 150ms | Nothing |
| 150ms to 1s | Delay the indicator by about 150ms so quick work does not flash; then a spinner inside the control |
| 1s to a few seconds, countable | Determinate progress with counts ("8 of 12") and a cancel action |
| Unknown duration | Indeterminate bar; a text status for screen readers |
| Content loading into a known shape | Skeleton with `aria-busy` and a hidden status |

The control that starts the work shows the loading state and disables itself so the work cannot be started twice.

## Writing feedback

- Success names what happened and the quantity: "ZIP downloaded · 12 files packed on this device."
- Errors say what happened and how to fix it: "Could not read poster-master.tiff. TIFF is not supported. Convert it to PNG or JPEG and try again."
- Warnings state the consequence and the way out: "Two files are larger than 25 MB and will be processed last."
- No apologies, no exclamation marks, no vague "Something went wrong".

## Empty, loading and error states together

A panel moves through empty (invitation with the first step), loading (skeleton shaped like the content), populated, and error (alert with a retry action) states. Every panel specifies all four before implementation.
