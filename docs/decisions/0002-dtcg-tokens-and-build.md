# 0002: DTCG token sources with a generated CSS namespace

Date: 2026-12-30 · Status: accepted

## Context

Tokens must be portable between tools, readable by `zoldoria-platform` (Tailwind v4, shadcn/ui), and enforceable by scripts. The DTCG 2025.10 format is stable; Style Dictionary 5 reads it natively.

## Decision

Author tokens as DTCG JSON in three tiers (primitives, semantic roles shared across themes, per-theme mappings) under `tokens/`. Build with Style Dictionary 5 into `dist/tokens.css` (light on `:root`, dark on `[data-theme="dark"]`, namespace `--zld-`), `dist/primitives.css`, `dist/tokens.json` and `dist/tailwind.css`. Themes are files, not editor metadata. Raw color scales are not exported to `tokens.css`; products reach color only through semantic roles. Scripts validate DTCG naming and structure, reference integrity, export coverage and WCAG contrast.

## Consequences

- Source files stay root-relative and portable; the namespace is added by the build.
- Spacing is named by pixel size (`space.16`) because the DTCG format forbids `.` in names, ruling out fractional steps such as `0.5`.
- A new theme or product palette is a new mapping file, never a fork of components.
- Changing a color requires rebuilding and passing the contrast test.
