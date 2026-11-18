## Verification

### Execution Scope

Run focused lint, type, and build checks independently when relevant to the change. Browser automation (including
browser MCP), long-running servers, and costly full-project or end-to-end consumer checks require explicit user
authorization. Existing authorization for the same scope remains valid. Apply this rule to verification commands
in skills as well; keep unrun checks pending and distinguish source conclusions from runtime/artifact evidence.

### Command Selection

- Prefer `bun run project:audit` for the regular full check pass.
- Prefer `bun run project:verify` before publishing, tarball consumer testing, or any change that should prove the full
  package artifact still builds, packs, and produces the public static Storybook.
- For GitHub Release workflow changes, validate with a single test version tag when needed and clean up experimental
  tags/releases explicitly. See [GitHub Releases](github-releases.md).
- Use `bun run build:all` after changing Vite config, package exports, type generation, source entrypoints, React
  Compiler scope, Tailwind styles, generated icons, or client/core boundaries.
- Use `bun run storybook:build` after changing `.storybook/main.ts`, `.storybook/vite.config.ts`, Storybook addons,
  deploy-facing files under `assets`, or Storybook metadata.

### Storybook Runtime Checks

- For Storybook runtime issues, do not rely on the dev server alone. Run `bun run storybook:preview`, open the static
  build in the browser, and check both story pages and Docs pages. Production-only Docs failures can be hidden by
  `storybook dev`, and `storybook build --test` may omit Docs output, so it is not a substitute for deployed-docs
  verification.
- After changing `.storybook/preview.tsx`, `.storybook/preview-runtime`, `storybook-dark-mode`,
  `.storybook/vite.config.ts`, or Storybook/Vite/Rolldown dependencies, confirm the production static Storybook has:
  - a working dynamic import supplying `MDXProvider`; no proxy chunk is required after the
    [MDX React proxy removal](storybook-mdx-react-proxy-incident.md).
  - working Button Docs and Spinner Docs pages with no React #130 runtime error.
  - working ordinary story pages, because Docs-only fixes should not break canvas stories.
- After changing `.storybook/preview.css`, Storybook Docs theming, `storybook-dark-mode`, or
  `@storybook/addon-docs`, open a raw-Markdown doctrine Docs page such as `Design System/Doctrine/Core Position` in the
  static Storybook build and toggle the manager/Docs light/dark button. Confirm the visible heading text does not shift
  horizontally and the generated heading anchor stays in Storybook's left gutter. See
  [Storybook Docs Heading Anchor Incident](storybook-docs-heading-anchor-incident.md).

### Package Artifacts

- Run `bun run check:dist-types` after declaration generation. It checks all public declaration files and their
  reachable dependencies with `strict` enabled and `skipLibCheck` disabled. `build` and `build:all` include this gate;
  `project:verify` invokes it immediately after `build:js`, before CSS, packing, and Storybook. Standalone `build:js`
  generates declarations but does not run the gate.
- After changing declaration excludes, Tailwind source detection, or package output names, inspect `bun pm pack
  --dry-run` and confirm Storybook-only files are not in the package unless intentionally kept.
- After changing CSS exports or the package whitelist, confirm the pack contains `dist/styles.css`, `dist/globals.css`,
  `dist/tailwind.css`, and exactly `src/theme.css` under `src`. Check their public aliases and reject a broader source
  tree, raw extension files, stale `dist/theme.css`, or empty `tailwind.d.ts`. Built JavaScript under `dist/internal`
  remains required private package content.
- Before publishing to npmjs, run `bun run publish:dry` after the final build and confirm the package name, version,
  file list, access, and registry are expected.
- After changing declaration bundling or package type exports, verify every declaration target in the
  [public export map](public-package-shape.md#public-entrypoints) exists and is a bundled entry, with no `dist/src` tree.
- After charts entry or chunking changes, check the packed `/charts` entry from a TypeScript/Vite consumer without a
  direct Recharts dependency. Verify its client directive, upstream component identity and type exports, and tree
  shaking against equivalent direct Recharts imports. Chart wrappers and Recharts must be absent from root and general
  client graphs. Traverse reachable JS chunks to reject cross-leaks and unrelated UI runtimes in `/charts`.
  Keep both CSS delivery modes on the existing shared stylesheet pipeline; a specialized JS entry does not require
  another stylesheet.
- The automatic declaration gate does not replace consumer checks when package exports, tarball contents, framework
  resolution, or public contracts change. `bun run build:ts` checks source types, not generated output. Check packed
  public imports in the relevant consumer and inspect declaration text for source-only imports or executable syntax.
  See [Public Declaration Leak Incident](public-declaration-leak-incident-shadcn.md).
- For TypeScript 7 retry attempts, treat `bun run build:js` declaration bundling as the gate, not just
  `bun run build:ts`. The known blocker is documented in
  [TypeScript 7 Native Compiler Incident](typescript-7-native-compiler-incident.md).
- Confirm `dist/styles.css` exists after `bun run build:all` when changing style build scripts or Tailwind setup.

### TypeScript Check Boundaries

- Root `tsconfig.json` selects the app and node projects. `tsconfig.app.json` checks source components and stories with
  DOM/React and Vite resource globals; `tsconfig.node.json` checks Vite configuration and utility scripts with Node
  globals. Both use `strict: true` and `skipLibCheck: true`.
- `strict` enables the strict type-checking family; it does not override `skipLibCheck`. The latter skips semantic
  checking of declaration files, not the project's implementation source. Keeping it enabled in app/node avoids
  blocking source verification on declarations inside development tools such as Storybook, Vitest, or Babel.
  TypeScript defaults `strict` and `skipLibCheck` to false; the explicit true values here express separate project
  decisions, not compiler defaults. A scaffold's choice to enable `skipLibCheck` is not a reason to skip artifact
  checks.
- `tsconfig.dist.json` extends the app config, sets `skipLibCheck: false`, overrides `types` with an empty array to
  remove Vite-specific globals, clears inherited `include`, and selects all public declaration roots through `files`,
  aligned with the package type exports. React and other dependency types remain available through declaration imports.
  Strict checking and `noEmit` are inherited; do not duplicate those options or disable unused checks without a
  demonstrated need.
- This is a check of already-generated artifacts, not another declaration generator. Missing artifacts and invalid
  ambient declarations must produce a nonzero exit code. Its `.d.ts` dependency graph excludes development tooling
  unless the public API actually references it; such a reference must be investigated rather than assumed harmless.
- The check was verified to reject the invalid Button `cva` initializer with TS2304/TS1254 before the import-resolution
  fix and pass afterward. Enabling strict app/node checks while disabling `skipLibCheck` there additionally exposed
  tool declaration errors; restoring that source-only skip left the artifact gate fully active.

References: [strict](https://www.typescriptlang.org/tsconfig/strict.html),
[skipLibCheck](https://www.typescriptlang.org/tsconfig/skipLibCheck.html),
[types](https://www.typescriptlang.org/tsconfig/types.html), and
[config inheritance](https://www.typescriptlang.org/tsconfig/extends.html).

### CSS Artifacts

- After changing documentation source filters, verify that classes appearing only in `.md` and `.mdx` do not enter
  library CSS while Storybook retains its MDX pages and example styles. Use the isolated positive/negative checks in
  [Component Documentation Decision](component-documentation-decision.md#verified-failure-and-prevention).

- Validate both component-style modes after changing the shared CSS graph or its delivery. The compiler input is
  intentionally different from browser CSS:
  - `dist/tailwind.css` must be self-contained: no unresolved CSS imports or references requiring unpublished source
    files or consumer-installed animation tooling. It must retain theme/utility/variant instructions, the public
    utility safelist, and source registration pointing to the installed package's built JavaScript.
  - Install a fresh tarball in a compatible Tailwind consumer. Import `tailwindcss` and `@nodzimo/ui/tailwind.css`
    into one input, with no separate package `styles.css` or `theme.css` import. Check generated component selectors,
    consumer-only NUI utilities, promised `nui-animate-paused` variants, and `@apply` with a mapped token utility.
  - Final application CSS must have one consumer-owned Preflight and no unconsumed Tailwind compiler directives.
    Ready-built package CSS must remain reset-free. Compiler instructions in `dist/tailwind.css` are expected, not a
    leak into browser output.
  - Exercise Toast with an unrelated consumer `w-auto` class below and above the `sm` breakpoint, in development and
    production. Measure viewport and item separately, then cover Dialog context and string/callback overrides.
  - Audit same-component overrides during migration. Cover enlarged and fullscreen Dialogs with the appropriate
    `sm:max-w-*` replacement, plus modified footers, popovers, menus, forms, and drawers. A successful Toast check
    does
    not establish that a whole application's overrides have migrated.
  - Separately verify ready-built `styles.css` consumption. Compare existing JS/chunks/declarations/browser CSS when
    changing packaging only; unexpected differences require explanation.
  - Test Storybook build and browser tests after moving plugin ownership. Include a computed-style assertion in a
    focused reproduction: a story can render and pass nonvisual assertions without its Tailwind CSS.
  - When changing watch/build input behavior, verify that an imported CSS edit updates `dist/tailwind.css` through
    Vite watch. Keep the separate CLI watcher contract intact.

The original cause and acceptance boundary are recorded in the
[consumer compilation decision](tailwind-consumer-compilation-decision.md), including why independently generated
utility sets and responsive override migration require different diagnoses.

- After changing Tailwind CSS entrypoints, mappings, or source detection, verify all CSS contracts directly:
  - Run `bun run build:css` and confirm `dist/styles.css` contains library foundation/component classes such as
    `.nui-surface`, `.nui-link`, `.nui-links :where(a:any-link)`, `bg-nui-primary`, and
    `focus-visible:ring-nui-ring`.
  - Confirm `dist/styles.css` does not contain Tailwind Preflight signatures such as the universal
    `box-sizing: border-box` reset, the `html` text-size/tab-size reset, the form-control reset, or the global media
    display reset. See [Tailwind And Styles](tailwind-and-styles.md#preflight-ownership) for reset ownership.
  - When removing or changing a Tailwind import, compare the previous and rebuilt artifacts. The set of NUI/component
    class selectors and `--nui-*` variables should remain unchanged unless the source change intentionally affects
    them; a size reduction alone is not sufficient proof.
  - Confirm `dist/styles.css` does not contain story-only preview utilities from colocated stories or design labs,
    such as `gap-10`, `gap-20`, `rounded-nui-4xl`, `bg-pink-300`, `min-h-screen`, or `items-end`, unless one of those
    classes is intentionally used by production source.
  - Run `bun run storybook:build` and confirm `storybook-static/assets/iframe-*.css` contains its intentional
    Preflight plus needed story and preview utilities such as design-lab gaps, preview padding, and NUI foundation
    classes.
  - After updating `src/tailwind-extensions.css`, compare it with the pinned upstream shadcn source, run both CSS
    builds, and confirm used shared variants compile into concrete selectors while raw `@custom-variant`, `@utility`,
    and local import statements do not survive in `dist/styles.css`. Confirm `bun pm pack --dry-run` does not publish
    the vendored source file. See
    [Tailwind shadcn Extensions Decision](tailwind-shadcn-extensions-decision.md).
  - Compile an isolated Tailwind input with `source(none)`, import `@nodzimo/ui/theme.css`, and safelist
    representative consumer-only classes absent from package component source. Cover at least typography, color,
    border/ring, radius, spacing, opacity, interaction, and class-based dark forms such as `font-nui-heading`,
    `bg-nui-card`, `ring-nui-ring`, `rounded-nui-4xl`, `gap-nui-md`, `hover:bg-nui-accent/80`, and
    `dark:text-nui-sidebar-foreground`.
  - Confirm the consumer compiler accepts `@apply` with a mapped NUI utility. This catches the failure mode where raw
    `--nui-*` values ship but the consumer Tailwind compiler never receives the `@theme` mapping.
  - Confirm the built link contract contains one grouped rest rule plus grouped hover and active rules for
    `.nui-link` and `.nui-links :where(a:any-link)`. Verify Button's built `link` variant references only `nui-link`,
    and confirm `theme.css` does not duplicate the runtime selector contract.
  - Inspect `dist/globals.css` independently: only the agreed universal boundary, body surface, button cursor, and
    anchor state rules belong there. Reject Preflight, component utility sets, runtime token definitions, animations,
    and surviving compiler directives. Confirm package exports resolve both runtime CSS files from the packed artifact
    and that only `src/theme.css` is published from `src`.
  - For a globals-only change, compare the rebuilt main CSS and separately compiled Storybook preview CSS against
    their pre-change artifacts. Global rules must not leak into either default entrypoint through imports or source
    detection. Keep Storybook's own reset and consumer-only theme generation intact.
  - Compare global foundations with equivalent body scopes under the same consumer reset and tokens. Cover both
    runtime import orders, light/dark, native and role buttons, disabled states, consumer overrides, link
    rest/hover/active/focus, and content mounted outside the application wrapper. The universal global selector also
    reaches `body` itself; scoped `.nui-boundaries *` does not, so do not mistake that intentional difference for a
    cascade regression.
  - Verify `build:css-watch` builds globals once and then rebuilds the main CSS after a source change, and that
    stopping
    watch leaves no compiler processes. It does not watch subsequent globals edits; see the
    [global stylesheet decision](global-foundation-stylesheet-decision.md#compilation-and-distribution).

### Built JS Inspection

- Inspect every public JavaScript entry listed in [Public Package Shape](public-package-shape.md#public-entrypoints)
  after build changes that affect React Compiler or entrypoints. Follow each entry's relative chunk imports; do not
  infer graph membership from file location alone.
- When Rolldown extracts code shared by the root and client entries into `dist/internal`, scanning `dist/ui.js` alone
  does not cover the root execution graph. Follow relative chunk imports from `dist/ui.js` transitively and apply the
  root/RSC-safe checks to every reachable internal chunk. Do not treat all `dist` JavaScript as one root graph because
  `dist/client.js` legitimately contains Base UI and React Compiler runtime imports.
- For root/RSC-safe output, inspect `dist/ui.js` for accidental client or third-party leaks:
  `rg -n "createContext|useContext|useState|useEffect|react/compiler-runtime|@base-ui/react|lucide-react|node_modules/lucide" dist/ui.js`.
- Expected root output may import `react/jsx-runtime`, but must not import `react/compiler-runtime` or inline React
  component-library internals that call context/hooks.
- `lucide-react` should not appear anywhere in built package output. If it appears there, a runtime source import leaked
  back into the package or package dependency/external decisions need to be revisited.
- For client output, inspect `dist/client.js` for bundled third-party internals, CommonJS shims, or dynamic require
  support after changing runtime dependencies, Vite externalization, or client component imports:
  `rg -n "Calling .*require|typeof require|new Proxy|node_modules|use-sync-external-store|@base-ui/react" dist/client.js`.
- A large unexpected `dist/client.js` size jump should be treated as a release-blocking signal until the artifact is
  inspected.

### Consumer Checks

- For Next/Turbopack consumer checks, install the published `@nodzimo/ui` package in the Next app. Use tarball testing
  only when validating changes before publication.
- For compatible Tailwind consumers, confirm one global compiler input imports `tailwindcss` before
  `@nodzimo/ui/tailwind.css`, without a separate package component `styles.css` or theme-only import. Verify
  autocomplete
  and production output with at least one NUI utility not used in package component source. For ready-built mode, check
  its independent browser stylesheet contract instead of silently combining both modes.
- When verifying the NUI link foundation, apply `nui-links` to the consumer root and cover a native link, a fragment
  link, a Next.js `Link`, an individual `nui-link`, a Button `link` variant, and a utility-class override.
- If a client component fails in Next with compiler runtime errors, check whether `"use client";` is present in the
  built client entry.
- If a core component fails in a Server Component context, check whether `react/compiler-runtime`, `createContext`,
  `useContext`, `@base-ui/react`, or inlined third-party React component code leaked into the root bundle.
- When a dependency/config change affects root exports, verify both the library build and a Next/Turbopack consumer
  build that imports at least one core component and one affected component from the built package or tarball.
