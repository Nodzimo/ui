## Dependency Concepts

### Public Entrypoints

- `exports` defines the package public entrypoints and the files consumers are allowed to import.
- Entrypoints separate the RSC-safe API from client APIs and can isolate a coherent specialized client feature graph.
  The source-layer and public-subpath distinction is owned by the
  [specialized entrypoint decision](specialized-client-entrypoints-decision.md).
- `'use client'` is a Next/React client boundary. It must be present on the built public client entry that consumers
  import.
- React Compiler scope controls which source files get compiler runtime output.

### Externalization

- `external` in Vite/Rolldown keeps dependencies such as React out of the bundled library output. It does not remove the
  dependency from runtime; it leaves an import in `dist` for the consumer's bundler/package manager to resolve.
- `external` is a bundler contract. `dependencies` and `peerDependencies` are package-manager contracts.
- Runtime implementation dependencies used by built entrypoints should stay externalized unless the project documents a
  deliberate reason to bundle them. This keeps dependency internals and CommonJS shims out of package artifacts while
  `dependencies` ensures consumers install them.
- The Vite/Rolldown external contract is derived from `package.json` `dependencies + peerDependencies`. Do not maintain
  a separate handwritten external package list for runtime dependencies.
- The external matcher must handle both package roots and subpath imports. A package root such as `@base-ui/react` does
  not by itself cover imports such as `@base-ui/react/select`; the matcher must also accept import ids that start with
  the package name plus `/`.
- Vite/Rolldown calls the external callback for each discovered import id. This is why the helper takes an `importId`
  and returns whether that import should remain external.

### Package Metadata

- Runtime dependencies listed in `dependencies` are installed automatically when a consumer installs this package. If a
  compatible copy already exists in the consumer dependency tree, the package manager may dedupe it; if not, it may
  install a nested copy.
- `peerDependencies` declare dependencies that must be provided by the consuming app. React and React DOM are peer
  dependencies for consumers and dev dependencies for local library development.
- Keep React peer ranges intentionally scoped to React 19 with `19.x` until compatibility with later React majors is
  confirmed.
- Review peer ranges separately after package-manager updates: updating React in both dependency groups can replace
  `19.x` with the exact local dev version. Restore the supported consumer range in `package.json` and the lockfile's
  root metadata; a newer local test runtime alone does not justify narrowing the public peer contract.
- This project intentionally tracks current bleeding-edge tooling. Keep `engines.node` as `26.x` and `engines.bun` as
  `1.3.x` unless the project deliberately moves to a new line. Use exact versions in dev dependencies and lockfiles for
  reproducible local installs; use `x` ranges for public engine/peer lines when the supported contract is the current
  major or minor line.
- A manifest or lockfile update does not prove which compiler a build tool actually loads. Stale nested dependencies
  can shadow a newer root installation. If build output reports an older version, inspect resolution from the importing
  tool and verify a clean installation from the lockfile before adding configuration or another workaround.
- Bleeding-edge dependency policy does not override publishable artifact integrity. TypeScript 7 is the intended
  direction, but the root `typescript` package must stay on the latest working TypeScript 6 line until declaration
  bundling with `unplugin-dts` and API Extractor passes. See
  [TypeScript 7 Native Compiler Incident](typescript-7-native-compiler-incident.md).
- Runtime implementation dependencies used by built components belong in `dependencies`, not `devDependencies`. This
  currently includes `@base-ui/react`, `class-variance-authority`, `clsx`, and `tailwind-merge`.
- Keep those runtime implementation dependencies in Vite/Rolldown `external` as well. Inlining `@base-ui/react` can copy
  `use-sync-external-store` CommonJS shims into `dist/client.js`, which can fail in Next/Turbopack browser chunks with
  dynamic `require` errors.
- Do not make implementation helpers such as `clsx`, `tailwind-merge`, or `class-variance-authority` peer dependencies
  unless they become an intentional consumer-facing contract.
- Do not move a runtime import from `dependencies` to `devDependencies` merely because it is externalized. Externalized
  runtime imports still need to be installable by consumers.
- Recharts and its required `react-is` peer are supplied as runtime dependencies by the chart surface. Do not rely on
  a development tool's transitive detector. The dependency ownership and React compatibility reasoning belong to the
  [Chart decision](chart-component-adaptation-decision.md#runtime-dependencies).
- Packages used only in Storybook stories, examples, tests, or docs belong in `devDependencies`.
- CSS utility sources consumed during package/style builds also belong in `devDependencies`. This includes
  `tw-animate-css`: it is compiled into ready-built/Storybook browser CSS or bundled as definitions inside the public
  `dist/tailwind.css` consumer input. Neither delivery mode leaves an import that consumers must resolve from that
  development dependency. Do not move it into runtime dependencies to publish a raw CSS import graph; use the
  [bundled compiler-input contract](tailwind-consumer-compilation-decision.md#what-the-package-builds).
- Treat `bun run deps:audit` as security visibility, not an automatic mandate to rewrite the dependency tree. First
  check whether direct dependencies are already up to date with `bun run deps:outdated`; if they are, classify audit
  findings by severity, runtime exposure, and whether they affect package artifacts or only development tooling.
- [bun audit](https://bun.com/docs/pm/cli/audit) compares the resolved lockfile tree, including transitive development
  dependencies, with advisory data;
  it does not modify dependencies or establish that an affected code path is reachable. Latest direct releases can
  still resolve vulnerable transitive versions. A permitted transitive refresh may help; a parent package's restrictive
  range or an unavailable fix may require an upstream release or a separately reviewed intervention. Development-only
  findings still need exposure assessment, but do not by themselves establish a vulnerability in the published runtime.
- Do not follow the audit's generic update suggestion blindly. [bun update](https://bun.com/docs/pm/cli/update) respects
  declared ranges; with `--latest`,
  an update can cross the project's intended version boundaries, including the deferred TypeScript upgrade. Updates
  can introduce incompatibilities and leave audit findings unresolved. Inspect the affected dependency chain before
  choosing an update.
- Do not add transitive packages to `dependencies` merely to silence audit warnings.
- Consider `overrides` heavy artillery for transitive vulnerabilities. Use them only after explicit review and
  agreement, especially for critical/high findings or confirmed runtime exposure that cannot wait for upstream fixes.

### Browser Compatibility Data

Browserslist's old-data warning refers to the transitive `caniuse-lite` database, not the installed test browser or a
new browser-support requirement. Refresh it with `deps:update-browserslist`, separately from builds. The
[official updater](https://github.com/browserslist/update-db#readme) also refreshes `baseline-browser-mapping`.
Keep `@latest` on the updater command: a cached older updater can retain obsolete Bun lockfile handling. Its supported
Bun path uses temporary overrides and restores the manifest; review the resulting lockfile rather than adding these
databases as direct dependencies or keeping overrides. This operation does not replace review of normal dependency
updates or change the package's modern-only target.

### Dependency Review Sources

- For adapted components, include the [upstream recipe comparison](shadcn-component-adaptation.md#source-capture-and-cleanup)
  alongside package release notes and the local component contract.
- Keep `.agents/skills/dependency-update-reviewer/references/dependency-sources.md` aligned with direct dependencies,
  peer dependencies, and dev dependencies. When adding a new direct package, add its official repository/docs/changelog
  source and the local review focus.
- Do not pin installed versions in the dependency source map. Version state belongs to `package.json` and the lockfile.
