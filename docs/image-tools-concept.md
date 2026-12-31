# Zoldoria Image Tools: Interface Concept

An illustrative concept for the first product, built entirely from the design system. It is not the production implementation; requirements live in `zoldoria-hq/products/image-tools`.

Open `showcase/image-tools.html` (after `pnpm build` and `pnpm serve`). The page runs a real, client-only pipeline: load the sample images or drop your own, choose an operation, apply it, compare the result, and download a file or a ZIP. Nothing is uploaded.

## Shell

The focused tool shell: a top bar with the lockup, a "Beta" badge, an on-device processing status, help and the account avatar. No rail; the working area leads.

## Working area

- **Drop zone** stating formats, limits and the privacy promise. The whole working area accepts drops.
- **File list** with thumbnail, name, before → after metadata and a status badge per row; remove per row; clear all.
- **Settings panel** with Resize, Convert and Compress tabs, their controls, batch progress and the primary action whose label names the operation.
- **Summary bar** with the file count, clear all and "Download all (.zip)".
- **Comparison** of the selected file with a draggable handle, both sizes and the saving.

## States demonstrated

Empty, ready, processing (per row and batch), done, error (drop an unsupported file such as a text file to see it), and the download confirmation toast.

## Responsive behavior

Phones stack the settings below the list, move primary actions within reach and turn file rows into two lines. From 1280px the settings panel is sticky beside the list.

## Production notes

The production product should keep this structure and replace the canvas pipeline with the platform's image engine where server-side processing is chosen, keep the on-device promise wherever processing is client-side, and preserve the predictable output naming `{name}-{width}x{height}.{ext}`.
