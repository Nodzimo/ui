---

## status: ready

# Document useIsMobile in the Storybook showcase

## Context

The public hook and its two constants are implemented and package-checked. Storybook needs a discoverable usage page
following the existing Direction provider MDX showcase.

## Outcome

- An MDX page under `.storybook/showcase/hooks` explains imports from `@nodzimo/ui/client` and viewport-width detection.
- Focused examples show the hook in a React component and the exported query in browser code outside React, with
  listener cleanup. Explain when the numeric threshold is useful without recreating either constant in the example.
- The page describes the fixed CSS-pixel threshold, SPA versus SSR/hydration behavior, and the need for browser APIs
  to run on the client. Keep implementation rationale in the existing contract decision instead of duplicating it.
- The page follows the showcase's themed source blocks and navigation conventions. Source, links, and the relevant
  Storybook build pass; a standalone CSF story or interactive test harness is not required by this task.

## Next step

Read the component documentation skill, Direction showcase, and hook contract, then write the smallest useful MDX
page when this record is selected.

## References

- [Direction showcase](../.storybook/showcase/providers/direction.mdx)
- [useIsMobile contract](../docs/agent-operating-charter/use-is-mobile-contract-decision.md)
- [Hook public surface](../src/client/hooks/use-is-mobile/index.ts)
- [Component documentation writer](../.agents/skills/component-docs-writer/SKILL.md)
