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

### Browser Subscription

The shadcn source mirrors browser state through `useState` and initializes it synchronously inside `useEffect`.
That implementation works, but adds an initialization render and triggers the React Compiler diagnostic surfaced by
Biome. Its public return was already boolean through `!!isMobile`; only its internal initial state was `undefined`.

NUI uses `useSyncExternalStore` to subscribe to `MediaQueryList.change` and read `MediaQueryList.matches`. Reading and
notification use the same query rather than mixing a media query with `window.innerWidth`. Module-level functions keep
subscription identity stable without `useCallback`; each subscription removes its own listener during cleanup.

There is no cached singleton `MediaQueryList`. Each snapshot read calls `matchMedia`; each subscription retains its own
list for listener cleanup. A singleton could reduce object creation, but is not required for subscription consistency
or server rendering. The snapshot is a primitive boolean, so React's stable-snapshot requirement does not require an
object cache. This choice favors a small implementation; it is not a measured performance claim.

The range expression deliberately replaces `max-width: 767px` from the shadcn source. Both agree at integer widths, but only
`width < 768px` includes fractional widths such as `767.5px`. It expresses the exclusive boundary directly, using the
modern media-query syntax supported by the project's browser target.

### SPA, SSR, And Hydration

In a client-rendered SPA, React reads the current browser snapshot on the first render. During server rendering and
hydration, `getServerSnapshot` returns `false`; React then reconciles with the browser snapshot. Mobile content can
therefore change after hydration. This hook does not promise server-side viewport detection or eliminate layout shifts.

No browser API runs at module initialization. React calls the browser subscription and snapshot functions on the
client, so they do not need `typeof window` fallback branches. In an RSC application, call the hook within a client
boundary; SSR support does not make it callable from a Server Component. See [Core Vs Client](core-vs-client.md).

### Verification And Remaining Work

The implementation was checked with Biome, source TypeScript, dependency-cruiser, and the complete JS/declaration/CSS
build. A fresh tarball passed strict external TypeScript checks, including literal constant types and the absence of
these exports from root. Root imported under `react-server`; a component using the packed hook rendered through React
SSR without `window`. A Vite SPA consumed the packed exports and CSS. A mocked browser/store harness checked snapshot
reads, notifications, stable callback identities, independent cleanup, and resubscription; it was not a browser test.

These checks did not run a full Next build or browser hydration. The
[MDX showcase](../../backlog/document-use-is-mobile-showcase.md) remains deferred. The independently observed
[client tree-shaking issue](../../backlog/investigate-client-entrypoint-tree-shaking.md) limits bundle-efficiency claims;
successful externalization alone does not prove that a consumer removes unused component code.

### Sources

- [shadcn Base UI source](https://github.com/shadcn-ui/ui/blob/main/apps/v4/registry/bases/base/hooks/use-mobile.ts)
- [React browser subscription and server snapshot contract](https://react.dev/reference/react/useSyncExternalStore)
- [React synchronous state updates in effects](https://react.dev/reference/eslint-plugin-react-hooks/lints/set-state-in-effect)
- [Media Queries range comparisons](https://www.w3.org/TR/mediaqueries-4/#mq-range-context)
- [shadcn issue #8739](https://github.com/shadcn-ui/ui/issues/8739),
  [PR #10607](https://github.com/shadcn-ui/ui/pull/10607), and
  [PR #11603](https://github.com/shadcn-ui/ui/pull/11603): community proposals considered while adapting the hook, not
  evidence that upstream adopted the NUI implementation
