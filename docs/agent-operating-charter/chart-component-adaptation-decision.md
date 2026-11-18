# Chart Component Adaptation Decision

## Responsibility And Public Contract

NUI retains the shadcn composition model: themed presentation wrappers around Recharts, not a new chart engine.
Applications own data, series selection, domain configuration, formatting, and interactions. Import both NUI wrappers
and upstream chart primitives from `@nodzimo/ui/charts`; neither the root nor `/client` exports Chart wrappers.
The source location and distribution rationale belong to the
[specialized entrypoint decision](specialized-client-entrypoints-decision.md).

`ChartConfig` is NUI's presentation contract, not a Recharts data schema. It maps series keys to labels, icons, and
either one color or light/dark colors. It neither types the application's dataset nor assigns colors to series
automatically: consumers connect a series to `var(--color-<key>)`. Keep series/config keys consistent.

`ChartTooltip` and `ChartLegend` are direct upstream aliases and retain their upstream controls. Their NUI Content
parts are custom renderers with narrower contracts. Chart configuration context is required by those Content parts;
keep them beneath `ChartContainer`.

## Runtime Dependencies

Recharts and `react-is` are runtime `dependencies`, not development-only tools, and remain externalized with the other
runtime packages. React and React DOM remain peers. Consumers using the chart entry do not need their own direct
Recharts dependency.

Recharts uses `react-is` to recognize React elements, including traversing fragments when discovering graphical
children. Its broad peer range does not prove compatibility with the actual React runtime. A development tool can
incidentally supply a resolvable incompatible copy, so a passing build is insufficient. The controlled local
reproduction used a React 17 detector with React 19: it found a direct `Cell` while missing the same `Cell` inside a
fragment; the compatible detector found both. Declare the runtime requirement rather than rely on development-tool
hoisting.

Follow Recharts' installation requirement to align `react-is` with the React runtime. Review that alignment when
updating React or Recharts; do not treat the general React peer range as proof that every resolved combination works.
The [upstream installation instructions](https://github.com/recharts/recharts/blob/v3.10.1/README.md#installation)
and [maintainer explanation](https://github.com/recharts/recharts/issues/7186#issuecomment-4151065671) own this constraint.

## Container, Theme CSS, And Styling

- `ChartContainer.id` is forwarded as the native DOM identifier. The separately derived `data-chart` value scopes
  generated theme CSS. Preserve both roles: native links and ARIA references need the former; series variables need
  the latter. Without a supplied ID, `useId` supplies the CSS scope without inventing a public DOM ID.
- `initialDimension` supplies initial geometry to `ResponsiveContainer`, including server rendering. It is not a fixed
  final size; responsive measurement remains upstream-owned. Consumer layout must still provide usable dimensions.
- `ChartStyle` renders generated CSS as `<style>{css}</style>` rather than raw HTML. This retains per-chart variables
  and the `.dark` selector without an HTML insertion escape hatch. It is not a CSS sanitizer: configuration remains
  code-owned styling input. String children are the supported
  [React style API](https://react.dev/reference/react-dom/components/style).
- Surface, border, label, and cursor recipes use NUI semantic tokens. Series colors remain supplied by `ChartConfig`
  or Recharts data; do not prefix generated `--color-*` series variables as if they were NUI theme tokens.
- Small indicators use `rounded-xs` deliberately so their radius scales with the root font size. It replaces the
  copied fixed-pixel recipe; it is not a new NUI radius token. Existing hidden outlines on Recharts surfaces are
  retained; do not add unrelated focus or foundation rules during token adaptation.
- These custom contents accept string `className` and use `mcn`; they do not have a primitive state-callback class
  contract requiring `ccn`. Preserve contextual text inheritance and explicit component-owned separator colors.

## Legend Position And Orientation

The custom legend uses `position` instead of deprecated `align`/`verticalAlign`. Placement, coordinate positions, and
`offset` belong to the upstream `ChartLegend`; NUI Content consumes the passed position for its top/bottom spacing.
`position='top'` retains bottom padding and `position='bottom'` retains top padding, preserving the recipe's separation
from the plot.

The outer legend accepts upstream `layout='auto'`; Recharts resolves the orientation before passing it to Content.
Content defaults to horizontal layout and bottom position when used without injected values. A resolved vertical
layout adds `flex-col`: placement of the outer box cannot change the inner flex direction. This repairs the ignored
orientation reported in [shadcn #6242](https://github.com/shadcn-ui/ui/issues/6242), without replacing the visual recipe.
The upstream position contract and layout resolution are implemented in
[Recharts Legend](https://github.com/recharts/recharts/blob/v3.10.1/src/component/Legend.tsx) and introduced by
[PR #7564](https://github.com/recharts/recharts/pull/7564).

Public frozen option arrays expose tooltip indicators, legend layouts, and string position presets. The position type
still accepts upstream coordinate objects; the presets do not narrow that customization route.

## Content Props And Identity

Content types select properties that their implementations actually process, instead of inheriting all DOM attributes
and all controls of the standard Recharts renderers. This is an NUI API decision, not an upstream-mandated `Pick` list.
Parent controls such as portals, cursors, and animation belong on `ChartTooltip`/`ChartLegend`, not the custom Content.

`className`, `ref`, and `style` describe the root `div`; `ref` and `style` are explicitly forwarded. Do not blindly
spread the remaining props onto DOM: Recharts injects engine state and payload into custom content. The React 19
`ref`-as-prop model still requires passing that value to the actual element; the specific Chart omission is discussed
in [shadcn #3898](https://github.com/shadcn-ui/ui/issues/3898#issuecomment-2241332729).

Tooltip `color?: string` is the existing shadcn indicator override. It precedes `item.payload.fill` and `item.color`;
it is not passed as an HTML color attribute. Declare it explicitly as a Content-owned option instead of deriving it
incidentally from the legacy DOM color attribute. This preserves its name, optionality, and behavior.

Tooltip and legend Content accept optional `getItemKey(item): Key`. Consumers with reordered or dynamic entries can
supply stable sibling identities. Do not assume `name`, `value`, or `dataKey` is universally unique: duplicate labels
and function-valued data keys are allowed. The index fallback preserves the copied recipe when no identifier is
provided; it is suitable for stable positional lists, not a guarantee of identity after reordering. React's
[list-key guidance](https://react.dev/learn/rendering-lists#keeping-list-items-in-order-with-key) explains the state
association risk. The callback is an intentional NUI extension, not an upstream prop or automatic key generator.

## Tooltip Corrections And Accessibility

- `formatter` receives the full payload array as its fifth argument, not the current entry's underlying data object.
  This matches the [upstream implementation](https://github.com/recharts/recharts/blob/v3.10.1/src/component/DefaultTooltipContent.tsx#L123-L128)
  and supports callbacks that aggregate entries. Original row data remains available through the third argument.
- The heading preserves string and numeric axis labels before applying the existing config lookup. Numeric timestamps
  must not silently become a series label, and numeric zero must survive the empty-label guard. An explicit `labelKey`
  retains the recipe's configured lookup path. The timestamp failure is reported in
  [shadcn #7931](https://github.com/shadcn-ui/ui/issues/7931); the zero case follows from the former falsy guard.
- Content accepts upstream `accessibilityLayer`. Recharts
  [reads it from chart context and injects it into custom content](https://github.com/recharts/recharts/blob/v3.10.1/src/component/Tooltip.tsx).
  When enabled, NUI renders `role='status'` and `aria-live='assertive'`; otherwise both attributes are
  absent. This restores the exact conditional behavior of
  [DefaultTooltipContent](https://github.com/recharts/recharts/blob/v3.10.1/src/component/DefaultTooltipContent.tsx#L176-L183),
  which a custom renderer replaces. It does not establish complete screen-reader support for every chart; actual
  announcements and keyboard scenarios still require assistive-technology verification. Do not add an announcement
  queue or hidden data table merely on the basis of the historical
  [broader accessibility report](https://github.com/shadcn-ui/ui/issues/4209).
- The tooltip heading memo lists all referenced reactive values. Its local ReactBuddy inspection suppression handles
  that inspection's false positive; it is not permission to suppress missing dependencies or disable the lint rule.

## Semantic Modules And Deferred Scope

Container/theme CSS, Tooltip, and Legend are separate semantic modules. Shared configuration, context, and payload
lookup stay together in `chart-context.ts`; splitting a type-only config file would add edges without an independent
responsibility. Component modules import that neutral module rather than each other. The folder barrel exports only
intentional parts, props, configuration type, and runtime option constants; context, hooks, theme selectors, and lookup
helpers remain internal. Decomposition preserves the existing recipes and behavior.

The legend Content is presentational. Upstream callbacks do not automatically attach to items in custom content;
the default renderer normally does that work. Interactive legend work must preserve upstream handler signatures and
include keyboard and focus behavior, not just clickable `div` elements. See the
[accepted legend backlog](../../backlog/add-chart-legend-interactivity.md). The related
[feature request](https://github.com/shadcn-ui/ui/issues/4188) and
[PR discussion](https://github.com/shadcn-ui/ui/pull/4194#issuecomment-2220332409) are design evidence; automatic closure
is neither implementation nor rejection of the feature.

Rendered scenario coverage remains in the [Chart Storybook record](../../backlog/write-chart-story.md). Public API and
artifact checks do not replace that work. The recipe baseline is the
[shadcn Base Chart](https://ui.shadcn.com/docs/components/base/chart); the corrections above explain intentional local
differences, rather than treating every recipe update as something to copy wholesale.
