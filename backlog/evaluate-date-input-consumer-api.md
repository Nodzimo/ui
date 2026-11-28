---
status: ready
---

# Evaluate the public API for composed date inputs

## Context

NUI exposes Calendar, Popover, Input, and Calendar locales, but no date-input composition or parsing/formatting API.
shadcn's Date Picker recipe composes these kinds of controls and imports `format` directly from `date-fns`; its Input
example also demonstrates editable date text. This raises a consumer API question beyond Calendar localization.

A representative consumer combines a text input using `dd.MM.yyyy` with a popover Calendar. It declares `date-fns`
directly to use `format`, `parse`, and `isValid`: display the selected date, interpret typed text, and reject invalid
dates. Calendar selection and typed input must stay synchronized. This is an illustrative integration, not a claim
that every Calendar consumer needs a direct date utility dependency or that shadcn prescribes these three functions.

NUI already declares `date-fns`, but that alone provides no supported consumer import surface. Direct declarations in
both packages do not necessarily mean duplicate installed or bundled copies. The existing
[Calendar dependency review](resolve-calendar-numerals-storybook-contract.md) owns whether NUI currently needs that
dependency; this record owns whether a public date-input API would provide useful value.

## Outcome

- Compare retaining direct consumer imports, re-exporting selected or all `date-fns` functions, exposing focused
  date-input helpers, and providing a composed DatePicker with editable input. Retaining the current boundary is a
  valid outcome; adding a component or utility API is not yet approved.
- Demonstrate each viable approach against the same input/calendar example. Identify which parsing, formatting,
  validation, and synchronization logic remains consumer-owned, including empty, partial, invalid, and leap-day input.
  State format, locale, and local-date/time-zone assumptions without embedding application-specific restrictions.
- Assess public API and version coupling, dependency ownership, declaration/entrypoint boundaries, and production
  tree-shaking. Distinguish fewer consumer setup steps from actual reductions in code, dependencies, or bundle size.
- Record an adopt/retain recommendation in the owning documentation, with a minimal proposed API and verification
  scope if an addition is justified. Reconcile any dependency decision with the existing Calendar review.

## Next step

Inspect the current shadcn Date Picker and Input examples, then build a minimal editable-date composition using NUI's
public exports and the three direct utility imports. Use it to compare the API alternatives before implementation.

## References

- [shadcn Date Picker composition and formatting](https://ui.shadcn.com/docs/components/base/date-picker#usage)
- [shadcn Date Picker with input](https://ui.shadcn.com/docs/components/base/date-picker#input)
- [Calendar public contract](../docs/agent-operating-charter/calendar-day-picker-contract-decision.md)
- [Calendar exports](../src/client/components/calendar/index.ts)
- [Dependency ownership and externalization](../docs/agent-operating-charter/dependency-concepts.md)
- [Client entrypoint tree-shaking investigation](investigate-client-entrypoint-tree-shaking.md)
