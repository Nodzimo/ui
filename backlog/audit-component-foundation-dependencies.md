---
status: ready
---

# Complete component foundation ownership

## Context

The optional NUI foundation scopes do not reach portalled elements outside their DOM ancestor. Components adapted from
shadcn application recipes must preserve contextual inheritance while supplying their required component-owned
defaults. The permanent contract and component rationale live in the foundation ownership decision. The checklist
below tracks the remaining review; component analysis precedes implementation approval.

## Review coverage

- [x] Button: own pointer cursor; preserve inherited `ghost`/`outline` text and existing boundary colors.
- [x] Input: source comparison found no missing foundation defaults; no change required.
- [x] Card: Header and Footer own the semantic color for their supported separators.
- [ ] Alert Dialog
- [x] Badge: own the retained browser outline color for the supported anchor render mode.
- [x] Button Group: Text owns its drawn border color; container geometry, separator background, and inherited text
  remain unchanged.
- [ ] Calendar
- [ ] Checkbox
- [ ] Dialog
- [ ] Drawer
- [ ] Dropdown Menu
- [x] Field: Label owns its choice-card border color; Description owns the retained outline color of direct child links.
- [x] Input Group: Addon owns the semantic color for its supported block-start/block-end separators.
- [ ] Kbd
- [x] Label: no missing foundation defaults; preserve inherited text and existing disabled feedback.
- [ ] Popover
- [ ] Radio Group
- [ ] Resizable
- [ ] Select
- [ ] Separator
- [ ] Skeleton
- [ ] Slider
- [ ] Spinner
- [ ] Switch
- [x] Textarea: no missing foundation defaults; preserve explicit boundary colors, transparent background, and inherited
  text.
- [ ] Toast

Completed review is not a claim of full browser verification. Button's standalone/portal browser checks and Card's
separator rendering checks remain pending. Button passed build, declaration, CSS, and merge-override checks; Card passed
TypeScript, focused Biome, CSS compilation, and border-color merge/width checks. Keep pending checks here rather than in
the permanent decision document.

Badge passed TypeScript, focused Biome, JS/declaration and CSS builds, and the public declaration check. In Chromium,
all six variants in light/dark matched the previously scoped recipe's computed keyboard-focus styles without a
foundation ancestor. Default spans retained no outline; inherited ghost text, consumer CSS overrides, and class-merge
overrides passed. This covers the retained-outline case, not a cross-browser reset audit.

## Outcome

- Each reviewed component's dependency is traced to the matching official shadcn page source and shared application CSS.
- Required component-owned defaults work without a foundation ancestor; intended text inheritance and transparent
  surfaces remain unchanged.
- Direct defaults from the universal selector are supplied only for drawn or explicitly supported borders/outlines.
  Arbitrary consumer-added boundaries remain governed by the chosen foundation scope or consumer-authored colors.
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
