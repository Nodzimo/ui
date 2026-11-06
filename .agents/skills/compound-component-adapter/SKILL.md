---

name: compound-component-adapter
description: Harden and decompose Nodzimo UI compound React components while preserving their upstream Base UI contract. Use after source, formatting, token, and RTL passes when porting complex shadcn/Base UI components; exporting public part props and finite runtime option constants; normalizing wrapper-owned boolean data attributes; designing folder barrels; or splitting large component modules into self-contained semantic files without behavior changes, duplication, or avoidable sibling cross-imports.
---

# Compound Component Adapter

## Purpose

Own the public-API and decomposition passes of the staged shadcn adaptation workflow. Do not absorb token conversion,
class formatting, or Storybook implementation into this skill.

## Required Reading

- Read `docs/agent-operating-charter/shadcn-component-adaptation.md` completely.
- Read `docs/agent-operating-charter/functional-class-name-incident.md` when preserving or changing primitive-backed
  class composition; it owns the `mcn`/`ccn`, CVA, and state-inference contract.
- Read `docs/agent-operating-charter/source-layout.md` and
  `docs/agent-operating-charter/internal-package-imports.md` when changing files or barrels.
- Read `docs/agent-operating-charter/code-style-conventions.md` before adding documentation snippets or changing
  hand-authored TypeScript/TSX conventions.
- Read the affected primitive declarations in the installed `@base-ui/react` package and the official component examples
  before deciding prop ownership or defaults.
- Use `references/compound-patterns.md` for compact implementation patterns.
- Use `docs/agent-operating-charter/select-api.md` only when Select data shapes or reusable option types are in scope.

## Preconditions

- Before editing public API or module boundaries, identify the prior style self-sufficiency conclusion and its
  per-part reasons. If missing or unresolved, complete that source assessment with `theme-token-adapter` first.
- Before public API work or decomposition, confirm prior passes against the affected files and applicable evidence:
  - Check rest-prop naming and JSX literal containers against `code-style-conventions.md`; class grouping alone does
    not establish mechanical cleanup.
  - Check exposed string/function `className` through every wrapper against the functional className contract.
  - Check component-owned border, outline, and focus defaults, supported render modes, and contextual inheritance
    against `component-foundation-ownership-decision.md`; token prefixing alone does not establish self-contained
    styles.
  - Confirm source capture and theme/RTL/registry-marker work are complete. Biome or source TypeScript success does
    not
    establish the other prerequisites. Reuse earlier verification when it still applies to the current code.
- Route missing work to the appropriate focused pass before proceeding; do not silently combine it with API changes.
- Record the intended public surface before editing. Do not infer authorization for unrelated API redesign.

## Public API Workflow

1. Before editing, inventory every root and part wrapper, its upstream primitive props, wrapper-owned props, defaults,
   finite values, advanced capabilities, and intended exports. For each candidate, record one status: `export`,
   `type-only`, `upstream-only`, or `wrapper-owned`, plus a one-line reason. Include deliberately upstream-only
   capabilities so a narrow decision is not mistaken for a missed discovery.
2. Preserve an existing copied wrapper contract before consulting the broader internal primitive contract. A simple
   wrapper declared with `ComponentProps<'input'>` must not be widened to primitive props merely because it renders that
   primitive.
3. When the same prop name exists at several scopes, trace each owner and any upstream state propagation in the
   installed implementation. Do not infer equivalence from a simple closed demo.
   - Preserve exposed string/function `className` through every wrapping layer. Use `ccn(className, ...base)` with
     caller classes outside CVA, or retain an explicit state callback for wrapper-owned state/render policy. Verify
     exact state types, callback execution, and final override priority; source typechecking alone misses dropped
     callbacks. Do not expand string-only native APIs merely because their runtime uses a primitive.
4. For compound parts created by NUI, derive props from upstream primitive namespaces. Compose only the extra contracts
   the wrapper really owns.
5. Identify finite public values that consumers and Storybook need at runtime, including useful upstream-only candidates
   that may be promoted after evidence review.
6. Export one immutable runtime option constant and a derived or upstream-validated type for each meaningful finite
   contract.
7. Keep upstream `undefined` in optional prop types but exclude it from explicit runtime option arrays.
8. Normalize wrapper-owned presence-based boolean data attributes so `false` omits the attribute.
9. Export intentional parts, types, and constants through the folder `index.ts`; keep indicators and helpers private.
10. Keep each public type and finite table immediately above the component or part that owns it; keep exports grouped by
    owning module.
11. Run TypeScript verification before starting decomposition.
12. After any public type or barrel change, build declarations and run `check:dist-types`; source TypeScript success
    does not validate artifacts. Use named public props for local reuse, preserve valid CVA contracts, and investigate
    declaration imports that resolve back into source if leakage appears. Follow
    `public-declaration-leak-incident-shadcn.md`; add packed consumer checks when integration boundaries change.
    Check intended runtime constants in the built JavaScript as well: a type-only barrel export can disappear at
    runtime even when rolled-up declarations advertise the value. Keep internal module exports out of the public barrel.

Do not introduce shared one-field prop helpers merely to remove repeated intersections. Do not reconstruct broad
upstream unions or generics unless a real consumer boundary needs an owned narrower contract. A primitive generic is not
enough evidence for a new NUI generic: the wrapper must model the generic behavior. A public runtime list may describe
an officially styled subset without replacing the broader prop union that remains the customization escape hatch.

Use this distinction when the source and primitive differ: Popover `modal` is a finite behavioral mode that can be
promoted when Storybook and the Dialog precedent need it; Base UI `Payload` stays upstream-only when the wrapper does
not model detached triggers, handles, or payload rendering. Record both decisions in the pre-edit inventory.

## Decomposition Workflow

1. Map declarations into self-contained semantic groups.
2. Keep parts together when one is implemented through another, or when they share local defaults/helpers.
3. Target zero sibling implementation cross-imports.
4. If a cross-import appears, reconsider the boundary before extracting a neutral helper.
5. Never duplicate components, types, constants, defaults, or class recipes to remove an import.
6. Move code without changing behavior, public names, defaults, JSX, data attributes, or class tokens.
7. Update the local barrel in the same pass and group exports by owning module.
8. Compare the before/after declarations and run TypeScript plus dependency-graph checks when warranted.

## Handoff

After the API and modules are stable, hand the component to `storybook-story-writer`. Storybook may expose missing
consumer metadata, but any follow-up component API change must be justified for real consumers and committed separately
from the story.

## Reporting

Report:

- public props, types, constants, and exports added or deliberately left upstream-only;
- boolean presence markers normalized;
- module boundaries chosen and any justified sibling dependency;
- verification run;
- the next staged pass and a Conventional Commit message for the completed pass.
