---
status: ready
---

# Investigate package and consumer utility CSS collisions

## Context

NUI ships compiled Tailwind component CSS, while a Tailwind consumer can compile its own stylesheet. Semantic utilities
use NUI-prefixed tokens, but structural selectors such as `w-auto`, `w-full`, and `flex` keep ordinary Tailwind names.
Independently compiled stylesheets may therefore contribute declarations for the same utility selectors and shared
cascade layers. Duplicate selectors alone do not establish a behavioral conflict.

A downstream Toast viewport was reported to collapse to an approximately one-pixel strip, including after fresh
rebuilds. The reference viewport combines `w-auto` with `sm:w-full`. Earlier investigation raised the hypothesis that a
later consumer `.w-auto` declaration in the same utilities layer could override the package's responsive width rule
when their specificity is equal. The artifact ordering and causal link must be re-established on a failing build;
this is not a confirmed diagnosis or an implemented fix.

This concern is separate from the resolved duplicate-Preflight ownership incident and the component foundation-scope
audit. Do not assume that descendant scope fixes, z-index changes, or a global Tailwind prefix resolve it.

## Outcome

- Reproduce or rule out a utility collision using an installed package stylesheet plus consumer-generated CSS.
- Record the winning width declarations, media conditions, cascade layers, specificity, and source order in a failing
  Toast case. Compare them with the viewport/item geometry and containing blocks.
- Distinguish selector collisions from intrinsic sizing, portal/container behavior, stale artifacts, and reset effects.
- Select a mitigation only after identifying the cause; preserve responsive component sizing and consumer overrides.
- Verify development and production builds at narrow and wide viewport sizes, including ordinary and overlay contexts.

## Next step

Capture computed styles and matched width rules from a freshly rebuilt failing consumer installation. Isolate the
package and consumer width declarations in a minimal reproduction, then vary stylesheet order and the `sm` breakpoint.
Do not change component width recipes or the public utility namespace before this comparison establishes causality.

## References

- [Toast viewport source](../src/client/components/toast/toast.tsx)
- [Tailwind stylesheet delivery](../docs/agent-operating-charter/tailwind-and-styles.md)
- [Preflight ownership decision](../docs/agent-operating-charter/tailwind-preflight-ownership-decision.md)
- [Component foundation ownership](../docs/agent-operating-charter/component-foundation-ownership-decision.md)
