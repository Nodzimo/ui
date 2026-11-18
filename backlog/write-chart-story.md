---
status: ready
---

# Add representative Chart Storybook coverage

## Context

Chart wrappers, public contracts, semantic modules, and the isolated `/charts` surface are implemented. Storybook
and browser/assistive-technology checks were deferred. Package and HTML checks do not prove rendered interaction or
screen-reader announcements.

## Outcome

- Add colocated Chart CSF coverage using the local wrapper barrel and the source chart entry for Recharts primitives,
  exercising the canonical combined surface without a second direct engine contract or private implementation imports.
- Show one representative composed chart with `ChartConfig`, themed series colors, axes, tooltip, and legend. Use
  public option constants for meaningful controls; do not duplicate every Recharts example or expose arbitrary engine
  props as controls.
- Cover numeric axis labels including zero, the formatter's full payload argument, vertical legend layout and
  top/bottom spacing, stable `getItemKey` values with reordered entries, and container DOM ID references.
- Verify responsive sizing, light/dark themes, LTR/RTL, caller styling, and ordinary rendering without optional
  foundations. Check keyboard chart navigation and the conditional tooltip live-region behavior with a screen reader;
  distinguish static ARIA checks from actual announcements.
- Keep the current legend presentational. Interactive legend work belongs to its separate record.
- Run the relevant Biome, TypeScript, Storybook, and browser checks with the story-writing skill.

## Next step

Read the Chart adaptation decision and Storybook skill, then implement the smallest representative composition and
focused cases needed to exercise the adopted contract when this record is selected.

## References

- [Chart decision](../docs/agent-operating-charter/chart-component-adaptation-decision.md)
- [Chart entrypoint decision](../docs/agent-operating-charter/specialized-client-entrypoints-decision.md)
- [Chart public wrapper surface](../src/client/components/chart/index.ts)
- [Combined chart entry](../src/charts.ts)
- [Storybook story writer](../.agents/skills/storybook-story-writer/SKILL.md)
- [shadcn Chart examples](https://ui.shadcn.com/docs/components/base/chart)
