---
status: ready
---

# Export the text direction type

## Context

The client entrypoint exposes `DirectionProvider` and `useDirection`. Base UI also exports `TextDirection` from its
public direction-provider module. Applications that pass a resolved direction to the provider need a named type from
the same package surface.

## Outcome

The built package supports `import type { TextDirection } from '@nodzimo/ui/client'`. The type matches the provider's
direction values and the hook's return type. The export changes declarations only.

## Next step

Re-export Base UI's `TextDirection` as a type from the [direction module](../src/client/providers/direction/index.ts)
and verify that a consumer can import it from the built client declarations.

## References

- [Base UI Direction Provider](https://base-ui.com/react/utils/direction-provider#api-reference)
- [Public package shape](../docs/agent-operating-charter/public-package-shape.md)
