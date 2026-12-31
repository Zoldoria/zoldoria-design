# 0003: Bricolage Grotesque and Hanken Grotesque

Date: 2026-12-30 · Status: accepted

## Context

Typography carries the brand's personality. The brief asks for elegant, slightly imaginative, friendly and technically sophisticated, and warns against generic results. All faces must be open-source and installable from npm so the repository ships no font binaries.

## Decision

Use Bricolage Grotesque (600–700, optical size axis) for display and headings 1–2, Hanken Grotesk (400–600) for all interface and body text, JetBrains Mono for file names and code-like values, and Vazirmatn for Persian. Choose from a rendered specimen of sixteen candidates set in Image Tools copy rather than from memory.

## Consequences

- The display face is reserved for 24px and above, where its character reads as intentional; the interface stays calm.
- Hanken Grotesk's true italics allow emphasis in documentation without synthetic slants.
- Persian is supported through a dedicated face, zero letter-spacing and taller line-height; layouts use logical properties so they mirror.
- Fonts are installed from npm under the SIL Open Font License and copied into the showcase at build time.
