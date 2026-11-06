---

name: theme-token-adapter
description: Review, adapt, or validate Tailwind/React component styles against this repository's NUI-prefixed theme-token contract. Use when Codex is asked to add or port UI components from shadcn, Radix, Base UI, examples, or storybook code; prefix semantic classes; adapt radius or spacing tokens; preserve RTL spacing, positioning, radii, icons, and animations; inspect CSS variables; update Tailwind CSS entrypoints; safelist public utilities; or check that component styles use the local design-system tokens correctly.
---

# Theme Token Adapter

## Purpose

Adapt component and stylesheet code to the NUI theme-token contract. Treat this skill as the procedural checklist; the
architectural source of truth lives in `docs/agent-operating-charter`.

For a full shadcn/Base UI component port, this skill owns the theme, RTL, and style self-sufficiency passes. Read
`docs/agent-operating-charter/shadcn-component-adaptation.md` and keep public API hardening, decomposition, and
Storybook work in their later passes.

## Required Reading

Read only the files relevant to the touched surface:

- Token namespace, semantic roles, radius, spacing, foundation utilities, and RTL rules:
  `docs/agent-operating-charter/theme-token-contract.md`
- Tailwind CSS entrypoints, source detection, `tw-animate-css`, `@utility`, and safelisting:
  `docs/agent-operating-charter/tailwind-and-styles.md`
- Common consumer compilation, artifact ownership, and responsive override migration when changing entrypoints:
  `docs/agent-operating-charter/tailwind-consumer-compilation-decision.md`
- Product/design doctrine for color values, button hierarchy, interaction legibility, and expressive color:
  `docs/agent-operating-charter/design-system-doctrine.md`
- Component composition and public surface rules: `docs/agent-operating-charter/component-styling.md`
- Component defaults versus shared CSS and inheritance, including retained browser focus outlines:
  `docs/agent-operating-charter/component-foundation-ownership-decision.md`
- Storybook theme surface and Docs canvas behavior: `docs/agent-operating-charter/storybook-theming-and-docs.md`
- Verification commands and CSS artifact checks: `docs/agent-operating-charter/verification.md`
- When copied shadcn source contains `cn-*`: `docs/agent-operating-charter/tailwind-shadcn-extensions-decision.md`,
  especially its registry-marker transformation pipeline.

Use `references/token-prefixing.md` for the compact mapping cheat sheet, RTL conversion examples, and useful searches.

## Workflow

1. Identify the touched surface.
   - Component classes or CVA variants.
   - `src/theme.css`, `src/library.css`, `src/styles.css`, `src/tailwind.css`, or `.storybook/preview.css`.
   - Storybook preview/docs/theme styles.
   - Token values, token meanings, or public utility classes.

2. Preserve behavior and structure before changing visual tokens.
   - Port copied components by adapting theme-facing classes, not by redesigning behavior.
   - Keep ordinary Tailwind layout, typography, sizing, and state utilities unchanged unless they encode a
     design-system token decision.
   - Preserve helper choice and argument roles: `mcn` merges ready classes; `ccn` takes caller `className` first and
     base classes after it. Follow `docs/agent-operating-charter/functional-class-name-incident.md` when a callback
     contract is involved; do not move that caller into CVA during token adaptation.
   - Do not combine token replacement with class regrouping, public type/export changes, decomposition, or story work.
   - When replacing an upstream icon with a generated NUI icon, inspect the final SVG's `aria-hidden`, role, and name.
     Read `docs/agent-operating-charter/icon-generation.md#spinner-accessibility-contract`: keep decorative icons
     hidden,
     but explicitly override hiding when the SVG itself supplies semantic status/image content. Preserve caller props.

3. Audit shadcn registry markers before treating copied classes as runtime styling.
   - Inventory every `cn-*` token in the copied source.
   - Apply only an exact documented CLI transformation (`cn-rtl-flip`, `cn-font-heading`, or an applicable menu mode).
   - Remove every residual `cn-*` token. Do not add a CSS rule, Tailwind extension, or NUI token for a generic marker.

4. Convert theme-facing styles to the NUI contract.
   - Prefix semantic color, radius, and design-system spacing utilities.
   - Keep raw runtime variables as `--nui-*`.
   - Keep Tailwind mappings as `--color-nui-*`, `--radius-nui-*`, and `--spacing-nui-*`.
   - For package-facing tokens, define the raw runtime variable in `src/library.css` and the matching `@theme inline`
     mapping in `src/theme.css` when Tailwind utilities are needed.

5. Apply design doctrine when meaning changes.
   - Read doctrine before changing color values, button variants, interactive-state styling, or semantic token meaning.
   - Prefer existing semantic roles before adding a new role.
   - Treat slash opacity values such as `/20`, `/50`, and `/80` as intensity conventions, not event-token names.

6. Preserve RTL behavior.
   - Convert physical inline-axis spacing, positioning, borders, and radii to logical utilities when the behavior is
     inline-directional.
   - Audit horizontal translations, custom X transforms, spacing reverse variants, and resize cursors against
     `theme-token-contract.md#rtl-and-logical-motion`. Check translation signs together with logical positioning and
     borders, including centered pseudo-elements. Classify deliberate physical-side motion before adding RTL overrides.
   - Convert animation direction to logical forms when placement is logical.
   - Flip icons only at usage sites where the icon means inline direction.
   - Resolve registry markers through the documented audit. Replace `cn-rtl-flip` with the official generated form
     `rtl:rotate-180`; do not create a runtime `.cn-*` utility.
   - For portaled overlays with logical slide utilities, verify the rendered popup receives the effective LTR/RTL
     direction. Forward `dir` through content/popup props only when Portal inheritance loses it; never hardcode RTL.

7. Assess component style self-sufficiency for every port, including simple wrappers.
   - Compare the matching official component page's Manual source with its shared application CSS. Classify missing
     styling as direct defaults, contextual inheritance, or transparent surfaces before adding a utility.
   - Distinguish contextual anchor recipes from canonical `nui-links`. Restoring their missing outline color does not
     authorize replacing their appearance or adding hyperlink scopes to arbitrary overlay content.
   - For unstyled behavioral parts, inspect the primitive's default DOM element and the presentation owner under
     `render`. Follow the foundation decision's replaceable default-element contract: native defaults only without
     a replacement, resolve string/function `className` from the same state, and merge caller classes last. Verify
     replacement and disabled overrides; do not disable styled Button/Badge recipes merely because they use `render`.
   - Inspect officially supported focusable render modes, including browser/reset outlines retained by the recipe.
     Trace their color with and without foundation scopes. Do not add a color when the outline is suppressed, and
     do not infer an outline from a separate ring effect. Follow the foundation ownership decision and Badge example.
   - Finish with per-part reasons for required fixes or a no-change conclusion, grouping equivalent parts when
     useful. A missing or unresolved source assessment prevents API/Storybook handoff; token replacement and
     successful lint/build checks are not substitutes.

8. Respect stylesheet artifact boundaries.
   - Keep public Tailwind mappings and the class-based dark variant in `src/theme.css`.
   - Keep raw runtime tokens, foundation classes, and shared CSS-first utility sources in `src/library.css`; import
     `./theme.css` there so library and Storybook builds use the public mapping source.
   - Keep `nui-link` and the `nui-links` descendant scope in one grouped CSS rule. Button's `link` variant should
     reference `nui-link` instead of copying the shared rest, hover, and active styles.
   - Keep package source detection and story exclusions in `src/styles.css`.
   - Keep consumer package-JavaScript registration in `src/tailwind.css`; native Vite bundling owns this input's
     delivery. Do not publish the private CSS graph or add inlining scripts/dependency reclassification.
   - Keep Storybook source detection in `.storybook/preview.css`.
   - Safelist promised public utility variants in both `src/styles.css` and `src/tailwind.css` with
     `@source inline(...)` when package source does not otherwise emit them. These are alternative style modes.
   - Do not safelist the token utility matrix. Common-compilation consumers import `@nodzimo/ui/tailwind.css` and
     generate their used token utilities through their own compiler; theme-only metadata remains separately available.

9. Check for unprefixed theme tokens and artifact regressions.
   - Search changed source for unprefixed shadcn semantic utilities and raw variables.
   - Search manually copied shadcn source for every unresolved `cn-*` registry marker and for physical slide directions
     under logical `inline-start`/`inline-end` variants.
   - Search the adapted component for `translate-x`, custom X transforms, `space-x`, `divide-x`, and directional resize
     cursors; resolve each occurrence as mirrored, direction-neutral, or intentionally physical before API handoff.
   - Run `bun run build:all` after shared CSS or entrypoint changes to rebuild both compiler input and browser CSS.
     Use `build:css` alone only when the change is limited to a ready-built CLI input.
   - Run `bun run storybook:build` after Storybook CSS, preview, docs, or story-only utility changes.
   - Inspect `dist/styles.css` and Storybook iframe CSS for the expected package/story utility split when source
     detection changed.
   - After changing public mappings or CSS exports, inspect `bun pm pack --dry-run` and compile the packed
     `@nodzimo/ui/tailwind.css` with representative component and consumer-only classes. Check theme-only generation
     separately when changing `theme.css`; do not combine ready-built component CSS with the common compiler mode.

## Reporting

Report:

- Which runtime tokens, Tailwind mappings, utilities, or CSS entrypoints changed.
- For a port, the style self-sufficiency conclusion and per-part reasons, or that this assessment is still pending
  before API/Storybook. A justified no-change result is valid; omitting the assessment is not.
- Which doctrine or token contract files were used.
- Which searches/builds were run or intentionally skipped.
- Any new public token or utility that needs follow-up verification.
