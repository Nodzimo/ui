## Storybook Build And Public Assets

[`railpack.json`](../../railpack.json) selects `bun run storybook:build` because the default `build` script builds the
library. The Storybook build generates `storybook-static`, which stays out of Git.

The public Storybook is at `https://ui.nodzimo.com`. The build copies the repository `assets` tree to
`storybook-static/assets`, preserving stable download URLs such as `https://ui.nodzimo.com/assets/brand/nodzimo-symbol-icon.svg`.
Asset contents and caching follow the Storybook deployment. Keep application runtime assets and independently versioned
CDN assets on their own delivery paths.
