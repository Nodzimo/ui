---

## status: ready

# Restore Calendar day-button keyboard focus

## Context

`CalendarDayButton` creates an `HTMLButtonElement` ref and calls `ref.current?.focus()` when `modifiers.focused` changes,
but does not attach that ref to its rendered `Button`. DayPicker's focused-day state can therefore advance while actual
keyboard focus remains on the previous date.

In a calendar showing November 2026, focus November 15 and press ArrowRight in LTR mode: the focused modifier advances
to November 16, but `document.activeElement` remains November 15. This was reproduced against both the build before
`3f28770` and the extracted-component build. It predates the component-identity refactor and is deferred separately.

## Outcome

- Arrow-key navigation moves DOM focus to the day indicated by DayPicker, including RTL navigation and month changes.
- The internal focus ref reaches the actual button without breaking consumer refs, event handlers, or selection.
- Exported `CalendarDayButton` remains usable outside a DayPicker provider; public prop types remain compatible.

## Next step

Reproduce the mismatch in the Calendar story, inspect Button's ref forwarding and the inherited DayButton ref contract,
then connect the internal ref while preserving any consumer ref. Verify keyboard focus and selection in LTR and RTL.

## References

- [Calendar implementation](../src/client/components/calendar/calendar.tsx)
- [Calendar story](../src/client/components/calendar/calendar.stories.tsx)
- [Calendar contract](../docs/agent-operating-charter/calendar-day-picker-contract-decision.md)
