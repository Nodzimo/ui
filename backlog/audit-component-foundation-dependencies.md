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
- [x] Alert Dialog: native Trigger owns fallback outline/cursor; Footer owns its top-border color; Description owns
  direct
  child anchor outline color. Action/Cancel keep their existing Button presentation and contextual link styles remain.
- [x] Badge: own the retained browser outline color for the supported anchor render mode.
- [x] Button Group: Text owns its drawn border color; container geometry, separator background, and inherited text
  remain unchanged.
- [x] Calendar: day/navigation buttons reuse Button styles; dropdown selects are transparent; no missing visible
  foundation defaults. Contextual text inheritance and consumer-added boundaries remain unchanged.
- [x] Checkbox: explicit border, state colors, and focus ring; browser outline suppressed; no missing foundation
  defaults.
- [x] Dialog: native Trigger/Close own fallback outline/cursor; Footer owns its top-border color; Description owns
  direct
  child anchor outline color. Existing contextual link appearance is preserved.
- [x] Drawer: native Trigger/Close own fallback outline/cursor; Popup already owns its surface, text, and border colors.
  Footer draws no separator; SwipeHandle keeps its explicit background and grab cursors.
- [x] Dropdown Menu: native Trigger owns fallback outline/cursor; popup/submenu surfaces and rings are explicit.
  Items and SubTrigger retain their own default cursors and hidden outlines; Separator uses its own background.
- [x] Field: Label owns its choice-card border color; Description owns the retained outline color of direct child links.
- [x] Input Group: Addon owns the semantic color for its supported block-start/block-end separators.
- [x] Kbd: explicit background/text, including Tooltip-context rules; KbdGroup preserves contextual inheritance.
- [x] Label: no missing foundation defaults; preserve inherited text and existing disabled feedback.
- [x] Popover: native Trigger owns its outline color and enabled cursor; replacement elements own their presentation.
  Popup already owns its surface, foreground, and ring.
- [x] Radio Group: explicit border, selected-state colors, and focus ring; browser outline suppressed.
- [x] Resizable: separator and grip use explicit backgrounds; focus ring is explicit and outline is hidden on focus.
- [x] Select: styled Trigger owns its pointer cursor and retains disabled cursor feedback; focusable Popup owns its
  retained browser outline color. Existing borders, rings, surfaces, item styling, and scroll-arrow cursors remain.
- [x] Separator: line uses an explicit background, not a CSS border; no missing foundation defaults.
- [x] Skeleton: explicit muted background; no component-owned boundaries or focus styling to complete.
- [x] Slider: explicit track/fill/thumb colors, border, and interaction rings; outline is hidden on keyboard focus.
- [x] Spinner: explicit size/animation and contextual `currentColor`; no missing foundation styles. Its semantic SVG
  explicitly overrides the generated icon's decorative hiding.
- [x] Switch: explicit transparent border, state backgrounds, thumb colors, and focus/invalid rings.
- [x] Textarea: no missing foundation defaults; preserve explicit boundary colors, transparent background, and inherited
  text.
- [x] Toast: Root owns its drawn border color; existing surface, foreground, focus treatment, and Button-based controls
  remain unchanged. Width-collapse and overlay-layer investigations are separate concerns.

## Verification coverage

The source review covers all listed components. Required border-color corrections are implemented, including Toast
and Card's supported separators; the separate border-token inventory no longer represents outstanding work.

- Badge: six variants in light/dark matched the previously scoped recipe's computed keyboard-focus styles without a
  foundation ancestor. Default spans, inherited ghost text, CSS overrides, and class-merge overrides passed.
- PopoverTrigger: 18 SSR-rendered Chromium style cases covered native/default/disabled behavior, string/function
  classes, element/callback replacements, explicit cursor/outline overrides, and inherited text outside scopes.
- The supplemental class-composition review is complete. All 50 adapting sites preserve primitive-state types; the
  built package passed static/function class checks on 48 public parts, including live popup composition, nested
  wrappers, and selected controlled-state changes. See the
  [functional className incident](../docs/agent-operating-charter/functional-class-name-incident.md) for the contract
  and evidence boundaries. Existing native-trigger state/render policies were preserved.
- These DOM/class checks do not establish foundation CSS equivalence for every component. Button's focused
  standalone/portal style matrix, Card's separator rendering, and a real nested-portal foundation-style composition
  remain to be verified. Card already passed source, TypeScript, CSS compilation, and border-color merge/width checks.

Keep those remaining checks here rather than in permanent guidance. Deferred FieldLabel-related recipe differences
belong to the [upstream update review](review-shadcn-recipe-updates.md).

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

Complete the remaining Button, Card, and nested-portal style checks above with the consumer reset and runtime tokens
held constant. Compare with and without foundation scopes, verify relevant focus/disabled states, and exercise caller
overrides. Preserve the selected source recipes and the replaceable default-element contract. Do not repeat the
completed callback-composition migration or reopen the border inventory merely because these style checks remain.

Do not fold overlay z-index, Toast width, or disabled hit-testing work into this audit.
The separate [component icon accessibility audit](audit-component-icon-accessibility.md) also covers components already
reviewed here; a completed foundation review does not establish their accessibility attribute correctness.
Coordinate the separate [contextual hyperlink presentation review](reconcile-component-link-presentation.md) without
mixing canonical link redesign into missing foundation-default corrections.

## References

- [Component foundation ownership decision](../docs/agent-operating-charter/component-foundation-ownership-decision.md)
- [Functional className incident](../docs/agent-operating-charter/functional-class-name-incident.md)
- [Library foundation CSS](../src/library.css)
