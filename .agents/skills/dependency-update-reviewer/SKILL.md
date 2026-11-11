---

name: dependency-update-reviewer
description: Review available or already-installed package dependency updates. Use when Codex is asked to run or interpret npm/Bun outdated results, decide whether packages should be updated, inspect package.json/lockfile update diffs, research official release notes, changelogs, GitHub PRs, migrations, or breaking changes, compare them to local React/Vite UI-kit usage, and report whether code/config/peer dependency changes or verification steps are needed.
---

# Dependency Update Reviewer

## Purpose

Use this skill to turn dependency update noise into a short engineering decision report. Research what changed upstream,
map the changes to the UI kit's actual usage and published package contract, and say whether the project should update,
can commit an existing update, or needs action. Evaluate the benefit of updating, including security, support, fixes,
useful capabilities, and reduced maintenance; a newer version alone is not the justification.

Do not edit project files unless the user explicitly asks for implementation. A review request should end with a report,
not a patch.

## Required Reading

Read only the files relevant to the update surface:

- Always read `docs/agent-operating-charter/dependency-concepts.md` and
  `docs/agent-operating-charter/verification.md`.
- Read `docs/agent-operating-charter/vite-build-notes.md` only when Vite, Rolldown, declarations, React Compiler,
  package exports, externalization, CSS output, or build tooling is involved.
- Read `docs/agent-operating-charter/storybook-configuration.md` and
  `docs/agent-operating-charter/storybook-testing.md` only when Storybook, addon, Docs, Vitest, browser testing, or
  preview behavior is involved.
- Read `docs/agent-operating-charter/biome-policy.md` only when Biome is involved.
- Read `references/dependency-sources.md` only when official upstream source routing is needed for the selected
  packages.

## Mode Selection

Start by deciding which mode applies:

- **Pre-update review**: no dependency diff exists, or the user asks whether available updates are worth taking. Run the
  package manager's outdated command and produce an update recommendation before changing files.
- **Post-update review**: `package.json`, lockfiles, or dependency install artifacts already changed. Inspect exact
  installed/spec changes and decide whether the update is safe to commit or needs follow-up work.
- **Mixed review**: if both outdated candidates and existing diffs are present, review existing diffs first, then
  mention additional available updates separately.

## Pre-Update Workflow

1. Inspect working tree and available candidates.
   - Run `git status --short`.
   - Use current supplied outdated results, or run `bun run deps:outdated` / `bun outdated` when results are missing or stale.
   - Treat outdated output as a candidate list, not as a lockfile truth. Confirm exact latest/current versions from npm
     metadata or official release pages when risk matters.

2. Select review scope.
   - Include `dependencies`, `peerDependencies`, and `devDependencies`.
   - Prioritize consumer-facing runtime dependencies, peer dependency ranges, Vite/Rolldown, TypeScript/declaration
     generation, React Compiler, Tailwind CSS, Storybook, Vitest/Playwright, Biome, and dependency graph tooling.
   - Group packages that share a migration or build/test integration; separate unrelated runtime or tooling changes
     when that makes failures easier to attribute. Review risk from actual changes, not the version increment alone.

3. Research upstream and local usage using the shared research workflow below.

4. Report an update plan.
   - Say which packages are safe to update together.
   - Say which packages should be updated separately.
   - Say which packages should wait or need migration work first.
   - Say whether a peer dependency range change is appropriate or whether only the local dev dependency should move.
   - Recommend checks to run after the update.

## Post-Update Workflow

1. Inspect exact local update scope.
   - Run `git status --short`.
   - Run `git diff -- package.json bun.lock package-lock.json pnpm-lock.yaml yarn.lock`.
   - If useful, run `python .agents/skills/dependency-update-reviewer/scripts/changed_dependencies.py`.
   - Identify each changed direct dependency, peer dependency, and version pair.
   - Confirm that declared versions, lockfile resolutions, and the relevant installed packages agree. Keep consumer
     peer ranges distinct from the exact development versions used for verification.

2. Research upstream and local usage using the shared research workflow below.

3. Report commit readiness.
   - Say whether the existing dependency diff is reasonable to commit.
   - Name required local code/config/package contract changes, if any.
   - Recommend checks to run before commit, publishing, or consumer testing.
   - For Biome updates, verify whether `biome.json` changed with the dependency update. If it did not, run the local
     migration script when available, or recommend `biome migrate --write` before treating the update as complete.

## Shared Research Workflow

1. Classify each update.
   - Use SemVer terms exactly: `major.minor.patch`.
   - `major`: first number changed.
   - `minor`: middle number changed.
   - `patch`: last number changed.
   - Treat `latest`, prereleases, canaries, date versions, `0.x` packages, and non-SemVer ranges as higher risk until
     verified from official sources.
   - For `peerDependencies`, classify both the installed dev version and the published consumer range.

2. Research official upstream sources.
   - Prefer the package's official GitHub releases, changelog, migration guide, docs, and linked PRs.
   - Read `references/dependency-sources.md` for known official sources and project-specific review focus.
   - If the reference has no entry or looks stale, verify via npm package metadata and official docs before using
     search results.
   - For current release notes, changelogs, dates, and PR contents, browse the web and cite sources in the answer.

3. Check local usage.
   - Search with `rg` for imports, config keys, CLI usage, generated files, package exports, peer ranges, and
     package-specific APIs.
   - Check source and tooling surfaces: `src`, `.storybook`, `scripts`, `vite.config.ts`, `package.json`, TypeScript
     configs, Biome config, Dependency Cruiser config, and Storybook/Vitest config files.
   - For package/build tooling updates, inspect the public package contract: `exports`, `files`, `peerDependencies`,
     Vite externals, declaration output, CSS build, and package tarball behavior.
   - Compare existing explicit settings with the target version's defaults and supported APIs. Identify settings that
     became redundant, deprecated, or superseded, and those that still override a default for a project requirement.
     An upstream fix does not by itself make an intentional setting unnecessary.
   - Search maintained documentation, code comments, and accepted backlog records for the dependency's names, related
     APIs, and issue links. Read only matching records and their relevant owners, following `backlog/README.md` when
     backlog work is involved. Identify workarounds, suppressions, pinned constraints, and deferred checks that the
     update may resolve or invalidate; an empty current diff does not mean there are none.
   - Recheck relevant upstream issues through their latest comments and linked fixes. Test suspected obsolete
     workarounds with a focused before/after comparison when authorized. A successful test establishes the tested
     configuration, not the first fixed release; name a fixing version only when evidence establishes it.
   - Revisit a documented rejection when the update changes its decisive constraint, such as removing an integration
     workaround. Reassess both implementation cost and benefit; propose an authorized, focused comparison when source
     review cannot settle the choice. Do not repeat an experiment merely because another patch was released.

   Assess useful adoption opportunities as well as compatibility. Compare new capabilities and relevant existing
   opt-ins with current configuration and conventions; for linters, include newly added or promoted rules, defaults,
   severity, and fix safety. Distinguish capabilities introduced by this update from older opt-ins newly considered.
   Explain relevant features with a small example when their name is insufficient, and state whether existing wrappers
   and exported type aliases expose them or public API work is needed. Recommend improvements with a concrete local
   benefit, naming their cost and scope. Separate required migration from optional adoption; leave suitable defaults
   implicit. Do not enable features or remove workarounds during a review-only request.

4. Decide impact.
   - Mark each dependency as one of:
     - `No action`: upstream changes do not touch local usage or published contract.
     - `Watch`: likely safe, but release notes mention nearby behavior or weakly-covered paths.
     - `Action needed`: local code/config/package metadata should change.
     - `Blocked`: cannot decide without a failing check, missing source, or user choice.
   - Name the exact local files or commands involved.
   - State which related workarounds and backlog items remain valid, can be retired, or need further verification.
     During authorized implementation, reconcile their documentation and tracking records with the accepted result.

5. Recommend verification.
   - Follow [verification scope](../../../docs/agent-operating-charter/verification.md#execution-scope) and
     [context economy](../../../docs/agent-operating-charter/context-economy.md#verification). Reuse successful checks
     for the same reviewed state, distinguishing user-reported results from checks run here; repeat only for a changed
     input, failure, or unresolved risk. Give each additional check a concrete purpose.
   - Common checks here are `bun run build:ts`, `bun run check:lint`, `bun run check:deps`, `bun run project:audit`,
     `bun run build:all`, `bun run storybook:build`, and `bun run project:verify`.
   - Recommend `bun run project:verify` before publishing, tarball consumer testing, or broad build/package updates.

## Report Format

Lead with a clear recommendation: update the selected versions, accept the installed update, make specific changes,
or defer for a named blocker. A pre-update source review is not proof that the installed update passes verification.

Keep the explanation proportional to the change, covering:

- **Required changes:** concrete effects on components, behavior, public types, peers, configuration, and artifacts;
  state explicitly when none are needed.
- **Useful opportunities:** what the capability does, whether it benefits this project, and whether to adopt, test,
  or leave it unused. Do not present every upstream feature as a required project change.
- **Existing decisions:** relevant defaults, workarounds, and backlog items to retain, retire, or reconsider, with reasons.
- **Verification and next step:** checks completed, remaining checks that affect readiness, and the exact update command
  for pre-update review. After verification, provide the requested commit message and identify the next agreed block.

Cite primary sources beside the claims they support. Combine unchanged findings instead of repeating a template per
package; put required action first. State a specific uncertainty only when it affects the recommendation.

## Research Standards

- Use official sources first. Do not rely on blog posts, issue comments, or generated summaries unless official sources
  are missing.
- Distinguish upstream facts, local results, and inference. Follow the
  [decision discussion workflow](../../../docs/agent-operating-charter/collaboration.md#decision-discussions) instead of
  weakening supported recommendations with generic caveats or replacing missing evidence with guarantees.
- Prefer release ranges over single PRs when possible. If the user gives a PR, read it, but still check whether the
  installed version includes related follow-up fixes.
- Never assume a minor update is safe for frameworks, compilers, bundlers, linters, type systems, CSS tooling,
  Storybook, test runners, or package-publishing tooling.
- In pre-update mode, do not mutate dependencies unless the user explicitly asks to update after reading the review.
- Do not remove package metadata, generated declarations, lockfile entries, IDE settings, Storybook files, package
  archives, or dependency graph artifacts during review.

## Project Routing

Read root `AGENTS.md` before interpreting build, package, peer dependency, styling, Storybook, or publishing changes.
Keep reusable review workflow in this skill, durable project rules in `docs/agent-operating-charter`, and the current
package source map
in `references/dependency-sources.md`.

When a dependency change touches build output, Storybook, Biome, declarations, CSS artifacts, package metadata, or test
configuration, route the review through the relevant `docs/agent-operating-charter` files above instead of relying only
on release notes.
