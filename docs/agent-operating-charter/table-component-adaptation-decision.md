# Table Component Adaptation Decision

Table is a semantic HTML presentation recipe exported from the RSC-safe root. It does not own sorting, filtering,
pagination, selection state, or a data model. The shadcn Data Table page shows consumer composition with TanStack
Table; it is not a second engine that must be added to NUI. A client application can combine the core Table parts
with its own table state without changing the root boundary or installing TanStack in this package.

All eight parts expose their native element props. `Table` applies those props, including `className` and `ref`, to
the actual `table`, not to its horizontal-scroll wrapper. Consumers own captions, header `scope`/associations, and
selection or expansion attributes; the styling does not implement those behaviors.

The meaningful recipe adaptations are:

- `text-start` and `pe-0` preserve logical alignment and checkbox-cell spacing in both directions.
- Rows and footer set `border-nui-border` directly. Separator widths inherited from header/row recipes must not rely
  on optional ancestor foundations to provide the intended color. Adding foundation classes at the consumer is not
  a substitute for component-owned separator defaults.
- Text remains contextually inherited except where the recipe assigns a semantic foreground. Static native
  `className` values use `mcn`; no state-callback adapter is required.
- Native props and the short shared recipe remain in one module. There are no independent stateful subsystems that
  justify decomposition or a specialized package entrypoint.

Storybook composition and browser checks remain deferred in the existing
[Table story record](../../backlog/write-table-story.md); do not duplicate that task or infer rendered verification
from a successful package build.

## References

- [shadcn Table](https://ui.shadcn.com/docs/components/base/table)
- [shadcn Data Table composition](https://ui.shadcn.com/docs/components/base/data-table)
- [Component foundation ownership](component-foundation-ownership-decision.md)
- [Core/client boundary](core-vs-client.md)
