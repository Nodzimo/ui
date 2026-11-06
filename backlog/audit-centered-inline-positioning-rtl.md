---

## status: ready

# Establish the RTL rule for centered inline positioning

## Context

The Resizable handle was adapted from shadcn with a centered pseudo-element. The upstream source uses the physical
pattern `after:left-1/2 after:-translate-x-1/2`. During NUI RTL adaptation, `left-1/2` was changed to
`inset-s-1/2`, leaving the negative physical translation unchanged. Source geometry identifies this as a defect
candidate: inline start changes side in RTL, while the translation does not. Choose between restoring physical
centering and mirroring the translation after inspecting the actual rendered handle and its hit area.

This is not settled by the generic logical-utility lint suggestion. The repository currently contains contrasting
patterns:

- `RadioGroup` centers a dot with `left-1/2 -translate-x-1/2` and has no RTL override;
- `Switch` uses RTL translation overrides for directional thumb movement between checked and unchecked positions;
- the theme-token contract now distinguishes physical centering from logical positioning with mirrored translation;
  the remaining work is to apply that distinction to actual component geometry.

The current question must be resolved from geometry, project references, Tailwind behavior, and verified LTR/RTL
rendering rather than by adding an RTL class speculatively.

Resizable's horizontal-orientation selector resets X translation to zero. A directional correction must preserve
that override rather than adding a higher-priority RTL translation that reintroduces horizontal movement. Browser
geometry checks and the implementation change were deferred from Sidebar work.

## Outcome

This record is complete when:

- each reviewed centering recipe is classified as direction-neutral or direction-sensitive using its actual position
  and transform together;
- Resizable, Radio Group, Switch, and other centered or translated components are compared using their actual DOM
  geometry and computed styles in both LTR and RTL;
- the affected components follow the documented distinction between physical centering and logical positioning with
  a mirrored translation, with any additional exceptions justified from their actual geometry;
- the decision distinguishes generic IDE/Tailwind normalization suggestions from behaviorally required RTL changes;
- affected components are corrected only where the evidence proves a visual or interaction defect;
- the conclusion is moved into the theme-token/RTL documentation, and this backlog record is deleted with the completing
  change.

## Current workaround

Do not add `rtl:after:translate-x-1/2` to Resizable solely for symmetry. Preserve the current behavior until the
centered-positioning rule is verified. Treat the `inset-s-1/2` conversion as requiring explicit LTR/RTL visual review.

## Next step

Create a small comparison matrix for Resizable, Radio Group, Switch, and any other components matching
`left-1/2.*translate-x`. Inspect the generated CSS and rendered bounding boxes under `dir="ltr"` and `dir="rtl"`, then
record and apply the smallest evidence-backed rule.

## References

- [Resizable implementation](../src/client/components/resizable/resizable.tsx)
- [Radio Group implementation](../src/client/components/radio-group/radio-group.tsx)
- [Switch implementation](../src/client/components/switch/switch.tsx)
- [Theme token contract](../docs/agent-operating-charter/theme-token-contract.md)
- [shadcn Resizable documentation](https://ui.shadcn.com/docs/components/base/resizable)
- [shadcn RTL documentation](https://ui.shadcn.com/docs/rtl)
- [shadcn translation tests](https://github.com/shadcn-ui/ui/blob/42f3bb63b46a69e52a24bd005cdc9ec15ba7a7b9/packages/registry/src/transformers/transform-rtl.test.ts)
