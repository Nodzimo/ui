## Vite Build Notes

- Library mode takes its JavaScript entries from `libraryEntries` in `vite.config.ts`. Public paths and artifacts are
  listed in [Public Package Shape](public-package-shape.md#public-entrypoints); source ownership is in
  [Source Layout](source-layout.md#entrypoints).
- Each client entry must retain `'use client'`. Shared chunks may contain common Chart or utility code; inspect their
  reachable imports to verify that `/charts` does not pull unrelated client components or third-party UI runtimes.
- Only `formats: ['es']` is needed for the modern target.
- Keep native-loaded config imports explicit and standards-compliant: import JSON with `with { type: 'json' }`, and
  include `.ts` on local TypeScript config imports. This applies to Vite and Storybook build infrastructure, not to
  ordinary package source imports. Avoid directory-index imports in this boundary; use the concrete module path.
- The package intentionally targets the latest JavaScript surface: TypeScript app and Node configs use `target`, `lib`,
  and `module` set to `ESNext`, and Vite uses `build.target: 'esnext'` to keep library output modern with minimal
  transpilation. Keep this modern-only contract unless a real consumer needs a lower target.
- Keep React package ids external because React is a peer dependency and the client output may import React Compiler
  runtime:
  - `react`
  - `react-dom`
  - `react/jsx-runtime`
  - `react/compiler-runtime`
- The rest of the runtime externalization contract is derived from `package.json` `dependencies + peerDependencies`. Do
  not replace that derived matcher with a handwritten complete package list. See
  [Dependency Concepts](dependency-concepts.md).
- `react/compiler-runtime` is required because client output compiled by React Compiler imports it.
- Adding a package to externals is not enough by itself. If built runtime code still imports that package, keep it in
  `dependencies` or `peerDependencies` according to the package contract.
- Before adding any third-party React package to `src/core`, inspect whether it calls `createContext`, hooks, providers,
  browser APIs, or `"use client"` at module top level. Prefer `src/client` or a local RSC-safe wrapper if it does.
- `unplugin-dts` must use `tsconfigPath: 'tsconfig.app.json'`; the root `tsconfig.json` only contains project references
  from the Vite template.
- `unplugin-dts` must set plugin-local `compilerOptions.rootDir: 'src'`. This is the explicit declaration emit root for
  the library source tree and keeps bundled declarations at the public entry roots instead of allowing root inference
  to emit a `dist/src` declaration tree. This became important after the
  `unplugin-dts@1.0.2` root-inference fix/behavior change exposed the previous implicit assumption.
- `unplugin-dts` should exclude Storybook story files from public declarations, for example
  `exclude: ['**/*.stories.*']`.
- `unplugin-dts` should keep `bundleTypes: true` so API Extractor emits declaration rollups for the public package
  entrypoints instead of a `dist/src` tree.
- Keep `rootDir` in the `dts(...)` plugin config, not in `tsconfig.app.json` only for declarations. The app tsconfig is
  shared by typechecking and has `noEmit`; the declaration emit root is a build-pipeline decision.
- Derive declaration-only `compilerOptions.paths` from `package.json#imports`. The default `pathsToAliases` processing
  rewrites internal imports before declaration rollup, preventing API Extractor from following the source import map
  back into `src`. Keep the source map unchanged and avoid handwritten alias lists or custom regex rewrites.
- The intended declaration config shape is:

```ts
import dts from 'unplugin-dts/vite'
import packageJson from './package.json' with { type: 'json' }

const declarationPaths = Object.fromEntries<string[]>(
	Object.entries(packageJson.imports).map(([specifier, target]) => [
		specifier,
		[target],
	]),
)

dts({
	bundleTypes: true,
	compilerOptions: {
		paths: declarationPaths,
		rootDir: 'src',
	},
	exclude: '**/*.stories.*',
	tsconfigPath: 'tsconfig.app.json',
})
```

- If API Extractor reports that an expected public entry declaration does not exist, or generated declarations appear
  under `dist/src`, inspect `unplugin-dts` root-dir inference before adding path rewrite hooks.
- A successful source typecheck is not sufficient evidence for declaration correctness. Internal imports that resolve
  from emitted declarations back into source can make the rollup contain private implementations. This is not an
  inherent defect in `ComponentProps` or `VariantProps`. Prefer named public props for local component reuse and run
  `bun run check:dist-types` against the final declarations; use consumer checks for export-map and package integration.
  See
  [Public Declaration Leak Incident](public-declaration-leak-incident-shadcn.md).
- Keep `@microsoft/api-extractor` in `devDependencies`; it is build-time tooling for bundled declarations, not a runtime
  or peer dependency.
- API Extractor may warn when its bundled TypeScript compiler is older than this project's TypeScript version. Treat
  that as a tooling-version warning, not a package blocker, when declaration output is correct and the latest API
  Extractor still bundles the older compiler.
- Do not move the root `typescript` dependency to TypeScript 7 until `unplugin-dts` plus API Extractor can still emit
  all public declaration rollups. The previous TypeScript 7 attempt failed after the
  `@typescript/typescript6` fallback with `Unable to follow symbol for "Pick"`. See
  [TypeScript 7 Native Compiler Incident](typescript-7-native-compiler-incident.md).
- Keep Storybook/Vitest test configuration out of `vite.config.ts`. Use `vite.config.ts` for the publishable library
  build and a separate `vitest.config.ts` for Storybook browser tests.
- In `vite.config.ts`, import `defineConfig` from `vite`. In `vitest.config.ts`, import Vitest test config helpers from
  `vitest/config`.
- If Vitest and root Vite resolve to different installed Vite copies after dependency updates, Vite config typings may
  stop accepting the `test` key. Separating `vitest.config.ts` from `vite.config.ts` avoids that coupling for the
  library build config.
- Keep non-entry build chunks visually private by setting Vite/Rolldown output names to
  `chunkFileNames: 'internal/[name]-[hash].js'`. Use `.js` explicitly; `[format]` produces format labels such as `es`
  instead of the expected JavaScript extension.

### Bundled Tailwind Input

- `build.lib.entry` uses the JS-only map because `unplugin-dts` reads it to determine public declaration entries.
- `build.rolldownOptions.input` reuses that map and adds `tailwind: 'src/tailwind.css'`. It supplies the actual bundler
  roots for one build. Adding CSS to `lib.entry` instead produced an unnecessary empty `tailwind.d.ts` in verification.
- Vite's normal CSS import bundling emits self-contained `dist/tailwind.css`. It preserves Tailwind instructions for
  the consumer; the root config must not run `@tailwindcss/vite` over this input.
- Keep `cssCodeSplit: true`. This overrides library mode's `false` default, which rejects CSS files in the bundler input
  map. The independent CSS input must remain a separate asset.
- Keep `cssMinify: false` for the intermediate compiler input. This overrides CSS minification in the normal client
  build; final browser CSS is optimized by the consumer. The local minified variant still compiled, but the browser
  minifier warned about unknown Tailwind at-rules. Do not describe this setting as a proven syntax-failure fix or a
  default. Ready-built CLI CSS still uses `--minify`.
- Do not add import-inlining scripts, fragment-copy jobs, package scripts, or another build plugin for this asset. The
  existing `build:js` and `build:js-watch` own it. Full builds run Vite before the CLI outputs because Vite clears
  `dist`.

### Tailwind Plugin Ownership

The root plugin ceased to own ready-built production CSS when that artifact moved to CLI compilation. It was still
inherited by `vitest.config.ts`, so deleting it without replacement removed preview CSS generation from browser tests.

- The root Vite build has no Tailwind plugin; it packages compiler input rather than consuming its directives.
- The Storybook test project in `vitest.config.ts` explicitly includes `tailwindcss()`.
- `.storybook/vite.config.ts` retains its existing plugin for preview development and production builds.
- Consumer Vite applications keep their Tailwind plugin to compile the shared application/package input.

This changes plugin placement, not dependency classification or JS externalization. For the incident, full rationale,
source registration, and rejected alternatives, see the
[consumer compilation decision](tailwind-consumer-compilation-decision.md).
