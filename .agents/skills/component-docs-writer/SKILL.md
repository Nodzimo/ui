---

name: component-docs-writer
description: Write or review concise component usage guides and showcase explanations for Storybook. Use for choosing variants, explaining semantic props, comparing similar components, and connecting adjacent Markdown to existing Autodocs. Use storybook-story-writer for executable story changes and doctrine-writer for extended design doctrine.
---

# Component Docs Writer

## Outcome

Write a practical guide that helps a developer choose and compose the component correctly. Explain its difficult
decisions in short paragraphs with examples beside the rule. The reader should understand what fits the task, what
changes behavior, and which tempting choice would produce the wrong interface.

Do not turn the guide into a prop catalog, a doctrine chapter, or a collection of unrelated examples.

## Read The Right Evidence

1. Identify the repository being edited and read its local instructions. This skill may be loaded from another
   checkout; its location is not the target repository. Follow the target's package names, tokens, APIs, and
   conventions.
2. Read existing component guides beside source files, starting with an accepted guide identified by the maintainer.
   These are the strongest reference for voice, depth, and example placement. Learn the approach, not a mandatory
   sequence of headings. Use [references/editorial-example.md](references/editorial-example.md) when no local guide is
   available or when calibrating a draft; it is an editorial example, not a component API specification.
3. Inspect the target implementation, public exports, variant definitions, and current stories. Select the props that
   affect role, behavior, or meaningful composition. Do not infer an API from similarly named upstream components.
4. Read only the relevant design-doctrine passages and local decisions. Consult the matching official shadcn or
   primitive documentation for usage recipes when applicable. Local implementation determines what is supported;
   local doctrine determines the intended hierarchy. Surface conflicts instead of copying an incompatible recipe.
5. For integration in this repository, read
   [Component Documentation Decision](../../../docs/agent-operating-charter/component-documentation-decision.md).
   In another repository, inspect its equivalent rules and current integration before adapting the same pattern.

## Decide What Needs Explaining

Start with the main source of wrong choices, not a dictionary definition. Button needs action hierarchy; Select needs
value selection versus commands; Dialog needs its distinction from a consequential confirmation. A simple component
may need only a few sentences.

For each selected topic, establish the rule, a concrete situation, and the nearby alternative that causes confusion.
Keep them together. For example, saving a draft and previewing a document are different supporting actions; merely
calling both "secondary actions" leaves the developer to guess the variant.

Mention a prop when its meaning or use needs guidance. Skip tautologies such as "size sets the size" and do not list
every inherited DOM or primitive prop. Prop tables and Controls already cover the API. A useful size note explains why
size follows density while action importance follows `variant`.

Explain spacing when composition needs it: which parts already own their padding or gaps, which container separates
groups, and why a helper belongs near its field. Verify existing values before stating them. Do not invent a global
spacing rule from one example or add a spacing section to every component by habit.

## Write The Guide

- Lead with the most useful rule. Use short paragraphs, with a specific example in the paragraph that explains it.
  Do not put all definitions first and make the reader hunt through a detached examples section for their meaning.
- Separate different questions under short, literal headings. Icon placement, an icon-only button, and loading are
  different questions; compressing them into one paragraph makes a short guide harder to read.
- Use plain, direct prose without addressing an imagined reader. Avoid bureaucratic phrasing, promotional language,
  metaphors, rhetorical introductions, and statements that only repeat the component's name.
- Name props and values exactly and format them as code. Explain the effect that matters, not every implementation
  detail. Distinguish appearance from actual behavior: a link-styled action is still an action; a navigation link can
  receive button styling without becoming a button.
- Use task-specific examples: publishing versus saving a draft, a row menu versus the page action, resetting filters
  versus losing entered data. Explain consequences rather than choosing a variant solely from a word such as "reset".
- Prefer prose to code. Add a short snippet only when it removes a real ambiguity about composition. Avoid repeated
  imports, line-by-line comments, framework setup, and full applications before the existing interactive example.
  Follow the target's code-fence conventions; partial prop fragments belong inline or in a `text` fence.
- Explain supported recipes without inventing convenience props. For example, if loading is composed of a Spinner,
  a changing label, and `disabled`, say so instead of proposing an `isLoading` API.
- Do not add a general accessibility section, ARIA checklist, or extra accessibility attributes to usage snippets
  unless requested. Keep the guide focused on semantic choices and supported component recipes. This scope rule does
  not authorize removing accessibility behavior from implementation or existing examples.
- Framework-specific details belong in a brief final note only when needed. Do not let one router example take over
  the explanation of actions and links. Mention related components only to resolve a real choice; do not append a
  routine related-links catalog.
- Keep the guide shorter than its supporting doctrine, but allow space for a genuinely difficult distinction.
  Do not force a word count, a universal outline, one snippet per heading, or Button's structure onto other components.

## Connect Without Rebuilding The Showcase

Follow the target's accepted documentation wiring. The default pattern here is `<component>.md` beside the component,
imported as `documentation` through `?raw` into `docs.description.component`. Preserve all other story metadata.
Standalone showcase MDX can render adjacent Markdown alongside its existing visual tool.

Keep Autodocs, interactive examples, Controls, and prop tables. Do not add or rewrite stories, introduce a second Docs
page, change runtime components, add translation infrastructure, or modify styling as a side effect of writing prose.
If a separate implementation defect is found, report it rather than silently compensating in the guide.

Verify that documentation extensions are excluded from the library's Tailwind scan while Storybook can still scan its
examples. Do not import guides through runtime barrels or broaden public package exports. Read the architecture note
for the tested boundary; do not add new build configuration when the protection already exists.

## Review Before Handoff

Read the draft as a developer choosing between plausible options. Each substantial paragraph must help make a choice,
explain a non-obvious prop, or show a necessary composition. Remove obvious definitions and repeated API descriptions.
Check that examples sit next to their rules, different topics are separated, and snippets do not dominate the guide.

Compare it with the accepted local guide and verify every prop, default, attribute, import, and stated effect against
the target source. Check ambiguous neighboring components and ensure appearance has not been confused with behavior.
Do this editorial review before handing the result to the maintainer, not only after a failed first draft.

Respect the requested iteration size. Once wording is accepted, change only the requested passage. Do not propagate a
new format to every component without authorization.

Run the smallest relevant checks: text/diff checks for prose; focused lint/type checks for story wiring; a static
Storybook build for first-time integration or changed rendering. Reuse passing build evidence when no affected boundary
has changed. Report the edited guide, integration changes, and actual checks briefly; do not create a commit unless
asked.
