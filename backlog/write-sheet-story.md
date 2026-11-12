---
status: ready
---

# Add the representative Sheet Storybook story

## Context

Sheet is adapted and exported through the client surface. Token, RTL, style self-sufficiency, public API,
decomposition, and build/package checks are complete. Storybook work and browser interaction checks were deferred.

## Outcome

- A colocated `sheet.stories.tsx` imports the public surface through `.` and demonstrates Trigger, Content, Header,
  Title, Description, Footer, and Close in one representative interactive story.
- Controls use `SHEET_CONTENT_SIDES` and `SHEET_MODAL_MODES`, with `showCloseButton` owned by Content. Descriptions
  distinguish API defaults from the initial demo state and do not expose arbitrary callbacks, refs, or class names.
- Coverage includes all four physical sides, built-in and custom close actions, disabled triggers/close buttons, and
  a Button replacement without duplicating Dialog or Drawer stories.
- Keyboard opening, Escape, modal focus containment, focus return, and outside dismissal are verified according to
  the selected modal mode. Native Trigger/Close focus and Content boundaries work without optional foundation scopes;
  replacement presentation remains intact.
- Light/dark and LTR/RTL rendering preserve physical side placement and motion while the close button follows inline
  end, including the portaled content.
- Biome, TypeScript, and relevant Storybook checks pass.

## Next step

Read the Storybook story-writing skill and official Sheet examples, then create and verify the smallest
representative story when this backlog item is selected. Preserve the existing component API.

## References

- [Sheet public surface](../src/client/components/sheet/index.ts)
- [Sheet content](../src/client/components/sheet/sheet-content.tsx)
- [Storybook story writer](../.agents/skills/storybook-story-writer/SKILL.md)
- [Component foundation ownership](../docs/agent-operating-charter/component-foundation-ownership-decision.md)
- [shadcn Sheet examples](https://ui.shadcn.com/docs/components/base/sheet)
- [Base UI Dialog API](https://base-ui.com/react/components/dialog)
