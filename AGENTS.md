# Nodzimo UI Agent Operating Charter

## Context Economy

Use [Agent Context Economy](docs/agent-operating-charter/context-economy.md) as the default Codex working contract:
scope first, read in layers, use broad context deliberately, verify narrowly, and report concisely.

## Project Goal

Nodzimo UI is a modern React UI kit for package consumers, with minimal explicit configuration and no legacy
browser-script target.

See [docs/agent-operating-charter/project-goal.md](docs/agent-operating-charter/project-goal.md).

## Stack

The project uses Bun, Vite 8 library mode on Rolldown, React 19, TypeScript, Tailwind CSS 4, Biome, React Compiler,
unplugin-dts, and Tailwind CLI.

See [docs/agent-operating-charter/stack.md](docs/agent-operating-charter/stack.md).

## Collaboration

Project work should stay concise, explicit, scoped, and aligned with the established code style and documentation
conventions.

Before recommending a source-backed change, read the supporting primary source and the relevant issue discussion
through its latest comments. Distinguish documented behavior, verified results, and inference.

For technical reviews and architecture discussions, follow the
[decision discussion workflow](docs/agent-operating-charter/collaboration.md#decision-discussions).

## Change Management

Propose requested commit messages in English using Conventional Commits 1.0.0. Apply Semantic Versioning 2.0.0 and
English Keep a Changelog 1.1.0 only when version or changelog work is explicitly in scope; do not introduce either by
default.

## Backlog

Unresolved repository work is tracked as focused records under [backlog](backlog/README.md). Read the backlog contract
only when capturing, triaging, planning, or executing backlog work; do not load the backlog for unrelated tasks.

## Code Style Conventions

Code-style review should preserve local readability conventions around JSX literals, rest names, literal tables, file
extensions, imports, exports, and text/quote boundaries.

See [docs/agent-operating-charter/code-style-conventions.md](docs/agent-operating-charter/code-style-conventions.md).

## Skills

Use the project-local skills for dependency review, token adaptation, compound component adaptation, Tailwind class
formatting, style review, component usage documentation, Storybook stories, design-system doctrine, and
RSC/package-boundary
work.

See [docs/agent-operating-charter/skills.md](docs/agent-operating-charter/skills.md).

## Biome Policy

Biome configuration should stay compact and intentional, with project-specific formatter, linter, assist, HTML, JSON,
and VCS expectations preserved.

See [docs/agent-operating-charter/biome-policy.md](docs/agent-operating-charter/biome-policy.md).

## Repository Text Format

Repository text normalization is controlled through `.gitattributes`, including LF defaults and CRLF Windows command
files.

See [docs/agent-operating-charter/repository-text-format.md](docs/agent-operating-charter/repository-text-format.md).

## Community Health Files

GitHub community health files live under `.github`, with README links used to make less-prominent files discoverable
across GitHub, package, and IDE surfaces.

See [docs/agent-operating-charter/community-health-files.md](docs/agent-operating-charter/community-health-files.md).

## WebStorm Project Settings

Shared WebStorm settings are intentionally narrow and should use scoped inspection exclusions instead of broad IDE
suppressions.

See [docs/agent-operating-charter/webstorm-project-settings.md](docs/agent-operating-charter/webstorm-project-settings.md).

Tailwind false-conflict diagnostics, global server installation, and the portable IDE path variable are documented in
[the WebStorm Tailwind language-server decision](docs/agent-operating-charter/webstorm-tailwind-language-server-decision.md).

## Public Package Shape

The public package is ESM-only, published as `@nodzimo/ui`, and exposes root/client/charts JavaScript, ready-built runtime CSS,
a bundled Tailwind consumer input, optional document-wide foundations, and theme-only metadata.

See [docs/agent-operating-charter/public-package-shape.md](docs/agent-operating-charter/public-package-shape.md).

## Source Layout

Source files are organized around public entrypoints, core/client areas, generated icons, internal utilities, and
component-owned folders.

See [docs/agent-operating-charter/source-layout.md](docs/agent-operating-charter/source-layout.md).

## Specialized Client Entrypoints

Core/client source placement follows execution requirements; specialized package entrypoints isolate coherent public
feature graphs. Charts use one canonical `/charts` route without creating a third source layer or a second CSS pipeline.

See [the specialized client entrypoint decision](docs/agent-operating-charter/specialized-client-entrypoints-decision.md).

## Internal Package Imports

Internal imports should use the `package.json#imports` map and the established barrel architecture instead of public
package imports or Vite-only aliases.

See [docs/agent-operating-charter/internal-package-imports.md](docs/agent-operating-charter/internal-package-imports.md).

## Core Vs Client

Core is the RSC-safe root package surface; client contains interactive exports, hooks, providers, browser APIs, and
React Compiler output.

See [docs/agent-operating-charter/core-vs-client.md](docs/agent-operating-charter/core-vs-client.md).

The first public hook's API, media-query boundary, and SSR behavior are recorded in
[the useIsMobile decision](docs/agent-operating-charter/use-is-mobile-contract-decision.md).

## RSC Boundary Incident: Lucide Spinner

The Lucide Spinner incident records why core must avoid third-party icon/runtime code that can leak RSC-incompatible
React APIs into the root build.

See [docs/agent-operating-charter/rsc-boundary-incident-lucide-spinner.md](docs/agent-operating-charter/rsc-boundary-incident-lucide-spinner.md).

## React Compiler Boundary

React Compiler must stay scoped to the client entrypoint and `src/client`, with root output kept free of compiler
runtime imports.

See [docs/agent-operating-charter/react-compiler-boundary.md](docs/agent-operating-charter/react-compiler-boundary.md).

The Babel versus parallel/native choice and its evidence are recorded in
[the React Compiler toolchain decision](docs/agent-operating-charter/react-compiler-toolchain-decision.md).

## Dependency Concepts

Dependency metadata and Vite externalization have separate responsibilities and must keep runtime implementation
dependencies installable but unbundled.

See [docs/agent-operating-charter/dependency-concepts.md](docs/agent-operating-charter/dependency-concepts.md).

## Client Bundle Incident: Base UI Select

The Base UI Select incident records why runtime dependencies must stay externalized to avoid bundled third-party
internals and dynamic require shims.

See [docs/agent-operating-charter/client-bundle-incident-base-ui-select.md](docs/agent-operating-charter/client-bundle-incident-base-ui-select.md).

## Dependency Graph Checks

Dependency-cruiser provides deterministic source import graph checks and the optional SVG dependency graph.

See [docs/agent-operating-charter/dependency-graph-checks.md](docs/agent-operating-charter/dependency-graph-checks.md).

## Tailwind And Styles

Tailwind consumers use common compilation through the explicit package input; other consumers can load ready-built
component CSS. Both modes keep document normalization and optional foundations separate.

See [docs/agent-operating-charter/tailwind-and-styles.md](docs/agent-operating-charter/tailwind-and-styles.md).

## Global Foundation Stylesheet

Ready components, scoped foundations, and the explicit document-wide `globals.css` import have separate ownership.
The global stylesheet decision explains selectors, specificity, references, artifact isolation, and CSS build/watch
order.

See [docs/agent-operating-charter/global-foundation-stylesheet-decision.md](docs/agent-operating-charter/global-foundation-stylesheet-decision.md).

## Tailwind shadcn Extensions Decision

NUI vendors shadcn's shared Tailwind compiler extensions as one pinned source unit. Ready-built CSS compiles used
selectors; the consumer compiler input bundles the definitions. The raw extension file is not separately published,
and the package does not depend on the shadcn CLI.

See
[docs/agent-operating-charter/tailwind-shadcn-extensions-decision.md](docs/agent-operating-charter/tailwind-shadcn-extensions-decision.md).

## Tailwind Preflight Ownership Decision

The consumer owns the global reset; the package ships compiled NUI styles without Preflight, while Storybook keeps its
own application Preflight. The decision record captures the duplicate-reset audit, rejected alternatives, verification
evidence, and reasoning failures to avoid.

See
[docs/agent-operating-charter/tailwind-preflight-ownership-decision.md](docs/agent-operating-charter/tailwind-preflight-ownership-decision.md).

## Tailwind Consumer Theme Integration Decision

The theme integration decision explains the distinction between runtime tokens and compiler mappings and the retained
theme-only export. Its earlier independent-utility delivery trade-off is superseded by common consumer compilation.

See
[docs/agent-operating-charter/tailwind-consumer-theme-integration-decision.md](docs/agent-operating-charter/tailwind-consumer-theme-integration-decision.md).

## Tailwind Consumer Compilation Decision

Compatible Tailwind applications import `@nodzimo/ui/tailwind.css` for one shared utility compilation instead of mixing
ready-built component CSS with another utility set. The decision records the Toast width incident, delivery modes,
native Vite bundling, CSS options, plugin ownership, rejected alternatives, and responsive override migration.

See
[docs/agent-operating-charter/tailwind-consumer-compilation-decision.md](docs/agent-operating-charter/tailwind-consumer-compilation-decision.md).

## Theme Token Contract

NUI theme tokens define the public semantic styling contract and must preserve runtime CSS variables, Tailwind mappings,
and token roles.

See [docs/agent-operating-charter/theme-token-contract.md](docs/agent-operating-charter/theme-token-contract.md).

## NUI Link Foundation Decision

NUI uses one shared CSS recipe for Button's link appearance, individually styled elements, and opt-in descendant
hyperlinks without introducing a React wrapper or an unscoped global anchor rule.

See [the NUI link foundation decision](docs/agent-operating-charter/nui-link-foundation-decision.md).

## Design System Doctrine

The design-system doctrine is product-facing source material mirrored into Storybook and should remain separate from
agent implementation notes.

See [docs/agent-operating-charter/design-system-doctrine.md](docs/agent-operating-charter/design-system-doctrine.md).

## Component Styling

Component-owned defaults must remain independent of optional ancestor foundation scopes while preserving upstream
contextual inheritance. Use the Button case study and audit procedure in
[the component foundation ownership decision](docs/agent-operating-charter/component-foundation-ownership-decision.md).

Component styles should use NUI-prefixed semantic tokens, CVA/class naming conventions, RTL-aware utilities, and focused
class formatting.

See [docs/agent-operating-charter/component-styling.md](docs/agent-operating-charter/component-styling.md).

For string versus state-callback class composition, CVA boundaries, and the reason for separate `mcn`/`ccn` helpers,
see [the functional className incident](docs/agent-operating-charter/functional-class-name-incident.md).

## shadcn Component Adaptation

Port shadcn/Base UI components through separate source, cleanup, token, RTL, public API, decomposition, Storybook, and
verification passes, using Select and Dropdown Menu as quality references rather than copy templates.

See
[docs/agent-operating-charter/shadcn-component-adaptation.md](docs/agent-operating-charter/shadcn-component-adaptation.md).

## Chart And Table Adaptation Decisions

Chart dependency ownership, theme CSS, content contracts, stable keys, legend migration, tooltip corrections, and
accessibility behavior are recorded in the
[Chart decision](docs/agent-operating-charter/chart-component-adaptation-decision.md).
Table's native core contract, consumer-owned data behavior, RTL, and separator ownership are recorded in the
[Table decision](docs/agent-operating-charter/table-component-adaptation-decision.md).

## Base UI Checkbox State And Disabled Decision

Checkbox indeterminate rendering, selected-state styling, Base UI `data-disabled` handling, Label peer styling, and the
related Storybook decisions are recorded together to prevent repeating the upstream investigation.

See
[docs/agent-operating-charter/checkbox-base-ui-state-and-disabled-decision.md](docs/agent-operating-charter/checkbox-base-ui-state-and-disabled-decision.md).

## Field Component Adaptation Decision

Field composition, Label and FieldSet boundaries, state data attributes, orientation, public API, decomposition,
imports, suppressions, and the representative Storybook contract are recorded together to prevent repeating the upstream
investigation.

See
[docs/agent-operating-charter/field-component-adaptation-decision.md](docs/agent-operating-charter/field-component-adaptation-decision.md).

## Sidebar Component Adaptation Decision

Sidebar state ownership, optional persistence and shortcuts, HTTP compatibility, deterministic Skeleton widths,
direction, public defaults, and semantic modules are recorded together to prevent repeating the adaptation decisions.

See
[docs/agent-operating-charter/sidebar-component-adaptation-decision.md](docs/agent-operating-charter/sidebar-component-adaptation-decision.md).

## Toast Component Adaptation Decision

Toast provider versus root responsibilities, manager-backed public API, built-in status metadata, screen-reader
priority, decomposition, and the representative interactive Storybook contract are recorded together to prevent
repeating the adaptation investigation.

See
[docs/agent-operating-charter/toast-component-adaptation-decision.md](docs/agent-operating-charter/toast-component-adaptation-decision.md).

## Overlay Layering Decision

Standard overlays retain their shared recipe level; global Toast feedback stays above modal surfaces. Portal placement,
root isolation, upstream evidence, and application-owned priorities are explained in
[docs/agent-operating-charter/overlay-layering-decision.md](docs/agent-operating-charter/overlay-layering-decision.md).

## Select API

Select preserves the Base UI compound contract while exporting focused readonly option types for strict flat-option data
shared across consumer component boundaries.

See [docs/agent-operating-charter/select-api.md](docs/agent-operating-charter/select-api.md).

## Icon Generation

Icon sources, generated components, public `Icon`/`IconProps` contracts, custom icon props, barrels, and Storybook
galleries follow the project-owned SVG generation pipeline.

See [docs/agent-operating-charter/icon-generation.md](docs/agent-operating-charter/icon-generation.md).

## Vite Build Notes

Vite and Rolldown build configuration should stay minimal, preserve package-boundary decisions, and keep declaration/CSS
output expectations intact.

See [docs/agent-operating-charter/vite-build-notes.md](docs/agent-operating-charter/vite-build-notes.md).

## Public Declaration Boundary

Internal declaration imports must stay within the emitted declaration graph. The earlier shadcn type-query symptoms,
the confirmed import-resolution failure, explicit prop contracts, and the automatic artifact check are recorded in
[the public declaration incident](docs/agent-operating-charter/public-declaration-leak-incident-shadcn.md).

## TypeScript 7 Native Compiler Incident

TypeScript 7 is the intended bleeding-edge direction, but the root `typescript` package is currently blocked by
`unplugin-dts` and API Extractor declaration bundling compatibility.

See [docs/agent-operating-charter/typescript-7-native-compiler-incident.md](docs/agent-operating-charter/typescript-7-native-compiler-incident.md).

## Storybook

Storybook is a real UI-kit consumer and documentation surface. Its focused story-writing, theming, Docs, QA, testing,
and workaround notes are routed through the Storybook agent index.

See [docs/agent-operating-charter/storybook.md](docs/agent-operating-charter/storybook.md).

Component usage guides keep existing Autodocs and follow
[the component documentation decision](docs/agent-operating-charter/component-documentation-decision.md).

## Storybook Deployment

The public Storybook deploys as a static Coolify/Nixpacks site at `ui.nodzimo.com` with generated output outside git.

See [docs/agent-operating-charter/storybook-deployment.md](docs/agent-operating-charter/storybook-deployment.md).

## Local Consumer Testing

Consumer testing should prefer published packages or tarballs, with known limitations around Bun links, Windows folder
dependencies, and Next Turbopack.

See [docs/agent-operating-charter/local-consumer-testing.md](docs/agent-operating-charter/local-consumer-testing.md).

## Cleanup Scripts

Cleanup scripts separate distribution artifacts, dependency installs, Storybook output, and known local development
ports.

See [docs/agent-operating-charter/cleanup-scripts.md](docs/agent-operating-charter/cleanup-scripts.md).

## npm Publishing

Publishing is currently manual through the `nodzimo` npm account, with verification, package inspection, and interactive
2FA authentication.

See [docs/agent-operating-charter/npm-publishing.md](docs/agent-operating-charter/npm-publishing.md).

## GitHub Releases

GitHub Releases and GitHub Packages publishing are automated from pushed version tags, while npmjs publishing remains a
separate manual Bun publish step.

See [docs/agent-operating-charter/github-releases.md](docs/agent-operating-charter/github-releases.md).

## Scripts

Project scripts define the regular audit, verification, build, Storybook, check, clean, dependency, and publishing
commands.

See [docs/agent-operating-charter/scripts.md](docs/agent-operating-charter/scripts.md).

## Verification

Use the smallest relevant verification command, escalating to full build/package/Storybook/consumer checks when
boundaries or artifacts are affected.

See [docs/agent-operating-charter/verification.md](docs/agent-operating-charter/verification.md).
