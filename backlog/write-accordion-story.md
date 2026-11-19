---
status: ready
---

# Add representative Accordion Storybook coverage

## Context

Accordion is adapted with public props for all four parts. Storybook and browser verification are deferred;
source and server-rendered checks do not establish height animation, dynamic content sizing, or keyboard behavior.

## Outcome

- Add colocated `accordion.stories.tsx` coverage using the local public barrel. Demonstrate controlled/uncontrolled
  values, single/multiple expansion, and disabled items through the existing Base UI contract.
- Exercise both Content class forms according to the documented class-target contract, including callback return
  `undefined`, caller overrides, and custom panel rendering. Verify functional classes on Root, Item, and Trigger too.
- Check keyboard activation and focus, heading/panel relationships, initial expanded state, and panel mounting through
  `keepMounted` and `hiddenUntilFound` according to supported browser behavior.
- Verify open/close animations, nested and dynamically growing content, and reduced-motion behavior. Check actual
  rendered output rather than treating the presence of keyframes as proof that animation works.
- Verify light/dark and LTR/RTL rendering without optional foundations, including item separators, trigger focus,
  directional spacing, and descendant link outlines. Preserve contextual text inheritance.
- Keep controls limited to meaningful public props and clearly identified demo settings. Run the relevant Biome,
  TypeScript, Storybook, and browser checks.

## Next step

Read the Storybook story-writing skill and official Accordion examples, then implement the smallest representative
coverage when this record is selected. Preserve the existing public API and Content class-target contract.

## References

- [Accordion public surface](../src/client/components/accordion/index.ts)
- [Content class targets](../docs/agent-operating-charter/functional-class-name-incident.md#accordion-content-class-targets)
- [Storybook story writer](../.agents/skills/storybook-story-writer/SKILL.md)
- [shadcn Accordion examples](https://ui.shadcn.com/docs/components/base/accordion)
- [Base UI Accordion](https://base-ui.com/react/components/accordion)
