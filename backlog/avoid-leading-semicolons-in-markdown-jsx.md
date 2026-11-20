---
status: ready
---

# Avoid leading semicolons in Markdown JSX examples

## Context

Biome 2.6.7 formats a standalone `<Calendar />` in a `tsx` fence as `;<Calendar />` under
`javascript.formatter.semicolons: "asNeeded"`. Its expression-statement formatter explicitly treats JSX as requiring
a protective separator, even at the start of a Markdown example. Keep the current configuration and examples for now.

Affected examples: [Calendar](../docs/agent-operating-charter/calendar-day-picker-contract-decision.md#disabled-has-two-useful-scopes)
and [FieldGroup](audit-field-group-slot-override-compatibility.md#context).

Verified alternatives:

- Parentheses are removed and the leading `;` returns; changing `tsx` to `jsx` also retains it.
- A `const example = (...)` assignment or a component with `return` avoids it, but adds unrelated scaffolding.
- `semicolons: "always"` scoped to Markdown moves `;` to the end and changes all JS/TS example statements.
- `text`, `txt`, or an unlabelled fence prevents code formatting and loses TSX syntax highlighting in Storybook.
- `markdown.formatter.formatEmbeds: false` disables formatting of all embedded examples, including quotes and indentation.

Do not weaken working-code ASI protection or add another formatter for this cosmetic issue. Markdown formatting is not
TypeScript typechecking; a `tsx` fence does not make an example part of the compiler check.

## Outcome

Compact JSX examples retain syntax highlighting and embedded formatting without an artificial leading `;` or wrapper.

## Next step

Recheck this reproduction when reviewing a Biome update. Confirm specific upstream support before changing the
examples; an upgrade alone does not guarantee a fix. Prettier's existing Markdown-specific handling is a reference
for the desired behavior, not a proposed dependency.

## References

- [Biome semicolon settings](https://biomejs.dev/reference/configuration/#javascriptformattersemicolons)
- [Biome embedded formatting](https://biomejs.dev/reference/configuration/#markdownformatterformatembeds)
- [Biome expression-statement formatter](https://github.com/biomejs/biome/blob/main/crates/biome_js_formatter/src/js/statements/expression_statement.rs)
- [Prettier's simple JSX example handling](https://prettier.io/blog/2017/12/05/1.9.0#omit-semicolon-in-simple-jsx-expressions-3330-by-sapegin)
