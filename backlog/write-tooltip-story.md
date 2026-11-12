---
status: ready
---

# Add the representative Tooltip Storybook story

## Context

Tooltip is adapted and exported through the client surface. Token, RTL, style self-sufficiency, public API,
decomposition, and build/package checks are complete. Storybook work and browser interaction checks were deferred.

## Outcome

- A colocated `tooltip.stories.tsx` imports the component through `.` and demonstrates Provider, Root, Trigger, and
  Content in one representative interactive story.
- Controls use real public props and `TOOLTIP_CONTENT_SIDES`, `TOOLTIP_CONTENT_ALIGNS`, and
  `TOOLTIP_TRACK_CURSOR_AXES` where demonstrated. Provider delay, trigger delay, and root/trigger disabled scopes are
  distinguished; no arbitrary callbacks, refs, or class names become controls.
- Representative compositions cover a native trigger, a Button replacement, and a tooltip on a disabled button using
  the upstream wrapper pattern. Disabling the tooltip must not be presented as disabling its native trigger button.
- Hover, keyboard focus, and Escape behavior are verified. Native trigger focus works without optional foundation
  scopes, and replacement presentation remains intact.
- Light/dark and LTR/RTL rendering cover physical and logical sides, popup motion, arrow placement, and effective
  direction inside the Portal. Add direction forwarding only if a reproduced inheritance failure requires it.
- Biome, TypeScript, and relevant Storybook checks pass.

## Next step

Read the Storybook story-writing skill and official Tooltip examples, then create and verify the smallest
representative story when this backlog item is selected. Preserve the existing component API.

## References

- [Tooltip public surface](../src/client/components/tooltip/index.ts)
- [Tooltip content](../src/client/components/tooltip/tooltip-content.tsx)
- [Storybook story writer](../.agents/skills/storybook-story-writer/SKILL.md)
- [Component foundation ownership](../docs/agent-operating-charter/component-foundation-ownership-decision.md)
- [shadcn Tooltip examples](https://ui.shadcn.com/docs/components/base/tooltip)
- [Base UI Tooltip API](https://base-ui.com/react/components/tooltip)
