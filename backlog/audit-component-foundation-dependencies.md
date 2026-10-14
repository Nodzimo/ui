---
status: ready
---

# Complete component foundation ownership

## Context

The optional NUI foundation scopes do not reach portalled elements outside their DOM ancestor. Components adapted from
shadcn application recipes must preserve contextual inheritance while supplying their required component-owned
defaults. Button is the first completed case: its own recipe supplies the pointer cursor; `ghost` and `outline` retain
inherited text colors. Other components and overlay content styling have not yet received this audit.

## Outcome

- Each reviewed component's dependency is traced to the matching official shadcn page source and shared application CSS.
- Required component-owned defaults work without a foundation ancestor; intended text inheritance and transparent
  surfaces remain unchanged.
- Styled overlay contents receive the promised NUI presentation without consumer-local repeated foundation classes,
  including relevant nested portal compositions.
- Changes remain small and independently reviewable, with state and override checks appropriate to each component.

## Next step

Select the next component with the maintainer and report its dependencies before editing. Follow the Button procedure
in the decision record. Coordinate border findings with the existing border-token audit rather than duplicating it.
Do not fold overlay z-index, Toast width, or disabled hit-testing work into this audit.

## References

- [Component foundation ownership decision](../docs/agent-operating-charter/component-foundation-ownership-decision.md)
- [Border-token audit](audit-border-token-ownership.md)
- [Library foundation CSS](../src/library.css)
