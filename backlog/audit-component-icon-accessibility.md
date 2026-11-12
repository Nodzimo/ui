---
status: ready
---

# Audit generated icon accessibility in components

## Context

Generated NUI icons preserve decorative `aria-hidden="true"` from raw SVG sources. A component may assign a role and
accessible name to that same SVG without overriding hiding. Spinner exposed this adaptation gap: it now explicitly
passes `aria-hidden={false}` for its status SVG. Other component usages, including those already cleared by the
foundation audit, still need review. This is an attribute/composition audit, not a generator redesign.

## Outcome

- Every component-owned icon usage is classified as decorative or semantic based on its actual rendered element and
  surrounding accessible content.
- Semantic SVGs are not accidentally hidden by generated defaults; decorative icons remain hidden when their meaning
  is supplied by a containing control or equivalent text.
- Caller overrides remain supported. No blanket removal of hiding, automatic label heuristics, or generated-file edits
  are introduced.
- Corrections are reviewed individually, with rendered-attribute and accessibility-tree verification where relevant;
  a role and name are not treated as proof of reliable live announcements.

## Next step

Inventory icon imports/usages under `src/core/components` and `src/client/components`, including forwarded role/name
props. Trace which DOM element receives the role, name, and hidden state. Prioritize semantic SVG usages, then review
decorative icons inside named controls. A completed foundation review does not establish accessibility attribute
correctness.

## References

- [Icon usage and Spinner contract](../docs/agent-operating-charter/icon-generation.md#spinner-accessibility-contract)
- [shadcn adaptation workflow](../docs/agent-operating-charter/shadcn-component-adaptation.md)
- [Component foundation ownership](../docs/agent-operating-charter/component-foundation-ownership-decision.md)
