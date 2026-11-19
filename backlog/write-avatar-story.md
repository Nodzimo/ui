---
status: ready
---

# Add representative Avatar Storybook coverage

## Context

Avatar is adapted with public props for all six parts and the shared `AVATAR_SIZES` contract. Storybook and browser
verification are deferred; source and declaration checks do not establish image-loading transitions or visual output.

## Outcome

- Add colocated `avatar.stories.tsx` coverage using the local public barrel. Use `AVATAR_SIZES` for the size control
  instead of repeating its values in the story.
- Demonstrate a loaded image, missing/failed image fallback, and delayed fallback with controlled local assets or
  fixtures. Verify the visible transition rather than relying on external image availability.
- Cover badge scaling, grouped avatars and the count indicator, including light/dark and LTR/RTL rendering without
  optional foundation scopes. Verify overlap, boundary colors, and caller class overrides.
- Exercise functional `className` with the upstream loading state and a dropdown composition whose Button owns
  interaction, keyboard focus, and its accessible name. Keep avatar image/fallback naming appropriate to the context.
- Preserve the upstream `render`, `keepMounted`, and `delay` contracts. If demonstrating lazy or optimized images,
  follow Base UI's documented stacking and loading/error visibility requirements; the ordinary preload example does
  not verify that separate mode.
- Keep controls focused on the component's meaningful API and clearly identified demo settings. Run the relevant
  Biome, TypeScript, Storybook, and browser checks.

## Next step

Read the Storybook story-writing skill and official Avatar examples, then implement the smallest representative
coverage when this record is selected. Preserve the existing public API.

## References

- [Avatar public surface](../src/client/components/avatar/index.ts)
- [Storybook story writer](../.agents/skills/storybook-story-writer/SKILL.md)
- [shadcn Avatar examples](https://ui.shadcn.com/docs/components/base/avatar)
- [Base UI Avatar](https://base-ui.com/react/components/avatar)
