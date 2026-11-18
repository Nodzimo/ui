---
name: rsc-package-boundary-reviewer
description: Review and document Nodzimo UI package boundaries for React Server Component safety. Use when changing src/core, src/client, public entrypoints, Vite externals, package dependencies, React Compiler scope, generated icons/SVGR config, built dist output, icon/runtime dependency leaks such as lucide-react, or investigating Next/Turbopack consumer build failures involving RSC, SSR, SSG, createContext, use client, bundled dependency internals, or dynamic require.
---

# RSC Package Boundary Reviewer

## Purpose

Protect the package boundary between the RSC-safe root entry and client entries. Treat this skill as the procedural
review checklist; the architectural source of truth lives in `docs/agent-operating-charter`.

## Required Reading

Read only the files relevant to the touched surface:

- Core/client source boundary: `docs/agent-operating-charter/core-vs-client.md`
- Public package shape: `docs/agent-operating-charter/public-package-shape.md`
- Specialized client feature graphs: `docs/agent-operating-charter/specialized-client-entrypoints-decision.md`
- Dependency metadata and externalization: `docs/agent-operating-charter/dependency-concepts.md`
- Vite/Rolldown and declaration build notes: `docs/agent-operating-charter/vite-build-notes.md`
- When changing CSS inputs or package delivery: `docs/agent-operating-charter/tailwind-consumer-compilation-decision.md`
- React Compiler scope: `docs/agent-operating-charter/react-compiler-boundary.md`
- Icon generation and runtime icon safety: `docs/agent-operating-charter/icon-generation.md`
- Known incidents: `docs/agent-operating-charter/rsc-boundary-incident-lucide-spinner.md` and
  `docs/agent-operating-charter/client-bundle-incident-base-ui-select.md` and
  `docs/agent-operating-charter/public-declaration-leak-incident-shadcn.md`
- Verification commands and artifact checks: `docs/agent-operating-charter/verification.md`

Use `references/rsc-package-boundaries.md` for compact task checklists and common inspection commands.

## Workflow

1. Identify the affected boundary.
   - Core/root: `src/core`, `src/index.ts`, `dist/ui.js`, or `dist/ui.d.ts`.
   - Client: `src/client.ts`, `src/client/**`, `dist/client.js`, or `dist/client.d.ts`.
   - Charts: `src/charts.ts`, `src/client/components/chart/**`, `dist/charts.js`, or `dist/charts.d.ts`.
   - Package contract: `package.json`, `vite.config.ts`, dependency metadata, public exports, declaration output, or
     built package artifacts.
   - Icons: `assets/icons`, `svgr.config.cjs`, `src/core/icons`, or core components importing icons.

2. Inspect source reachability before building.
   - Core changes must not pull browser APIs, state/effect hooks, React Compiler runtime, Base UI, or third-party
     context/hook modules into the root graph.
   - Client changes must flow through their canonical public entry and preserve its client boundary. Chart wrappers
     flow only through `src/charts.ts`, not through the general client aggregate.
   - UI-kit providers must be framework-agnostic and exported only through the client entry.

3. Check package metadata and externalization when runtime imports changed.
   - Runtime implementation dependencies used by built entries belong in `dependencies` and should stay externalized.
   - React and React DOM remain peers.
   - Story/docs/test-only packages stay in `devDependencies`.
   - The Vite external matcher must continue to cover package roots and subpath imports.

4. Build only as much as the risk requires.
   - Use `bun run build:all` for source, entrypoint, Vite, declaration, CSS, icon, or boundary changes.
   - Use `bun run project:verify` before publish/tarball-ready decisions.

5. Inspect built artifacts after boundary-affecting changes.
   - Run `bun run check:dist-types` after declaration generation; `build` and `project:verify` already include it.
     Source `build:ts` alone does not check emitted artifacts. Do not put the artifact gate in a source-only audit.
   - Confirm root output stays free of client/runtime leaks.
   - Confirm client output keeps `"use client";` and does not inline third-party internals or CommonJS shims.
   - Confirm declaration topology stays rooted at `dist/ui.d.ts`, `dist/client.d.ts`, and `dist/charts.d.ts`.
   - When changing CSS delivery, verify the bundled compiler input separately from compiled browser CSS. Keep CSS out
     of the declaration entry map; reject an empty `tailwind.d.ts`, unpublished-source imports, or an expanded raw
     source whitelist. Preserve the root/client runtime graph while adding a CSS bundler input.
   - Verify the affected public `.d.ts` entrypoints from a real external TypeScript consumer; source `tsc --build` does not
     validate that generated public declarations are parseable by a consumer. Treat leaked JSX, function bodies, or
     other implementation syntax in `.d.ts` output as a package-blocking defect. See
     `public-declaration-leak-incident-shadcn.md`.
   - If the rollup duplicates local symbols or includes implementation syntax, inspect whether intermediate `#...`
     imports resolve back into `src`. Preserve source conventions and fix declaration path processing before
     rewriting valid component or CVA type utilities. Derive paths from the existing import map.

6. Escalate to Next/Turbopack consumer verification when root exports, externals, React Compiler scope, dependency
   metadata, or a consumer failure is involved.
   - For declaration or client-entry changes, verify a Vite TypeScript consumer as well as any framework-specific
     consumer; a Vite build can succeed while its `tsc` consumer check fails on invalid `.d.ts` output.
   - Prefer tarball testing before publish and the published package after publish.
   - Treat SSG/static output as useful but not sufficient; artifact inspection still matters.

## Reporting

Report:

- The touched boundary and why it is safe or risky.
- The relevant source files and package metadata inspected.
- The build/artifact checks run or intentionally skipped.
- Any remaining consumer verification needed before publishing.
