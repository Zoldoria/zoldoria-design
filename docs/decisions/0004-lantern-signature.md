# 0004: The lantern as the single signature

Date: 2026-12-30 · Status: accepted

## Context

A recognizable system needs one memorable gesture. The brief warns against visual clutter and excessive effects, so the gesture must be small, meaningful and rare.

## Decision

The lantern (the glowing door of the emblem) is the system's only glow. It marks the place to act: the primary button at night, the active navigation destination in both themes, the slider thumb and the progress fill. By day the lantern is a small gold marker with a 1px outline on light surfaces; at night the primary button itself is gold and carries `elevation.lantern`. Nothing else glows, and the glow is never the only focus indicator.

## Consequences

- Gold cannot reach 3:1 on light surfaces, so lantern fills on light surfaces always carry the `accent.border` outline, and the light-theme primary action stays teal.
- Components may not add glows, gradients or shadows beyond the elevation tokens.
- The signature gives every product an instantly recognizable active state without adding visual noise.
