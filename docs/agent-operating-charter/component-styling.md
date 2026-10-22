## Component Styling

### Composition

- Base interactive primitives are built on `@base-ui/react` where appropriate.
- Use `class-variance-authority` for component variant class composition when a component has meaningful variants or
  sizes.
- Import class helpers from `#lib`: `mcn(...inputs)` combines ready classes into a string;
  `ccn(className, ...base)` preserves the existing state-callback contract of primitive-backed wrappers. Keep caller
  `className` outside CVA. `ccn` takes that argument first but merges its resolved value last. Use `ccn(className)` when
  the wrapper adds no classes. Follow
  the [functional className incident and contract](functional-class-name-incident.md)
  for the cause, helper boundaries, upstream evidence, and verification procedure.
- Keep short helper exports at their implementation module boundary, for example `mergeClassNames as mcn` and
  `composeClassNames as ccn`, with direct barrel re-exports.

### Token Adaptation

- When porting components from shadcn, Radix examples, or other Tailwind sources, preserve behavior and structure but
  adapt theme-facing classes to the NUI token namespace.
- Resolve shadcn registry/build markers before treating copied code as runtime source. In particular,
  `cn-rtl-flip` must become the official generated form `rtl:rotate-180` at a directional icon usage site; see
  [Theme Token Contract](theme-token-contract.md#rtl-and-logical-motion) for the source evidence and Portal-direction
  caveat.
- Read [Theme Token Contract](theme-token-contract.md) before adapting copied component styles, and use
  [Tailwind And Styles](tailwind-and-styles.md) for class naming, CSS entrypoint, and source-detection rules.

### Shared Link Styling

For component-owned defaults, optional foundation scopes, contextual inheritance, and the Button case study, follow
[Component Foundation Ownership Decision](component-foundation-ownership-decision.md). Audit missing styles against
both the selected shadcn recipe and its shared application CSS before adding a utility.

- Use `.nui-link` as the single visual recipe for NUI text links. Do not repeat its foreground, underline, hover, or
  active classes in React variants or consumer examples.
- Button `variant='link'` composes `.nui-link` with the Button base. The class shares presentation; it does not turn a
  button into a hyperlink or move button geometry and behavior into the link recipe.
- Use `.nui-links` when native and framework-rendered anchors in a subtree should receive the recipe automatically. Do
  not add a framework-agnostic React `Link` wrapper until the library owns real behavior beyond styling.

See [NUI Link Foundation Decision](nui-link-foundation-decision.md) for the ownership and composition rationale.

### Class Formatting

- Long Tailwind class lists should be split into readable static chunks without changing visual behavior. Prefer
  recognizable groups to equal line lengths, preserve the caller's final merge priority, and do not use CVA only as a
  line-break mechanism. With `mcn`, caller classes are last; with `ccn`, the caller argument is first and the helper
  resolves and merges it last. Do not reorder `ccn` arguments to resemble a string merge.
- Prefer a plain string for a short static `className`. For a static internal part whose class list is too long to
  review on one line, multiple static `mcn(...)` arguments are an accepted readability exception even when there is no
  caller class to merge. Use this only when Biome would collapse a grouped template literal; keep each argument as one
  recognizable modifier or utility-family group so Tailwind and Biome can still inspect the literals.
- Do not replace that focused `mcn(...)` exception with an array plus `.join(' ')`, a lint suppression, CVA, or a
  one-off CSS utility merely to avoid the small merge call. Those alternatives add structure, lose useful checking, or
  move local geometry away from its component without improving the styling contract.
- Treat copied class lists as source-of-truth data during formatting: do not add, remove, rename, token-adapt, or
  silently fix classes while doing a formatting-only pass.

### Public Surface

For overlay priorities, viewport/positioner ownership, and preserving application-specific overrides, follow the
[overlay layering decision](overlay-layering-decision.md).

- Keep component public surfaces intentional. Do not export internal composition helpers merely because a copied source
  exports them; export subcomponents through a folder `index.ts` only when consumers should intentionally depend on
  them.
- For complex shadcn/Base UI ports, follow the staged
  [shadcn Component Adaptation](shadcn-component-adaptation.md) workflow. Keep token conversion, public API hardening,
  decomposition, and Storybook work reviewable as separate concerns.

### Related Skills

- Use the repo skill `.agents/skills/theme-token-adapter` for repeated token-prefix adaptation and review work.
- Use `.agents/skills/compound-component-adapter` for public compound APIs and self-contained decomposition after
  styling and RTL are stable.
