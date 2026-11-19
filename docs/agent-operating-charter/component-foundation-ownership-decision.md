## Component Foundation Ownership Decision

### Problem And Scope

shadcn's application CSS supplies broad defaults alongside its component recipes. NUI adapted those defaults into
optional scopes in `src/library.css`: `nui-boundaries`, `nui-surface`, `nui-interactive`, and `nui-links`. This lets a
consumer choose where NUI styles apply without restyling unrelated application HTML merely by importing the package.

A descendant selector only reaches elements inside its actual DOM scope. A portal mounted outside a scoped application
wrapper loses those rules, even when its React ancestors remain unchanged. Applying the scopes to `body` reaches
ordinary portals mounted under `body`, but requiring that application-wide choice would defeat scoped consumption.

The incomplete adaptation was leaving some component-owned defaults dependent on optional ancestor scopes. Scope
coverage alone does not establish the cause of an overlay stacking or sizing problem.

### Contract

NUI components must supply required component-owned styling through the package stylesheet and their own recipes.
The consumer selects ready-built `@nodzimo/ui/styles.css` or common compilation through `@nodzimo/ui/tailwind.css`;
component readiness must not require manually repeating foundation classes at each usage site. Keep the existing scoped
foundations as optional conveniences for consumer-authored HTML. See the
[consumer compilation decision](tailwind-consumer-compilation-decision.md).

The separate `@nodzimo/ui/globals.css` import offers document-wide foundations for applications that choose them.
It does not replace component-owned defaults. See the
[global stylesheet decision](global-foundation-stylesheet-decision.md) for the three consumption modes.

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

### Direct Defaults And Supported Extensions

shadcn's `* { @apply border-border outline-ring/50; }` selects each element directly. It does not pass border or outline
color from `body` or a parent component. The rule supplies colors without creating visible borders or outlines;
visibility also requires the corresponding width and style. `outline-ring/50` colors the CSS outline, not Tailwind's
separate ring effect.

Supply the equivalent NUI color on a component part when its recipe draws a border or outline without a color, or
explicitly supports enabling one through a documented class-dependent recipe. Preserve existing explicit colors,
transparent borders, and state-specific overrides. Check borders, outlines, and rings separately. Include browser-drawn
outlines in officially supported focusable render modes when the recipe retains them; absence of an `outline-*` class
does not prove absence of an outline.

Do not preassign both boundary colors to every component part merely because the upstream universal selector reaches
it. Component readiness guarantees the supplied appearance and supported styling extensions; it does not promise
shadcn defaults for arbitrary borders or outlines added to arbitrary elements by a consumer. Consumers can select a
foundation scope for those additions or specify their own colors.

Semantic color utilities still resolve through runtime tokens. A consumer can override `--nui-border` in a DOM ancestor
to theme descendant component borders. This is custom-property inheritance, not inheritance of `border-color` itself.
Caller classes retain final merge priority so a local border-color utility can replace the component default. `mcn`
takes them last; `ccn(className, ...base)` takes the caller first and merges its resolved value last. See the
[functional className contract](functional-class-name-incident.md).

### Button Styling Contract

The Base UI Button source on the official page uses explicit transparent borders in the base, a semantic border and
background for `outline`, and explicit focus/invalid border and ring colors. These already exist with NUI tokens.
Neither `ghost` nor `outline` specifies a resting text color. Both inherit from their DOM environment: normally the
application foreground, or a closer surface's foreground. A portalled surface with its own text color supplies that
color to its descendants. React ancestry outside the portal does not supply CSS inheritance.

Button supplies `cursor-pointer` in its existing `buttonVariants` base. Caller `className` remains
merged after the recipe, so `cursor-default` can override it. The existing `disabled:pointer-events-none` suppression
remains part of the Button recipe.

Do not add `text-nui-foreground` to `ghost` or `outline`: it would replace the original contextual inheritance. Do not
add border, outline, ring, or background defaults already supplied by the recipe. Button's `link` variant continues
to select `nui-link` itself, reusing the ready-built recipe without requiring a `nui-links` ancestor.

### Card Styling Contract

Card owns `bg-nui-card`, `text-nui-card-foreground`, and `ring-nui-foreground/10`. Its title, content, action, and
footer
retain inherited text; its description owns a muted foreground. Those roles do not require an ancestor foundation.

CardFooter's upstream recipe draws a top border with `border-t` and relies on the universal rule for its color. NUI adds
`border-nui-border` to Footer itself so the separator has the same semantic color outside a `nui-boundaries` scope.

CardHeader's upstream `[.border-b]:pb-(--card-spacing)` adjusts bottom padding when the same Header element carries
`border-b`. NUI preserves this as `[.border-b]:pb-(--nui-card-spacing)`. The conditional padding utility does not create
a border: the consumer's `border-b` supplies its width. Header owns `border-nui-border` to preserve the upstream color
for that supported extension without requiring a foundation ancestor. Default Header still has no visible border.

Header and Footer keep caller `className` last. A consumer can use `border-b border-nui-primary` on Header, for example,
to enable the separator with a different semantic color. Arbitrary Card content is not automatically assigned border
or outline colors, and Card does not select the descendant-link foundation merely by containing anchors.

### Review Procedure And Overlay Contents

For a supported focusable element, inspect the browser/reset focus behavior together with the component recipe and
upstream global CSS. A retained browser outline needs the upstream color when that color comes only from `*`.
An outline suppressed by the recipe needs no added color. Keep any separate ring effect unchanged. The mere existence
of a polymorphic `render` prop does not promise styling for every arbitrary tag or consumer-added `tabIndex`.

Continue in small reviewable steps. Compare a component with and without foundation scopes while keeping the reset,
tokens, and local environment identical. Exercise relevant states, standalone usage, a portalled composition, and a
consumer override. A successful build alone does not demonstrate cascade equivalence.

A styled overlay owns its surface and foreground. Its embedded NUI components retain their own styling and intended
inheritance. Ordinary consumer-authored anchors and buttons inside it need a separate content-styling contract when
the overlay promises NUI defaults for them. Nested portals require their own review because DOM descendant rules do
not follow React ancestry. Establish the content-styling contract from the source and intended NUI behavior before
changing an overlay. Do not apply all foundation classes to every overlay, introduce a theme provider, or change
surface tokens without demonstrating the need.

### Behavioral Parts With A Replaceable Default Element

Inspect the DOM element produced by the primitive, not only the wrapper's JSX. For example, Base UI Popover Trigger
renders a native `button` by default even though the NUI wrapper contains no literal `<button>`. In shadcn's application
environment that button receives the universal outline color; NUI's optional ancestor scope may not reach it.

For an otherwise unstyled behavioral part, distinguish its default element from a consumer-supplied `render` element:

- Without `render`, the wrapper owns the required defaults of its native element.
- With `render`, the replacement owns its presentation. Do not inject native fallback styles into it. This includes
  element and callback forms of `render`; passing a replacement native button also opts into this responsibility.
- This rule does not disable recipes of styled components such as Button or Badge when they use `render`. Their
  appearance is part of their component contract, not fallback styling of a behavioral part.

PopoverTrigger supplies `outline-nui-ring/50` only when `render == null`. Its native button retains the browser outline,
so it needs the color from the upstream universal rule; setting the color does not create a border or a new outline.
No border color is added because this recipe draws no border or supported separator. The enabled default button also
supplies NUI's chosen pointer cursor through `!state.disabled && 'cursor-pointer'`. This cursor is an NUI policy, not a
mandatory shadcn application default. Keep text inheritance and transparent background intact.

CollapsibleTrigger follows the same native-default rule, but resolves cursor availability through
`restProps.disabled ?? state.disabled`. In
[Base UI 1.9.0](https://github.com/mui/base-ui/blob/v1.9.0/packages/react/src/collapsible/trigger/CollapsibleTrigger.tsx),
the callback receives Root's state while the actual button uses its own `disabled` prop when supplied, falling back
to Root's value. Checking only `state.disabled` would therefore give an explicitly disabled Trigger a pointer cursor
under an enabled Root. This expression matches the primitive's precedence for styling; Base UI still owns interaction.
Recheck that precedence and the callback state when updating the primitive rather than copying this expression to
other triggers. Collapsible Root and Content require no additional boundary colors.

Use one primitive JSX return and its state-aware `className` callback. Resolve a caller's string or function-valued
`className` with the same primitive state, then pass that result last to `mcn` after the applicable defaults. This
preserves the Base UI state callback contract and permits ordinary `cursor-default` or an outline-color utility to
replace defaults. Keep `render` and remaining props forwarded; do not narrow their upstream types to avoid resolution.

Unconditional Trigger utilities are not safe fallbacks for a replacement Button: Base UI merges the replacement's
classes before Trigger classes, and Button's subsequent class composition can let Trigger defaults erase replacement
overrides.
An `enabled:cursor-pointer` default also has higher selector specificity than an ordinary `cursor-default`, even if
both survive class merging. Using primitive disabled state avoids that override trap without adding pointer-event
suppression or changing disabled interaction. Keeping defaults local avoids external slot-selector CSS and duplicated
render branches. These are the reasons for the selected implementation, not a claim that upstream supplies this recipe.

For every analogous part, verify the default DOM tag, drawn/retained boundaries, disabled state, and actual presentation
owner before applying the pattern. Check absent/string/function `className`, enabled/disabled state, no replacement,
element and callback replacements, and explicit overrides on both the wrapper and replacement. Check resulting classes
and browser styles, including keyboard focus outside foundation scopes and inside a portalled composition. A simple
`render` prop inventory does not establish a defect, and a passing class merge does not establish visible CSS priority.

PopoverContent already owns its popover surface, foreground, and ring color; its outline is hidden. Header and Title
inherit its foreground, while Description supplies muted text. Completing Trigger does not require foundation classes
on the popup or change overlay layering.

### Dialog Styling Contract

DialogTrigger and the public DialogClose apply the replaceable default-element contract above: their default native
buttons own `outline-nui-ring/50` and an enabled pointer cursor, while replacements own presentation. Their
string/function `className` contracts remain intact. The built-in close controls in DialogContent and DialogFooter
already render NUI Button and keep that Button's styling. The X icon stays decorative because adjacent `sr-only` text
supplies the close button's accessible name.

DialogContent owns its popover background, foreground, and explicit ring color, with `outline-none`. Header and Title
retain contextual text inheritance. Footer draws `border-t`, so it owns `border-nui-border` rather than relying on the
upstream universal selector. Caller classes remain last and can override the separator color.

DialogDescription's upstream recipe styles direct child anchors through `*:[a]`: an underline, offset 3, and foreground
on hover. NUI preserves that contextual appearance and supplies `*:[a]:outline-nui-ring/50` for the retained browser
focus outline, as FieldDescription does with `[&>a]`. Neither selector is an application-wide universal rule; each
selects direct child anchors of its own description. It does not style arbitrary nested links throughout the dialog.

These contextual recipes are not equivalent to the canonical `nui-link`/`nui-links` recipe. Foundation completion
restores required direct defaults; replacing a contextual link design or promising a hyperlink scope over arbitrary
overlay content is a separate presentation decision. Do not silently add `nui-links` to overlays or substitute its
recipe while correcting a missing border/outline color. See the
[NUI link decision](nui-link-foundation-decision.md) for the canonical appearance and scope semantics.

### Tooltip And Sheet Styling Contracts

TooltipTrigger follows the replaceable default-element contract, but Tooltip's `disabled` suppresses tooltip behavior;
it does not disable the underlying button. Its native fallback therefore supplies the pointer cursor without a
`state.disabled` test. SheetTrigger and SheetClose use Dialog's actual disabled button state and supply the pointer
cursor only while enabled. All three supply native outline color only without `render`; replacements own presentation.

TooltipContent and SheetContent retain a browser outline on their focusable popup elements, so each owns
`outline-nui-ring/50`. This supplies color, not an additional focus ring. Tooltip owns its popup and arrow colors.
SheetContent also owns `border-nui-border`: its side-specific selectors draw border widths and must not depend on an
optional ancestor boundary scope for color. Their foreground and surface utilities already supply those defaults.

Sheet's `left` and `right` sides remain physical placements, including motion and the border facing the page. Only
the built-in close button follows inline end. Tooltip preserves the distinction between physical `left`/`right` and
logical `inline-start`/`inline-end` for placement, arrow positioning, and motion. RTL adaptation must not reverse a
consumer's explicitly physical side.

### Sidebar Styling Contract

Sidebar's ordinary desktop container draws physical side borders without choosing a color in the source recipe.
NUI supplies `border-nui-border` in that branch, matching the upstream universal border default. Do not substitute
`border-nui-sidebar-border` merely because both theme values currently match: the source owns an explicit sidebar
color for submenu borders and floating rings, which remain separate recipes.

Rail is a native button that retains its browser outline, so it owns `outline-nui-ring/50`; this adds color without
adding an outline width or a focus ring. GroupAction, MenuButton, and MenuAction are styled controls and include the
chosen NUI pointer cursor in their recipes, including their existing render composition. They are not unstyled
behavioral fallbacks requiring a `render == null` condition. Existing disabled behavior and caller override priority
remain intact. Other parts retain their explicit surfaces, inherited foreground, hidden outlines, or the defaults of
the composed NUI component rather than receiving speculative boundary colors.

### Badge Browser Outline Contract

shadcn documents rendering Badge as an anchor through `render`. Badge's recipe draws a focus ring but does not suppress
the anchor's browser outline. Under shadcn's shared `*` rule, that retained outline receives `outline-ring/50` directly.
Outside an NUI foundation scope, the same anchor would retain its outline without that semantic color.

```tsx
<Badge>Status</Badge>
<Badge render={<a href="/details"/>}>Details</Badge>
```

The first usage is a non-focusable span. The second is a native link with browser keyboard-focus behavior. Inspect the
rendered element and its focus state, not only the presence of outline utilities in the component's source.

NUI therefore supplies `outline-nui-ring/50` in the Badge base recipe. This sets only the color: it neither creates an
outline on the default non-focusable `span` nor changes the browser's outline width/style on a focused anchor. Keep
the existing focus ring and variant colors, and allow caller classes or CSS to override the outline color.

This is reproduction of the source's observable cascade, not a claim about the author's undocumented intention or a
new browser reset. Browser focus appearance varies; verify supported render modes in the project's target browser and
reset environment. The distinction also explains why Button needs no analogous addition (`outline-none` suppresses
its browser outline), and why Card's ordinary non-focusable `div` parts receive no speculative outline color.

### Sources

- [shadcn Base UI Tooltip](https://ui.shadcn.com/docs/components/base/tooltip) and
  [Base UI Tooltip](https://base-ui.com/react/components/tooltip): popup recipe and trigger-disabled semantics.
- [shadcn Base UI Sheet](https://ui.shadcn.com/docs/components/base/sheet) and
  [Base UI Dialog](https://base-ui.com/react/components/dialog): physical panel sides and native button state.
- [shadcn Base UI Button](https://ui.shadcn.com/docs/components/base/button): Manual source and the Cursor section.
- [shadcn Base UI Card](https://ui.shadcn.com/docs/components/base/card): Manual source, Footer border, and Header's
  conditional padding.
- [shadcn Base UI Badge](https://ui.shadcn.com/docs/components/base/badge): Manual source and the supported Link
  example.
- [shadcn Base UI Popover](https://ui.shadcn.com/docs/components/base/popover): behavioral Trigger and styled Popup
  recipe.
- [Base UI Popover](https://base-ui.com/react/components/popover): default Trigger element, state, and render API.
- [shadcn Base UI Dialog](https://ui.shadcn.com/docs/components/base/dialog): native Trigger/Close, Footer separator,
  and
  Description's contextual anchor recipe.
- [shadcn theming](https://ui.shadcn.com/docs/theming#default-theme-css): global border/outline defaults and body
  surface.
- [CSS border colors](https://www.w3.org/TR/css-backgrounds-3/#the-border-color): non-inherited border-color properties
  with `currentcolor` as their initial value.
- [NUI Link Foundation Decision](nui-link-foundation-decision.md): the existing shared link recipe.
