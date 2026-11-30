## Storybook Testing

- Keep Storybook TypeScript context separate from the library source TypeScript context. A `.storybook/tsconfig.json`
  may extend the app tsconfig so Storybook config files understand Vite CSS imports without adding `.storybook` to the
  library `tsconfig.app.json` include list. Include both `./*.ts` and `./*.tsx` so `main.ts` and JSX-bearing preview
  files are checked together.
- Storybook Vitest/browser testing config belongs in `vitest.config.ts`, merged with the base Vite config when needed.
  Keep `configDir` omitted: the standard `.storybook` directory is resolved from the working directory, and repository
  scripts run from the root. The explicit config-relative path came from the setup template, not a workaround;
  comparing the plugin's resolved configurations with and without it produced identical results. Set it only if the
  config location or invocation changes. See the [plugin options](https://storybook.js.org/docs/writing-tests/integrations/vitest-addon#configdir).
- Use `storybook:test` for interactive watch mode and `storybook:test-run` for a one-shot verification that exits.
  They select the same Storybook test project; `--run` changes execution mode, not test coverage. Vitest also defaults
  to one-shot execution in CI or with non-interactive input. The plugin's `storybookScript` can start the Storybook dev
  server in watch mode; it is not required for the one-shot run. See the [Vitest CLI](https://vitest.dev/guide/cli.html).
- Do not add `setupFiles` for Storybook/Vitest unless the referenced setup file actually exists and contains real
  project setup such as mocks or custom matchers. Storybook preview annotations are handled by the addon path.
- On Windows/local browser testing, keep `test.api.host` explicit as `127.0.0.1` if `localhost` causes Playwright
  `ERR_CONNECTION_REFUSED` against the internal Vitest browser URL. Vitest 5 uses the root `test.api` instead of
  `browser.api`; inline projects inherit the root configuration by default, so omit `extends: true`. See the
  [Vitest migration guide](https://vitest.dev/guide/migration/).
- Playwright's npm package and browser binaries are separate installations. `storybook:install-browser` installs the
  Chromium revision required by the installed Playwright into its user cache, reusing that revision if present.
  Run it on a new environment or after Playwright changes the required revision, not on every build. Chromium matches
  the configured test instance; do not fetch an independently selected latest browser. See [Playwright browsers](https://playwright.dev/docs/browsers).
- A missing Playwright executable concerns browser tests. The build warning about old `caniuse-lite` data concerns
  [Browserslist dependency data](dependency-concepts.md#browser-compatibility-data); installing Chromium cannot fix it.
- A `vitest.init()` deprecation warning seen while running Storybook visual/interaction tests can come from
  `@storybook/addon-vitest` internals. Do not rewrite local config only for that warning unless Storybook documents a
  migration that applies to this project.
