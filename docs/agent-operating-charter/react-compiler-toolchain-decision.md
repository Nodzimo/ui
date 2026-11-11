## React Compiler Toolchain Decision

### Parallel Babel Integration

Use `reactCompilerPreset()` through `@rolldown/plugin-babel` with `parallel: true` and the existing
[client-only compiler boundary](react-compiler-boundary.md). Keep `react()` responsible for normal React/Vite
integration and Fast Refresh. The Babel plugin applies React Compiler only to the client entrypoint and `src/client`.

Parallel mode runs Babel transforms in worker threads instead of processing all matching modules on the main thread.
It is explicitly enabled because the plugin defaults to `false`. With `true`, the plugin chooses the worker count from
available CPU parallelism, capped at four; a handwritten worker count is unnecessary. See the
[parallel option](https://github.com/rolldown/plugins/tree/plugin-babel%400.3.1/packages/babel#parallel).

The project uses parallel mode to reduce JS transformation time without changing the public package or compiler scope.
The local comparison found faster JS builds with byte-identical JavaScript, bundled declarations, and Tailwind compiler
input. Root/client boundaries remained intact. Full builds also perform declaration generation and checking, so
parallelizing Babel addresses only part of their cost; it does not change component runtime performance.

Keep the upstream `reactCompilerPreset()` rather than replacing it with a custom Babel preset. Its module-based preset
can be transferred to workers while Rolldown filters and environment hooks stay on the main thread. This supported
integration requires `@vitejs/plugin-react` 6.3.0 or later; see the
[compatibility fix](https://github.com/vitejs/vite-plugin-react/pull/1549). Babel options sent to workers must remain
serializable; function-valued compiler options such as a logger require revisiting that configuration.

### Native React Compiler Alternative

Vite already uses Oxc for ordinary TypeScript/JSX processing. Native React Compiler through `oxc-transform-react`
additionally performs React memoization and replaces the Babel compiler stage. It remains an
[experimental alternative](https://github.com/vitejs/vite-plugin-react/tree/plugin-react%406.3.0/packages/plugin-react#react-compiler),
not a required dependency of the selected Babel integration.

Retain Babel because the evaluated native configuration introduced tradeoffs beyond faster compilation:

- Scoping `react({ include: clientCompilerIncludes, compiler: true })` to the client area removed Fast Refresh
  instrumentation from the sampled core Card. The selected Babel configuration preserves core Fast Refresh while
  restricting memoization to client code.
- Native output memoized additional client modules and increased shipped JavaScript. That changes the implementation
  and its cost; a faster compiler alone does not establish a runtime benefit.
- Faster native JS processing had limited impact on the complete build because declaration work dominated.

Reconsider native compilation when a supported configuration preserves both the client-only compiler boundary and core
Fast Refresh. Compare diagnostics, emitted memoization, package size, and complete build time, then verify representative
browser interactions and hydration before adoption. The existing artifact and SSR comparisons did not establish browser
equivalence. Do not install `oxc-transform-react` alongside the retained Babel compiler solely because it is available.
