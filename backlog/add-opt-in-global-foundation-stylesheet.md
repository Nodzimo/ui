---
status: ready
---

# Add an opt-in global foundation stylesheet

## Context

A separate explicit CSS import for document-wide NUI foundations is accepted as a later convenience. Current scoped
classes remain available, and ready components must work without either mode. Component foundation ownership is the
first priority. No new stylesheet or public export has been implemented yet.

## Outcome

- An additional compiled CSS entrypoint lets consumers intentionally apply NUI foundation rules across the document,
  including ordinary body-mounted portals and consumer-authored HTML.
- The existing runtime stylesheet does not enable document-wide rules automatically.
- Shared recipes have one maintained source. The extra artifact does not include a second copy of component CSS or
  introduce Preflight.
- Cascade checks cover scoped and global usage together, component overrides, and effects on unrelated HTML.
- The public contract explains that global rules can restyle third-party links, buttons, and boundaries. NUI's ordinary
  link recipe is an NUI policy, not an exact copy of shadcn's Button link variant.

## Next step

After the component foundation audit, choose the public import name, global selectors, and shared-recipe compilation
structure. Then implement the focused CSS build/export change and inspect the package artifacts.

## References

- [Component foundation audit](audit-component-foundation-dependencies.md)
- [Component foundation ownership decision](../docs/agent-operating-charter/component-foundation-ownership-decision.md)
- [Public package shape](../docs/agent-operating-charter/public-package-shape.md)
