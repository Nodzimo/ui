---
status: ready
---

# Audit overlay component layer priorities

## Context

Overlay components currently inherit layer values from their upstream shadcn or Base UI recipes without one Nodzimo wide
priority contract. Several components may therefore share the same `z-index` even though their surfaces have different
ownership and interaction priority.

This concern is independent of the resolved utility-compilation and component-foundation incidents. Shared CSS
compilation does not establish an overlay hierarchy.

Layer ownership also matters for public customization. Drawer creates a viewport stacking context, while Popover,
Select, and Dropdown Menu create positioner contexts. A caller's popup `className` cannot raise its parent context.
Review whether the public composition surface exposes the actual layer owner before selecting a customization API.

## Outcome

- Every Nodzimo component that creates an overlay or portaled surface is inventoried.
- The audit defines a deliberate layer hierarchy for backdrops, Dialogs, popovers, menus, selects, comboboxes, tooltips,
  Toasts, and other portaled surfaces.
- The hierarchy distinguishes visual priority, interaction priority, focus behavior, and stacking-context boundaries.
- Each surface identifies the DOM part that owns its stacking context. Decide how consumers can intentionally configure
  that owner through the public API without global selectors or changes to unrelated overlays. Do not assume a new
  `layer` prop or token system is required before reviewing existing primitive composition.
- Components use the agreed values or semantic layer contract consistently.
- The resulting rules are recorded in durable public or agent documentation, and representative combinations are tested
  together rather than in isolation.

## Next step

Inventory all portaled and positioned surfaces under `src/core` and `src/client`, then compare their current stacking
contexts and `z-index` values in representative combinations such as Dialog with Toast, Dialog with Select, and Popover
with Tooltip. Include a Drawer composed with a Dialog and inspect public access to viewport/positioner styling. Separate
library defaults from application-selected priorities; do not raise every overlay to solve one composition.

## Current workaround

Toast's viewport uses `z-60` so a notification emitted while a Dialog is open stays above the Dialog backdrop blur.
Dialog remains at `z-50`. This focused visual stacking adjustment must be reviewed with the complete hierarchy.

## References

- [Feedback Semantics](../docs/design-system-doctrine/feedback-semantics.md)
- [NUI Toast implementation](../src/client/components/toast/toast.tsx)
- [NUI Dialog implementation](../src/client/components/dialog/dialog-content.tsx)
- [NUI Drawer implementation](../src/client/components/drawer/drawer.tsx)
- [NUI Popover implementation](../src/client/components/popover/popover-content.tsx)
- [NUI Select implementation](../src/client/components/select/select-content.tsx)
- [NUI Dropdown Menu implementation](../src/client/components/dropdown-menu/dropdown-menu-content.tsx)
