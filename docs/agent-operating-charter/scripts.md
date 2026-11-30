## Scripts

### Project-Level Scripts

- `bun run project:audit` is the main audit button. It runs TypeScript checks, Biome checks, dependency graph checks,
  and dependency update visibility checks.
- `bun run project:verify` is the main full verification button. It installs dependencies, runs `project:audit`, builds
  icons, builds JS/types, checks generated declarations, builds CSS, packs `ui.tgz`, and builds the public static
  Storybook. Keep `build:js` here because `project:audit` already runs `build:ts`; the declaration gate runs immediately
  after `build:js` and stops the remaining chain on failure.
- `project:audit` checks source and tools, not a fresh distribution. Do not add an artifact check there that would read
  stale or absent `dist` files.

### Build Scripts

- `bun run dev` starts the regular Vite dev server.
- `bun run preview` starts Vite preview for the built Vite app output.
- `bun run build:icons` regenerates interface icons from `assets/icons` and flag icons from `assets/flags` through their
  focused SVGR profiles, then runs the repository-wide unsafe Biome fix flow. Inspect the complete worktree afterward;
  the formatting step is not restricted to generated output.
- `bun run build` runs TypeScript project checks, the Vite library build, and `check:dist-types` in that order.
- `bun run build:ts` runs TypeScript project checks via `tsc --build`.
- `bun run build:ts-watch` watches TypeScript project checks.
- `bun run build:js` runs the Vite library build, including declaration generation/rollup and bundled
  `dist/tailwind.css`.
  As a low-level command it does not run the separate declaration gate; use `build` for an automatically checked result.
- `bun run build:js-watch` watches the Vite library build, including the consumer compiler input and its CSS imports.
  It does not replace CLI watch for the separate ready-built stylesheets.
- `bun run build:css` builds minified `dist/globals.css` first and `dist/styles.css` second from their matching inputs.
- `bun run build:css-watch` builds globals once, then watches and rebuilds the main stylesheet. Restart it or run
  `build:css` after changing globals. The final-command argument forwarding and minimal script structure are explained
  in the [global stylesheet decision](global-foundation-stylesheet-decision.md#compilation-and-distribution).
- `bun run build:all` regenerates icons, runs the JS/type build, and then builds CSS. Keep CSS after Vite because Vite
  clears `dist`.
- Do not add another Tailwind-input build script or watcher. The new artifact is part of the existing Vite inputs; see
  [Vite Build Notes](vite-build-notes.md#bundled-tailwind-input).

### Storybook Scripts

- `bun run storybook` starts the regular Storybook dev server.
- `bun run storybook:docs` starts Storybook in docs-focused dev mode.
- `bun run storybook:build` builds the full public static Storybook into `storybook-static`.
- `bun run storybook:build-test` is a test-optimized Storybook build script. Do not use it for the public deployment
  unless the project intentionally switches the deployed Storybook to test-mode output.
- `bun run storybook:build-docs` builds the docs-focused static Storybook output.
- `bun run storybook:serve` serves the already-built `storybook-static` directory through `bunx http-server` for
  production-like local runtime checks. `http-server` is intentionally invoked through `bunx` instead of being pinned in
  `devDependencies` while the published package is stale; revisit this if the package is actively maintained again. Keep
  `-c-1` because `http-server` does not support a long `--cache -1` flag in the tested version.
- `bun run storybook:preview` runs the public static Storybook build and then serves `storybook-static`. Use this when a
  bug appears only after deployment or production build; the dev server is not enough for those incidents.
- `bun run storybook:test` runs the Storybook Vitest browser test project in interactive watch mode.
- `bun run storybook:test-run` runs the same project once and exits.
- `bun run storybook:install-browser` installs Playwright's required Chromium revision. Browser setup and execution
  modes are explained in [Storybook Testing](storybook-testing.md).
- `bun run storybook:tools` exposes Storybook's agent tools CLI. For example, `bun run storybook:tools docs list`
  reads component documentation; add `--help` for the available discovery, preview, and test commands. MCP is not
  required. Some tools need a running Storybook; the CLI help identifies those requirements.
- `bun run storybook:skills` prints Storybook's agent workflow guidance. For example,
  `bun run storybook:skills write-story` prints story-authoring instructions. It does not install skills or replace
  the repository's project-local conventions. These wrappers add no dependencies or MCP connection; see the separate
  [MCP configuration](storybook-configuration.md#ai-agent-tools).
- `bun run storybook:upgrade` runs Storybook's upgrade command through `bunx`.

### Package Scripts

- `bun run lib:pack` only packs the current build output as `ui.tgz`; it intentionally does not build. Use it after
  `build:all` or through `project:verify`.
- `bun run lib:link` and `bun run lib:unlink` run Bun's local package link helpers. Prefer published package or tarball
  testing for Next/Turbopack consumers; see [Local Consumer Testing](local-consumer-testing.md).

### Check Scripts

- `bun run check:lint` runs Biome checks.
- `bun run check:deps` runs dependency-cruiser against `src`.
- `bun run check:deps-graph` generates `dependency-graph.svg` from dependency-cruiser output and requires Graphviz
  `dot`.
- `bun run check:dist-types` runs `tsc --project tsconfig.dist.json` on ready-built public declarations, without
  emitting
  files. See [Verification](verification.md) for its strictness, inheritance, and consumer-check limits.
- `bun run check:format` runs only Biome formatting.
- `bun run check:fix` applies safe Biome fixes, formatting, and import organization.
- `bun run check:fix-unsafe` applies unsafe Biome fixes intentionally.
- `bun run biome:migrate` runs Biome's local migration command after a Biome dependency update.

### Cleanup Scripts

- `bun run clean:dist` removes generated distribution artifacts and small generated project files.
- `bun run clean:modules` removes dependency installs.
- `bun run clean:storybook` removes generated Storybook output.
- `bun run clean:all` removes distribution artifacts, generated Storybook output, and dependency installs.
- `bun run clean:ports` uses `fkill-cli` to free the known local development ports: `5173`, `4173`, `6006`, and `6007`.
  Ports must stay prefixed with `:` in the script because bare numbers are process ids for `fkill`.

### Dependency And Publishing Scripts

- `bun run deps:install` installs dependencies.
- `bun run deps:audit` runs Bun's standalone security report for the resolved dependency tree. It is separate from
  `project:audit` and `project:verify`; passing those commands does not imply a clean security report. Interpret findings
  through the [dependency policy](dependency-concepts.md#package-metadata).
- `bun run deps:outdated` checks dependency updates.
- `bun run deps:update` starts Bun's interactive dependency update flow.
- `bun run deps:update-browserslist` refreshes the transitive browser databases through the official updater; see
  [browser compatibility data](dependency-concepts.md#browser-compatibility-data).
- `bun run publish:dry` runs `bun publish --dry-run` to inspect the npmjs package contents without publishing.
- `bun run publish:npmjs` publishes the package to npmjs with `bun publish` using the package's `publishConfig`.
- `bun run publish:who` checks the active npm account through `bun pm whoami`.
- `bun run publish:login` starts npm login through `bunx npm login`, because Bun does not provide a dedicated login
  command.
- `bun run publish:fund` checks package funding metadata through `bunx npm fund`, because Bun does not provide a
  dedicated fund command.
- `bun run publish:fix` normalizes package metadata through `bun pm pkg fix`.

### Release Scripts

- `bun run release:patch` bumps the package patch version with `bun pm version patch`, creating the version commit and
  version tag.
- `bun run release:version` prints the current package version through `bun pm version`.
- `bun run release:push` pushes the current branch and missing annotated version tags with `git push --follow-tags`.
  This triggers the GitHub release workflow, which publishes GitHub Packages and then creates the GitHub Release when a
  single matching version tag is pushed. See [GitHub Releases](github-releases.md).

### Git Helper Scripts

- `bun run git:status`, `bun run git:pull`, `bun run git:stash`, `bun run git:stash-pop`, `bun run git:reset`,
  `bun run git:push`, and `bun run git:normalize` are lightweight local git helpers.
