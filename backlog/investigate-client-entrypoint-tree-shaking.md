---

## status: ready

# Remove unrelated runtime code from minimal client consumers

## Context

A Vite 8.3.5 SPA with React 19.2.8 and Base UI 1.7.0, built from a fresh package tarball, retained code attributed to 78
Base UI modules when importing only `useIsMobile`, `MOBILE_BREAKPOINT`, and `MOBILE_MEDIA_QUERY`. Importing the existing
`SHEET_CONTENT_SIDES` instead retained the same Base UI module set. A core-only `Card` consumer retained none.
This is an observed client-entrypoint
efficiency problem, not evidence that the new hook introduced Base UI dependencies.

The package's own JS keeps runtime dependencies external; its root graph passed the client-leak audit and imported
under `react-server`. Those boundary checks do not establish consumer tree-shaking efficiency. The exact retention
cause remains unresolved; do not treat the two-entrypoint architecture or missing `sideEffects` metadata as a proven
cause, or apply blanket metadata that could discard required initialization.

## Outcome

- A minimal packed-package consumer identifies which top-level initializations and dependency edges retain unrelated
  code, using emitted JS as well as bundler module metadata.
- Hook-only and constant-only consumers no longer retain unrelated Base UI implementations. Preserve intentional
  runtime initialization and verify representative components as well as minimal imports.
- Root/client boundaries, runtime externalization, public imports, declarations, and both CSS delivery modes remain
  intact. Any necessary package-shape change is justified by the reproduced cause before implementation.
- Add an appropriately scoped regression check and preserve the established cause and solution in the owning build
  documentation when resolved.

## Next step

Build and pack the library, then create three separate Vite SPA entries: import and use `Card` from `@nodzimo/ui`;
import and use `SHEET_CONTENT_SIDES` from `/client`; import and use the hook and its constants from `/client`. For the
initial comparison, use `target: 'esnext'`, `minify: false`, and no package-specific aliases or externalization. Inspect
the emitted chunks and modules with nonzero `renderedLength`, then trace retained initialization. Confirm the result
with normal production minification before selecting a fix. Do not use the count of all transformed modules as the
count of shipped modules.

## References

- [Source entrypoints](../docs/agent-operating-charter/source-layout.md)
- [Vite configuration](../vite.config.ts)
- [Dependency and externalization contract](../docs/agent-operating-charter/dependency-concepts.md)
- [Historical Base UI bundling incident](../docs/agent-operating-charter/client-bundle-incident-base-ui-select.md)
- [Consumer testing](../docs/agent-operating-charter/local-consumer-testing.md)
