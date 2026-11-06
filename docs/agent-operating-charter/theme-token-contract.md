## Theme Token Contract

### Namespace

- Use the shadcn theme architecture as the baseline model, adapted for a publishable library.
- All library-owned semantic tokens must use the `nui` namespace. Raw variables use `--nui-*`, Tailwind font mappings
  use `--font-nui-*`, color mappings use `--color-nui-*`, radius mappings use `--radius-nui-*`, and spacing mappings use
  `--spacing-nui-*`.
- Components must use NUI-prefixed semantic utilities such as `bg-nui-primary`, `text-nui-foreground`,
  `border-nui-border`, `ring-nui-ring`, and `rounded-nui-lg`.
- Do not introduce unprefixed shadcn app-level tokens such as `--primary`, `bg-primary`, `border-border`, `ring-ring`,
  `bg-background`, or `text-foreground` in library source.
- Preserve normal Tailwind structural utilities such as `flex`, `inline-flex`, `items-center`, `gap-2`, `px-2.5`,
  `text-sm`, `size-8`, `transition-all`, and `disabled:opacity-50`; prefix only theme-facing design-system utilities.
- Treat radius as a theme-facing design-system utility, not a generic structural utility. When porting shadcn classes
  such as `rounded-lg`, `rounded-md`, or `var(--radius-md)`, map them to the matching NUI radius contract such as
  `rounded-nui-lg`, `rounded-nui-md`, or `var(--radius-nui-md)`. This preserves shadcn's tokenized radius model under
  the NUI namespace instead of falling back to Tailwind's default radius scale.

For CSS entrypoint and source-detection rules, see [Tailwind And Styles](tailwind-and-styles.md).

### Theme Variants And Foundation Utilities

- Keep `@custom-variant dark (&:is(.dark *));` because components may use Tailwind `dark:` variants.
- Dark mode overrides should redefine the same `--nui-*` raw variables under `.dark`; do not create separate
  `*-dark` token names.
- Both component-style modes supply broad foundations through opt-in classes, not unscoped `body` or `*` rules:
  - `.nui-boundaries *` applies `border-nui-border` and `outline-nui-ring/50` to descendant element boundaries.
  - `.nui-surface` applies `bg-nui-background` and `text-nui-foreground` to the element it is placed on.
  - `.nui-interactive` restores pointer cursors for enabled `button` and `[role="button"]` descendants.
  - `.nui-links` applies the canonical NUI link recipe to descendant `a:any-link` elements.
  - `.nui-link` applies the same recipe to one element, including Button's `link` variant.
- Consumers that want the full NUI foundation can add `nui-boundaries`, `nui-surface`, `nui-interactive`, and
  `nui-links` at the app root. Consumers can also apply only the specific foundation classes they want or scope them to
  a subtree. Descendant scopes follow DOM ancestry, so a wrapper inside the application does not cover portals mounted
  outside it. `body` scopes cover ordinary portals under `body`.
- Consumers can instead explicitly import `@nodzimo/ui/globals.css` with the selected component-style mode for
  document-wide foundation rules. It uses the same runtime tokens and does not add a reset. See the
  [global stylesheet decision](global-foundation-stylesheet-decision.md).
- Keep `.nui-link` and `.nui-links :where(a:any-link)` in one grouped rule. The singular class and descendant scope are
  two applications of one visual contract, not separate style implementations.
- Use `src/library.css` as the source of truth for raw runtime token values and `src/theme.css` as the source of truth
  for Tailwind mappings before adapting a copied component. Every public mapped token must preserve both sides.

For the research, rejected component-wrapper alternatives, selector rationale, and consumer examples, see
[NUI Link Foundation Decision](nui-link-foundation-decision.md).

For the distinction between required component styles and intentional inheritance, see
[Component Foundation Ownership Decision](component-foundation-ownership-decision.md).

### Semantic Roles

- Theme token meanings follow the shadcn semantic token convention:
  - `background` / `foreground`: default app background and text, page shell, sections, and default text.
  - `card` / `card-foreground`: elevated surfaces such as cards, dashboard panels, and settings panels.
  - `popover` / `popover-foreground`: floating surfaces such as popovers, dropdown menus, context menus, and overlays.
  - `primary` / `primary-foreground`: high-emphasis actions and brand surfaces such as default buttons, selected
    states, badges, and active accents.
  - `secondary` / `secondary-foreground`: lower-emphasis filled actions and supporting surfaces.
  - `muted` / `muted-foreground`: subtle surfaces and lower-emphasis content such as descriptions, placeholders, empty
    states, helper text, and subdued surfaces.
  - `accent` / `accent-foreground`: interactive hover, focus, active, selected, and highlighted surfaces such as ghost
    buttons, menu highlights, hovered rows, and selected items.
  - `destructive`: destructive actions and error emphasis such as destructive buttons, invalid states, and destructive
    menu items.
  - `border`: default borders, separators, table dividers, card borders, menus, and layout dividers.
  - `input`: form-control borders and input surface treatment for input, textarea, select, and outline-style controls.
  - `ring`: focus rings and outlines for buttons, inputs, checkboxes, menus, and focusable controls.
  - `chart-1` through `chart-5`: default chart palette.
  - `sidebar` tokens: sidebar-specific surfaces, foregrounds, active/high-emphasis items, hover/selected states,
    borders, and rings.
  - `font-heading`: optional heading typography for component titles and other intentional heading roles.
  - `radius`: the base corner-radius scale for cards, inputs, buttons, popovers, and derived `radius-nui-*` tokens.
- The radius scale follows shadcn's model: `radius-nui-lg` is the base value from `--nui-radius`, smaller radii scale
  down from it, larger radii scale up from it, and changing `--nui-radius` updates the whole radius scale.

### Heading Font

- `--nui-font-heading` is the optional runtime font-family token for component titles and other intentional heading
  roles. Its default is `inherit`, so NUI follows the consumer's surrounding typography unless the consumer opts in.
- `--font-nui-heading: var(--nui-font-heading, inherit)` is the public Tailwind mapping that generates
  `font-nui-heading`. Keep the fallback in the mapping so both the ready-built package CSS and a consumer Tailwind build
  preserve inheritance when no custom value is supplied.
- Consumers own font loading. A consumer may load any licensed font and set `--nui-font-heading` to its font-family
  stack; NUI must not bundle a particular font file or force a brand-specific heading family.
- Resolve shadcn's `cn-font-heading` install-time marker to `font-nui-heading` when adapting components. Do not ship the
  marker or the unprefixed `font-heading` utility.

### RTL And Logical Motion

- For directional inline-axis layout, use logical Tailwind utilities such as `ps-*`, `pe-*`, `ms-*`, `me-*`,
  `start-*`, `end-*`, `inset-s-*`, `inset-e-*`, `border-s-*`, `border-e-*`, `rounded-s-*`, and `rounded-e-*` instead of
  physical utilities such as `pl-*`, `pr-*`, `left-*`, `right-*`, `border-l-*`, `border-r-*`, `rounded-l-*`, and
  `rounded-r-*` unless the design intentionally targets a physical side.
- Symmetric utilities such as `px-*`, `mx-*`, `inset-x-*`, `border-x-*`, and `rounded-*` are already direction-neutral.
- Horizontal translations remain physical even when positioning or borders become logical. Audit every nonzero
  `translate-x-*`, negative counterpart, and custom X transform during manual RTL adaptation. For an inline-directional
  offset, preserve the LTR class and add the opposite sign under `rtl:`: `translate-x-px rtl:-translate-x-px` or
  `-translate-x-px rtl:translate-x-px`. shadcn performs this at generation time; see its pinned
  [transformer](https://github.com/shadcn-ui/ui/blob/42f3bb63b46a69e52a24bd005cdc9ec15ba7a7b9/packages/registry/src/transformers/transform-rtl.ts)
  and [tests](https://github.com/shadcn-ui/ui/blob/42f3bb63b46a69e52a24bd005cdc9ec15ba7a7b9/packages/registry/src/transformers/transform-rtl.test.ts).
  The same source covers `space-x`/`divide-x` reverse variants and directional resize cursors; assess those where used.
- Preserve deliberate physical-side motion and explicitly authored LTR/RTL pairs. A Drawer swipe or Sheet's physical
  `left`/`right` placement is not an inline-directional offset. For centering, inspect the position and translation
  together: physical `left: 50%` plus negative half-width translation is direction-neutral; changing the position to
  inline start requires reassessing the translation sign. Do not mirror every transform or convert only half of a
  centering recipe.
- For RTL-sensitive components, convert inline-axis physical animation utilities to logical equivalents when the side or
  placement is logical. For example, a popup using `side='inline-start'` or `side='inline-end'` should use logical
  animation classes such as `slide-in-from-end-*` or `slide-in-from-start-*`, while explicit physical sides such as
  `left` and `right` may keep physical animation classes.
- Treat `cn-rtl-flip` in shadcn registry source as a generator marker, not a runtime class or animation. The official
  shadcn RTL transformer replaces that marker with `rtl:rotate-180`; manually ported NUI source must perform the same
  usage-site replacement for an inline-directional icon and must not ship `cn-rtl-flip`. The upstream registry source
  and transformer preserve the evidence:
  <https://github.com/shadcn-ui/ui/blob/20442886c5cfb440441c35030462fbdf64838655/apps/v4/registry/bases/base/ui/dropdown-menu.tsx#L103-L129>
  and
  <https://github.com/shadcn-ui/ui/blob/20442886c5cfb440441c35030462fbdf64838655/packages/shadcn/src/utils/transformers/transform-rtl.ts#L71-L80>.
- Mirror shadcn's logical-motion transformation when porting registry code manually:
  `data-[side=inline-start]:slide-in-from-right-*` becomes `slide-in-from-end-*`, and
  `data-[side=inline-end]:slide-in-from-left-*` becomes `slide-in-from-start-*`. This is an install-time source
  transformation, not an additional NUI animation layer. The same transformer explicitly converts
  `DropdownMenuSubContent` from `side='right'` to `side='inline-end'`:
  <https://github.com/shadcn-ui/ui/blob/20442886c5cfb440441c35030462fbdf64838655/packages/shadcn/src/utils/transformers/transform-rtl.ts#L82-L92>.
  Keep `tw-animate-css` as the animation implementation; do not copy or invent a `.cn-rtl-flip` rule.
- Portal-based overlays need an effective `direction` on the rendered popup for logical motion. The current shadcn RTL
  guide records an upstream `tw-animate-css` caveat and recommends passing `dir` to portaled content when direction is
  otherwise lost: <https://ui.shadcn.com/docs/rtl#animations>. Do not hardcode `dir='rtl'` or add a blanket workaround.
  First inspect the popup's computed direction in both LTR and RTL; if the Portal loses the consumer direction, forward
  the effective `dir` through the component's content/popup API and verify both modes.

### Spacing

- The spacing scale is a public NUI rhythm layer, not Storybook-only display data. Define raw runtime variables
  `--nui-spacing-2xs` through `--nui-spacing-2xl` in `src/library.css`, then map Tailwind utilities through
  `--spacing-nui-2xs` through `--spacing-nui-2xl` inside the `@theme inline` block in `src/theme.css`.
- Current NUI spacing tokens map to Tailwind spacing values `0.5`, `1`, `2`, `4`, `6`, `8`, and `12` respectively. Use
  `--spacing()` in `src/library.css`, not handwritten `calc(var(--spacing) * n)`, because `--spacing()` is Tailwind's
  native source function and compiles to the calc form. Keep comments beside the raw `--nui-spacing-*`
  variables documenting the current pixel values.
- Use NUI spacing utilities for reusable design-system rhythm such as standard gaps between sections, headings, cards,
  and repeated UI groups. Do not replace incidental component tuning such as `px-2.5`, `gap-1.5`, `size-8`, or one-off
  layout nudges unless the spacing is intentionally part of the shared rhythm contract.
