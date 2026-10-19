---
status: ready
---

# Reconcile contextual links with the canonical NUI hyperlink presentation

## Context

NUI supplies a canonical text-link recipe through `nui-link` and the opt-in `nui-links` descendant scope. It uses
foreground text, a primary-colored 2px underline with offset 4, primary text on hover, and a 1px underline while active.
Button's link variant reuses this recipe. Existing shadcn components have contextual anchor rules rather than one
universal hyperlink recipe:

- FieldDescription directly styles child anchors with an underline, offset 4, and primary text on hover. These rules
  exist in the original local source capture (`1fba24f`) and the official website Manual source; they are not NUI's
  invented link preset. They lack the complete canonical rest/active presentation.
- DialogDescription directly styles child anchors with an underline, offset 3, and foreground on hover.
- Popover's recipe has no dedicated ordinary-link styling. Anchors are allowed in its arbitrary content; the absence
  of a preset is not a prohibition on links.

The foundation audit preserves those contextual recipes and adds required browser outline colors. It does not resolve
the maintainer's broader requirement for consistent branded hyperlinks inside package components and portalled content
without repeating foundation classes in each consumer overlay. A scope on an application wrapper does not reach an
overlay mounted elsewhere in the DOM. Applying `nui-links` alone also cannot reconcile recipes: description utilities
can override its base-layer declarations, and the descendant scope reaches anchors rendered as styled buttons or other
navigation components.

## Outcome

- Agree which links use the canonical NUI presentation and which contextual exceptions are intentional, including
  descriptions, arbitrary overlay content, and anchors rendered as buttons/menu items.
- Specify component ownership and portal coverage, including nested portals, without requiring repeated consumer
  fixes or silently restyling unrelated application HTML.
- Reuse one canonical recipe where selected; remove or reconcile conflicting contextual utilities instead of stacking
  incompatible styles. Preserve consumer overrides and explicit component presentations.
- Verify rest/hover/active/focus, inherited text context, light/dark themes, direct/nested hyperlinks, router anchors,
  anchors without href, and styled anchor compositions before changing the public presentation contract.
- Update the permanent link decision and affected adaptation guidance to describe the accepted policy.

## Next step

After completing the foundation audit, inventory component-owned anchor selectors and overlay content boundaries.
Begin with FieldDescription, DialogDescription, and Popover; propose the canonical/contextual ownership policy and its
styled-anchor exclusions before implementation. This is a presentation decision, not an upstream recipe-update pass.

## References

- [NUI link decision](../docs/agent-operating-charter/nui-link-foundation-decision.md)
- [Component foundation ownership](../docs/agent-operating-charter/component-foundation-ownership-decision.md)
- [Foundation audit](audit-component-foundation-dependencies.md)
- [shadcn Field](https://ui.shadcn.com/docs/components/base/field)
- [shadcn Dialog](https://ui.shadcn.com/docs/components/base/dialog)
- [shadcn Popover](https://ui.shadcn.com/docs/components/base/popover)
