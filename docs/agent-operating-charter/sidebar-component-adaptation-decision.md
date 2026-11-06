## Sidebar Component Adaptation Decision

### Scope And Ownership

Sidebar is a client-side composition family, not a Base UI Sidebar primitive. Its context and responsive layout compose
NUI Button, Input, Separator, Sheet, Tooltip, Skeleton, and the component-owned `useSidebar` hook. The source is the
[shadcn Base UI Sidebar](https://ui.shadcn.com/docs/components/base/sidebar), using the resolved
[base-nova recipe](https://ui.shadcn.com/r/styles/base-nova/sidebar.json). NUI retains that composition while adapting
application-owned assumptions into a reusable package contract.

The complete family belongs to `@nodzimo/ui/client`: context, effects, browser persistence, and the mobile Sheet require
the client boundary. SSR compatibility does not make the hook or its exports an RSC-safe configuration surface. Server
restoration uses application-owned configuration and passes an initial value into the client Provider. Viewport
detection follows the existing [useIsMobile decision](use-is-mobile-contract-decision.md).

### State And Callback Responsibilities

Desktop `open` is the expanded/collapsed layout preference. Mobile `openMobile` is the temporary Sheet visibility.
Keeping them separate prevents closing a mobile overlay from changing the desktop preference or persisting a transient
drawer interaction. `toggleSidebar` chooses the appropriate state using `isMobile`.

Controlled ownership depends on whether `open` is supplied, not on whether an `onOpenChange` handler exists. Without
`open`, Provider updates its internal state and independently notifies the handler. With `open`, the consumer owns the
displayed value and receives change requests. This permits saving a preference or observing interactions without
requiring the application to take over state. The copied source's either/or branch called the handler instead of
updating internal state, so merely adding an observer stopped uncontrolled desktop toggling.

The public context exposes boolean `setOpen` and `setOpenMobile` commands and the explicit `toggleSidebar` action.
It does not promise React Dispatch's queued functional-updater contract. The internal function argument used by
`toggleSidebar` is not an additional public mode. Do not add updater queues, refs, or side effects inside React state
updaters to widen that contract incidentally; [React requires updater functions to be pure](https://react.dev/reference/react/useState#updating-state-based-on-the-previous-state).

`SidebarContextValue` names the shared value returned by `useSidebar`; `SidebarProviderProps` names the inputs to the
Provider component. The raw context is an internal module export for Provider, not a package export. The React Buddy
suppressions preserve required dependencies: `setOpen` reads `open`, `openProp`, the callback, and `cookieName`;
the memoized context depends on its changing members. React's state setters have stable identities and need not be
listed. Removing reactive dependencies to satisfy an IDE suggestion would introduce stale closures; see
[useCallback dependencies](https://react.dev/reference/react/useCallback#parameters).

### Cookie Persistence And HTTP Compatibility

`cookieName` has three deliberate meanings: omitted or `undefined` selects `SIDEBAR_COOKIE_NAME`, a string selects the
consumer's key, and `null` disables built-in writes. Disabling writes does not delete an existing cookie. Independent
providers need different keys for independent preferences. This follows the configurable-key proposal in
[PR #9341](https://github.com/shadcn-ui/ui/pull/9341), motivated by
[the shared-cookie collision](https://github.com/shadcn-ui/ui/issues/9335); the explicit `null` opt-out is an NUI
extension for applications that already own persistence. The consumer supplies a valid cookie name; Sidebar does not
run an RFC validator or throw a configuration error during render.

Provider writes the requested desktop target from `setOpen`, with path `/` and a seven-day lifetime. It does not read
cookies, observe arbitrary external `open` changes for persistence, or save mobile Sheet visibility. In controlled
mode the write records the requested target; it is not an acknowledgement that the consumer accepted it. A consumer
requiring persistence only after acceptance can disable built-in writes and own that operation.

Restoring the preference belongs to the application: read its chosen cookie and supply `defaultOpen`, or own `open`.
The [original documented Next layout](https://v3.shadcn.com/docs/components/sidebar#persisted-state) reads the cookie
on the server. This ownership is intentional. Reading `document.cookie` in a lazy state initializer can give the
server and first hydration render different values. Proposals such as
[PR #9089](https://github.com/shadcn-ui/ui/pull/9089) therefore are not copied as a universal SSR-safe repair.

NUI retains `document.cookie` with a focused Biome suppression because HTTP applications remain supported.
[Cookie Store](https://developer.mozilla.org/en-US/docs/Web/API/CookieStore/set) accepts structured options and is
asynchronous, but requires a secure context and writes Secure cookies. Ordinary HTTP application domains do not meet
that requirement; loopback development addresses such as `http://localhost` are a separate trustworthy-origin case.
See [secure contexts](https://developer.mozilla.org/en-US/docs/Web/Security/Defenses/Secure_Contexts).

A mandatory Cookie Store migration would narrow the package contract. A fallback would retain `document.cookie` and
introduce two write paths for a single boolean preference. Neither is justified merely to remove
[Biome's general diagnostic](https://biomejs.dev/linter/rules/no-document-cookie/javascript/). The suppression explains
the HTTP compatibility requirement instead of describing a pending adaptation.

Moving the same assignment into an effect, as proposed in
[PR #4767](https://github.com/shadcn-ui/ui/pull/4767) and
[issue #6912](https://github.com/shadcn-ui/ui/issues/6912), addresses a different compiler diagnostic. It would also
write on mount and external `open` changes, changing persistence ownership without removing the Biome diagnostic.
NUI retains the explicit interaction-time write.

### Keyboard Shortcut Contract

`shortcut` uses the same default/string/`null` convention as `cookieName`. Its string is a `KeyboardEvent.key` value
combined with Ctrl or Cmd, not a parsed shortcut expression. `null` registers no listener. Consumers can assign
different keys to independent providers or disable a provider's shortcut. Do not use coincident shortcuts as a
state-synchronization mechanism; use a shared state owner when panels are meant to move together.

The handler compares both key strings case-insensitively so Caps Lock and an uppercase configured key work. Shift and
Alt combinations are excluded because they are different shortcuts. It leaves `input`, `textarea`, and inherited
`contenteditable` editing contexts alone, and respects `defaultPrevented` so descendant controls can own an event.
The runtime `instanceof HTMLElement` guard validates the target before accessing element properties; a TypeScript
assertion alone would not do so.

The selected rules combine [PR #11108](https://github.com/shadcn-ui/ui/pull/11108),
the [Caps Lock report](https://github.com/shadcn-ui/ui/pull/5849), and
[PR #7772](https://github.com/shadcn-ui/ui/pull/7772). Respect for
[defaultPrevented](https://developer.mozilla.org/en-US/docs/Web/API/Event/defaultPrevented) is an NUI composition
decision. These references justify specific rules, not an additional global hotkey manager.

### Deterministic Skeleton Width

The source deliberately varies the text-placeholder width. `Math.random` in a `useState` initializer keeps a width
stable within one mounted instance but does not synchronize independently initialized server and client instances.
The resulting inline-style mismatch is a hydration defect; switching from `useMemo` to `useState` only resolves the
render-purity diagnostic discussed in [issue #8540](https://github.com/shadcn-ui/ui/issues/8540).

NUI adopts the [PR #12532](https://github.com/shadcn-ui/ui/pull/12532) approach: hash `useId()` with FNV-1a and map the
unsigned result to 50–89%, the actual original range. Matching IDs yield matching widths, while different instances
retain varied lengths. Widths need not be unique. This relies on React's
[identical-tree requirement for useId hydration](https://react.dev/reference/react/useId#with-server-rendering-useid-requires-an-identical-component-tree-on-the-server-and-the-client).
The hash is deterministic decoration, not a random-number generator or a persistent identifier contract.

A constant width would remove the intended variation. The two-pass randomization in
[PR #8849](https://github.com/shadcn-ui/ui/pull/8849) avoids the initial mismatch but changes width after mount and
requires an extra state update. The selected calculation preserves variation without state, an effect, or a
post-mount correction. Community PRs are implementation references; the adopted NUI behavior is defined here.

### Styling, Direction, And Composition Boundaries

Component-owned defaults follow the
[Sidebar foundation contract](component-foundation-ownership-decision.md#sidebar-styling-contract), independently of
optional global foundations. Native wrappers retain string `className`; wrappers around NUI Button and Separator
preserve their state callbacks through `ccn`. `useRender.ComponentProps` does not itself add a functional `className`
contract. Do not widen it solely because the implementation uses a Base UI hook.

`useRender` also owns conversion of boolean state to presence attributes: inactive menu buttons omit `data-active`.
There is no need to manually stringify or duplicate that mapping; see [useRender state](https://base-ui.com/react/utils/use-render).
Its original `render` callback type is retained. In particular, a MenuButton with a tooltip delegates `render` through
TooltipTrigger, so a Sidebar-only state type would promise fields that are not consistently supplied by that composition.

Sidebar `side` remains the physical `left` or `right` edge. Logical spacing, text alignment, action positions, submenu
borders, and signed submenu nudges adapt to direction under the
[RTL contract](theme-token-contract.md#rtl-and-logical-motion). The directional icon resolves `cn-rtl-flip` to
`rtl:rotate-180`. Destructured `dir` is forwarded to the ordinary DOM branches and mobile SheetContent;
otherwise those ordinary branches would silently discard the caller's attribute. DOM `dir` does not replace Base UI's
[DirectionProvider](https://base-ui.com/react/utils/direction-provider) for primitive behavior.

The MenuButton tooltip keeps the physical `right` preference from shadcn. `inline-end` would follow text direction rather
than the Sidebar's physical edge and is not an automatic Sidebar-side repair. The trailing tooltip-prop spread lets
consumers select `left` for a right-hand panel or choose a logical placement explicitly. Base UI may flip preferred
placement at a collision boundary. Do not conflate this popup preference with the panel's edge or replace it as part
of mechanical RTL adaptation.

### Public Defaults And Semantic Modules

Each public part exports its props. Existing NUI contracts such as `ButtonProps`, `InputProps`, `SeparatorProps`, and
`TooltipContentProps` are reused directly. Wrapper-owned finite lists define their unions; CVA-owned lists validate
against unions extracted with `VariantProps`. `NonNullable` excludes absent selections from option metadata without
removing the original nullable/optional CVA prop contract. The general rules live in
[public compound API](shadcn-component-adaptation.md#public-compound-api).

All six existing configuration constants are public defaults: cookie name and age, keyboard key, and the three widths.
Consumers can reuse the standard lifetime, show the default shortcut, or reset a custom width without copying values.
These constants do not report live instance state. Props and CSS variables can override defaults; actual layout
integration should use the effective CSS variable. Primitive constant values require neither `as const` nor freezing.
The widths retain `rem` so they scale with root typography independently of the application's Tailwind spacing scale.

The files split by ownership: `sidebar-context.ts` is the shared context/hook module; Provider owns state and browser
effects; `sidebar.tsx` owns panel/layout parts; Group, Menu, and MenuSub own their respective composition families.
Provider, Sidebar, and Menu import the same neutral context module. Component modules do not import one another, and
the folder barrel exposes only the deliberate public surface. Keep each props type, option list, and local recipe
with its owning part; the CVA helper remains private. Runtime option arrays must remain value exports through every
barrel, as explained in the [declaration/runtime distinction](public-declaration-leak-incident-shadcn.md#runtime-option-exports).
