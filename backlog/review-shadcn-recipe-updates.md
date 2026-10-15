---
status: ready
---

# Review upstream recipe updates separately from foundation ownership

## Context

The foundation audit compares component styling with the shared CSS it originally relied on. Updating recipes to the
latest shadcn source is a separate accepted task, to follow completion of that audit. Do not mix upstream behavior
changes into foundation corrections.

Current website differences need review:

- FieldLabel has choice-card hover and descendant-focus styles absent locally.
- Button secondary hover uses a color mix where NUI uses `hover:bg-nui-secondary/80`.
- Spinner's Manual source includes `data-slot="spinner"`, absent locally. Establish its history and selector usage
  before carrying it over; the accessibility override is a separate NUI icon adaptation, not this recipe update.
- Checkbox and RadioGroupItem have three FieldLabel descendant-focus rules absent locally:
  `group-has-[:focus-visible]/field-label:ring-0`,
  `group-has-[:focus-visible]/field-label:not-data-checked:border-input`, and
  `group-has-[:focus-visible]/field-label:data-checked:border-primary`. These suppress the control's ring and select its
  unchecked/checked border color when the matching FieldLabel group contains a focus-visible element.
- Switch has two related rules absent locally:
  `group-has-[:focus-visible]/field-label:border-transparent` and
  `group-has-[:focus-visible]/field-label:ring-0`. These keep its border transparent and suppress its ring under that
  same group condition.

The class names above are upstream spellings, before NUI token adaptation. Review the three controls together with
FieldLabel's focus recipe; these are coordinated composition styles, not missing foundation colors. These differences
alone do not establish when they arose or whether a local adaptation was intentional.

## Outcome

- Every shadcn-derived component has a source comparison against the matching primitive family and style preset.
- Original port references and later upstream changes are distinguished from intentional NUI adaptations and accidental
  class loss, coordinating with the existing class-contract audit.
- Updates are explained and approved before changing behavior, with relevant verification.
- A repeatable update skill defines source capture, baseline comparison, retained NUI transformations, and review gates.
  Website announcements alone are not treated as a complete component change history.

## Next step

After the foundation audit, establish the original source baseline from local history and recorded references. Compare
it with current official website sources and upstream history, beginning with FieldLabel and its Checkbox, Radio Group,
and Switch compositions, plus Button secondary hover.
Use that work to define the update skill before processing the full component inventory.

## References

- [Foundation audit](audit-component-foundation-dependencies.md)
- [Class-contract audit](audit-shadcn-component-class-contracts.md)
- [shadcn Field](https://ui.shadcn.com/docs/components/base/field)
- [shadcn Button](https://ui.shadcn.com/docs/components/base/button)
- [shadcn Checkbox](https://ui.shadcn.com/docs/components/base/checkbox)
- [shadcn Radio Group](https://ui.shadcn.com/docs/components/base/radio-group)
- [shadcn Switch](https://ui.shadcn.com/docs/components/base/switch)
- [shadcn Spinner](https://ui.shadcn.com/docs/components/base/spinner)
