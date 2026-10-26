# Component Documentation Decision

## Purpose

Component guides explain the choices needed to assemble a consistent interface: which variant fits an action, which
component fits a task, and which composition preserves the intended behavior. Autodocs already provides the interactive
examples and prop tables. The design-system doctrine provides the longer reasoning behind the rules.

The guide belongs at the beginning of the existing component Docs page. Readers should not have to find a separate
instruction page before understanding the examples.

## Files And Connection

Keep the guide beside its component and stories:

```text
src/client/components/button/
  button.tsx
  button.stories.tsx
  button.md
```

Use the component's filename stem with `.md`. Import it in the story as `documentation`:

```ts
import documentation from './button.md?raw'
```

Vite's `?raw` import returns the file contents as a string. Add that value to the existing story metadata:

```ts
const parameters = {
    docs: {
        description: {
            component: documentation,
        },
    },
}
```

This illustrates the metadata fragment; merge it into the existing `meta.parameters`, preserving other parameters.
`documentation` is a local naming convention. `docs.description.component` is Storybook's component description slot;
`docs.description.story` describes an individual story.

Keep Autodocs enabled. Preserve existing render functions, Controls, callbacks, and stories. Adding a guide does not
require a new story, a custom Docs template, or a second sidebar entry.

## Showcases And MDX

Standalone pages such as spacing, colors, and icon galleries remain under `.storybook/showcase`. Their MDX pages can
import adjacent Markdown through `?raw` and render it with the `Markdown` Docs block alongside the existing showcase.
The prose and the showcase should remain on the same page.

Plain Markdown is sufficient for prose, lists, tables, and code fences. MDX is appropriate when explanations need to
alternate with live compositions. Use it for that concrete need, rather than replacing working Autodocs by default.
MDX can also read Markdown content; choosing a presentation format does not require embedding every paragraph in it.

## Artifact Boundaries

| Surface                               | Documentation behavior                                                                              |
|---------------------------------------|-----------------------------------------------------------------------------------------------------|
| Library JavaScript and private chunks | No documentation import through runtime entrypoints or barrels                                      |
| Public declarations                   | Stories are excluded by `unplugin-dts`; Markdown code fences are not TypeScript source              |
| Published package                     | Colocated guides under `src` are outside the package whitelist; `docs` remains separately published |
| Static Storybook                      | Imported text is bundled into its story or Docs assets and displayed on the Docs page               |
| Raw file URL                          | A `?raw` import does not create a separately served Markdown file                                   |

Do not import documentation from a runtime component or add documentation paths to public exports. Keeping a file next
to a component does not make it reachable from the library entrypoint. See
[Public Package Shape](public-package-shape.md) and [Vite Build Notes](vite-build-notes.md).

## CSS Source Isolation

Tailwind source detection is independent of JavaScript imports and declaration generation. A fenced JSX example in
Markdown is still text that Tailwind can scan for class candidates.

The package CSS entrypoint `src/styles.css` excludes documentation and stories:

```css
@source "./**/*";
@source not "./**/*.{md,mdx}";
@source not "./**/*.stories.*";
```

The explicit extension set covers both documentation formats. A broad `*.md*` pattern is unnecessary.
Keep these exclusions in `src/styles.css`, not in `src/library.css` or `.storybook/preview.css`.

Storybook imports `src/library.css` through its own `.storybook/preview.css` and scans `src` and `.storybook`
separately.
It must continue to generate styles used by stories and MDX compositions. Excluding a file from the package's Tailwind
scan does not exclude it from Storybook's MDX loader or Storybook's own Tailwind scan.

### Verified Failure And Prevention

An isolated source copy reproduced the failure with documentation-only classes `p-[12345px]` and `hover:m-[23456px]`:

| Check                                                         | Result                                                                                      |
|---------------------------------------------------------------|---------------------------------------------------------------------------------------------|
| Markdown or MDX inside the package scan without its exclusion | Both classes were emitted into library CSS                                                  |
| Same source with documentation excluded                       | Neither class was emitted; CSS was byte-identical to the build without the probe            |
| Full static Storybook build with a test MDX page inside `src` | The page was indexed, its content was bundled, and both styles were generated for Storybook |
| Existing Storybook entries                                    | Preserved                                                                                   |

The actual failure was CSS pollution, not execution of code fences or declaration generation from prose. Library
builds, strict public declaration checks, dependency checks, package inspection, and static Storybook builds also
passed.
The inspected library artifacts contained no documentation text or story imports; the colocated guide was absent from
the package archive.

To recheck this boundary after changing source detection, use a temporary source copy. Build the library CSS without a
probe, then add the two classes in `.md` and `.mdx` files. With exclusions, the output must stay byte-identical.
Removing
the relevant exclusion must emit the classes, proving the test exercises source detection. Build the copied Storybook
with a valid MDX page and confirm its index, content, and stylesheet retain the example. Keep probes out of the working
source tree. See [Verification](verification.md#css-artifacts).

## Ownership

Use [component-docs-writer](../../.agents/skills/component-docs-writer/SKILL.md) for writing and reviewing the guide.
Use [Storybook Story Writing](storybook-story-writing.md) for changes to executable stories. A documentation task does
not imply a story rewrite. Keep broader design reasoning in the [design-system doctrine](design-system-doctrine.md).

## References

- [Storybook Autodocs](https://storybook.js.org/docs/writing-docs/autodocs): descriptions and the existing Docs page.
- [Storybook MDX](https://storybook.js.org/docs/writing-docs/mdx/): Markdown imports and standalone documentation pages.
- [Vite static asset imports](https://vite.dev/guide/assets.html#importing-asset-as-string): `?raw` string imports.
- [Fluent UI Button story metadata](https://github.com/microsoft/fluentui/blob/master/packages/react-components/react-button/stories/src/Button/index.stories.tsx):
  adjacent Markdown descriptions connected to component Docs.
