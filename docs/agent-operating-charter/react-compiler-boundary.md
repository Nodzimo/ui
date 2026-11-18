## React Compiler Boundary

- React Compiler must not process `src/core`.
- React Compiler is scoped to:
  - `src/client.ts`
  - everything under `src/client/`
- This is configured with `clientCompilerIncludes` in `vite.config.ts`.
- `src/charts.ts` only re-exports modules and needs no compiler transform. Chart implementations remain under
  `src/client/` and keep the existing compiler scope.
- The expected build output:
  - `dist/ui.js` imports `react/jsx-runtime` and must not import `react/compiler-runtime`.
  - `dist/client.js` starts with `"use client";` and may import `react/compiler-runtime`.
  - `dist/charts.js` starts with `"use client";` and contains or reaches compiled Chart implementations. Private chunk
    extraction does not change their execution boundary or make them part of the general `/client` surface.
- If `react/compiler-runtime` appears in `dist/ui.js`, the root entry is no longer RSC-safe.
- If `"use client";` disappears from either client entrypoint, Next will not see that entry's client boundary.

For the broader source boundary rules, see [Core Vs Client](core-vs-client.md). For build-output checks, see
[Verification](verification.md).

The parallel Babel integration, rejected native configuration, measurements, and conditions for revisiting
them are owned by the [React Compiler toolchain decision](react-compiler-toolchain-decision.md).
