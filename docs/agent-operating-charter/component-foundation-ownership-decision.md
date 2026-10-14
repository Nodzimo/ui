## Component Foundation Ownership Decision

### Problem And Scope

shadcn's application CSS supplies broad defaults alongside its component recipes. NUI adapted those defaults into
optional scopes in `src/library.css`: `nui-boundaries`, `nui-surface`, `nui-interactive`, and `nui-links`. This lets a
consumer choose where NUI styles apply without restyling unrelated application HTML merely by importing the package.

A descendant selector only reaches elements inside its actual DOM scope. A portal mounted outside a scoped application
wrapper loses those rules, even when its React ancestors remain unchanged. Applying the scopes to `body` reaches
ordinary portals mounted under `body`, but requiring that application-wide choice would defeat scoped consumption.

The incomplete adaptation was leaving some component-owned defaults dependent on optional ancestor scopes. This does
not establish that every portal, layering, or sizing problem has the same cause. Overlay priorities and Toast width
require their own investigations.

### Contract

NUI components must supply required component-owned styling through the package stylesheet and their own recipes.
The consumer imports `@nodzimo/ui/styles.css`; component readiness must not require manually repeating foundation
classes at each usage site. Keep the existing scoped foundations as optional conveniences for consumer-authored HTML.

Preserve the selected shadcn base's behavior, including contextual inheritance. Self-contained styling does not mean
assigning every inherited property directly to each component. Missing explicit color utilities are not by themselves
proof of incomplete styling. The consumer-owned reset remains governed by
[Tailwind Preflight Ownership Decision](tailwind-preflight-ownership-decision.md).

### Compare The Recipe And Its Environment

Use the official component page's Manual installation source for the matching primitive family and style, together
with the documented shared application CSS. Inspect the complete recipe rather than inferring behavior from a demo or
substituting another registry preset. Distinguish source behavior from an NUI-specific policy and record any deliberate
change explicitly.

Classify each relevant declaration before proposing an addition:

- **Direct defaults:** shadcn's global `*` rule applies border and outline colors directly to elements. These colors do
  not inherit. Check whether the component's own utilities already replace them before adding anything.
- **Inherited properties:** the global `body` foreground establishes the initial text color; a closer DOM ancestor
  can replace it. Preserve intentional inheritance instead of fixing the initial body value onto every component.
- **Surface properties:** background does not inherit. A transparent component shows the surface behind it; adding a
  background changes that behavior.
- **Selected application policies:** shadcn documents pointer cursors as optional. NUI's chosen pointer cursor for
  Button must be supplied by Button itself, independently of `nui-interactive`.

For each proposed change, identify the source declaration, the actual rendered element, the effective cascade without
foundation scopes, and the intended override. Check state selectors against the primitive's native and custom render
contracts. Preserve existing disabled behavior unless disabled handling is explicitly in scope.

### Button: First Completed Case

The Base UI Button source on the official page uses explicit transparent borders in the base, a semantic border and
background for `outline`, and explicit focus/invalid border and ring colors. These already exist with NUI tokens.
Neither `ghost` nor `outline` specifies a resting text color. Both inherit from their DOM environment: normally the
application foreground, or a closer surface's foreground. A portalled surface with its own text color supplies that
color to its descendants. React ancestry outside the portal does not supply CSS inheritance.

The accepted correction is only `cursor-pointer` in the existing `buttonVariants` base. Caller `className` remains
merged after the recipe, so `cursor-default` can override it. Existing disabled pointer-event suppression is preserved;
this change does not resolve the separate [disabled-cursor audit](../../backlog/unify-disabled-cursor-feedback.md).

Do not add `text-nui-foreground` to `ghost` or `outline`: it would replace the original contextual inheritance. Do not
add border, outline, ring, or background defaults already supplied by the recipe. Button's `link` variant continues
to select `nui-link` itself, reusing the ready-built recipe without requiring a `nui-links` ancestor.

Verification for this change passed TypeScript, focused Biome, JS/declaration generation, the public declaration check,
and CSS compilation. A focused runtime check confirmed that the recipe includes `cursor-pointer`, caller
`cursor-default` replaces it through `mcn`, and the compiled CSS contains the pointer declaration. Browser verification
of standalone and portalled Button rendering remains pending; the attempted headless browser launch did not complete.

### Next Components And Overlay Contents

Continue in small reviewable steps. Compare a component with and without foundation scopes while keeping the reset,
tokens, and local environment identical. Exercise relevant states, standalone usage, a portalled composition, and a
consumer override. A successful build alone does not demonstrate cascade equivalence.

A styled overlay owns its surface and foreground. Its embedded NUI components retain their own styling and intended
inheritance. Ordinary consumer-authored anchors and buttons inside it need a separate content-styling contract when
the overlay promises NUI defaults for them. Nested portals require their own review because DOM descendant rules do
not follow React ancestry. The implementation of that contract remains unaudited; do not apply all foundation classes
to every overlay, introduce a theme provider, or change surface tokens without demonstrating the need.

Remaining work is tracked in [the component foundation audit](../../backlog/audit-component-foundation-dependencies.md).
An accepted later convenience is a separate opt-in stylesheet for document-wide foundation rules; its delivery is
tracked in [the global foundation stylesheet record](../../backlog/add-opt-in-global-foundation-stylesheet.md).

### Sources

- [shadcn Base UI Button](https://ui.shadcn.com/docs/components/base/button): Manual source and the Cursor section.
- [shadcn theming](https://ui.shadcn.com/docs/theming#default-theme-css): global border/outline defaults and body
  surface.
- [NUI Link Foundation Decision](nui-link-foundation-decision.md): the existing shared link recipe.
