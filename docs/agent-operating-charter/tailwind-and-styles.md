## Tailwind And Styles

### Tooling Role

- Tailwind is build-time styling tooling, not a runtime dependency of the published React package.
- Keep `tailwindcss`, `@tailwindcss/cli`, and `tw-animate-css` in `devDependencies`. Package build either compiles their
  CSS into ready-built browser styles or bundles compiler definitions into `dist/tailwind.css`.
- Compatible Tailwind consumers use the public `@nodzimo/ui/tailwind.css` input for one common compilation of package
  and application utilities. Its explicit source directive registers package JavaScript; incidental automatic
  detection of dependencies is not the contract.
- Consumers needing ready-built styles import `@nodzimo/ui/styles.css` without compiling library component classes.
  Both delivery modes preserve styled components, semantic tokens, and optional foundations.
- Use the [consumer compilation decision](tailwind-consumer-compilation-decision.md) for the confirmed utility-order
  incident, accepted integration, build reasoning, rejected alternatives, and migration boundaries.

### Preflight Ownership

- The consumer owns the document-wide reset. Published `dist/styles.css` must not contain Tailwind Preflight or another
  global reset.
- Nodzimo UI is primarily developed and visually verified in current Tailwind applications. In that intended baseline,
  the consumer imports Tailwind and receives exactly one consumer-owned Preflight. A consumer may instead use another
  reset, but Nodzimo UI does not promise normalization for a reset-free document, an arbitrary reset, or conflicting
  host global CSS.
- This ownership boundary does not make the package stylesheet incomplete. Component utilities, NUI tokens, animations,
  and opt-in foundation classes are compiled into `dist/styles.css`; only document normalization is left to the
  application.
- Keep broad NUI foundation behavior opt-in through `nui-boundaries`, `nui-surface`, `nui-interactive`, and `nui-links`,
  or the separate `@nodzimo/ui/globals.css` import for document-wide rules.
  These foundations do not replace Preflight. Unscoped rules must remain outside the default runtime stylesheet.
  Required component defaults and contextual inheritance follow
  [Component Foundation Ownership Decision](component-foundation-ownership-decision.md).
- Storybook is a separate application and the visual reference environment for the kit. Its `.storybook/preview.css`
  intentionally imports full Tailwind, including Preflight, while the package artifact does not.

The ready-built `src/styles.css` entrypoint expresses that boundary explicitly:

```text
@layer theme, base, components, utilities;

@import "tailwindcss/theme.css" layer(theme);
@import "tailwindcss/utilities.css" layer(utilities) source(none);
@import "./library.css";
```

The explicit layer declaration preserves Tailwind's standard layer order. Omitting `tailwindcss/preflight.css` is the
Tailwind-supported way to disable Preflight; `source(none)` remains attached to the utilities import because source
detection controls generated utilities.

For the duplicate-reset audit, measured artifact evidence, rejected alternatives, and reasoning failures to avoid, see
[Tailwind Preflight Ownership Decision](tailwind-preflight-ownership-decision.md).

### Runtime Tokens Vs Theme Mappings

- Separate runtime CSS variables from Tailwind theme mappings. A `:root` variable such as `--nui-font-heading`,
  `--nui-background`, or `--nui-spacing-md` is emitted into the built CSS as part of the package stylesheet contract and
  can be read at runtime with `var(--nui-*)`. An `@theme inline` token such as `--font-nui-heading`,
  `--color-nui-background`, or `--spacing-nui-md` teaches Tailwind how to generate utilities such as
  `font-nui-heading`, `bg-nui-background`, or `gap-nui-md`; it is not by itself the public runtime token a consumer
  should read with `var(...)`.
- When a design-system value is a product token that consumers may use directly, define the raw `--nui-*` variable in
  `:root` and map the matching Tailwind utility token in `@theme inline`. Do not define package-facing tokens only in
  `@theme inline`, because that makes them compiler configuration rather than a stable runtime CSS-variable contract.
- Keep raw runtime values in `src/library.css` and Tailwind mappings plus the class-based `dark` variant in
  `src/theme.css`. `src/library.css` imports `src/theme.css` so library and Storybook builds use the same mappings that
  consumers receive through `@nodzimo/ui/theme.css`.
- `--nui-font-heading` is an optional runtime override. Consumers that want a distinct heading family load that font
  themselves and assign its font-family stack to the variable; the default `inherit` value keeps NUI on the surrounding
  application font. The compiled `font-nui-heading` utility must preserve the same inheritance fallback.

For token naming and semantic roles, see [Theme Token Contract](theme-token-contract.md).

### Consumer Tailwind Theme

Choose one component-style delivery mode:

| Public surface             | Purpose                                                                                                                                             |
|----------------------------|-----------------------------------------------------------------------------------------------------------------------------------------------------|
| `@nodzimo/ui/tailwind.css` | Bundled compiler input for compatible Tailwind applications: shared library CSS, mappings, extensions, animations, and package source registration. |
| `@nodzimo/ui/styles.css`   | Ready-built component browser CSS with runtime tokens, animations, and opt-in foundations; no Tailwind compiler required.                           |
| `@nodzimo/ui/theme.css`    | Retained theme-only compiler metadata: mappings and the class-based dark variant; no component styles or runtime palette.                           |
| `@nodzimo/ui/globals.css`  | Optional compiled document-wide foundations, usable with either component-style mode.                                                               |

For a Tailwind application, use one global input and keep the application's Tailwind integration enabled:

```text
@import "tailwindcss";
@import "@nodzimo/ui/tailwind.css";
```

Remove the separate `styles.css` import and replace the old `theme.css` import. The new input includes the theme and
shared library definitions. Loading ready-built component CSS as well would reintroduce independently ordered utility
sets. Application CSS and token overrides follow the imports. The consumer owns Preflight.

For ready-built delivery, import `@nodzimo/ui/styles.css` once before application overrides and optionally add
`@nodzimo/ui/globals.css`. Non-Tailwind consumers do not load compiler-only CSS. Existing Tailwind integrations using
`styles.css` plus `theme.css` retain those exports, but must migrate to common compilation to remove the confirmed
cross-build utility-order risk. Theme-only metadata cannot reconcile two completed utility sets.

`theme.css` remains published unchanged from exactly `src/theme.css`; do not publish the broader source tree or add a
copy job. The new `dist/tailwind.css` is a transformed bundle, so it has a different reason to live in `dist`.

Both component-style modes supply plain foundation selectors such as `nui-link`; these do not belong in theme-only
metadata. Foundations remain optional for application HTML and are not required around components or portals. See
[Global Foundation Stylesheet Decision](global-foundation-stylesheet-decision.md).

The consumer generates used NUI utilities on demand; do not safelist the token matrix. Compatibility and responsive
override migration are defined in the
[consumer compilation decision](tailwind-consumer-compilation-decision.md#consumer-connection). The earlier
[theme integration decision](tailwind-consumer-theme-integration-decision.md) preserves why runtime values and compiler
mappings remain separate concepts.

### CSS Entrypoints

- Do not import `src/styles.css` from `src/index.ts` or `src/client.ts` just to pull CSS into the JS graph. The library
  has separate core and client JS entrypoints, and global styles should remain an explicit stylesheet import.
- Vite's bundler inputs include `src/tailwind.css` alongside the two JavaScript entries. Keep only JS in `lib.entry`
  for declaration generation. The root build bundles compiler CSS without the Tailwind plugin; Storybook and Vitest
  keep explicit plugin instances where preview CSS must compile. See [Vite Build Notes](vite-build-notes.md).
- Tailwind CLI still compiles `src/globals.css -> dist/globals.css` and `src/styles.css -> dist/styles.css`, with
  `--minify`. Vite's `cssMinify: false` applies to the intermediate compiler input, not these browser artifacts.
- Keep the stylesheet architecture split by role:
    - `src/theme.css` is the public Tailwind compiler contract: NUI theme mappings and the class-based `dark` variant.
      It is imported by `src/library.css` and published unchanged as `@nodzimo/ui/theme.css`.
    - `src/library.css` is the shared library style contract: raw light/dark NUI values, CSS variables, and foundation
      classes, including the shared link recipe. It imports `./theme.css` and shared CSS-first utility sources, but does
      not import Tailwind itself.
    - `src/styles.css` is the publishable package stylesheet entrypoint. It imports Tailwind theme and utilities without
      Preflight, imports `./library.css`, scans `src`, and excludes colocated stories and Markdown/MDX documentation.
    - `src/tailwind.css` is the additional consumer compiler entrypoint. It imports `./library.css`, registers built
      package JavaScript, and repeats the small public utility safelist. Vite bundles it without resolving Tailwind
      directives into browser CSS.
    - `src/globals.css` is the optional global entrypoint. It references Tailwind and the NUI compiler theme without
      including their CSS, and compiles its explicit base rules without component scanning. It must not be imported
      into `styles.css`, `library.css`, or JavaScript entrypoints.
    - `.storybook/preview.css` is the Storybook application stylesheet entrypoint. It imports full Tailwind with
      `source(none)`, including Preflight, imports `../src/library.css`, and explicitly scans `src` plus `.storybook` so
      story and preview utilities can be generated.
- Keep the shared imports at the start of `src/library.css`, before local token, foundation, and utility declarations,
  in this order:

```text
@import "tw-animate-css";
@import "./tailwind-extensions.css";
@import "./theme.css";
```

`tw-animate-css` supplies animation utilities such as `animate-in`, `animate-out`, `fade-in-*`, `zoom-in-*`, and
`slide-in-*`. The vendored shadcn extensions supply shared state variants, orientation variants, and CSS-first
utilities. Importing both through `library.css` makes them available to ready-built CSS, the bundled consumer compiler
input, and Storybook without duplicate entrypoint imports. Neither source is separately exported to consumers.

- These inputs serve different artifacts and environments. A consumer chooses common compilation or ready-built
  component CSS; it does not concatenate both component utility sets. Storybook continues to own its application CSS.

The global entrypoint's layer order, reference imports, intentional recipe repetition, and one-command build/watch
contract are defined in the [global stylesheet decision](global-foundation-stylesheet-decision.md).

For provenance, variant semantics, rejected dependency and partial-copy alternatives, build behavior, measured output,
and the update procedure, see
[Tailwind shadcn Extensions Decision](tailwind-shadcn-extensions-decision.md).

### Source Detection

- The ready-built and Storybook Tailwind imports use `source(none)` with explicit scan roots. The consumer compiler
  input does not import Tailwind itself; it adds `@source "../dist/**/*.js"` for the dependency classes that automatic
  consumer detection normally ignores. Keep those source policies at their respective entrypoints.
- `src/styles.css` should exclude Storybook story files from Tailwind v4 source detection with
  `@source not "./**/*.stories.*";` so story-only preview classes do not inflate `dist/styles.css`. Keep this exclusion
  in the package entrypoint, not in `src/library.css`, because Storybook needs Tailwind to see story-only preview
  utilities such as layout gaps, grid helpers, and comparison-canvas classes.
- The same package entrypoint excludes documentation with `@source not "./**/*.{md,mdx}";`. Code fences and MDX
  examples can contain valid Tailwind candidates even when JavaScript does not import the documentation. Keep this
  filter local to the package CSS build; Storybook must retain its own scan of documentation examples. See
  [Component Documentation Decision](component-documentation-decision.md#css-source-isolation) for the reproduced
  failure and the isolation checks.
- The package CSS entrypoint should declare Tailwind's layer order, import `tailwindcss/theme.css`, import
  `tailwindcss/utilities.css` with `source(none)`, and import `./library.css` before `@source` directives. Do not
  restore the full `@import "tailwindcss"` or add `tailwindcss/preflight.css`; either would put the reset back into
  `dist/styles.css`.
- Tailwind v4 `@utility` registers a utility with Tailwind, but does not by itself guarantee that the utility or its
  variants are emitted into `dist/styles.css`. Public NUI utilities belong in `src/library.css`; class forms promised to
  consumers but not used in package source must be safe-listed in `src/styles.css` with Tailwind's official
  `@source inline(...)` syntax. Example: define `@utility nui-animate-paused { animation-play-state: paused; }` in
  `src/library.css`, then safelist `@source inline("{hover:,active:,group-hover:,}nui-animate-paused");` in
  both `src/styles.css` and `src/tailwind.css` so the same public forms exist in either component-style mode. The
  repetition preserves a public contract across alternative builds; it is not a duplicate runtime import.
- Do not safelist every token-derived utility. The consumer compiler reads the shared mappings from its chosen NUI
  compiler input and generates the application's exact color/radius/spacing classes and variants.
- Plain selectors authored in `src/library.css` are emitted directly and do not need safelisting. The grouped
  `.nui-link, .nui-links :where(a:any-link)` rule is one such runtime CSS contract; it is not a Tailwind `@utility`.
- Use relative CSS imports for local stylesheet entrypoints. `src/styles.css` should import `./library.css`, and
  `.storybook/preview.css` should import `../src/library.css`. Do not route these CSS imports through package/import-map
  aliases unless the CSS toolchain explicitly supports and needs that contract.
- Do not restore Storybook's generated `src/stories` onboarding folder. The colocated story-file exclusion is the
  intended long-term source filter.
- Vite cleans `dist` during `vite build`, so full builds must run JS/type build first and CSS build afterward.
- Design direction: components should be styled and usable by default, but themeable through CSS variables/tokens rather
  than hard-coded project-specific colors long term.

For the link-specific research, selector/cascade rationale, rejected wrapper approaches, and consumer usage, see
[NUI Link Foundation Decision](nui-link-foundation-decision.md).

### Class Naming And WebStorm Autocomplete

- For the external server and portable shared XML setup, follow the
  [WebStorm Tailwind language-server decision](webstorm-tailwind-language-server-decision.md). The fixed server
  preserves conflict diagnostics without rewriting valid variant classes or adding an editor-only project dependency.
- Use `class`, `className`, `classNames`, `classes`, and `*_CLASSES` naming for values that contain Tailwind class
  strings, including string constants, arrays, and object tables such as CVA variant class maps. Reserve `style` and
  `styles` naming for inline style objects, `CSSProperties`, or other non-Tailwind style declarations.
- Keep WebStorm Tailwind autocomplete for non-JSX class tables scoped through the project Tailwind language-server
  `experimental.classRegex` setting. The regex should target variable declarations whose names contain class/className/
  classNames/classes/CLASSES, and should not include `styles`; JSX `className` attributes are already covered by the
  standard Tailwind class-attribute support. The project regex convention is adapted from the practical examples in
  <https://github.com/codewithhridoy/tailwind-autosuggestion-for-custom-classes>.
- WebStorm stores Tailwind language-server settings as escaped JSON inside `.idea/tailwindcss.xml`, which is not
  readable enough to reconstruct the regex later. Keep this human-readable minimal JSON block as the source reference
  for the shared class regex convention:

```json
{
  "experimental": {
    "classRegex": [
      [
        "(?:export\\s+)?(?:const|let|var)\\s+[\\w$]*(?:[Cc]lass(?:Name)?s?|[Cc]lasses|CLASSES|CLASS_NAME|CLASS_NAMES|CLASSNAME)[\\w$]*\\s*(?::[^=]+)?=\\s*([\\s\\S]*?)(?=\\n\\s*(?:export\\s+)?(?:const|let|var|function|type|interface|enum)\\b|$)",
        "(?:^|[:,\\[?]\\s*)'([^']*)'(?!\\s*:)"
      ],
      [
        "(?:export\\s+)?(?:const|let|var)\\s+[\\w$]*(?:[Cc]lass(?:Name)?s?|[Cc]lasses|CLASSES|CLASS_NAME|CLASS_NAMES|CLASSNAME)[\\w$]*\\s*(?::[^=]+)?=\\s*([\\s\\S]*?)(?=\\n\\s*(?:export\\s+)?(?:const|let|var|function|type|interface|enum)\\b|$)",
        "(?:^|[:,\\[?]\\s*)\"([^\"]*)\"(?!\\s*:)"
      ],
      [
        "(?:export\\s+)?(?:const|let|var)\\s+[\\w$]*(?:[Cc]lass(?:Name)?s?|[Cc]lasses|CLASSES|CLASS_NAME|CLASS_NAMES|CLASSNAME)[\\w$]*\\s*(?::[^=]+)?=\\s*([\\s\\S]*?)(?=\\n\\s*(?:export\\s+)?(?:const|let|var|function|type|interface|enum)\\b|$)",
        "(?:^|[:,\\[?]\\s*)`([^`]*)`(?!\\s*:)"
      ]
    ]
  }
}
```
