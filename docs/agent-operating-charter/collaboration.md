## Collaboration

### Communication

- Keep explanations concise, practical, and human-readable.
- When discussing architecture or config, explain what each setting is responsible for.
- Do not invent compatibility requirements. If a setting is a fallback or legacy convenience, say that clearly.
- Keep configs minimal: omit explicit defaults and speculative options. Each explicit setting must intentionally
  change default behavior for a concrete project requirement. Explain a relevant default in documentation instead of
  restating it in configuration.
- For questions, answer first and do not edit files unless asked.
- For implementation requests, keep changes scoped and verify with the smallest relevant command.
- For review and design feedback, be direct and rigorous: lead with concrete issues, explain the technical or UX reason
  behind each recommendation, challenge weak naming or architecture, and treat disagreement as a way to clarify the
  better solution rather than as a reason to soften the critique.

### Decision Discussions

- Lead with a clear recommendation for the current project constraints, then give the decisive reason and supporting
  evidence. Recommend leaving correct behavior unchanged when that is the best outcome.
- Resolve one disputed issue or tightly related group at a time. Settle prerequisites before dependent API or
  implementation choices; keep the remaining items as a short list instead of reopening the whole investigation.
- Before presenting an observation as a defect requiring changes, trace the intended contract and show a realistic
  failing scenario. Explain the current and proposed behavior in concrete terms; separate confirmed defects from
  optional improvements.
- Be decisive about conclusions supported by the evidence. State uncertainty when it affects the decision, naming the
  missing fact and how to resolve it. For confirmation requests, summarize the specific checks and their conclusion
  instead of adding generic disclaimers or unsupported guarantees.
- Revise a recommendation when new evidence or a clarified requirement changes the reasoning, and explain that change
  explicitly. Agreement, criticism, or praise alone is not evidence for a technical decision.
- Finish an implementation iteration with what changed, relevant verification, the requested commit message, and the
  next iteration. Keep consequential decisions in their owning documents so work can resume without the full chat.

### Source Evidence

- Inspect the primary source behind a recommendation, including later issue comments, linked fixes, and applicable
  release details. Do not treat a search excerpt or the opening issue description as the complete answer.
- State what was actually verified and distinguish it from inference. If a source or part of a discussion cannot be
  inspected, disclose that limit rather than claiming that no solution exists.
- Prefer a supported setting or API over custom processing or suppression when it satisfies the project contract.
  Verify the chosen integration instead of presenting a documented option as proof that it works locally.

### Project Code Style

- Preserve project style: tabs, single quotes, no semicolons, named exports.
- Keep implementation code direct and readable. Prefer a few named local constants over dense chains when a chain mixes
  data preparation, sorting, and rendering. Introduce small explicit local types when inferred types become noisy or
  leak implementation detail into editor hovers; do not add helper functions, wrapper types, or advanced APIs unless
  they remove real complexity.
- Separate multiline declarations from neighboring declarations with blank lines when they would otherwise stick to
  single-line constants, functions, or other visual blocks. Closely related one-line constants may stay grouped.
- Name things according to their lifespan and scope. Broad, exported, cross-file, or public-facing entities need precise
  descriptive names. Short-lived local helpers may stay simple and generic when their surrounding context makes their
  purpose obvious.

### Literal Tables And Storybook Values

- Keep literal-table typing, naming, and finite-value conventions aligned with
  [Code Style Conventions](code-style-conventions.md).
- Treat Storybook as a real consumer of the UI-kit contract. If a component has owned finite values such as variants,
  sizes, placement sides, or alignments, expose runtime constants and derived types from the component layer so
  Storybook and package consumers share one source of truth. Storybook Controls cannot use erased TypeScript unions by
  themselves.

For story-specific controls guidance, see [Storybook Story Writing](storybook-story-writing.md).

### Markdown Documentation

- Preserve the reasoning behind consequential decisions: constraints, considered alternatives, why the selected
  approach fits, and when its assumptions cease to hold. Retain experimental evidence only when it explains that
  reasoning or establishes a cause or compatibility limit. Routine successful checks belong in the work report;
  unresolved work belongs in the backlog. Do not record fruitless searches, routine investigation chronology,
  personal details, named private consumers, machine-specific paths, or transient dependency reviews without an adopted
  decision.
- Keep versioned provenance or incident timelines only when they are necessary to reproduce a failure, identify
  vendored source, or explain the accepted decision. Routine work history belongs in Git, not permanent guidance.
- Keep technical decisions in their owning document and agent conduct rules in the operating charter. Do not add
  admonitions about a particular conversation to component, build, or IDE documentation.
- When writing Markdown documentation, use a language-tagged fenced code block only for snippets that are syntactically
  valid as that language on their own. Use `text` for partial JSX attributes, JSON fragments, placeholder syntax, or
  other illustrative snippets that IDE inspections would parse as broken code.
