## Storybook MDX React Proxy Incident

### Current Status

The proxy plugin and runtime module were removed after production verification on Storybook `10.6.5`, Vite `8.3.5`,
and Rolldown `1.2.16`. `.storybook/vite.config.ts` now registers only `tailwindcss()`.

The first release that resolved the failure is unknown. A control build with the current Storybook and project
configuration also passed without the proxy on Vite `8.2.1` and Rolldown `1.2.1`, loaded in an isolated process without
changing project dependencies. This rules out claiming that Vite `8.3.5` was required to resolve it; it does not
identify
which earlier dependency or configuration change did. The implementation below is historical, not current setup
guidance.

### Original Failure And Workaround

- Storybook 10.4 with React 19, Vite/Rolldown, `@storybook/addon-docs`, and the custom dark-mode Docs container had a
  production-only Docs bundling incident in this project. The development Storybook can work while the static
  `storybook build` output fails only on Docs pages with React minified error #130. The confirmed local failure mode was
  Storybook's `DocsRenderer` dynamically importing `@mdx-js/react`, Vite/Rolldown rewriting that dynamic import to the
  main iframe chunk, and the expected named `MDXProvider` export not being available from that chunk. Story pages kept
  working because the crash was inside the Docs renderer path.
- The workaround was isolated in `.storybook/build-plugins/mdx-react-proxy-plugin.ts` plus
  `.storybook/build-plugins/mdx-react-proxy.ts`, registered from `.storybook/vite.config.ts` as a normal Vite
  plugin next to `tailwindcss()`. It narrowly rewrote the dynamic `import("@mdx-js/react")` from Storybook
  addon-docs to a local proxy module re-exporting `MDXProvider` and `useMDXComponents` from `@mdx-js/react`. This was
  intentionally Storybook-only, left the publishable library build unaffected, and was preferable to patching
  `node_modules`, disabling Docs, removing the custom Docs container, or adding runtime monkey patches.
- The concrete config import used `./build-plugins/mdx-react-proxy-plugin.ts`: the explicit `.ts` extension supported
  Vite's native config loader rather than depending on extensionless directory resolution.
- The two files separated Node/Vite build-time code from the browser-runtime module dynamically imported by Docs.
  Pointing the rewrite at the plugin or merging the files would mix `node:url` and `vite` with browser code.
- The proxy used the normal `@mdx-js/react` package import instead of a relative path into `node_modules`, avoiding
  coupling to package-manager layout.

Former plugin implementation:

```ts
import {fileURLToPath} from 'node:url'
import type {Plugin} from 'vite'

const MDX_REACT_PROXY_PATH = fileURLToPath(
    new URL('./mdx-react-proxy', import.meta.url),
)

const MDX_REACT_PROXY_IMPORT = MDX_REACT_PROXY_PATH.replaceAll('\\', '/')

export function mdxReactProxyPlugin(): Plugin {
    return {
        enforce: 'pre',
        name: 'storybook-mdx-react-proxy',
        transform(code, id) {
            if (
                id.includes('@storybook/addon-docs') &&
                code.includes('import("@mdx-js/react")')
            ) {
                return code.replace(
                    'import("@mdx-js/react")',
                    `import(${JSON.stringify(MDX_REACT_PROXY_IMPORT)})`,
                )
            }
        },
    }
}
```

Former runtime module:

```ts
export {
    MDXProvider,
    useMDXComponents,
} from '@mdx-js/react'
```

The former config imported `mdxReactProxyPlugin` from `./build-plugins/mdx-react-proxy-plugin.ts` and registered
`plugins: [tailwindcss(), mdxReactProxyPlugin()]`. Both modules and this registration were removed together.

### Removal Evidence And Regression Check

Without the plugin, production `DocsRenderer` loads a chunk supplying `MDXProvider`; a dedicated proxy chunk is no
longer required. Button Docs and Spinner Docs rendered after reloads without React `#130` or MDX export errors.
Ordinary Button stories and the raw-Markdown doctrine page also worked; light/dark switching kept heading positions
stable. Full and `--test` builds passed, but the full production build and browser checks established that Docs worked.

For future regressions:

1. Run `bun run storybook:preview`; it builds and serves the full static site at `http://localhost:6007`.
2. Open Button Docs and Spinner Docs with the browser console visible, then reload each page.
3. Confirm examples and property tables render without React `#130`, `Element type is invalid`, or MDX export errors.
4. Switch light/dark themes and open an ordinary Button story. A working dev server or `--test` build alone is
   insufficient evidence for this production-only incident.

If the failure returns, inspect the generated MDX import and exports before restoring the historical code.

### Related Upstream Reports

- [Storybook #32604](https://github.com/storybookjs/storybook/issues/32604) reports React `#130` in Angular MDX Docs;
  its discussion concerns Docs block usage, not this local missing-export path.
- [Storybook #24792](https://github.com/storybookjs/storybook/issues/24792) reports a missing `useMDXComponents`
  export; its discussion includes module-resolution and shim workarounds.

These reports preserve the original investigation context. They do not establish this project's root cause or first
fixed release; removal rests on the local production checks above.
