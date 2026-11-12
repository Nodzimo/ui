---
status: ready
---

# Add the representative Progress Storybook story

## Context

Progress is adapted and exported through the client surface with public props for all five parts. Token, RTL,
className callback, and style self-sufficiency passes are complete. Storybook work was deferred.

## Outcome

- A colocated `progress.stories.tsx` imports the component through `.`.
- One representative story demonstrates the built-in track/indicator composition with optional label and value.
- Controls cover the numeric value, indeterminate state (`value={null}`), and meaningful label/value presentation
  without inventing component variants or exposing arbitrary render/className callbacks as controls.
- Coverage includes zero, partial, and complete progress, a non-default range, accessible naming, and LTR/RTL rendering
  in light/dark themes. Preserve the upstream indeterminate presentation rather than promising an added animation.
- Biome, TypeScript, and relevant Storybook checks pass.

## Next step

Read the Storybook story-writing skill and official Progress examples, then implement the smallest representative
story when this backlog item is selected. Preserve the existing component API.

## References

- [Progress public surface](../src/client/components/progress/index.ts)
- [Storybook story writer](../.agents/skills/storybook-story-writer/SKILL.md)
- [shadcn Progress examples](https://ui.shadcn.com/docs/components/base/progress)
- [Base UI Progress API](https://base-ui.com/react/components/progress)
