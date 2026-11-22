---
status: ready
---

# Resolve Select overflow with long dynamic labels

## Context

A consumer using the adapted Select reported that long dynamic labels escaped a constrained trigger instead of
truncating with an ellipsis. Popup options could also exceed the available width or crowd the selected-item indicator.
Repeated consumer overrides restored a compact trigger and readable options in a wider, viewport-constrained popup.

These are observed consumer symptoms, not a confirmed defect in the current NUI implementation or the upstream recipe.
Reproduce them with the current package before deciding whether the cause belongs to component defaults, consumer
composition, or CSS integration. Compare with the matching shadcn Base UI Select recipe rather than assuming that every
consumer override should become a library default.

## Current workaround

The consumer keeps an explicitly sized trigger and applies these classes to `SelectValue`:

```text
block! min-w-0 truncate
```

Its popup uses `align="start"`, `alignItemWithTrigger={false}`, and these `SelectContent` classes:

```text
w-max max-w-(--available-width) min-w-(--anchor-width)
[&_[data-slot=select-item]>span:first-child]:min-w-0
[&_[data-slot=select-item]>span:first-child]:shrink
[&_[data-slot=select-item]>span:first-child]:wrap-anywhere
[&_[data-slot=select-item]>span:first-child]:whitespace-normal
```

The value override forces block layout for ellipsis. The popup can grow beyond the trigger while remaining constrained
by available space; the item-text overrides allow shrinking and wrapping, including unbroken strings. These rules depend
on internal markup and use an important modifier, so duplicating them across consumers is a temporary workaround, not
the intended public styling contract. Popup alignment is part of this workaround, not a requirement for every Select.

Preserve full option labels and submitted values. Do not work around layout by shortening dynamic data, inventing
separate selected labels, or expanding every trigger to fit its longest option.

## Outcome

- Long selected text stays inside a deliberately constrained trigger, with an ellipsis and a visible dropdown icon.
- Popup options remain readable without overlapping the selection indicator or escaping the viewport. A compact
  trigger can coexist with a wider popup; text can wrap when further popup growth is unavailable.
- Browser cases cover long multiword and unbroken labels, dynamically loaded options, narrow containers, RTL, and
  both `alignItemWithTrigger` modes. Short labels and ordinary Select composition retain their expected layout.
- A source comparison distinguishes upstream defaults, intentional NUI adaptations, and consumer layout requirements.
  Any fix or documented composition removes the need for repeated important and internal-descendant overrides where
  feasible, without adding form logic or imposing one trigger width on all consumers.

## Next step

Add a focused reproduction to the existing Select stories with a constrained trigger and long dynamic labels. Compare
the rendered layout and computed styles with the matching official shadcn example under the same constraints, then
report the cause and smallest correction before changing the shared recipe. Keep the consumer workaround until its
replacement has been verified in a consumer.

## References

- [shadcn Base UI Select](https://ui.shadcn.com/docs/components/base/select)
- [Select value](../src/client/components/select/select.tsx)
- [Select trigger](../src/client/components/select/select-trigger.tsx)
- [Select popup](../src/client/components/select/select-content.tsx)
- [Select item](../src/client/components/select/select-item.tsx)
- [Select stories](../src/client/components/select/select.stories.tsx)
- [Component class-contract audit](audit-shadcn-component-class-contracts.md)
- [Separate Select label contract](resolve-select-accessible-label-contract.md)
