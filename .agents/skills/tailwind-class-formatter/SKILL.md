---

name: tailwind-class-formatter
description: Format long Tailwind class lists in Nodzimo UI React/TSX components into readable grouped chunks without changing visual behavior. Use when Codex is asked to clean up horizontal Tailwind className strings, split long mcn/cn/className/CVA class lists, make copied shadcn/Tailwind component styles readable, or apply the project's class grouping convention in a dedicated pass before or after token adaptation.
---

# Tailwind Class Formatter

## Purpose

Use this skill to turn unreadable Tailwind class strings into maintainable grouped class chunks. The skill fills the gap
left by Biome and Tailwind: they can sort classes, but they do not split long class lists into readable project groups.

This is a formatting and grouping skill only. It must preserve the exact style contract.

## Required Reading

- Read `docs/agent-operating-charter/component-styling.md` for the canonical project convention before changing
  component classes.
- Use `references/class-grouping.md` for the detailed grouping order, utility families, and example formatting pattern.
- If a class looks like it needs token adaptation, use `theme-token-adapter` instead of fixing it inside this skill.
- If broader code-style cleanup is requested, use `code-style-reviewer` to orchestrate this skill with the other style
  checks.

## Non-Negotiable Safety Contract

- Do not add, remove, rename, replace, or "improve" Tailwind classes.
- Do not change arbitrary values, opacity suffixes, variants, modifiers, selectors, token prefixes, or class spelling.
- Do not change component behavior, state handling, variants, DOM structure, or public API.
- Do not move styles into CVA only to shorten a class string. Use CVA only for real component variants such as `size`,
  `variant`, `tone`, `side`, or `orientation`.
- Do not move styles into CSS files unless the selector is already a public/reused stylesheet contract.
- Preserve external override order. Caller `className` remains last in `mcn`; in `ccn(className, ...base)` it is the
  first argument, resolved and merged last by the helper. Do not move it or change helpers during formatting. See
  `docs/agent-operating-charter/functional-class-name-incident.md` for the contract.
- If a class appears unsafe or suspicious, report it separately instead of editing it during formatting.

Before editing, treat the original class list as source-of-truth data. After editing, verify that every original class
still exists exactly once unless the original intentionally contained duplicates.

## Mandatory Mechanical Preservation Gate

Before editing, capture the exact current source as the baseline. After editing, mechanically compare the classes in
each changed `className`, `mcn`, `ccn`, `cn`, and `cva` block with its baseline block. The comparison must preserve
token
counts, not merely set membership, and must report every missing or added token. Include named `group/*` and `peer/*`
markers, `data-*` selectors, arbitrary selectors, animation utilities, and CSS variable references.

Do not treat Biome, TypeScript, a visual diff, or a manual scan as proof that the style contract survived. Do not add a
repository script for this gate: use the available shell or inspection tools for the current change. If a reliable
mechanical comparison cannot be completed, stop the formatting pass and report it as unverified instead of claiming
class preservation.

## When To Split

- Keep short readable class values inline.
- Split when a class list causes horizontal scrolling, contains several modifier families, or is hard to review in a
  diff.
- Prefer multiple static string arguments inside `mcn(...)` / `cn(...)` over one huge string.
- A long static internal-part class list may use grouped `mcn(...)` arguments even without caller overrides when Biome
  would flatten a multiline template literal. Treat this as the documented readability exception from
  `component-styling.md`, not a reason to wrap ordinary static classes.
- Do not split into one utility per line. A line should represent a recognizable group.
- Do not chase equal line lengths. Optimize for quick scanning and cheap maintenance.

## Grouping Rule

Group first by visible Tailwind modifier or selector prefix. Inside unmodified base classes, group by obvious utility
families. For the full order, family list, and examples, read `references/class-grouping.md`.

## Workflow

1. Identify long Tailwind class lists in `className`, `mcn`, `ccn`, `cn`, `cva`, or similar class composition calls.
2. Treat the original classes as an immutable set. Do not reinterpret the design.
3. Split classes into the modifier groups and base utility families above.
4. Keep static class chunks as literal strings so Tailwind source scanning still sees them.
5. Preserve effective override priority: caller last in `mcn`, caller first in `ccn`, with base group order unchanged.
6. Run the smallest relevant verification, usually `bunx biome check <changed-file>` or `bun run check:lint`.
7. Run the mandatory mechanical preservation gate and confirm that every changed style block has identical token counts
   before and after formatting.
8. If the file already has automated class sorting, let Biome sort inside each string, then review that no class moved
   across a grouping boundary in a way that hurts readability.

## Review Checklist

- Every original class is still present with the same spelling.
- No new class was added.
- No class was silently "fixed" or token-adapted by this skill.
- Static Tailwind classes remain statically discoverable in string literals.
- Group boundaries follow visible prefixes first, then obvious base utility families.
- Caller overrides remain last in the effective merge; `ccn` still receives that caller as its first argument.
- The mechanical before/after comparison reports no missing or added tokens in any changed style block.
- The result reduces horizontal scrolling and improves diff review.
