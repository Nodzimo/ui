---
status: ready
---

# Add accessible Chart legend item interactions

## Context

NUI `ChartLegendContent` is presentational. Recharts passes parent legend props to custom content, but the custom
renderer must attach item handlers itself. Passing `onClick` to `ChartLegend` therefore does not make the current NUI
items interactive. The standard Recharts content has its own event wiring; replacing it bypasses that implementation.

The maintainer requested a separate task for this capability. The shadcn feature request and PR discuss using the
existing parent handler rather than introducing renamed callback props. The PR was automatically closed, which does
not establish either an accepted implementation or a technical rejection.

## Outcome

- Define and implement a focused optional interaction contract using upstream handler signatures where applicable;
  avoid duplicate `clicked`/`mouseOver` aliases, a global event context, or a chart-selection state engine.
- Verify propagation from parent `ChartLegend` to the custom item, including the entry, its index, and event arguments.
- Provide appropriate keyboard activation, focus styling, and semantics for actionable items. Define disabled/inactive
  presentation deliberately; do not make a clickable `div` the completed accessible API.
- Preserve the existing passive recipe when no interaction is requested. Selection, visibility toggling, and other
  business actions remain consumer-owned.
- Add a focused story or case demonstrating one consumer-owned action, and verify pointer and keyboard behavior.

## Next step

Inspect the current upstream Legend/default Content event flow and the linked discussion. Propose the smallest item
interaction contract and its semantics before editing the public Content API.

## References

- [Current legend implementation](../src/client/components/chart/chart-legend.tsx)
- [Chart decision](../docs/agent-operating-charter/chart-component-adaptation-decision.md)
- [shadcn feature request #4188](https://github.com/shadcn-ui/ui/issues/4188)
- [shadcn PR #4194 discussion](https://github.com/shadcn-ui/ui/pull/4194#issuecomment-2220332409)
- [Recharts default event wiring](https://github.com/recharts/recharts/blob/v3.10.1/src/component/DefaultLegendContent.tsx#L213-L254)
