## Storybook Deployment

Coolify serves the public Storybook at `https://ui.nodzimo.com`. The generated `storybook-static` directory stays out
of Git. The build copies the repository `assets` tree to `storybook-static/assets`, preserving stable download URLs
such as `https://ui.nodzimo.com/assets/brand/nodzimo-symbol-icon.svg`. Asset contents and caching follow the Storybook
deployment. Keep application runtime assets and independently versioned CDN assets on their own delivery paths.

- [`railpack.json`](../../railpack.json) selects `bun run storybook:build` because the default `build` script builds the
  library. Railpack selects Bun from `bun.lock` and reads the [tool version ranges](dependency-concepts.md#package-metadata)
  from `package.json`. Mise selects the baseline Bun binary on x64 build hosts without AVX2.
- In Coolify, select **Railpack** and **Static**. Set **Publish directory** to `/storybook-static` with the leading
  slash. Leave `Install command`, `Build command`, and `Start command` empty.
- Set `RAILPACK_NO_SPA=1` with **Available during build**. By default, Railpack detects Vite and packages `dist` for
  Caddy. This flag lets Coolify copy `/storybook-static` from the build image into its Nginx image.
