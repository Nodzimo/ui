## Storybook

Storybook is the project's component documentation, visual review, docs, QA, and optional testing surface. It is not
part of the published library JS entrypoints.

- [Storybook Configuration](storybook-configuration.md): maintained addons, manager assets, Vite config, showcase
  folders, story sorting, CSS entrypoint rules, and [AI agent tools](storybook-configuration.md#ai-agent-tools).
- [Storybook Theming And Docs](storybook-theming-and-docs.md): component theme toggles, foundation wrappers,
  manager/docs theming, MDX theme bridges, and Docs blocks.
- [Storybook MDX React Proxy Incident](storybook-mdx-react-proxy-incident.md): the production-only Docs bundling failure
  and the former local Vite workaround, its implementation, and verified removal without claiming a first fixed release.
- [Storybook Docs Heading Anchor Incident](storybook-docs-heading-anchor-incident.md): the dark-mode Docs heading shift
  caused by Storybook's generated heading-anchor styles losing in the cascade, the former CSS workaround, and its
  verified removal on Storybook 10.6.5.
- [Storybook Addons And QA](storybook-addons-and-qa.md): background limitations, pseudo-state previews, RTL checks, icon
  mirroring, and global autodocs defaults.
- [Storybook Testing](storybook-testing.md): Storybook TypeScript context, Vitest/browser config, Playwright browsers,
  and local Windows host notes.
- [Storybook Story Writing](storybook-story-writing.md): colocated story conventions, story budgets, runtime controls,
  CVA/docgen limitations, and CSF guidance.
- [Component Documentation Decision](component-documentation-decision.md): adjacent Markdown guides in existing
  Autodocs, showcase prose, file naming, and Markdown/MDX artifact isolation with verification evidence.
- [Calendar DayPicker Contract And Storybook Decision](calendar-day-picker-contract-decision.md): Calendar defaults,
  disabled semantics, locale mapping, and representative-control boundaries.
- [Storybook Build And Public Assets](storybook-deployment.md): static build output and stable download URLs.

Use `component-docs-writer` for component usage guides and showcase explanations, `storybook-story-writer` for
executable stories, and [Verification](verification.md) for build/runtime checks.
