---
status: ready
---

# Add representative Collapsible Storybook coverage

## Context

Collapsible is adapted with public props for Root, Trigger, and Content. Storybook and browser verification are
deferred; source and class-composition checks do not establish keyboard behavior or visible focus styling.

## Outcome

- Add colocated `collapsible.stories.tsx` coverage using the local public barrel. Demonstrate uncontrolled and controlled
  expansion without introducing an application state abstraction or new component props.
- Verify native Trigger activation with keyboard and pointer, focus visibility outside optional foundations, and
  the primitive's expanded/control relationships. Include Root disabled, Trigger disabled, and explicit Trigger
  overrides according to the installed primitive's contract.
- Exercise string/function `className` and element/callback `render`, including a Button replacement. Confirm caller
  overrides and that native fallback styles do not override replacement-owned presentation.
- Check panel mounting with `keepMounted` and `hiddenUntilFound`, preserving Base UI behavior and browser support
  limitations. Cover a Sidebar submenu composition using existing Sidebar parts without changing Sidebar itself.
- Verify light/dark and LTR/RTL rendering. Keep controls limited to meaningful public props and clearly identified
  demo settings; run the relevant Biome, TypeScript, Storybook, and browser checks.

## Next step

Read the Storybook story-writing skill and official examples, then implement the smallest representative coverage when
this record is selected. Use the existing native-trigger styling contract rather than adding story-only foundations.

## References

- [Collapsible public surface](../src/client/components/collapsible/index.ts)
- [Native-trigger styling contract](../docs/agent-operating-charter/component-foundation-ownership-decision.md#behavioral-parts-with-a-replaceable-default-element)
- [Storybook story writer](../.agents/skills/storybook-story-writer/SKILL.md)
- [shadcn Collapsible examples](https://ui.shadcn.com/docs/components/base/collapsible)
- [Base UI Collapsible](https://base-ui.com/react/components/collapsible)
