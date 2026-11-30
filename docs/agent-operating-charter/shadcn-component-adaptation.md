## shadcn Component Adaptation

### Goal

Port shadcn/Base UI components through reviewable passes until they are native Nodzimo UI components: token-safe,
library-safe, strongly typed, intentionally exported, maintainable, and documented by a useful Storybook consumer.

`src/core/components/textarea` and `src/core/components/label` are the references for RSC-safe native wrappers.
`src/client/components/input` is the reference for preserving a native prop contract while documenting a guaranteed
styled subset. `src/client/components/select` and `src/client/components/dropdown-menu` are the references for compound
components. Use their component folders, public barrels, and stories as patterns, but re-derive every decision from the
new component's upstream contract. Reference means matching quality and reasoning, not copying every type, file,
control, or decorator.

### Staged Workflow

Keep the passes separate by default. Each pass should have one review question and a diff that answers it.

| Pass                         | Question                                                                   | Primary skill                                     | Behavior change               |
| ---------------------------- | -------------------------------------------------------------------------- | ------------------------------------------------- | ----------------------------- |
| 1. Source capture            | Is the upstream component present with its original contract?              | `nodzimo-ui-shadcn-adapter`                       | Upstream parity only          |
| 2. Mechanical cleanup        | Is the copied source readable and convention-safe?                         | `code-style-reviewer`, `tailwind-class-formatter` | None                          |
| 3. Theme adaptation          | Does styling use NUI tokens without redesigning the component?             | `theme-token-adapter`                             | Visual token mapping only     |
| 4. RTL and generated markers | Are registry markers, logical layout, icons, and motion resolved?          | `theme-token-adapter`                             | Directional correctness only  |
| 5. Style self-sufficiency    | Do required styles work without optional NUI globals or foundation scopes? | `theme-token-adapter`                             | Required direct defaults only |
| 6. Public API hardening      | Can real consumers use and inspect the intended compound contract?         | `compound-component-adapter`                      | Intentional API only          |
| 7. Decomposition             | Are large semantic parts self-contained and easy to navigate?              | `compound-component-adapter`                      | None                          |
| 8. Storybook                 | Does one representative consumer expose the important interactive surface? | `storybook-story-writer`                          | Story-only                    |
| 9. Final verification        | Do types, lint, styles, exports, and the rendered story agree?             | Relevant focused skills                           | None                          |

Do not collapse token changes, formatting, public API work, decomposition, and stories into one pass merely because the
final code is known. Small components may combine adjacent passes only when the diff remains unambiguous.

Every port plan must include style self-sufficiency, including simple wrappers. Before API work, report its
conclusion with per-part reasons, grouping equivalent parts where useful: required defaults restored, or no changes
needed. Use [Component Foundation Ownership Decision](component-foundation-ownership-decision.md) for the assessment.
Token prefixing, a passing build, or an accepted commit does not establish this result. If the source assessment is
missing or unresolved, complete it before API or Storybook work.

### Source Capture And Cleanup

- Start from the official source matching the installed primitive family and component base. Treat that selected base's
  resolved output as authoritative; do not replace its classes or contract with a similar registry base, style preset,
  documentation artifact, or stale source variant.
- When updating an adapted component's dependencies, also compare the wrapper with the current shadcn manual-install
  recipe for the selected Base UI variant and its local component contract. A compatible package release does not
  establish recipe parity. Preserve intentional token, RTL, and public-API adaptations; upstream recipe changes need
  their own assessment rather than an automatic recopy.
- Choose `src/core` or `src/client` from the copied implementation and its dependency graph, not from the element being
  a form control or upstream carrying a blanket `'use client'` directive. Plain native wrappers such as Textarea and
  Label can remain RSC-safe; Base UI-backed or stateful primitives belong in `src/client`. Preserve the package boundary
  without copying a file-level directive into every client module when the client entrypoint already owns it.
- Preserve upstream behavior, DOM structure, defaults, accessibility, and composition before adapting project details.
- Preserve any state-function `className` already exposed by the wrapper. Keep it outside CVA and use
  `ccn(className, ...base)` or an existing explicit primitive-state callback; ordinary string merges remain `mcn`.
  Check forwarding wrappers too. Follow the [functional className incident](functional-class-name-incident.md) rather
  than copying a callback-dropping upstream merge or widening native prop types.
- Record the source version or link when upstream behavior is ambiguous.
- When replacing upstream icons with NUI generated icons, inspect the final SVG's accessibility attributes. Decorative
  defaults must not hide a semantic status/image; a named containing button normally keeps its icon decorative. Follow
  the [icon usage and Spinner contract](icon-generation.md#spinner-accessibility-contract), including caller overrides.
- Compare the recipe with the shared application CSS and browser/reset behavior in officially supported render modes.
  Preserve contextual inheritance and supply required direct defaults, including retained browser outline colors;
  follow [Component Foundation Ownership Decision](component-foundation-ownership-decision.md).
- For behavioral parts backed by a primitive, inspect the default DOM element and replacement presentation owner.
  Preserve string/function `className`, state, and both `render` forms. Use the
  [replaceable default-element contract](component-foundation-ownership-decision.md#behavioral-parts-with-a-replaceable-default-element)
  for native fallback styles; do not apply its `render` condition to styled Button/Badge recipes.
- Inventory every `cn-*` marker in copied registry source before styling it. A registry template is not the final CLI
  output: apply a documented specific transformation where one exists, then remove every residual marker. Never add NUI
  CSS for a marker merely because it appears in upstream source. See
  [Tailwind shadcn Extensions Decision](tailwind-shadcn-extensions-decision.md#registry-marker-transformation-pipeline).
- Do not assume a Base UI primitive's visible Root can match native pseudo-classes. Check its documented default element
  and state data attributes before preserving selectors such as `disabled:*`. Checkbox is the known case: its default
  Root is a `span`, so standalone disabled styling needs `data-disabled:*`, and an adjacent Label needs the
  corresponding peer data selector. See
  [Base UI Checkbox State And Disabled Decision](checkbox-base-ui-state-and-disabled-decision.md).
- Run formatting and local syntax cleanup as a mechanical pass. Do not silently rename classes, change defaults, or
  redesign the API while making copied code readable.
- For every formatting or grouping pass, mechanically compare each changed style block before and after editing.
  Preserve the complete token multiset, including named `group/*` and `peer/*` markers, `data-*` selectors, arbitrary
  selectors, animations, and CSS variable references. Biome, TypeScript, and visual inspection do not prove style
  preservation; if the comparison cannot be completed, the pass is unverified and must not be reported as complete. Use
  an ephemeral shell or inspection command for the comparison; do not add a repository script for this requirement.
- Prefer a canonical Tailwind scale utility such as `min-w-24` over an exactly equivalent arbitrary value when project
  tooling recognizes it. Do not convert incidental dimensions into NUI spacing tokens without a shared semantic role.
- Keep component-local imports relative. Use internal package imports for cross-area dependencies and intentional
  barrels.
- Audit new runtime dependencies and core/client placement with `rsc-package-boundary-reviewer` when the port changes
  package or build boundaries.

### Tabs Orientation Forwarding

The [NUI Tabs wrapper](../../src/client/components/tabs/tabs.tsx) deliberately forwards `orientation={orientation}` to
`TabsPrimitive.Root` as well as setting `data-orientation`. The copied shadcn wrapper removed the prop from the spread
but only set the CSS attribute, leaving Base UI's keyboard navigation horizontal even for visually vertical tabs.
[shadcn issue #10592](https://github.com/shadcn-ui/ui/issues/10592) and its
[follow-up reproduction](https://github.com/shadcn-ui/ui/issues/10592#issuecomment-5376680971) document the defect.
Preserve the prop forwarding when refreshing upstream source; verify `aria-orientation="vertical"` on the tablist and
ArrowUp/ArrowDown focus movement, not just the layout.

### Theme And RTL Adaptation

- Adapt semantic colors, radii, and intentional design-system spacing to NUI tokens.
- Leave structural Tailwind utilities and incidental component geometry unchanged unless a separate design decision owns
  the change.
- Do not accept a formatter suggestion such as `rounded-[4px]` to unprefixed `rounded-sm` merely because the current
  pixel values match. Preserve the literal during source capture, then deliberately map it to an NUI radius such as
  `rounded-nui-sm` when the final component shape should follow the theme; keep the literal only as an explicit fixed
  geometry decision.
- Treat a transparent popup, missing destructive color, or another suddenly unstyled semantic surface as a
  token-contract failure first. Copied utilities such as `bg-popover`, `text-popover-foreground`, and `text-destructive`
  have no NUI meaning until the token pass maps them to the prefixed contract; this is not evidence that the Base UI
  primitive or Storybook portal is broken.
- Resolve install-time registry markers according to the complete CLI marker audit. In particular, `cn-rtl-flip` becomes
  `rtl:rotate-180` only at inline-directional icon usage sites; generic labels such as `cn-calendar-*` are removed.
- Convert inline-axis spacing, positioning, radii, and logical-side motion deliberately. Verify portaled overlays in
  both directions instead of assuming inherited `dir`.
- Keep class regrouping separate from token replacement so reviewers can distinguish formatting from styling changes.
- Treat the before/after token comparison as a completion gate for formatting and token passes. Report its result
  briefly with the completed iteration instead of relying on a visual claim.

### Simple Wrapper API

For a native wrapper, derive props from the element actually rendered. The shadcn
[Kbd Manual source](https://ui.shadcn.com/docs/components/base/kbd) types `KbdGroup` with
`React.ComponentProps<'div'>` but renders `<kbd>`. This is an upstream type/DOM mismatch, not a styling contract to
preserve. NUI uses `KbdGroupProps = ComponentProps<'kbd'>` in `src/core/components/kbd/kbd.tsx`, matching the rendered
element, its ref, and element-specific event types. Preserve this correction during upstream updates; it requires no
DOM or visual change.

Preserve the public contract of the copied wrapper before considering the broader contract of its internal primitive. An
implementation based on Base UI does not automatically promise every Base UI prop.

Public prop shape and package placement are independent decisions. Input preserves `ComponentProps<'input'>` while its
Base UI runtime keeps it under `src/client`; native Textarea and Label wrappers expose their corresponding
`ComponentProps` contracts from `src/core` because their implementations require no client runtime.

Input deliberately keeps the shadcn native contract:

```ts
type InputProps = ComponentProps<'input'>
```

Do not replace this with `InputPrimitive.Props` merely because Input renders that primitive. Doing so widens the wrapper
with features such as primitive-specific render or change contracts that its implementation and upstream source did not
adopt.

A component may accept a broad native value space while guaranteeing built-in styling for a smaller set. Model these as
two contracts:

```ts
const INPUT_SUPPORTED_TYPES = Object.freeze([
	'text',
	'email',
	'tel',
	'search',
	'file',
] as const satisfies readonly NonNullable<InputProps['type']>[])

type InputSupportedType = (typeof INPUT_SUPPORTED_TYPES)[number]
```

Keep the full native `InputProps['type']` as an intentional customization escape hatch. Export the immutable supported
list and its derived type for consumers that want the NUI-styled subset. Storybook needing runtime options justifies the
metadata, not narrowing or widening the component prop.

### Public Compound API

Treat Storybook as the first demanding consumer, not the owner of the component API. If Storybook reveals that an
important state or finite option is impossible to document cleanly, improve the public contract only when the same
metadata is useful to ordinary TypeScript consumers. Before editing, use the compound adapter's public API workflow to
inventory the complete upstream surface and explicitly classify promoted and upstream-only candidates.

- Derive part props from the upstream primitive:

```ts
type DropdownMenuTriggerProps = MenuPrimitive.Trigger.Props
```

- Compose wrapper-owned props with upstream parts instead of reconstructing the upstream contract:

```ts
type DropdownMenuContentProps = MenuPrimitive.Popup.Props &
	Pick<
		MenuPrimitive.Positioner.Props,
		'align' | 'alignOffset' | 'side' | 'sideOffset'
	>
```

- Export public part props when consumers can render that part directly.
- For meaningful finite public values, export one runtime constant and derive or validate its type from the upstream
  contract. Runtime constants serve consumers and Storybook controls; TypeScript unions alone do not exist at runtime.
- Use `NonNullable` when a runtime option list represents explicit selectable values and must exclude an upstream
  optional `undefined`.
- Do not manufacture runtime constants for booleans, callbacks, arbitrary strings, or unions that are not useful control
  options.
- Do not reconstruct broad upstream generics or unions for cosmetic symmetry. Add focused owned types only when they
  improve a real consumer boundary, as `SelectOption<Value>` and `SelectOptions<Value>` do.
- Keep each part's props transparent. Do not extract a shared one-field helper such as `InsetProps` merely because
  `inset?: boolean` repeats across parts; introduce shared contracts only when consumers benefit from the shared name.
- Prefer the local component's explicit exported `ButtonProps` (or equivalent `XxxProps`) for local public contract
  reuse. `ComponentProps<typeof ...>` is valid for external primitives and deliberate implementation/story extraction;
  it is not inherently incompatible with libraries. The previous leakage exposed a declaration import-resolution
  failure, so changing a type utility is not a substitute for fixing the emitted graph. Run `check:dist-types` after
  building and verify packed public imports when consumer integration is affected. See
  [Public Declaration Leak Incident](public-declaration-leak-incident-shadcn.md).
- Export the intended surface through the component folder `index.ts`, then verify aggregate client/core barrel flow.

Inspect the installed primitive declarations and official examples before assigning defaults or state ownership.
Compound components may expose the same prop name at multiple scopes. For example, root, trigger, and item `disabled`
states are separate contracts and must not be conflated.

#### State Ownership: Dropdown Menu `disabled`

Base UI Menu deliberately owns `disabled` at several scopes:

| Owner   | Contract                                  | Practical use                                                          |
| ------- | ----------------------------------------- | ---------------------------------------------------------------------- |
| Root    | The whole menu system ignores interaction | Disable a feature or controlled/open menu regardless of active trigger |
| Trigger | Only that trigger ignores interaction     | Disable one trigger while another trigger for the same menu remains    |
| Item    | Only that action ignores interaction      | Keep the menu usable while making one action unavailable               |

Root and Trigger look equivalent in the common closed, single-trigger composition because either prevents that button
from opening the menu. They are not interchangeable contracts. Base UI supports
[detached and multiple triggers](https://base-ui.com/react/components/menu#detached-triggers), and its installed
implementation combines Root state with each Trigger and Item state. Root `disabled` therefore propagates through the
menu, while Trigger `disabled` remains local to one trigger and Item `disabled` remains local to one action. Preserve
all meaningful scopes in the public API and describe them explicitly in Storybook.

This is an upstream contract, not an NUI extension. Verify it against the installed version's
[Root API](https://base-ui.com/react/components/menu#root),
[Trigger API](https://base-ui.com/react/components/menu#trigger), and
[Item API](https://base-ui.com/react/components/menu#item). When propagation details matter, inspect the installed
source rather than inferring behavior from a closed demo. Base UI 1.7.0 fixed controlled-open disabled menus so Root
state is resolved by Item, CheckboxItem, and RadioItem: interaction remains blocked, and each item now exposes the
effective disabled render state and `data-disabled`. NUI's existing item styles therefore activate for Root-level
disabled state without wrapper-owned propagation. See the upstream
[disabled-state fix](https://github.com/mui/base-ui/pull/5363).

### Presence-Based Boolean Attributes

HTML `data-*` values are strings, and Tailwind presence selectors such as `data-inset:*` match whenever the attribute
exists. Passing `false` directly can therefore still activate the style.

For wrapper-owned optional boolean markers where `false` means absence, omit the attribute:

```text
data-inset={inset || undefined}
```

Apply this normalization at the component boundary, not only in Storybook. Any consumer can pass `false`. Do not apply
the rule to primitive boolean props such as `disabled`; pass those to the primitive and let it own their semantics.

`inset` itself is intentional. It reserves inline-start space so an item without an icon can align with neighboring
items that have icons. `true` should add that alignment space; `false` should render the ordinary item position. The NUI
fix did not invent or remove the feature—it made the wrapper's public boolean toggle preserve both states correctly.

### Decomposition

Decompose after behavior, tokens, RTL, and public API are stable so the move-only diff stays reviewable.

- Split by self-contained semantic responsibility, not line-count targets.
- Keep tightly coupled helpers and parts in the same module.
- Target zero cross-imports between sibling implementation modules. A sibling cross-import is a signal to reconsider the
  boundary, not an absolute prohibition.
- If two parts genuinely share implementation, keep them together or extract one neutral local helper; never duplicate
  components, types, defaults, or class recipes to eliminate an import.
- Preserve runtime behavior, declaration order within each semantic group, public names, defaults, data attributes, and
  styles.
- Update the folder barrel in the same pass and keep exports grouped by their owning module.

`Select` demonstrates trigger, item, content, and root groups. `Dropdown Menu` demonstrates a different valid split:
root/simple parts, content/submenu parts, and item-selection parts. Do not force every compound component into the same
file count.

### Storybook As First Consumer

For a complex compound component with one primary behavior, prefer one representative interactive `Default` story over
many stories that merely repeat internal parts.

Use Input as the reference for a simple native passthrough story, Button for a variant-rich simple component, and Select
and Dropdown Menu for compound story architecture.

- Build a realistic composition that exercises labels, groups, items, nested parts, important states, and positioning
  when those parts belong to the component.
- Keep root props under their real names. Prefix child-part story args by owner, such as `triggerDisabled`,
  `itemDisabled`, `contentSide`, or `contentAlign`.
- Do not rename real props into invented plurals. Explain story-wide fan-out in a short description such as
  `Applies to all items in this story`.
- Distinguish scope when names overlap, for example `Disables the whole menu` and `Disables only the trigger`.
- Keep deliberate fixed exceptions explicit, such as a destructive logout item, and mention them briefly when a
  story-wide control otherwise suggests uniform behavior.
- Derive defaults from component code or upstream documentation. `table.defaultValue` describes the real API default;
  `meta.args` describes the initial demo. They may differ, but the difference must be deliberate and must not be copied
  from another component. A visually convenient `contentSide`, `itemVariant`, or `triggerOpenOnHover` arg is not proof
  of that prop's default.
- Do not expect docgen to recover clean controls from generic or wrapped Base UI compound components. TypeScript types
  validate the story but disappear at runtime. Add explicit boolean controls, runtime options, table types, and default
  summaries for the important documented surface. Storybook documents that ArgTypes come from static analysis and that
  manually specified ArgTypes override inference; a missing `disabled` control does not by itself prove a bad component
  type.
- Do not add controls for every upstream prop. Controlled state callbacks, refs, arbitrary render props, and advanced
  behavior belong only when the story can explain and demonstrate them honestly.
- Use human-readable title segments for multiword components, for example
  `Client/Components/Dropdown Menu`; keep export names technical and stable.
- Keep story layout minimal. Storybook's default Canvas already centers the story. Do not copy decorators or
  `layout: 'padded'` from another component unless the current canvas requires them. A centering decorator plus
  `layout: 'padded'` changes the preview contract and can pin the component to the top instead of centering it.
- Prefer fixed representative geometry such as `w-64` for a standalone Select trigger. A copied application-style
  `w-full max-w-64` depends on a meaningful parent width; adding `padded`, `h-full`, or another wrapper to compensate
  hides the wrong assumption instead of documenting the component. Story composition may set a useful popup width such
  as Dropdown Menu's `w-44`, but that remains demo geometry rather than component API.
- Import the component under test from its colocated `.` surface. Import supporting public components through the
  intentional `#client` or `#core` barrel when the story is meant to exercise that public surface. Colocated stories are
  excluded from the published runtime build, so a supporting Button imported through `#client` does not leak the story
  or the whole client barrel into the package artifact; it deliberately tests that barrel in Storybook. Prefer a
  component-level internal path when focused work should avoid aggregate-barrel coupling.
- Keep control descriptions as short UI fragments without terminal punctuation.

Use official examples as an inventory, not as a story-count mandate. The shadcn
[Select examples](https://ui.shadcn.com/docs/components/base/select) establish important visible states such as Disabled
and Invalid; the shadcn
[Dropdown Menu examples](https://ui.shadcn.com/docs/components/base/dropdown-menu) establish composition, submenus,
shortcuts, checkbox/radio items, destructive actions, complex menus, and RTL. One representative compound story may
cover several of these when its controls and composition remain honest. Do not expose advanced upstream props such as
callbacks or controlled-state plumbing merely because they appear in the full API.

### Reference Evidence

- [Breadcrumb](breadcrumb-semantics.md): non-interactive current-page semantics and the upstream lint conflict.
- [Calendar](calendar-day-picker-contract-decision.md): locale delivery, selection types, and DayPicker/Storybook contracts.
- [Chart](chart-component-adaptation-decision.md): engine integration, Content contracts, and recipe corrections.
- [Checkbox](checkbox-base-ui-state-and-disabled-decision.md): indeterminate, disabled, and Label peer contracts.
- [Select API](select-api.md): readonly option types within the upstream compound contract.
- [Sidebar](sidebar-component-adaptation-decision.md): state, persistence, shortcuts, and semantic modules.
- [Toast](toast-component-adaptation-decision.md): provider/manager ownership, status metadata, and announcement priority.
- [shadcn Dropdown Menu](https://ui.shadcn.com/docs/components/base/dropdown-menu): source composition and visible
  examples.
- [shadcn Select](https://ui.shadcn.com/docs/components/base/select): source composition, positioning, Disabled, and
  Invalid examples.
- [Field Component Adaptation Decision](field-component-adaptation-decision.md): Field semantics, state attributes,
  public API, decomposition, imports, suppressions, and Storybook composition.
- [shadcn RTL](https://ui.shadcn.com/docs/rtl): CLI logical-property transforms, `rtl:rotate-180`, logical animations,
  and the portaled `dir` caveat.
- [Base UI Menu](https://base-ui.com/react/components/menu): authoritative part ownership, defaults, multiple triggers,
  and menu behavior.
- [Base UI Select](https://base-ui.com/react/components/select): authoritative root/part props and defaults.
- [Storybook ArgTypes](https://storybook.js.org/docs/api/arg-types): static-analysis inference and explicit override
  behavior.

### Completion Gate

A port is ready only when one final audit confirms:

- the style self-sufficiency assessment is resolved, with required direct defaults and intentional inheritance
  accounted for without optional globals or foundation scopes;
- copied semantic utilities resolve through NUI tokens and no registry marker remains;
- LTR and RTL layout, icon direction, popup motion, and Portal direction are intentional;
- public parts derive from upstream contracts, meaningful finite values have runtime constants, and barrels expose only
  the intended surface;
- wrapper-owned presence booleans preserve both `true` and `false`;
- decomposition has semantic modules without duplication or avoidable sibling cross-imports;
- the representative story documents important root and part states with verified API defaults, honest story-only
  fan-out, minimal preview geometry, and no accidental wrappers;
- focused lint, TypeScript, export, dependency, Storybook, and visual checks appropriate to the touched passes succeed.

This gate is a reusable audit, not permission to collapse the preceding passes into one commit.

### Commit Boundaries

Use Conventional Commits that name the pass. The Dropdown Menu history provides representative boundaries:

```text
feat(dropdown-menu): add base component
style(dropdown-menu): format imported source
fix(dropdown-menu): adapt styles to NUI theme tokens
fix(dropdown-menu): complete RTL adaptation
feat(dropdown-menu): expose typed public API
refactor(dropdown-menu): split into self-contained modules
feat(dropdown-menu): add interactive Storybook story
```

Choose the type that matches the actual change; do not copy these messages mechanically. A pass is ready to commit when
its diff can be reviewed without mentally separating unrelated concerns.

### Verification

- After every pass, run the smallest relevant Biome and TypeScript checks.
- After token or RTL changes, search for unprefixed semantic utilities, every unresolved `cn-*` registry marker, and
  physical motion under logical placement.
- After public API or barrel changes, run the TypeScript build and inspect the local/aggregate export path.
- After public API or barrel changes, inspect the affected bundled public declaration entrypoints from an external TypeScript
  consumer. Source typechecking alone does not catch local React implementation leakage into `.d.ts` output.
- When a port adds runtime imports or changes client/core exports, run the relevant package-boundary and build-output
  checks.
- After decomposition, compare moved declarations and verify that sibling modules do not duplicate or cross-import
  avoidably.
- After Storybook work, verify both the controls table and live interaction. Build Storybook when story architecture,
  preview CSS, Docs, or configuration changes justify the cost.
