## React Compiler Toolchain Decision

### Retain The Babel Integration

Use `reactCompilerPreset()` through `@rolldown/plugin-babel`, with the existing
[client-only compiler boundary](react-compiler-boundary.md), and enable `parallel: true`. Keep the upstream preset;
do not replace it with a handwritten compiler configuration or install `oxc-transform-react` as a project dependency.
Parallel Babel improves the measured JS stage without changing artifacts; native compilation retains the tradeoffs
described below.

Vite already uses Oxc for ordinary TypeScript/JSX processing. The optional native React Compiler additionally performs
React memoization; enabling it replaces the Babel compiler path. Faster compilation does not by itself establish
faster runtime components.

### Earlier Compiler Comparison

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

**The earlier parallel variant was rejected:** worker startup and coordination produced no measured gain at this project
size. Its inline Babel preset could not be sent to workers. The trial preserved its Rolldown filters and environment
hooks
while replacing only its `preset` field with `{ plugins: ['babel-plugin-react-compiler'] }`, a serializable preset
object. Output JS and public declarations remained byte-identical to ordinary Babel. Those measurements did not justify
the extra configuration. See the [parallel option and discussion](https://github.com/rolldown/plugins/pull/139).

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

### Parallel Babel Decision

`@vitejs/plugin-react` 6.3.0 makes `reactCompilerPreset()` serializable by referring to its Babel preset through a module
path. With `@rolldown/plugin-babel` 0.3.1, the only configuration addition is `parallel: true`; the client filter and
upstream environment hooks stay intact. The earlier preset workaround is unnecessary. Function-valued compiler options
still cannot be transferred to workers. See the [fix and discussion](https://github.com/vitejs/vite-plugin-react/pull/1549).

With Vite 8.3.8, Babel 8.1.0, and React Compiler 1.0.0, each variant received a warmup and three measured runs with
alternating order. Medians include process startup:

The accepted configuration and dependency snapshot is commit `1bc8ae3`.

| Build scope               | Serial Babel | Parallel Babel |
| ------------------------- | -----------: | -------------: |
| Vite without declarations |       2.40 s |         1.93 s |
| Complete `build`          |      27.59 s |        26.86 s |

The JS stage improved by about 20%. Complete-build runs overlapped substantially (serial 25.62–28.74 s, parallel
25.63–29.82 s), so their median difference is not evidence of a reliable whole-build speedup. Declaration work remains
the dominant cost. JS, bundled declarations, and the Tailwind compiler input were byte-identical across both variants;
the root graph stayed free of client leaks and the client directive remained present. This supports the one-option
change without claiming browser interaction coverage or faster runtime components.

### Conditions For Reconsideration

Recheck parallel Babel when the workload or build environment changes; a larger project does not guarantee a larger
gain. Revisit native compilation when a supported configuration preserves both the client-only compiler scope and Fast
Refresh for core components. Compare
diagnostics, memoization output, shipped size, and representative browser interactions and hydration before adopting it.
Measure the complete build as well as the compiler stage; retain no explicit default or extra plugin solely to enable
a new feature.
