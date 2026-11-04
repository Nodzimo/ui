---

## status: ready

# Add the representative Tabs Storybook story

## Context

Tabs is adapted and exported through the client surface, but has no colocated Storybook story. Story work was deferred.
A temporary Chromium consumer verified focus styling with and without foundation scopes, button and link triggers,
light/dark themes, and vertical RTL navigation; it was not retained as a regression test.

## Outcome

- One representative interactive `tabs.stories.tsx` imports the component through `.`.
- Controls use `TABS_ORIENTATIONS` and `TABS_LIST_VARIANTS`, preserving ownership of root and list props.
- The story demonstrates both appearances, orientation, disabled triggers, and meaningful list activation behavior.
- Keyboard checks cover vertical ARIA semantics and ArrowUp/ArrowDown navigation so the upstream prop-forwarding defect
  cannot pass through a visually correct demo unnoticed; LTR/RTL and light/dark rendering are verified.
- Biome, TypeScript, and relevant Storybook checks pass.

## Next step

Read the Storybook story-writing skill and the official Tabs examples, then implement the smallest representative
story when this backlog item is selected. Preserve the existing component API.

## References

- [Tabs public surface](../src/client/components/tabs/index.ts)
- [Storybook story writer](../.agents/skills/storybook-story-writer/SKILL.md)
- [shadcn Tabs examples](https://ui.shadcn.com/docs/components/base/tabs)
- [Base UI Tabs API](https://base-ui.com/react/components/tabs)
- [Orientation forwarding correction](../docs/agent-operating-charter/shadcn-component-adaptation.md#tabs-orientation-forwarding)
