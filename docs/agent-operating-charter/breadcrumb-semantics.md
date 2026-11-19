# Breadcrumb Current Page Semantics

`BreadcrumbPage` represents the current page as non-interactive text: a `span` with `aria-current="page"`.
Navigable crumbs use `BreadcrumbLink`.

The shadcn recipe assigns `role="link"` and `aria-disabled="true"` to this span. NUI removes both: the current page
label is not an unavailable navigation action. The role causes Biome's `useFocusableInteractive` and
`useSemanticElements` diagnostics; removing it addresses their cause without adding a tab stop or suppressing rules.
`aria-current` preserves the current-page marker. Markup, styling, and native span props otherwise remain unchanged.

WAI-ARIA's Breadcrumb pattern permits a non-link current item, with `aria-current` optional in that case. Keeping the
marker makes the component's purpose explicit. Retaining `aria-disabled` after removing the link role would describe
ordinary text as disabled. A clickable current-page crumb can instead use `BreadcrumbLink` with an address and
`aria-current="page"`; it does not require changing `BreadcrumbPage` into an anchor.

## Evidence

- [WAI-ARIA Breadcrumb pattern](https://www.w3.org/WAI/ARIA/apg/patterns/breadcrumb/): permits a non-link current item.
- [WAI-ARIA aria-disabled](https://www.w3.org/TR/wai-aria-1.2/#aria-disabled): denotes disabled functionality.
- [shadcn issue #7639](https://github.com/shadcn-ui/ui/issues/7639): reproduces the same Biome diagnostic.
- [shadcn PR #7804](https://github.com/shadcn-ui/ui/pull/7804): proposes removing the link role; a discussion
  comment also recommends removing `aria-disabled`. The PR was automatically closed for inactivity, not merged.
- [shadcn PR #11509](https://github.com/shadcn-ui/ui/pull/11509): proposes removing the role in the Base recipe.
  The proposal supports the local correction; it is not an upstream acceptance guarantee.
