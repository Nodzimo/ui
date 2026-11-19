---
status: ready
---

# Add the representative Breadcrumb Storybook story

## Context

Breadcrumb is adapted with public props for all seven parts. Storybook and browser verification are deferred;
source and declaration checks do not establish keyboard focus appearance or assistive-technology output.

## Outcome

- Add a colocated `breadcrumb.stories.tsx` using the local public barrel and a representative hierarchy with navigable
  ancestors and a non-interactive current page. Preserve the documented current-page semantics.
- Exercise `BreadcrumbLink` composition through `render`, custom separator children, and the collapsed composition
  with the existing Dropdown Menu. Keep the trigger's accessible name on the interactive control; the decorative
  `BreadcrumbEllipsis` is hidden from assistive technologies.
- Verify light/dark and LTR/RTL rendering, separator direction, keyboard navigation, link outline color without optional
  foundations, caller class overrides, and narrow-width wrapping. Check that the current label adds no tab stop.
- Keep controls limited to meaningful composition settings; do not invent component variants or expose arbitrary refs,
  callbacks, or children as controls. Run the relevant Biome, TypeScript, Storybook, and browser checks.

## Next step

Read the Storybook story-writing skill and official Breadcrumb examples, then implement the smallest representative
coverage when this record is selected. Preserve the existing public API.

## References

- [Breadcrumb public surface](../src/client/components/breadcrumb/index.ts)
- [Current-page semantics](../docs/agent-operating-charter/breadcrumb-semantics.md)
- [Storybook story writer](../.agents/skills/storybook-story-writer/SKILL.md)
- [shadcn Breadcrumb examples](https://ui.shadcn.com/docs/components/base/breadcrumb)
