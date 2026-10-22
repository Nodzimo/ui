## Tailwind Consumer Compilation Decision

### Decision And Scope

NUI offers two component-style delivery modes:

- **A compatible Tailwind application compiles NUI and application utilities together.** Import
  `@nodzimo/ui/tailwind.css` into the application's Tailwind input. This is the recommended integration for Tailwind
  consumers.
- **An application that needs ready-built CSS imports `@nodzimo/ui/styles.css`.** No consumer Tailwind compiler is
  required. The existing stylesheet remains a supported package artifact.

The new mode extends the package. It does not change React exports, component recipes, token names, dependency
classification, or the optional foundation contract. Authors continue to write ordinary structural Tailwind classes
and NUI-prefixed semantic utilities. Consumers can intentionally override component styles through `className` and
runtime tokens.

This decision supersedes the earlier acceptance of independent package/application utility generation in the
[consumer theme integration decision](tailwind-consumer-theme-integration-decision.md). The theme-only export remains
available; it is no longer the recommended complete integration for a Tailwind application.

### Confirmed Failure: An Unrelated Popover Changed Toast Width

A consumer using default Tailwind behavior loaded ready-built package CSS before its application CSS. Toast worked in
Storybook but collapsed in that consumer, including after a fresh package build and clean reinstallation.

The relevant viewport recipe contained `w-auto` and `sm:w-full`. The consumer used `w-auto` on a separate Popover. Its
Tailwind build consequently generated another `.w-auto` rule. At desktop widths the effective order was:

```text
/* Package stylesheet, utilities layer. */
.w-auto {
    width: auto;
}

@media (width >= 40rem) {
    .sm\:w-full {
        width: 100%;
    }
}

/* Later application stylesheet, same layer. */
.w-auto {
    width: auto;
}
```

The two width selectors have equal specificity. A media condition controls when a rule applies; it does not increase
selector specificity. The later application `.w-auto` therefore won on the Toast viewport, which already carried that
class. The Popover did not transfer its `className` to Toast. It caused a shared selector to be emitted into another
global stylesheet. CSS import paths and React component ownership do not scope that selector to its original usage.

NUI-prefixed semantic utilities and `--nui-*` variables prevent collisions in their own token namespace. They do not
namespace ordinary structural selectors such as `.w-auto`. Likewise, a portal changes DOM placement, not the global
matching behavior of a class selector.

Measured viewport width became zero, and the Toast item remained an approximately two-pixel strip. Disabling only the
later application width declaration restored the expected 384px viewport and item. Restoring it reproduced the
collapse. This established causality rather than inferring it from duplicate class names.

The upstream application-oriented component recipe normally participates in one application Tailwind build, as it did
in Storybook. Copying that recipe into a styled package while independently compiling its consumer changed the CSS
integration boundary. A correct upstream recipe and a working Storybook were therefore insufficient evidence that two
separately generated utility sets would compose correctly in a consumer.

The portal was body-mounted without an intervening containing-block anomaly. The loaded installed artifacts were
checked against the package build. Neither a stale installation, Preflight, z-index, nor missing foundation scopes
explained the failing width. A previous report that reinstalling helped was not the current result.

### Why Shared Compilation Fits This Package

With one Tailwind compilation, the scanner sees application classes and the package's built JavaScript. Tailwind emits
one ordered utility set, including base rules and responsive/state variants. Adding `w-auto` elsewhere in the
application no longer appends a second independent `.w-auto` after the package's `sm:w-full`.

This removes the confirmed cross-build ordering failure while preserving the authoring model, styled components,
semantic tokens, and intentional consumer overrides. It requires no source-wide prefix migration, custom CSS
processing, extra consumer animation dependency, or change to the existing ready-built delivery mode.

The alternative delivery is useful beyond Toast: Tailwind applications can use their normal compiler for the package
and application together, while other applications retain ready-built styles. This is the preferred solution under
these requirements, not a claim that every component library must use this architecture.

### Consumer Connection

For a compatible Tailwind 4 application, import one application stylesheet from the framework's usual global entry.
At the top of that stylesheet use:

```text
@import "tailwindcss";
@import "@nodzimo/ui/tailwind.css";
```

Keep the application's Tailwind integration, such as `@tailwindcss/vite`, enabled. It performs the actual common
compilation. Application CSS and deliberate token overrides follow these imports.

Remove the separate component `@nodzimo/ui/styles.css` import and replace the theme-only import with `tailwind.css`.
Do not load all three together: `tailwind.css` already carries the theme and shared library definitions, and adding
ready-built component utilities would restore two independently ordered utility sets. Reinstalling a package without
changing this connection does not migrate an application.

For ready-built delivery, import `@nodzimo/ui/styles.css` once before application overrides. Non-Tailwind consumers
receive styled components and runtime tokens without processing compiler directives. The retained
`@nodzimo/ui/theme.css` export provides mappings only; the historical `styles.css` plus independently compiled
application/theme arrangement does not gain collision isolation merely because its imports are correctly ordered.

Scoped foundations remain opt-in in either mode. `@nodzimo/ui/globals.css` is also independently optional: it adds
document foundation rules, not another component utility set, and can be imported after the selected component-style
input. It relies on runtime tokens supplied by either mode. See the
[global foundation decision](global-foundation-stylesheet-decision.md).

Compatibility is with the Tailwind directives, utilities, and variants used by the package. Acceptance used Tailwind
4.3 tooling; the contract does not require package and consumer manifests to pin identical patch versions.
Do not infer support for every older Tailwind 4 release from the major number alone. Applications deliberately changing
standard spacing, breakpoints, typography, or global CSS own the resulting design changes. Shared compilation is not
Shadow DOM isolation from host CSS.

### What The Package Builds

```text
src/index + src/client ────────────── Vite ────────── dist/ui.js, dist/client.js, internal chunks
                                             └─── bundled public declarations
src/tailwind.css + CSS imports ───── Vite ────────── dist/tailwind.css (compiler input)
src/globals.css + src/styles.css ──── Tailwind CLI ── dist/globals.css, dist/styles.css (browser CSS)

consumer Tailwind input + dist/tailwind.css
  + consumer source + package dist JavaScript ────── consumer Tailwind ── final browser CSS
```

`src/library.css` remains the shared source of runtime values, foundation recipes, theme mappings, animation utilities,
and vendored extensions. Vite follows the CSS imports from `src/tailwind.css` and bundles them into one self-contained
`dist/tailwind.css`, retaining Tailwind directives for the consumer. This is packaging compiler input, not generating
the final component utility CSS twice.

The public `./tailwind.css` export maps to that artifact. Existing `files` coverage of `dist` is sufficient. The only
published file under `src` remains `src/theme.css`; library and extension sources are not added as separate package
files or exports. `tw-animate-css` remains a development dependency because its definitions are bundled during package
build. The consumer does not resolve an import of that package from the delivered input.

The existing `build:js` command emits the new artifact. `build:all` still runs Vite before the CLI browser-CSS builds,
because Vite cleans `dist`. Vite watch owns changes to the new compiler input and its CSS import graph; the existing
CLI watch retains its documented scope. No separate build command, inlining script, copy step, or watcher was added.

### Why The New Input Has Two Source Directives

```text
@import "./library.css";

@source "../dist/**/*.js";
@source inline("{hover:,active:,group-hover:,}nui-animate-paused");
```

`@source "../dist/**/*.js"` explicitly registers the installed package's built components. Dependencies under
`node_modules` are normally ignored by automatic source detection. Relative to the published `dist/tailwind.css`, this
path resolves to the same package's `dist` JavaScript, including internal chunks. It also names the package output
directory from the source entry's location. It does not expose TypeScript source or scan Storybook, and the consumer
does not need to write a dependency path of its own. Build/package artifacts must exist before testing consumption.

`@source inline(...)` preserves the promised base, hover, active, and group-hover forms of `nui-animate-paused`, even
when the built React components do not use them. It is a Tailwind safelist, not React inline styling. Its repetition in
`src/styles.css` and `src/tailwind.css` is intentional: these are alternative compilation inputs with different scan
roots. Both must deliver that small public utility contract. Do not move their source policies into the shared theme
or safelist every token/variant combination.

### Vite Inputs And Explicit CSS Settings

`build.lib.entry` retains the two JavaScript entries through `libraryEntries`. The declaration plugin reads this map;
putting the CSS entry there produced an unwanted empty `tailwind.d.ts` in local verification.

`build.rolldownOptions.input` is the actual bundler input map. It reuses the JavaScript entries and adds
`tailwind: 'src/tailwind.css'`. This is one existing Vite build, with CSS as an independent input rather than an import
from a React entry. CSS consequently stays opt-in for package consumers, and the JS/declaration entrypoints stay intact.

Both explicit settings change the defaults of this library build:

| Setting              | Reason                                                                                                                                                                                                              |
|----------------------|---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| `cssCodeSplit: true` | Library mode defaults to `false`. Vite rejects a CSS file in the bundler input map with splitting disabled. Enable it to emit the independent compiler-input asset.                                                 |
| `cssMinify: false`   | The artifact contains Tailwind compiler instructions. Preserve them before consumer compilation; let the consumer optimize the final browser CSS. This does not change the CLI's `--minify` for ready-built styles. |

The minification choice is not evidence of a demonstrated Vite syntax failure: the evaluated minified output also
compiled with Tailwind, but Vite's browser CSS minifier reported unknown Tailwind at-rules. Disabling that premature
optimization gives this intermediate artifact a clear responsibility. Do not claim that `false` is a Vite default or
that enabling it was proven to cause the Toast defect. Keep explicit non-default settings only for a concrete purpose;
avoid restating defaults or adding speculative options.

### Tailwind Plugin Ownership

The root Vite plugin was added during the original Tailwind setup. Ready-built CSS later moved to Tailwind CLI, and
Storybook later received its own Vite config. The root library JS graph had no stylesheet import, so its Tailwind
plugin had no production component-CSS artifact to generate.

It was nevertheless incorrect to call the plugin unused everywhere: `vitest.config.ts` inherits the root config.
Removing the root plugin without replacement stopped Tailwind CSS generation in browser tests. A focused computed-size
check exposed the missing CSS; merely rendering a story successfully did not establish styling correctness.

The final ownership is:

| Surface                              | Tailwind responsibility                                                                 |
|--------------------------------------|-----------------------------------------------------------------------------------------|
| Root `vite.config.ts`                | No Tailwind plugin. Bundle JS, declarations, and the uncompiled CSS input through Vite. |
| `vitest.config.ts` Storybook project | Explicit `tailwindcss()` compiles preview CSS for browser tests.                        |
| `.storybook/vite.config.ts`          | Its existing plugin compiles Storybook development and production preview CSS.          |
| Tailwind CLI                         | Compile ready-built package component/global browser styles.                            |
| Tailwind consumer                    | Compile the application's Tailwind input and NUI input together.                        |

This follows the role of the plugin: process CSS in the relevant Vite graph. It does not remove Tailwind from a surface
that needs final browser CSS, and does not require a new plugin or dependency.

The generic root `dev` command is not a separate demo application with an HTML/CSS entry. Use Storybook for component
development and Vite/CLI watch for package artifacts; do not retain a root compiler plugin for a hypothetical page.

### Migrating Intentional Component Overrides

Common compilation restores ordinary Tailwind ordering. Existing consumer overrides may have depended on loading the
application stylesheet after the package stylesheet. Audit those uses rather than treating every changed width as
another packaging defect.

A Dialog's default `sm:max-w-sm` limits desktop width. A consumer's `max-w-lg` or `max-w-none` changes the base
constraint, but does not remove that responsive constraint. `tailwind-merge` correctly keeps utilities with different
modifiers. An enlarged settings dialog therefore needs `sm:max-w-lg`; a fullscreen dialog needs both `max-w-none` and
`sm:max-w-none`. The former can retain the library's mobile viewport margin by replacing its old unqualified width
override. Simply deleting all overrides restores a standard dialog, not fullscreen or content-sized behavior.

This is distinct from the Toast incident: the consumer is intentionally styling the same Dialog here, whereas a class
used on an unrelated element triggered the earlier cross-build ordering defect. Validate responsive, state, group,
data-attribute, and descendant modifiers at the condition where they apply. Changing `className` string order alone
does not set CSS cascade order, and adding `!important` would hide the mismatch.

Dialog is bounded by its recipe rather than intrinsically expanding to arbitrary content. Content-sized presentation
can be configured separately, with an appropriate viewport limit; it is not the default or a replacement for a
fullscreen requirement. Keep semantic boundary styles on application-owned tables/sections. Do not remove them merely
because library Header/Footer parts now own their required defaults, or reintroduce per-portal foundation scopes.

### Alternatives Considered

| Alternative                                                                  | Why It Was Not Selected                                                                                                                                                                               |
|------------------------------------------------------------------------------|-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Repair only Toast with width/importance/specificity changes                  | Can hide one failure while retaining independent utility ordering across all other components. The source recipe was not the causal defect.                                                           |
| Reorder two completed stylesheets or rename their layers                     | Changes which whole utility set wins, without reconstructing one shared base/responsive/state order. Equal-layer ordering was already sufficient to reproduce the defect.                             |
| Prefix every structural utility in component source                          | Requires source-wide changes and continuing prefix discipline in new components, adapters, and class composition. It violates the accepted ordinary-Tailwind authoring requirement.                   |
| CSS Modules, CSS-in-JS, or a different styling system                        | Requires rewriting the established Tailwind component model instead of extending its integration boundary.                                                                                            |
| Make consumer compilation the only delivery mode                             | Removes ready-built styling for applications that do not use Tailwind.                                                                                                                                |
| Publish a raw import graph or source tree                                    | Requires extra shipped source files and makes consumers resolve private extension/animation imports. Moving animation tooling into runtime dependencies would change installation for every consumer. |
| Generate the file with a custom recursive inlining script                    | Reimplements CSS import resolution and adds a separate build/watch maintenance surface. Native Vite import bundling already provides the required artifact.                                           |
| Add separate build scripts, copy jobs, plugins, or exports for each fragment | Creates orchestration and synchronization for something the existing Vite build can emit as one public asset.                                                                                         |
| Pass the new input through Tailwind during library packaging                 | Consumes its compiler directives before the consumer can generate one combined utility set. Keep CLI compilation for the separate ready-built artifacts.                                              |

### Verification And Its Limits

Acceptance used a failing installed-package reproduction, packed consumer inputs, development/production compilation,
and browser geometry. The original Toast failed before the connection changed and worked after common compilation,
including ordinary and Dialog contexts. Responsive Dialog overrides were then corrected and verified on both sides of
the breakpoint rather than accepting a Toast-only result.

Artifact comparisons kept the existing JavaScript, internal chunk, public declarations, and ready-built CSS identical.
Package inspection retained the narrow source whitelist and external runtime dependencies. The new compiler input had
no unresolved CSS imports, while final browser CSS had no unconsumed Tailwind directives and exactly one consumer
Preflight. Public theme utilities, promised custom utility variants, string/callback overrides, themes, and optional
foundation ownership remained intact. Storybook and browser tests passed with explicit plugin ownership.

An application audit covered remaining component overrides and representative production interactions with an isolated
test API. No additional required style migration was found in that consumer. These results validate the selected
integration; they do not certify arbitrary host CSS, customized Tailwind themes, every future compiler release, or a
real backend. Repeatable acceptance checks live in [Verification](verification.md#css-artifacts), not in a transcript
of temporary experiments.

### Primary References

- [Tailwind source detection and external sources](https://tailwindcss.com/docs/detecting-classes-in-source-files)
  describes dependency exclusion, explicit `@source`, relative paths, and inline safelisting.
- [Tailwind directives](https://tailwindcss.com/docs/functions-and-directives) and
  [shared themes](https://tailwindcss.com/docs/theme#sharing-across-projects) describe compiler inputs and shared CSS
  definitions.
- [Vite CSS import bundling](https://vite.dev/guide/features.html#import-inlining-and-rebasing) provides native import
  inlining; [Vite build options](https://vite.dev/config/build-options.html) define bundler inputs, library mode, CSS
  splitting, and CSS minification. The declaration-map distinction and minifier warnings above are local verification
  results, not promises inferred from those options alone.

For current consumption rules, use [Tailwind And Styles](tailwind-and-styles.md). For the exact build responsibilities,
use [Vite Build Notes](vite-build-notes.md).
