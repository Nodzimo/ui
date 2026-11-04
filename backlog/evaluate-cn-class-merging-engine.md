---

## status: ready

# Evaluate the cn package as the class-merging engine

## Context

shadcn's September 2026 changelog moves its string-class merger from a copied `twMerge(clsx(...))` helper to the `cn`
package. Upstream advertises compatible behavior, lower bundle cost, and improved performance. Those claims have not
been validated against this package's component recipes, types, or published artifacts.

NUI currently uses `mcn` over `clsx` and `tailwind-merge`, plus `ccn` to preserve Base UI's state-based `className`.
Their responsibilities and the resolved callback-loss incident are owned by the
[functional className contract](../docs/agent-operating-charter/functional-class-name-incident.md). Engine replacement
alone cannot restore a callback already discarded by CVA or an outer wrapper. This evaluation must preserve that
separation rather than restart the helper API design.

This is a shared runtime dependency decision, separate from updating component recipes or compiling consumer CSS.
Adoption has not been approved. Keeping the current implementation is a valid outcome if compatibility or measured
benefit does not justify migration.

## Outcome

- Pin the evaluated `cn` version and source revision. Review its API, declarations, supported Tailwind features,
  release notes, and relevant issue/PR discussions through their latest comments. Separate upstream claims from local
  evidence.
- Compare the existing merger and candidate on actual component class lists and focused conflict cases: NUI semantic
  tokens, arbitrary values/properties, CSS variables, responsive/state/data/group variants, logical/RTL utilities,
  important modifiers, and nested conditional class values. Preserve caller override priority and legitimate
  combinations of unrelated utility groups.
- Check `ClassValue` compatibility and every direct `clsx`/`tailwind-merge` import. Preserve `mcn(...inputs): string`
  and `ccn(className, ...base): (state) => string`, including specific state inference, optional callback results,
  base/caller ordering, and correct composition through nested wrappers. Native wrappers keep string-only props.
- Compare the ordinary runtime package path first. An optional `cn build` plugin or generated configuration is not a
  prerequisite; evaluate added build machinery only if a demonstrated requirement justifies separate consideration.
- Measure representative runtime work and final consumer bundle size with equivalent production inputs. Inspect cold
  and repeated calls, CSS output behavior, and the actual dependency graph. `class-variance-authority@0.7.1` also
  depends on `clsx`, so removing NUI's direct import would not establish that the entire consumer graph drops it.
- If proposing adoption, state which direct dependencies and type imports change. Preserve installable, externalized
  runtime dependencies, the RSC-safe root graph, client boundary, and public declaration integrity. Do not add peers,
  expose helper entrypoints, or rewrite every component import merely to follow the application's CLI migration.
- Record an explicit adopt/retain decision with compatibility results, measured benefits, costs, and limitations in
  the owning documentation. Any accepted migration must pass focused helper/component checks, packed declaration and
  JS inspection, and production consumer verification while preserving both CSS delivery modes.

## Next step

Inspect a pinned release of `cn` and inventory the current helper/type imports. Compare the candidate behind the
existing internal helper boundary in an isolated reproduction. Report compatibility differences and dependency/bundle
effects before recommending or implementing a migration; do not run the shadcn migration command on the repository as
an exploratory step.

## References

- [shadcn September 2026 changelog](https://ui.shadcn.com/docs/changelog#september-2026---cn)
- [Official cn repository and migration documentation](https://github.com/shadcn-ui/cn)
- [Current string merger](../src/lib/merge-class-names/merge-class-names.ts)
- [Current callback composer](../src/lib/compose-class-names/compose-class-names.ts)
- [Dependency and externalization contract](../docs/agent-operating-charter/dependency-concepts.md)
- [Package boundary verification](../docs/agent-operating-charter/verification.md)
