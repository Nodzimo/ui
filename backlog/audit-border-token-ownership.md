---
status: ready
---

# Audit component border token ownership

## Context

Nodzimo components currently use two valid-looking border patterns: a structural `border` or `border-t` that relies on
the opt-in `.nui-boundaries` foundation, and an explicit `border-nui-border` or semantic border token owned by the
component. The upstream shadcn/Base UI sources commonly use the structural form with a global app-level border rule.
During the Toast token pass, an explicit `border-nui-border` was briefly added and then removed to preserve the
component's structural behavior. The foundation ownership decision now establishes the rule; the component inventory
and focused corrections remain outstanding.

### Current reference: Toast

`src/client/components/toast/toast.tsx` is the concrete example that prompted this record. Its upstream Base UI/shadcn
source used `border`; the NUI token pass initially changed that to `border border-nui-border`, then removed the added
color utility while retaining the structural `border`. The token pass was committed as
`c065ac4 fix(toast): adapt styles to NUI theme tokens`. Use this component and its upstream source as the first case
study when applying the component foundation ownership decision to structural border colors.

## Outcome

- Every component with a border is compared with its upstream shadcn/Base UI source and its intended Nodzimo surface
  role.
- The audit distinguishes structural borders, input/control borders, semantic borders, and decorative separators.
- Required component-owned border colors follow the
  [component foundation ownership decision](../docs/agent-operating-charter/component-foundation-ownership-decision.md)
  and do not depend on an optional `.nui-boundaries` ancestor. Existing explicit colors and deliberate contextual
  behavior are preserved.
- Parts that explicitly support a consumer-enabled separator are included: CardHeader's conditional `border-b` padding
  is the reference example. Do not add boundary colors to every part for hypothetical consumer extensions.
- Existing components are normalized consistently without changing intended visual hierarchy or consumer override
  behavior.
- The shared decision and non-obvious component rationale remain in the foundation ownership document; review progress
  remains in the component foundation audit.

## Next step

Inventory border utilities across `src/core` and `src/client`, compare implementations with the matching official
shadcn component pages and their shared application CSS, then apply the ownership decision in focused reviewable steps.
Coordinate with [the component foundation audit](audit-component-foundation-dependencies.md).

## References

- [Nodzimo library foundation styles](../src/library.css)
- [Current Toast implementation](../src/client/components/toast/toast.tsx)
- [Nodzimo theme token contract](../docs/agent-operating-charter/theme-token-contract.md)
- [shadcn Base UI Toast](https://ui.shadcn.com/docs/components/base/toast)
- [shadcn Base UI Dialog](https://ui.shadcn.com/docs/components/base/dialog)
