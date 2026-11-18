# Specialized Client Entrypoints Decision

## Two Independent Boundaries

Source placement follows execution requirements: `src/core` must remain RSC-safe; `src/client` owns context, hooks,
interactive primitives, and React Compiler output. Public entrypoints describe consumer-facing import graphs. A
specialized entry can expose part of the client layer without creating another source layer.

| Public import        | Responsibility                                    | Source owner                                        |
| -------------------- | ------------------------------------------------- | --------------------------------------------------- |
| `@nodzimo/ui`        | RSC-safe components and icons                     | `src/core`                                          |
| `@nodzimo/ui/client` | General client components, hooks, and providers   | `src/client`                                        |
| `@nodzimo/ui/charts` | NUI Chart composition and the Recharts public API | `src/client/components/chart` and external Recharts |

Charts have one canonical public route: `/charts`. The general client barrel does not export their wrappers. A client
source location does not imply membership in `/client`; routing through both would leave consumers choosing between
two imports for the same feature and would make the graph ownership less clear.

## Why Charts Have Their Own Entry

The shadcn Chart recipe supplies themed containers, tooltip content, and legend content. Recharts still supplies the
actual chart, series, axes, and graphical primitives. NUI exposes both from one import so applications do not have to
declare and coordinate a separate Recharts installation merely to compose charts with NUI wrappers.

`src/charts.ts` retains `'use client'`, forwards the upstream public API with `export * from 'recharts'`, and exports
the focused local Chart barrel. It does not import the general client barrel. The plural name denotes a charting
surface containing multiple chart families; the singular component folder remains the owner of NUI's Chart recipe.

Recharts is an exact runtime dependency and remains external in the NUI build. Package installation supplies it;
the application's bundler processes it. Externalization does not mean a consumer must install it manually, and a
wrapper import plus a re-export does not itself create two copies of the dependency.

This choice intentionally exposes upstream names, types, and deprecations. Updating Recharts therefore requires a
public API compatibility review, even if no wrapper changes. NUI does not maintain a second inventory of upstream
exports or guarantee isolation from upstream API changes.

Rejected alternatives explain the boundary:

- A handwritten export list duplicates upstream maintenance and can omit types, retain deprecated names, or invent
  unnecessary aliases. The star export forwards the upstream public contract directly.
- A Recharts peer dependency is a valid wrapper-library design and does not inherently create two copies. It was not
  chosen here because applications should obtain the chart engine through NUI. Peer auto-installation varies by
  package manager and is not a substitute for a deliberate consumer contract.
- Publishing the whole engine through `/client` would couple the general client surface to charting. Isolation gives
  chart consumers a focused graph and keeps general client consumers independent of that API.
- Moving wrappers to a third source area would conflate execution layers with distribution surfaces. Their client
  implementation and existing compiler scope remain correct.
- Building proprietary ready-made chart components would create a separate abstraction over Recharts composition;
  this decision does not introduce one.

## When To Add Another Entrypoint

Default new components and hooks to the existing core or general client surface. A large file, third-party dependency,
or a new component category alone does not justify a subpath. A specialized entry is justified when a coherent feature
needs an independently reachable public graph, has a meaningful dependency/API boundary, and has a clear canonical
import for consumers. Prefer a feature surface over one entry per component.

Before adding one, establish its source owner, API and dependency ownership, canonical export route, client directive,
declaration root, and CSS delivery. Update the export map, `libraryEntries`, emitted-declaration check, and affected
documentation together. A re-export-only client entry does not need its own React Compiler transform; implementations
stay within the existing client scope. Use the boundary checks in [Verification](verification.md), not a second build
pipeline or handwritten external list.

## Bundling And Styles

Multiple references to the same resolved ESM module share its implementation; they are not instructions to copy it.
Rolldown may extract local shared code to `dist/internal`. Such a chunk is a required private artifact, not evidence
of duplication or a public API. Its filename and existence are not contracts. Inspect reachability rather than
forbidding internal chunks.

There are two distinct optimization questions: dependencies remain external in NUI's artifacts, while the consuming
bundler decides final application tree shaking. The packed-consumer comparison with equivalent direct Recharts imports
established that the focused entry can retain tree shaking; an `export *` does not inherently include every chart in
the final app. That result is not a guarantee for arbitrary bundlers, import patterns, or future updates. A separately
installed incompatible Recharts version may still produce multiple resolutions; NUI does not force global deduplication.

Charts use the existing shared `styles.css` or common `tailwind.css` delivery. A JavaScript subpath does not imply a
feature stylesheet, another reset, or automatic CSS injection. See [Public Package Shape](public-package-shape.md)
for artifact names and [Tailwind And Styles](tailwind-and-styles.md) for delivery ownership.

## References

- [shadcn Chart composition](https://ui.shadcn.com/docs/components/base/chart)
- [Recharts composition and installation](https://github.com/recharts/recharts/blob/v3.10.1/README.md)
- [Vite library mode and external dependencies](https://vite.dev/guide/build.html#library-mode)
- [Dependency Concepts](dependency-concepts.md)
- [Chart adaptation decision](chart-component-adaptation-decision.md)
