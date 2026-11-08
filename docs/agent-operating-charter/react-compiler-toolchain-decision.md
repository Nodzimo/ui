## React Compiler Toolchain Decision

### Retain The Babel Integration

Use `reactCompilerPreset()` through `@rolldown/plugin-babel`, with the existing
[client-only compiler boundary](react-compiler-boundary.md). Leave `parallel` unset and do not install
`oxc-transform-react` as a project dependency. These choices follow measured project tradeoffs, not a blanket rejection
of parallel or native compilation.

Vite already uses Oxc for ordinary TypeScript/JSX processing. The optional native React Compiler additionally performs
React memoization; enabling it replaces the Babel compiler path. Faster compilation does not by itself establish
faster runtime components.

### Comparison And Evidence

The comparison used Vite 8.3.5, Babel 8.1.0, `@rolldown/plugin-babel` 0.3.0, `@vitejs/plugin-react` 6.2.1, Babel React
Compiler 1.0.0, and native `oxc-transform-react` 0.156.0 on Windows with Node 24.19.0 and Bun 1.3.13. The native version
matched the React plugin's peer range; its then-latest 0.157.0 did not.
The component and build configuration snapshot is commit `3a9c74d`.

Each variant had a warmup followed by three measured runs, with variant order rotated. Medians include process startup:

| Compiler path               | Vite without declarations | Complete `build` |
| --------------------------- | ------------------------: | ---------------: |
| Babel                       |                    2.71 s |          28.96 s |
| Babel with `parallel: true` |                    3.00 s |          30.29 s |
| Native Oxc                  |                    0.79 s |          27.63 s |

These are local comparison results, not universal performance guarantees. Complete `build` includes source typecheck,
Vite with declaration generation, and emitted declaration checking. Icon generation and the separate Tailwind CLI builds
were outside the timed chain. Declaration generation and checking limited the total benefit of faster JS processing.

**Parallel Babel was not adopted:** worker startup and coordination produced no measured gain at this project size.
The functional Babel preset cannot be sent to workers. The trial preserved its Rolldown filters and environment hooks
while replacing only its `preset` field with `{ plugins: ['babel-plugin-react-compiler'] }`, a serializable preset
object. Output JS and public declarations remained byte-identical to ordinary Babel. Adding configuration complexity
without a speed benefit is not justified. See the [parallel option and discussion](https://github.com/rolldown/plugins/pull/139).

**Native Oxc was not adopted:** replacing the Babel stage with
`react({ include: clientCompilerIncludes, compiler: true })` reduced the JS-stage median by about 71%, but the complete
chain improved by only about 5%, within a visibly variable set of runs. In dev-transform checks, the sampled core Card
lost Fast Refresh instrumentation while retaining it under Babel. This result belongs to the tested client-scoped
configuration; it does not establish that every native integration has that limitation.

Nine additional client modules acquired compiler-runtime imports, and `client.js` grew from 135,975 to 155,323 bytes
(23,906 to 28,081 bytes with the same gzip method). Additional memoization changes the implementation and its cost;
its runtime benefit was not measured. The React plugin marks native compilation experimental and continues to support
the [Babel integration](https://github.com/vitejs/vite-plugin-react/tree/plugin-react%406.2.1/packages/plugin-react#babel-react-compiler).

All three paths preserved public exports and declarations, identical HTML for ten SSR compositions, root imports under
`react-server`, the transitive root boundary, and the client directive. No compiler code escaped into core. These
comparisons rule out the inspected API, SSR, and packaging regressions; they do not prove browser interaction or
hydration equivalence. Those browser checks were not run.

### Conditions For Reconsideration

Revisit parallel Babel when transform work grows enough to amortize workers. Revisit native compilation when a
supported configuration preserves both the client-only compiler scope and Fast Refresh for core components. Compare
diagnostics, memoization output, shipped size, and representative browser interactions and hydration before adopting it.
Measure the complete build as well as the compiler stage; retain no explicit default or extra plugin solely to enable
a new feature.
