## Global Foundation Stylesheet Decision

### Purpose And Consumption Modes

NUI separates component-style delivery from two optional foundation scopes:

| Mode                 | Consumer choice                                       | Responsibility                                                                       |
|----------------------|-------------------------------------------------------|--------------------------------------------------------------------------------------|
| Ready components     | Select ready-built CSS or common Tailwind compilation | Components own required defaults and preserve contextual inheritance.                |
| Scoped foundations   | Add selected `nui-*` foundation classes               | Apply defaults to chosen elements or DOM subtrees, including consumer-authored HTML. |
| Document foundations | Also import `@nodzimo/ui/globals.css`                 | Apply the foundation rules across the document without ancestor classes.             |

The global mode is an explicit application-wide choice, not a prerequisite for ready components or a repair for their
missing defaults. A scope on an application wrapper cannot reach a portal mounted outside it; document selectors reach
ordinary body-mounted portals without changing their container or adding a provider. They do not cross iframe or shadow
root boundaries and do not define overlay stacking or geometry.

```ts
import '@nodzimo/ui/styles.css'
import '@nodzimo/ui/globals.css'
```

Import package runtime CSS before application-specific overrides. `styles.css` supplies runtime tokens, component CSS,
animations, and scoped foundations. `globals.css` adds only the global rules and relies on those runtime tokens; it does
not import the main stylesheet, supply another palette, or own Preflight. The example above is ready-built delivery.
For common Tailwind compilation, the application input can instead be:

```text
@import "tailwindcss";
@import "@nodzimo/ui/tailwind.css";
@import "@nodzimo/ui/globals.css";
```

The first two imports select common component-style compilation; the third remains an independent opt-in for document
rules. Do not additionally load package `styles.css` or theme-only `theme.css` in this mode. Runtime tokens come from
the bundled library definitions. See the [consumer compilation decision](tailwind-consumer-compilation-decision.md).
The consumer-owned reset follows the [Preflight ownership decision](tailwind-preflight-ownership-decision.md).

The name `globals.css` identifies document-wide effects and follows shadcn's familiar filename. The package-qualified
import is distinct from an application's own `globals.css`.

### Rules And Upstream Basis

The rules in `src/globals.css` live in `@layer base`:

- `*` supplies the NUI border color and half-opacity outline color directly. It does not create boundary widths.
- `body` receives the background and foreground. Text can inherit from it or a closer ancestor; background does not
  inherit.
- Enabled native and role-based buttons receive a pointer cursor using the existing `:not(:disabled)` selectors.
  This preserves the scoped interactive recipe; it does not add an `aria-disabled` or primitive-state policy.
- `a:any-link` receives the canonical NUI text-link rest, hover, and active recipe. Anchors without `href` are excluded.

The universal and body rules follow shadcn's
[Default Theme CSS](https://ui.shadcn.com/docs/theming#default-theme-css), using NUI token names. The pointer rule
follows
the optional [Base UI Button cursor recipe](https://ui.shadcn.com/docs/components/base/button#cursor); NUI chooses that
behavior as its interactive foundation. The hyperlink recipe is an NUI policy from the
[link foundation decision](nui-link-foundation-decision.md), not a shadcn-wide anchor rule.

Global rules can affect third-party HTML, native controls, and styled anchors: the selector does not exclude anchors
rendered as buttons. Component and consumer utilities retain their later layer priority. Importing globals does not
reconcile contextual description-link recipes or invent presentation exclusions; that separate policy is tracked in the
[hyperlink presentation review](../../backlog/reconcile-component-link-presentation.md).

### Link Specificity And Layer Order

Scoped `.nui-links :where(a:any-link)` keeps the scope class's specificity while adding no weight for the inner
selector.
The global selector uses `a:any-link` directly: `:where(a:any-link)` alone would have zero specificity and lose to
Preflight's `a` rule in the same base layer. Both forms must retain their rest, hover, and active behavior under the
consumer-owned reset. See [Selectors Level 4](https://www.w3.org/TR/selectors-4/#the-any-link-pseudo) for `:any-link`.

Both independently loadable runtime CSS entries declare `@layer theme, base, components, utilities;`. This preserves
the intended layer order even when globals is the first package stylesheet encountered. It does not copy layer contents
or require the declaration in every internal CSS fragment. Avoid `!important` or external component-slot rules to force
foundation precedence.

### Compilation And Distribution

`src/styles.css` remains the ready-built component stylesheet entrypoint. `src/globals.css` is a second input to the
same Tailwind CLI, compiled to `dist/globals.css` and exposed through `package.json#exports["./globals.css"]`.

The global input references `tailwindcss` and `./theme.css` with `@reference`. The former makes standard theme
definitions
available for `@apply`; the latter supplies NUI mappings. Unlike an ordinary `@import`, a reference does not include the
referenced CSS in the output. The browser receives compiled declarations, not `@reference`, `@apply`, or theme metadata.
This is Tailwind's
documented [reference mechanism](https://tailwindcss.com/docs/functions-and-directives#reference-directive).

The global input does not import `library.css`, generate a component utility set, or scan application sources. Its small
foundation declarations intentionally mirror the scoped recipes under different selectors. Keep those declarations
synchronized when their shared policy changes; additional custom utilities, code generation, or runtime composition are
not justified merely to remove this small source repetition. This is distinct from accidentally shipping the main CSS
twice. The scoped and global selectors can intentionally overlap when both modes are selected.

`build:css` compiles globals first and components second, using `&&` so failure stops the build. One command produces
both ready-built browser stylesheets; separate named commands, a new runner, and a second build tool are unnecessary.
Vite emits the additional bundled compiler input during `build:js` and still runs before CLI CSS because it clears
`dist`. Neither runtime CSS entry is imported through a JavaScript entrypoint.

`build:css-watch` remains `bun run build:css --watch`. Bun appends the flag to the final CLI invocation: globals builds
once, then the main stylesheet stays in watch mode. Changes to globals require restarting that command or rerunning
`build:css`; this is an intentional scope limit, not a promise to watch both inputs.

Storybook continues to import `library.css` through its own application CSS entrypoint. It does not import globals
implicitly and retains its own Preflight. The public `theme.css` mappings remain uncompiled and independently available
to consumer tooling; adding globals must not replace them with ready-built CSS.

For artifact, package, consumer-theme, and cascade checks, use [CSS Artifacts](verification.md#css-artifacts).
