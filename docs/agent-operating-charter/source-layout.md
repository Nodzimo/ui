## Source Layout

### Entrypoints

- `src/index.ts` is the root package entry and re-exports from `src/core`.
- `src/client.ts` is the client package entry. It must start with `'use client'` and re-export from `src/client/index`.
- `src/charts.ts` is the specialized client entry for charts. It starts with `'use client'`, re-exports Recharts,
  and imports the focused `src/client/components/chart` barrel. Chart implementations remain in that client folder.
- `src/styles.css` is the publishable stylesheet source for the UI kit and builds to reset-free `dist/styles.css`.
  Document-wide reset ownership remains with the consumer;
  see [Tailwind And Styles](tailwind-and-styles.md#preflight-ownership).
- `src/tailwind.css` is the additional compiler-input entry, bundled by Vite to `dist/tailwind.css`. Its public export
  enables common package/application Tailwind compilation; it is not imported by the React entrypoints.
- `src/theme.css` is the shared Tailwind compiler contract. `src/library.css` imports it for library and Storybook
  builds, and the package publishes it unchanged through the retained theme-only `@nodzimo/ui/theme.css` export. Common
  compilation receives the same mappings within `tailwind.css`.

### Documentation

- `AGENTS.md` is the root Agent Operating Charter entrypoint and table of contents. Detailed agent-operating chapters
  live under `docs/agent-operating-charter`.
- `docs/design-system-doctrine/README.md` is the GitHub-readable doctrine overview, and that directory's Markdown
  chapter files are the source-of-truth doctrine chapters. Storybook mirrors those chapters through MDX wrappers under
  `.storybook/showcase`; do not collapse the doctrine back into one giant Markdown file.

### Icons

- Raw interface-icon SVG inputs live under `assets/icons`, grouped by generator-compatible source or category such as
  `lucide`; the complete directory is an input to the interface-icon SVGR profile.
- Raw flag-icon SVG inputs live separately under `assets/flags` because they use a non-square SVGR profile.
- Reusable project brand artwork that is not an SVGR input lives under `assets/brand`. The deployed Storybook preserves
  the complete `assets` tree under public `/assets/...` URLs, but the npm package continues to deliver generated or
  hand-authored React components instead of raw asset files.
- Generated icon components live under `src/core/icons/generated`. Treat this directory as generator-owned output:
  delete and regenerate it instead of hand-editing component implementation details. Small IDE-only suppressions in
  generated barrels are an accepted workaround when WebStorm cannot understand generated re-export usage.
- Generated flag-icon components live under `src/core/icons/generated/flags` and remain part of the common icon public
  surface.
- Hand-authored special icons that need a custom React API, such as the two-color `NodzimoSymbolIcon`, belong outside
  `src/core/icons/generated` and should not keep their source SVG under either automated SVGR input directory.
- `src/core/icons/index.ts` is the hand-authored icon public surface inside core and should re-export generated icon
  groups intentionally.
- Storybook iconography pages are design-system showcase inventory, not colocated stories for individual icon
  components. Put icon set galleries and their typed display helpers under `.storybook/showcase`, import real icon
  category surfaces from `#core/icons/*`, and keep generated/runtime icon code under `src/core/icons`.

For generation details, see [Icon Generation](icon-generation.md).

### Source Areas

- `src/lib` contains internal/shared library utilities. Keep utilities small, named clearly, and exported through local
  barrels when they are intended for cross-area source imports.
- `src/core` contains exports that are safe to import from React Server Components and ordinary modern React apps.
- `src/client` contains exports that require a client runtime, such as Base UI-backed or stateful components, providers,
  hooks, and browser APIs. Native form behavior alone does not determine placement.
- `src/client.ts` and the `src/client/` directory intentionally coexist. In `src/client.ts`, import the directory barrel
  explicitly as `./client/index` to avoid self-resolution back to `src/client.ts`.

For import path rules, see [Internal Package Imports](internal-package-imports.md).

### Hooks

- Reusable public hooks belong in `src/client/hooks/<hook-name>/<hook-name>.ts`, with a focused folder `index.ts`.
  Re-export them through `src/client/hooks/index.ts` and `src/client/index.ts` to the existing client entrypoint.
- Component-specific hooks stay in their owner's folder; expose them through that folder only when the consumer API
  needs them. Do not move component context hooks into the shared hooks surface merely because their names start with
  `use`.
- Export the deliberate consumer contract, not subscription helpers or implementation state. The first public hook's
  constants, browser subscription, and SSR behavior are explained in the
  [useIsMobile decision](use-is-mobile-contract-decision.md).

### Components And Barrels

- Keep public exports flowing through barrels, but keep the public surface intentional.
- Component folders should own their implementation files, variants, local helpers, and stories. Example:
  `src/client/components/button/button.tsx`, `button-variants.ts`, `button.stories.tsx`, and `index.ts`.
- A component folder's `index.ts` is the local public surface for that component. Export only what other project code or
  consumers should intentionally depend on.
- Source layer and package export route are separate choices. The Chart folder stays under `src/client/components`,
  but only `src/charts.ts` publishes it; it is absent from the general client aggregate. See the
  [specialized entrypoint decision](specialized-client-entrypoints-decision.md).
- Decompose large compound components into self-contained semantic modules after their public API is stable. Target zero
  sibling implementation cross-imports, but do not duplicate helpers or force unrelated parts together merely to reach
  that target. See [shadcn Component Adaptation](shadcn-component-adaptation.md#decomposition).
- Aggregate barrels such as `src/client/components/index.ts`, `src/client/index.ts`, and `src/core/index.ts` are for
  public package flow. Avoid using large aggregate barrels as the default internal dependency path when a concrete
  component entrypoint is clearer.
