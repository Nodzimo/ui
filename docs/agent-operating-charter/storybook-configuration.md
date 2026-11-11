## Storybook Configuration

- Storybook is used for component documentation, visual review, and optional testing. It is not part of the library's
  published JS entrypoints.
- Keep `.storybook/main.ts` focused on maintained project addons. Do not add `@storybook/addon-onboarding` or restore
  generated onboarding demo files; component docs should be real colocated stories or intentional project MDX.
- Keep Storybook addon entries in `.storybook/main.ts` mirrored by direct `devDependencies` and by
  `.agents/skills/dependency-update-reviewer/references/dependency-sources.md`. Current intentional third-party
  preview/manager addons include `storybook-dark-mode`, `storybook-addon-pseudo-states`, and `storybook-addon-rtl`.
- Keep Storybook's manager branding on supported APIs: `storybook/theming` for title/link/theme and
  `.storybook/manager-head.html` for head tags such as favicon. Avoid CSS or DOM hacks against Storybook's internal
  sidebar markup for simple branding.
- Keep `.storybook/manager-head.html` as plain HTML. SEO metadata such as `<meta name="description" ...>` is valid
  there, but React-only attributes such as `key` are not useful in this static head snippet and should be omitted.
- Storybook exposes the complete repository `assets` tree under `/assets` with
  `staticDirs: [{ from: '../assets', to: '/assets' }]`. Preserve the source directory structure in public URLs:
  `assets/brand/nodzimo-symbol-icon.svg`, for example, is available at
  `/assets/brand/nodzimo-symbol-icon.svg`. Use that relative path in favicon metadata so deployments under a URL subpath
  remain supported.
- Keep project brand artwork that is not an input to the generated interface-icon pipeline under `assets/brand`.
  Storybook branding should consume the same raw brand asset instead of creating a Storybook-owned copy.
- Storybook uses `@storybook/react-vite`, but it should not inherit the root `vite.config.ts`. The root Vite config is
  for the publishable library build and includes library mode, declaration bundling, externals, and React Compiler
  boundaries. Storybook should point its framework builder options at `.storybook/vite.config.ts` instead.
- Keep `.storybook/vite.config.ts` minimal and Storybook-specific. It should include the Tailwind Vite plugin so
  `.storybook/preview.css` compiles in the preview, but should not include `unplugin-dts`, `build.lib`, package
  externals, or declaration bundling.
- Browser tests also need an explicit Tailwind plugin in the Storybook project in `vitest.config.ts`; the root library
  Vite config no longer supplies one through inheritance. Its job is bundling compiler input. See
  [Tailwind Plugin Ownership](tailwind-consumer-compilation-decision.md#tailwind-plugin-ownership).
- Because Storybook's Vite config is loaded through Vite's native-config compatibility path, use explicit `.ts`
  extensions for its local TypeScript imports. Import build plugins directly from their concrete module files rather
  than through a directory barrel; this keeps the config compatible with native ESM resolution and avoids lint
  exceptions.
- Storybook builder may ignore most `build` options loaded from `viteConfigPath`. Use `.storybook/main.ts` `viteFinal`
  for final Storybook-only Vite overrides such as `build.chunkSizeWarningLimit`.
- Storybook-only display pages and tools that are not package components belong under `.storybook/showcase`. Use this
  for design-system pages such as color palettes, token previews, spacing previews, icon galleries, or other
  Storybook-only UI. Keep colocated component stories beside their components in `src`, but do not put Storybook-only
  showcase components under `src/core` or `src/client`; they are not part of the publishable library source.
- Storybook-only reusable Docs blocks belong under `.storybook/blocks`. These are MDX/Docs presentation adapters, not
  package components.
- Storybook preview infrastructure that powers `.storybook/preview.tsx` belongs under `.storybook/preview-runtime`. Keep
  theme context, Docs containers, preview decorators, and preview wrappers there so `preview.tsx` stays a readable
  configuration entrypoint. Do not name that directory `.storybook/preview`, because it collides with
  `.storybook/preview.tsx` and forces awkward trailing-slash imports.
- Keep Storybook-only Vite build workarounds separate from MDX content directories. The former
  [MDX React proxy](storybook-mdx-react-proxy-incident.md) used `.storybook/build-plugins`; it has been removed after
  production verification and is no longer part of the configuration.
- Keep `.storybook/showcase/**/*.mdx` and `.storybook/showcase/**/*.stories.*` in Storybook's story globs when showcase
  content exists. `.storybook/preview.css` already scans `.storybook` through `@source "."`, so no separate Tailwind
  entrypoint or extra `@source` is needed for showcase files. `.storybook/tsconfig.json` should include `.storybook`
  recursively so showcase TS/TSX helpers are visible to the IDE and Storybook type checks.
- Sort top-level Storybook sections explicitly with `parameters.options.storySort` in `.storybook/preview.tsx`; do not
  encode sidebar order with `01-` / `02-` prefixes in titles. The preferred top-level order is
  `Design System`, `Core`, `Client`, then `*`, with `method: 'alphabetical'` when children should sort alphabetically.
- Use `storybook build` for the public Storybook static site. Keep `storybook build --test` only as an optional testing
  or diagnostics build; do not use it for the deployed docs site unless the project intentionally accepts its
  test-optimized output.
- Import the Storybook stylesheet entrypoint in `.storybook/preview.tsx` with `import './preview.css'`. That CSS
  entrypoint imports full Tailwind with `source(none)`, including its application-owned Preflight. It also imports
  `../src/library.css`, which provides the same `src/theme.css` mappings published to consumers. Explicit source scans
  for `../src` and `.storybook` generate the utilities used only by stories and previews. The published package
  stylesheet intentionally omits Preflight; see [Tailwind And Styles](tailwind-and-styles.md#preflight-ownership). Do
  not import built `dist/styles.css` in local Storybook; Storybook should exercise source CSS during development.
- Do not import `src/styles.css` in Storybook preview. That file is the package CSS entrypoint and intentionally
  excludes `*.stories.*`, `.md`, and `.mdx` from Tailwind source detection. Importing it can make story-only utilities
  such as `gap-10`, `items-end`, `min-h-screen`, or comparison-grid classes silently disappear from the Storybook
  canvas.

### AI Agent Tools

Keep `@storybook/addon-mcp` as a direct development dependency, registered in `addons` and updated with the Storybook
package family. It gives compatible agents access to component documentation, story guidance, previews, and focused
tests. It is development infrastructure, not a published library runtime dependency. The AI APIs are still in preview.

Keep `features.componentsManifest: true` explicit: it is off by default and enables the MCP documentation toolset for
React/Vite. The generated manifest is structured component knowledge derived from stories and extracted prop types;
it is not a replacement for source code or a guarantee that every prop is documented. See the
[MCP setup](https://storybook.js.org/docs/ai/mcp/overview) and [manifest contract](https://storybook.js.org/docs/ai/manifests).

Registration exposes `/mcp` when the Storybook development server runs. Installing the addon does not connect an agent
or automatically run tests. Client connection and tool verification are deliberately deferred in the
[MCP integration backlog](../../backlog/evaluate-storybook-mcp-integration.md). Follow the existing
[verification authorization](verification.md#execution-scope); do not copy upstream instructions that mandate tool or
test calls on every task. The `storybook:tools` and `storybook:skills` scripts remain separate CLI entrypoints; their
presence does not configure an MCP connection.

WebStorm Storybook Connect is a separate IDE integration. Its optional `addon-storybook-sync` package synchronizes
story selection between the IDE and browser; it does not replace `@storybook/addon-mcp`. See the
[WebStorm documentation](https://www.jetbrains.com/help/webstorm/storybook-connect.html).
