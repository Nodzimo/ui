# Functional className Incident And Composition Contract

## Failure And Cause

Base UI permits a string or a state callback in `className`. Several adapted wrappers exposed that primitive prop type
but passed the value through `mcn` or CVA before forwarding it. A string survived; a function was silently discarded
by the string-class composition path. TypeScript accepted the caller's callback, but Base UI never received or called
it. A successful typecheck and a matching shadcn recipe therefore did not establish runtime contract preservation.

Button exposed both stages of the failure:

```text
Before: mcn(buttonVariants({ size, variant, className }))
After:  ccn(className, buttonVariants({ size, variant }))
```

Moving the callback outside CVA is essential. A downstream helper cannot recover a function that CVA has already
discarded. Wrappers without CVA also need to preserve callbacks rather than sending them directly into `mcn`.
Fix every adapting layer: correcting Button alone does not correct InputGroupButton if the outer wrapper still drops
the callback first. This incident concerns class composition, independently of optional foundation scopes, portals,
overlay ordering, or Toast width.

## Upstream Evidence And The Difference From NUI

[shadcn issue #11751](https://github.com/shadcn-ui/ui/issues/11751) describes the same Button reproduction and
identifies
other wrappers with the same source pattern. Its Button runtime reproduction is distinct from its broader source
inventory.
The [discussion's concluding explanation](https://github.com/shadcn-ui/ui/issues/11751#issuecomment-5945902388)
places state ownership in Base UI and final class merging after callback evaluation.

[PR #11826](https://github.com/shadcn-ui/ui/pull/11826) proposes a separate composition adapter over the ordinary `cn`
package. Its author explicitly separates class merging from preserving the primitive's state callback. The adapter
also exports the name `cn`, allowing many wrappers to change their import; Button additionally moves `className`
outside CVA. The
[inspected helper snapshot](https://github.com/qpwoei0123/ui/blob/443b5bcd06aa9130ea66d688f48b0beb28a3f1c9/apps/v4/registry/bases/base/lib/compose-class-name.ts)
returns a string for static input and a callback for functional input, using overloads and a conditional result type.
This snapshot is proposal evidence, not a requirement to adopt its API or a claim of maintainer approval.

NUI follows the same separation of responsibilities. Its deliberate differences are the distinct `mcn`/`ccn` names,
an explicitly typed callback argument, and an adapter that always returns a callback. The
[separate shadcn `cn` package migration](https://ui.shadcn.com/docs/changelog#september-2026---cn) changes the general
class-merging engine; replacing the engine alone cannot restore callbacks lost in CVA or wrapper composition.

## Internal Helper Contract

Both helpers are internal exports from `#lib`, not new public package entrypoints:

| Helper                    | Input                                                                   | Result                     | Use                                                                                |
|---------------------------|-------------------------------------------------------------------------|----------------------------|------------------------------------------------------------------------------------|
| `mcn(...inputs)`          | Ready `ClassValue` values                                               | Always a string            | Native JSX, static class recipes, resolved classes inside explicit state callbacks |
| `ccn(className, ...base)` | Optional caller string/state callback, then optional ready base classes | Always `(state) => string` | Wrappers whose existing props support state-based `className`                      |

See [mergeClassNames](../../src/lib/merge-class-names/merge-class-names.ts) and
[composeClassNames](../../src/lib/compose-class-names/compose-class-names.ts) for the implementations.

```text
Native JSX:          className={mcn('flex', className)}
Base UI with CVA:    className={ccn(className, buttonVariants({ size, variant }))}
Several base groups: className={ccn(className, 'flex', compact && 'gap-1')}
No wrapper defaults: className={ccn(className)}
```

The caller argument comes first in `ccn`; its resolved classes are nevertheless passed last to `mcn`. Parameter order
and effective override order are different. Preserve the order of the base groups and the caller's final merge
priority. No empty base array, nested `mcn` call, or overload is required at the call site.

Base UI supplies the real state when it invokes the returned function. `State` preserves the primitive's specific
state type; do not substitute guessed React props, `any`, a fabricated state object, or an exported `unknown` state.
The callback may return a string or `undefined`, matching the existing Base UI prop contract. Native HTML `className`
does not accept the returned function. Do not widen a native wrapper's props merely to make it use `ccn`.

`ccn` resolves one caller callback. Its base arguments remain ordinary class values; it does not execute arbitrary
functions among those arguments. Keep state-dependent wrapper policy in an explicit primitive callback, as in the
native Trigger/Close defaults described in the
[foundation ownership decision](component-foundation-ownership-decision.md#behavioral-parts-with-a-replaceable-default-element).
Those parts resolve the caller with the same state and use `mcn` for the resulting values. `ccn` does not decide
presentation ownership under `render`, change disabled behavior, or replace an already correct explicit callback.

The name *compose* describes constructing a deferred class computation; *merge* describes combining ready classes.
The adapter needs no Base UI import and can serve another component with the same state-callback contract. Naming it
after the operation preserves that boundary without coupling it to a dependency's name.

## Why The General mcn Was Not Extended

The selected design preserves `mcn(...ClassValue[]): string` for all existing string-class callers. A transparent
replacement that returns a function for some inputs changes that contract. Conditional overloads can appear correct
on directly typed callbacks while losing information when arguments have already been widened to `ClassValue[]`.

In the inspected `clsx` types, `ClassValue` includes `Record<string, any>`, which also admits function values. Its
runtime ignores function values rather than invoking them. The local candidate based on the proposed PR's overload
shape accepted both of these cases while promising a string:

- a last callback whose result was boolean rather than `string | undefined`;
- a valid string-producing callback hidden inside a spread `ClassValue[]`.

Its runtime instead returned a function. The second case can be reproduced with this candidate, independently of a
component's prop declarations:

```ts
import {type ClassValue, clsx} from 'clsx'
import {twMerge} from 'tailwind-merge'

type MergeResult<Value> = Value extends (state: infer State) => string | undefined
    ? (state: State) => string
    : string

function candidate<Value extends ClassValue>(...values: [...ClassValue[], Value]): MergeResult<Value>
function candidate(...values: ClassValue[]): string
function candidate(...values: ClassValue[]) {
    const last = values.pop()
    if (typeof last === 'function') {
        return (state: unknown) => twMerge(clsx(values, last(state)))
    }
    return twMerge(clsx(values, last))
}

const values: ClassValue[] = [
    'flex',
    (state: { disabled: boolean }) => state.disabled ? 'px-8' : 'px-4',
]

const result: string = candidate(...values)

console.log(typeof result) // function, despite the accepted string annotation
```

These are verified limitations of that candidate and the inspected type shape, not proof that every universal API is
impossible or that all valid uses of the upstream proposal fail. A different universal design could reject more inputs
or expose a broader result type. NUI avoids that extra general API by preserving the string merger and using an
explicit adapter with a fixed function result. An invalid caller callback is then rejected at its dedicated parameter
instead of being accepted as an ordinary class dictionary.

The separation does not duplicate Tailwind merging: `ccn` delegates to `mcn`. It adds a deferred call, without hooks,
subscriptions, providers, a state cache, or new runtime dependencies. Overloads are erased TypeScript declarations,
not an inherent runtime-performance problem. Local class-computation micro-benchmarks did not establish a meaningful
speed advantage for the universal candidate; they are not application-rendering benchmarks. Keep one class merger
and select the adapter for its contract, not an unsupported performance claim.

## Adaptation And Verification

Inspect the copied wrapper's actual prop type before changing composition. Preserve string-only native APIs; for
primitive-derived callback APIs, keep the callback outside CVA and resolve it only with primitive state. A forwarding
wrapper's `mcn(className)` is still a composition boundary and must be reviewed even if it adds no base classes.

Verification must cover:

- absent/string/function caller classes, including callback return `undefined`;
- exact state inference and rejection of wrong state, boolean/number/object callback results, and use on native JSX;
- preservation of existing class tokens and static output, with caller overrides applied last;
- nested NUI wrappers, element/callback replacements, and relevant controlled state changes;
- source TypeScript, production JS/declaration builds, and the public declaration consumer check;
- import-graph and root RSC checks when shared helpers or entrypoint dependencies are affected.

The repair was checked at 50 integration sites with exact state types and no remaining callback-dropping merge among
the inspected component wrappers. Source comparison preserved class tokens and component structure. Chromium checks
against the built package exercised 48 public parts with static and functional classes, portalled compositions,
nested wrappers, and selected controlled-state changes. The two internal Select scroll-arrow wrappers received source,
type, and class-computation checks rather than independent public-part browser tests. Production JS/declaration builds,
the declaration consumer, dependency graph, and root import under `react-server` also passed. This evidence establishes
the composition repair; it does not replace broader foundation-style or cross-browser component verification.

## References

- [Base UI Button className API](https://base-ui.com/react/components/button#api-reference).
- [Base UI state-based styling](https://base-ui.com/react/handbook/styling#css-classes).
- [clsx types](https://github.com/lukeed/clsx/blob/v2.1.1/clsx.d.ts) and
  [value handling](https://github.com/lukeed/clsx/blob/v2.1.1/src/index.js).
- [Component styling](component-styling.md) and [shadcn adaptation](shadcn-component-adaptation.md).
