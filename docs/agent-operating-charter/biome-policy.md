## Biome Policy

### Config Shape

- Keep `biome.json` compact and explicit. Prefer Biome defaults unless the project intentionally needs a different
  behavior.
- Do not add explicit defaults such as `formatter.enabled`, `linter.enabled`, `assist.enabled`, or
  `linter.rules.recommended` just for completeness.
- Keep VCS integration enabled with Git ignore support. The project relies on `.gitignore` to keep generated and service
  files such as `dist`, `node_modules`, `.idea`, and package archives out of Biome checks.

### Domains And Formatting

- Keep the React lint domain enabled because this is a React UI kit. Do not add the Next domain here; Next-specific
  rules belong in Next applications.
- Keep JavaScript formatter preferences explicit: single quotes, no unnecessary semicolons, and single JSX quotes.
  Arrow-function parameters always use parentheses through Biome's default; leave `arrowParentheses` omitted.
- Markdown and YAML use Biome's default formatting in the regular check/fix workflow. Do not add redundant enable flags
  or maintain a separate manual Markdown-formatting convention.
- Keep `markdown.parser.frontmatter: true`: backlog status and review metadata use YAML front matter. Parsing it is
  disabled by default; without this opt-in, `status: ready` followed by `---` is read as a Markdown heading and rewritten
  as `## status: ready`, losing the metadata structure. Preserve front matter in records and fenced Markdown examples.
- Keep the HTML formatter enabled only because Storybook head snippets are real project files. Biome's HTML formatter is
  experimental and does not currently expose an HTML attribute quote-style option, so double-quoted HTML attributes are
  acceptable even though JavaScript and JSX use single quotes.
- Keep JSON comments disabled. Project JSON files should be strict JSON, not JSONC.

### Assist And Lint Rules

- Keep source assist actions enabled only when they automate an intentional project convention. The shared sorting
  baseline is attribute sorting, enum member sorting, interface member sorting, JSON object key sorting, CSS property
  sorting, and duplicate class removal.
- Keep Tailwind utility class sorting enabled as an error with a safe fix. Tailwind class order should be machine-owned.
- Keep duplicate class removal enabled through `assist.actions.source.noDuplicateClasses`; duplicated utility classes
  are copy/paste or merge noise and should be removed by Biome.
- Keep CSS property sorting enabled through `assist.actions.source.useSortedProperties`; author order should not encode
  meaning in project CSS.
- Keep `assist.actions.source.useSortedPackageJson` enabled so the root manifest follows Biome's conventional semantic
  [package field order](https://biomejs.dev/assist/actions/use-sorted-package-json/). The generic `useSortedKeys` action
  must remain disabled only for `package.json` through the scoped override: the two actions request different root-key
  orders, so their safe fixes undo each other and a write pass can loop indefinitely. Biome maintainers treat this
  overlap as a configuration responsibility and recommend the scoped override documented in
  [Biome issue #10628](https://github.com/biomejs/biome/issues/10628); the same hang is reproduced in
  [Biome issue #10783](https://github.com/biomejs/biome/issues/10783). After changing either action or upgrading Biome,
  run the write check twice and confirm that the second pass is unchanged.
- Do not enable CSS class graph rules in this UI kit. `noUndeclaredClasses` and `noUnusedClasses` are useful in
  applications, but library CSS includes public classes and token hooks that may be consumed outside this repository.

### Tailwind Recognition

`tailwind.stylesheet` points to `./src/styles.css` so Tailwind rules can read the project's theme and utility definitions,
including imported NUI tokens. Without it, custom utilities can be treated as unknown and sorted before recognized
classes. The Tailwind 4-aware `useTailwindSortedClasses` replaces `useSortedClasses`; the older sort order is not the
reference for current output.

Keep `mcn` and `ccn` in `tailwind.mergeFunctions` alongside Biome's default function names. This list replaces the
defaults rather than extending them, so listing the defaults here preserves their recognition. Leave unchanged
`attributes` and `variantFunctions` defaults implicit. A configured stylesheet also enables Tailwind directive parsing;
an explicit `css.parser.tailwindDirectives: true` is redundant.

Use globs without `./` in `overrides.includes`, such as `src/client/**`, and `./` for the concrete stylesheet path. Both
are relative paths; this convention follows the respective
[Biome configuration examples](https://biomejs.dev/reference/configuration/#tailwind).

### Strict Opt-In Rules

Enable applicable correctness, consistency, and best-practice rules at `error`, including useful nursery opt-ins.
The linter should settle automatable style choices and reject mistakes that it cannot fix. Keep rules already enabled
at the intended severity by defaults implicit; do not enable the entire nursery group. `biome.json` owns the selected
rule set; do not maintain a second catalog of rule names, examples, severities, or native fixes here.

Keep each rule's native fix classification except the existing safe sorting policy. `useTailwindSortedClasses` has a
native unsafe fix; the project deliberately marks it safe so ordinary safe-fix runs also maintain class order. Do not
repeat native `fix` settings or assign a fix classification to a rule that has no fix.

Treat boolean naming as a machine-enforced convention, not a recurring author preference. Use names such as
`isReady`, `hasAccess`, and `IS_BUTTON_DISABLED_BY_DEFAULT`; preserve `UPPER_SNAKE_CASE` for module constants.
Internal callbacks returning booleans follow the same rule even when an API calls its callback parameter `getSnapshot`.
Biome excludes destructured bindings and object properties, so this convention does not require renaming public props
such as `open`, `disabled`, or `checked`. Do not change upstream contracts merely to impose local naming.

`noUnresolvedDefaultImport` activates the project scanner. It checks resolvable ES modules and skips CommonJS modules,
declaration files, and unresolved targets; it complements TypeScript and dependency graph checks rather than replacing
them. Keep its explicit error opt-in instead of enabling every project-domain rule.

Scope `useReactCompiler` to `src/client.ts` and `src/client/**`, matching the
[React Compiler boundary](react-compiler-boundary.md). It runs the compiler in lint mode; it does not enable compilation
or change Vite configuration. Core retains the normal React checks and its separate RSC boundary checks.

`bun run check:fix` applies safe fixes; `bun run check:fix-unsafe` also applies unsafe fixes. An error level does not
change fix safety or create a fix where none exists. Lint errors fail `check:lint` and `project:verify`; `build` does not
run lint, and these settings alone do not install a commit hook.

The native unsafe fixes for `noMissingThrow` and `noAwaitInPromiseMethods` change control flow by adding `throw` or
removing `await`; review their diffs rather than treating a successful fix run as proof of intended behavior.

Keep `noLateEventControl` enabled despite its conservative analysis. It can report synchronous nested callbacks and
mutually exclusive branches containing an earlier `await`; inspect actual execution order before changing correct
behavior. Use an explicit synchronous cancellation or a narrowly justified suppression for a confirmed false positive,
instead of disabling the rule globally. See the rule's
[documented limitations](https://biomejs.dev/linter/rules/no-late-event-control/javascript/#description).

Do not enable `noTailwindRestyledComponents` globally: consumer appearance overrides are intentional in a UI kit. Likewise,
undeclared custom-property checks must account for variables supplied by consumers and Base UI. Keep logical-property
conversion scoped to deliberate RTL work; a global fix must not silently rewrite pinned vendor extensions.

Test rules must match Storybook's Vitest environment. Keep lifecycle hooks available for setup and cleanup; do not
adopt a blanket hook prohibition. Rules specific to unused frameworks or libraries, including Jasmine and TanStack
Query, do not belong here. CommonJS configuration files under `config/svgr` are intentional and remain in lint scope.

Do not enable `noDisabledAttribute` globally. It is an opinionated usability rule, not a WCAG requirement. Native
`disabled` and focusable `aria-disabled` controls serve different interaction patterns; preserve the component's native
or Base UI behavior. The [W3C focusability guidance](https://www.w3.org/WAI/ARIA/apg/practices/keyboard-interface/#focusabilityofdisabledcontrols)
explicitly allows both choices according to the pattern. The rule's unsafe replacement of `disabled` with
`aria-disabled` does not block activation or preserve form behavior; replacing it with `readonly` changes form
submission and styling. Do not automate that semantic change during routine lint fixes. See the
[replacement behavior](https://biomejs.dev/linter/rules/no-disabled-attribute/javascript/#replacing-disabled).

Leave `noExcessiveSelectorComplexity` disabled until the project has justified selector limits; enabling it without
options performs no checks. Do not add Vue, Svelte, or SCSS rules for technologies this project does not use.

### Updates And Scope

- After updating `@biomejs/biome`, run the local migration script `bun run biome:migrate` and review any
  `biome.json` changes before treating the dependency update as complete. Keep the `$schema` version aligned with the
  installed Biome version when the schema URL is versioned.
- Do not add `files.includes` globs that duplicate `.gitignore` unless Biome needs a narrower project-specific scope.
- Review newly available rules and relevant existing opt-ins against real code, including in patch releases. Evaluate
  useful adoption against the strict policy above instead of limiting the review to migration compatibility.
  Check formatter and class-fix diffs before acceptance, and retain the two-pass stability check described above.
