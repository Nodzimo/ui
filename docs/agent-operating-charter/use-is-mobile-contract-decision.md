## useIsMobile Contract Decision

### Public Contract

`@nodzimo/ui/client` exports `useIsMobile(): boolean`, `MOBILE_BREAKPOINT`, and `MOBILE_MEDIA_QUERY` through
`src/client/hooks/use-is-mobile`. The hook tests viewport width, not device identity or touch capability.

`MOBILE_BREAKPOINT` is `768` CSS pixels, the exclusive upper bound of the mobile range. `MOBILE_MEDIA_QUERY` is derived
from it as `(width < 768px)`. These values are fixed; the hook does not accept configuration or read a consumer's
Tailwind breakpoints. A component that combines this hook with responsive CSS must keep the conditions aligned.

The constants are intentional consumer API. A numeric integration can use the threshold; browser code outside React
can pass the exact query to `window.matchMedia` and read `matches` or subscribe to `change`. Consumers need not copy a
magic number or reconstruct the condition. The query is a string describing a condition, not its boolean result.
These exports describe this hook's contract; they do not establish a global breakpoint system for every NUI component.
Subscription and snapshot functions remain private. A separate named result type adds nothing to `boolean`.

### Why The shadcn Effect Was Replaced

The [shadcn source](https://github.com/shadcn-ui/ui/blob/main/apps/v4/registry/bases/base/hooks/use-mobile.ts) mirrors
browser state through `useState` and initializes it synchronously inside `useEffect`. That is a working SSR-compatible
approach, not an infinite render loop. It nevertheless needs an initialization render to copy browser state into
React. Its public return was already boolean through `!!isMobile`; only the internal initial state was `undefined`.

The [React state-in-effect diagnostic](https://react.dev/reference/eslint-plugin-react-hooks/lints/set-state-in-effect)
surfaced by Biome identifies that extra state synchronization. Suppressing it would preserve the source, but would
leave NUI maintaining a manual bridge to browser state. Calling the same setter through a helper would change neither
the synchronization nor the extra render. NUI instead uses React's documented
[browser subscription API](https://react.dev/reference/react/useSyncExternalStore#subscribing-to-a-browser-api).

This is an external-store problem because viewport state belongs to the browser and can change independently of React.
It is not a rule that all NUI hooks must use `useSyncExternalStore`; React-owned state does not need that bridge.

### Which External-Store Variant Was Selected

[PR #10607](https://github.com/shadcn-ui/ui/pull/10607) proposes the small fixed-query variant used as the basis for NUI:
subscribe to `MediaQueryList.change`, read `matches`, and provide a server snapshot. Reading and notification use the
same media-query condition, replacing the source's combination of a media query and `window.innerWidth`. Functions
live at module scope, so their identities are stable without `useCallback`. Each subscriber removes its own listener.

[PR #11603](https://github.com/shadcn-ui/ui/pull/11603) and the
[related commit](https://github.com/mahmoudalfalah/shadcn-ui/commit/e38b57c4a7482aff81a5b1f43b690ecb35b40987) add a lazy
singleton `MediaQueryList` and server guards. NUI retains the simpler variant: subscription correctness and SSR do not
depend on caching that object. React compares the boolean snapshot, not the identity of the `MediaQueryList` that
produced it. Repeated `matchMedia` calls therefore do not violate the stable-snapshot contract or cause a render loop.

The tradeoff is explicit: each snapshot read creates a list, while a singleton could reduce those allocations.
There is no measured allocation bottleneck motivating a shared mutable cache here. Reconsider caching if such a
bottleneck is demonstrated; do not introduce it as a prerequisite for SSR or consistent snapshots. The community PRs
are alternatives considered, not proof that their implementations were adopted upstream. The original diagnostic and
proposed fixes are discussed in [issue #8739](https://github.com/shadcn-ui/ui/issues/8739).

### Why The Query Uses An Exclusive Comparison

The source's `max-width: 767px` approximates "below 768" by subtracting one pixel from an inclusive upper bound.
It agrees with `width < 768px` at integer widths, but rejects `767.5px`. The NUI query includes that fractional width
and excludes `768px`, expressing the public contract directly. This is a deliberate boundary correction, not a
byte-equivalent rewrite. The [media-query range syntax](https://www.w3.org/TR/mediaqueries-4/#mq-range-context) fits the
project's modern browser target; there is no legacy-syntax fallback.

### SPA, SSR, And Hydration

The server cannot infer the viewport from `matchMedia`. NUI chooses `false` as a deterministic server snapshot,
preserving the source's initial fallback. React uses that same snapshot during hydration, then reconciles with the
browser value. In a client-rendered SPA it reads the browser snapshot immediately. Mobile content can therefore change
after hydration; the hook does not promise server-side viewport detection or eliminate layout shifts. This follows
[React's server snapshot contract](https://react.dev/reference/react/useSyncExternalStore#adding-support-for-server-rendering).

Moving browser detection into a lazy `useState` initializer would not solve the subscription contract. Direct access
would fail on the server; returning `false` there but the current width on the first hydration render could produce
different markup. A guarded initializer is therefore not a substitute for the explicit hydration snapshot.

No browser API runs at module initialization. React calls the browser subscription and snapshot functions on the
client, so they do not need `typeof window` fallback branches. In an RSC application, call the hook within a client
boundary; SSR support does not make it callable from a Server Component. See [Core Vs Client](core-vs-client.md).
