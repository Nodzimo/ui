---
status: ready
---

# Add the representative Table Storybook story

## Context

Table is adapted and exported through the core surface with public native props for all eight parts. Source capture,
mechanical cleanup, class grouping, NUI token adaptation, RTL, style self-sufficiency, and public API verification are
complete. Storybook work was deferred; rendered composition verification remains pending.

Table supplies presentation and semantic HTML. Sorting, filtering, pagination, and selection state belong to the
consumer; TanStack Table is not a dependency of the component.

## Outcome

- A colocated `table.stories.tsx` imports all eight parts through `.` and demonstrates caption, header, body, and footer
  in one representative composition.
- The story preserves native table semantics and accessible header associations, including appropriate `scope` values.
- Verify that caller props and classes target the native `table`, while its wrapper owns horizontal overflow.
- Coverage includes selected row styling through consumer-owned `data-state`, checkbox-containing header/body cells,
  and horizontal scrolling in a constrained viewport without inventing component variants or built-in selection.
- Controls reflect meaningful public props or clearly identified demo settings, without exposing arbitrary children,
  refs, or callbacks as controls.
- Verify light/dark and LTR/RTL rendering, separator colors without optional foundation scopes, contextual text
  inheritance, and caller class overrides. Browser checks must confirm the logical checkbox spacing and scrolling.
- Biome, TypeScript, and relevant Storybook checks pass. A TanStack integration is not required to complete this record.

## Next step

Read the Storybook story-writing skill and official Table examples, then implement and verify the smallest
representative story when this record is selected. Preserve the existing component API.

## References

- [Table implementation](../src/core/components/table/table.tsx)
- [Table public surface](../src/core/components/table/index.ts)
- [Storybook story writer](../.agents/skills/storybook-story-writer/SKILL.md)
- [shadcn Table examples](https://ui.shadcn.com/docs/components/base/table)
- [shadcn Data Table composition](https://ui.shadcn.com/docs/components/base/data-table)
- [shadcn component adaptation workflow](../docs/agent-operating-charter/shadcn-component-adaptation.md)
