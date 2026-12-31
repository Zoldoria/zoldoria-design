# Batch Workflow

The core flow of Image Tools and any future product that accepts several items and produces several results.

```
Select  →  Review  →  Choose  →  Compare  →  Download
```

## Select

- The drop zone is visible before any file exists and remains reachable after files are added. The whole working area also accepts drops.
- State the accepted formats, the size limit and the privacy promise inside the zone.
- Files that cannot be processed stay in the list as error rows with the reason. Nothing disappears silently.
- Offer a sample set so the flow can be tried without files at hand.

## Review

- Each row shows name, dimensions and size before processing, and "before → after" afterwards.
- Remove and clear are always available. Selecting a row is for the preview, never a prerequisite for processing the batch.
- Show the count in a summary bar ("3 files").

## Choose

- Operations are tabs above a settings panel. The panel is sticky beside the working area from the xl breakpoint and stacks below it on narrower screens.
- Settings use the immediate or committed form patterns as appropriate; the primary button names the operation ("Apply resize", "Convert files", "Compress files").
- Applying processes every non-error row, updates each row's status as it finishes and shows batch progress with a count.

## Compare

- The first result opens automatically once processing completes.
- The comparison shows the original and the result with a draggable handle, both sizes, and the saving as a percentage.
- The saving is clamped at zero; when a result is larger than the original the copy says "converted" rather than a negative saving.

## Download

- Per-row download for one file; "Download all (.zip)" for the batch. The ZIP action is disabled until at least one result exists.
- Output names are predictable: `{name}-{width}x{height}.{ext}`.
- A success toast confirms and repeats the count.
- Processing happens on the device and the interface says so at the moment of trust: in the drop zone, in the top bar status and in the footer.

## States to design before implementation

Empty, drag-over, ready, processing (per row and for the batch), done, error (per row), no results after filtering, and the download-confirmation.
