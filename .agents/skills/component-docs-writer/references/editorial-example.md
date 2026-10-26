# Editorial Example

Use this to calibrate explanation style when no accepted component guide is available. Existing accepted guides in the
target repository take precedence. The examples demonstrate writing choices; verify the target API before using them.

## Explain The Choice Where It Appears

Weak:

> Buttons trigger actions. The variant prop changes the appearance. Secondary is a secondary button. Outline has a
> border. See the examples below.

Useful:

> The `variant` prop follows the action's role, not a preferred color. In an editor, “Publish” is the main action.
> “Save draft” is an important alternative and uses `secondary`. “Preview” uses `outline`: it helps check the work
> without saving or submitting it.

The useful version explains a decision and places the example beside it. It does not require the reader to match a
definition to an example elsewhere. A complex variant set can use one short paragraph per variant.

## Separate Different Questions

Weak:

> Size sets the size. Icons can appear on either side, need an attribute, and can also be used without text. Add a
> spinner for loading. Here are several code samples and accessibility properties.

Useful, under an icon-with-text heading:

> An icon before the label uses `data-icon="inline-start"`; an icon after it uses `data-icon="inline-end"`.
> The attribute adjusts the button's padding on that side. The gap between the icon and label is already built in.

Then, under a loading heading:

> There is no separate `isLoading` prop. While saving, Spinner appears beside “Saving…” and `disabled` prevents another
> submission. The spinner, label, and disabled state follow the same loading state.

Each passage answers one question. An icon-only button would have its own short passage if that recipe needs explaining.

## Distinguish Behavior Before Showing Syntax

Useful:

> `variant="link"` gives an action the appearance of a text link. It remains a button, for example when expanding
> details on the current page. Navigation needs a real link with `href`. If that link should look like a button,
> apply `buttonVariants` to the link's `className`.

A short link snippet can follow if the composition remains unclear. Router-specific details do not need to introduce
or dominate this explanation.
