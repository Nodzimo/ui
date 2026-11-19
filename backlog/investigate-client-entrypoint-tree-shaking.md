---
status: ready
---

# Remove unrelated runtime code from minimal client consumers

## Context

A Vite 8.3.5 SPA with React 19.2.8 and Base UI 1.7.0, built from a fresh package tarball, retained code attributed to 78
Base UI modules when importing only `useIsMobile`, `MOBILE_BREAKPOINT`, and `MOBILE_MEDIA_QUERY`. Importing the existing
`SHEET_CONTENT_SIDES` instead retained the same Base UI module set. A core-only `Card` consumer retained none.
This is an observed client-entrypoint efficiency problem, not evidence that the new hook introduced Base UI dependencies.

The same comparison is relevant to Calendar locales: importing only `ru` through `/client` retained more code than
its direct upstream subpath, while the tested `Calendar` plus `ru` composition and unrelated Button import did not
grow after the locale re-export. Only Russian and the upstream default English locale remained in the localized
Calendar probe. Include a locale-only entry when investigating the general retention cause.

The package's own JS keeps runtime dependencies external. That boundary does not establish consumer tree-shaking
efficiency. The exact retention cause remains unresolved. Neither the two-entrypoint architecture nor missing
`sideEffects` metadata is a proven cause; do not apply blanket metadata that could discard required initialization.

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
