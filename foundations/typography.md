# Typography

Typefaces are open-source (SIL Open Font License 1.1) and installed from npm by `scripts/copy-assets.mjs`; no font binaries are committed.

## Typefaces

| Role | Face | Weights | Notes |
| --- | --- | --- | --- |
| Display and headings 1–2 | **Bricolage Grotesque** | 600–700, optical size axis | The brand's character. Use only at 24px and above; below that it reads too quirky for running UI |
| Interface and body | **Hanken Grotesk** | 400, 500, 600 | All UI text. True italics available for emphasis in prose |
| Code | **JetBrains Mono** | 400 | File names, generated identifiers, code-like values only. Never for labels or small data that the sans can set with tabular figures |
| Persian and Arabic script | **Vazirmatn** | 400–600 | Applied automatically under `lang="fa"` or `dir="rtl"` |

System fallbacks are declared in the token values (`system-ui`, `-apple-system`, `Segoe UI`). Load fonts with `font-display: swap`.

## Scale and roles

| Role | Size / line | Weight | Tracking | Use |
| --- | --- | --- | --- | --- |
| `text.display` | 60 / 69 | 700 | -0.02em | Marketing moments only |
| `text.heading.1` | 30 / 34.5 | 600 | -0.02em | Page title, one per page |
| `text.heading.2` | 24 / 31 | 600 | -0.01em | Section title |
| `text.heading.3` | 20 / 26 | 600 | -0.01em | Card group, dialog title |
| `text.heading.4` | 18 / 27 | 600 | 0 | Small group |
| `text.title` | 16 / 24 | 600 | 0 | Card title, list item title |
| `text.body.lg` | 18 / 29 | 400 | 0 | Lead paragraph |
| `text.body.md` | 16 / 26 | 400 | 0 | Default body |
| `text.body.sm` | 14 / 21 | 400 | 0 | Dense UI, table cells, hints |
| `text.label` | 14 / 21 | 500 | 0 | Buttons, field labels, tabs |
| `text.caption` | 12 / 18 | 400 | 0 | Metadata, timestamps. Never set text smaller |
| `text.metric` | 30 / 34.5 | 600 | -0.01em | Key numbers with tabular figures |
| `text.code` | 14 / 21 | 400 | 0 | File names, identifiers |

Rules:

- Line length for reading text stays under 80 characters (`container.prose` is 672px).
- Headings never skip a level for styling; use the role that reflects the structure.
- Labels and buttons are sentence case. Do not letter-space uppercase text; do not set eyebrows in all caps.
- Numbers that are compared or updated use tabular figures (`font-variant-numeric: tabular-nums`, class `z-num`).
- Emphasis in UI uses weight, not italics. Italics are for prose.

## Multilingual

- Persian uses Vazirmatn. Under `lang="fa"` or `dir="rtl"`: letter-spacing resets to 0 (Arabic script must never be tracked), line-height grows by about 0.25 to room diacritics and descenders, and numerals follow the locale.
- Layouts use logical properties (`margin-inline-start`, `inset-inline-end`) so they mirror without changes.
- Directional icons (chevrons, back arrows, the compare handle) mirror; icons of time or order (clock, ordered lists) do not.
- Hanken Grotesk covers Latin and Latin Extended; Vazirmatn covers Arabic and Persian. Add a script fallback to `font.family.sans` before supporting another script, and re-run the showcase in that language.

## Icons

Icons are a 24-unit stroke set at 1.75 stroke width with rounded caps and joins, sized 16, 20 or 24px (`size.icon.sm|md|lg`). They inherit the text color, are marked `aria-hidden` when decorative, and carry an accessible name when they are the only label. The reference set is defined in `showcase/assets/showcase.js`; the production set should be drawn to the same grid and stroke weight (Lucide is compatible if the weight is set to 1.75).

Do not use emoji as icons. Do not mix filled and outlined icons in one view.
