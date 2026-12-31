# Research and Rationale

## Inputs

| Source | What it contributed |
| --- | --- |
| `zoldoria-hq`: brand guidelines, product principles, design system requirements, Image Tools PRD | "Clear, calm, functional interfaces"; light and dark themes as first-class; the Image Tools flow (select, review, operate, compare, download); privacy by default; products must not be forced into identical workflows |
| The Zoldoria emblem (raster, supplied by the owner) | The palette (measured from the image: 51% near-black field, deep teals, mint sky lights, foliage greens, antique brass, moon cream), the story and the signature |
| `zoldoria-platform`: Next.js 16, React 19, Tailwind v4, TypeScript 6, pnpm 12 | The consumption path: CSS custom properties mapped through `@theme inline`, shadcn/ui variable names |
| [DTCG 2025.10 Format module](https://www.designtokens.org/TR/2025.10/format/) | Token file format: `$value`, `$type`, group type inheritance, aliases without math, names without `.`/`{`/`}` |
| Style Dictionary 5.8.1 (installed and read) | Build pipeline: DTCG-native dictionaries, `css/variables` format with selectors, transform groups |
| [shadcn/ui theming](https://ui.shadcn.com/docs/theming) | The variable names and radius scale `zoldoria-platform` components will read |
| Anthropic `frontend-design` skill | Calibration against generated-looking defaults: cream + serif + terracotta, near-black with one acid accent, identical rounded cards, all-caps eyebrows, middle-dot meta strings, arrows on buttons |
| Impeccable "Operate" mode | A product UI should borrow only type, palette, density and one signature move from its world, never its layouts or controls; a grey screen with one accent is the category default, not restraint |
| UI UX Pro Max database | Cross-checks on touch targets (44px), 8px between targets, loading buttons, error announcements, toast lifetime |

Other systems informed the general approach and are worth the team's review, although they were not re-inspected for this document: Radix Themes (a 12-step color scale with per-step roles and a dark-mode mapping), Material 3 (tonal roles derived from a source palette), Atlassian Design System (primitive, semantic and component token tiers), Polaris and Carbon (semantic layers that products consume), and Linear's product UI (restraint in dark surfaces with one bright action color).

## Directions explored

Three directions were considered before building. Each was judged against the brief's adjectives and the emblem.

| Direction | Description | Verdict |
| --- | --- | --- |
| **A. Moonlit toolset** (chosen) | Canopy rail constant in both themes; teal primary by day, lantern-gold primary by night; gold marker for the active destination; Bricolage Grotesque headings | Distinctive and rooted in the emblem; warm against cool; the day/night inversion is a story rather than a gimmick; avoids neon and gaming cues |
| **B. Mist and ink** | Light-first editorial system: white surfaces, teal primary, serif display headings, gold only as a tiny accent | Calm and elegant but generic: it reads as the common "editorial SaaS" look and leaves the brand with almost no gold in daylight |
| **C. Obsidian console** | Dense dark UI with monospace labels and an acid mint accent | Technically sophisticated but cold, and it drifts toward the gaming aesthetic the brief rules out |

Typography was chosen from a rendered specimen of ten interface faces and six display faces set in Image Tools copy. Bricolage Grotesque gave headings personality without childishness; Fraunces and Gloock read as editorial or luxury rather than a tool; Inter and Geist were the defaults the brief asks to avoid. Hanken Grotesque was chosen over Manrope for its true italics and quieter texture, letting the display face carry the character.

## Decisions that followed

- **Palette from measurement, not taste.** The emblem's pixels were clustered to recover its colors; the scales are adjustments of those clusters tuned until every semantic pairing passes WCAG 2.2 AA in both themes.
- **Day and night invert the primary action.** Gold cannot reach 3:1 on white, so the light theme keeps teal for actions and uses gold as the lantern marker; the dark theme lights the primary action in gold. Semantic tokens make this a mapping, not a component branch.
- **A committed rail.** The deep teal rail is the brand's constant across products and themes, which avoids the grey-screen default and gives the emblem a home in every product.
- **One signature.** The lantern glow appears on the active navigation item and the night-time primary button only.
- **DTCG sources, generated CSS.** Source tokens stay portable between tools; the build adds the `--zld-` namespace, both themes and the Tailwind and shadcn mappings.

## References

- Design Tokens Community Group, [Design Tokens Format Module 2025.10](https://www.designtokens.org/TR/2025.10/format/) (final community group report, 28 October 2025)
- Style Dictionary, [documentation and source](https://styledictionary.com/) (version 5.8.1 inspected in `node_modules`)
- shadcn/ui, [Theming](https://ui.shadcn.com/docs/theming)
- W3C, [Web Content Accessibility Guidelines 2.2](https://www.w3.org/TR/WCAG22/)
- Anthropic, [skills: frontend-design](https://github.com/anthropics/skills)
- pbakaus, [impeccable](https://github.com/pbakaus/impeccable)
- nextlevelbuilder, [ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill)
