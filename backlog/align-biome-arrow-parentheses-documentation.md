---
status: ready
---

# Align Biome arrow-parentheses documentation

## Context

Nodzimo UI's Biome policy now correctly states that arrow-function parameters always use parentheses and that
`arrowParentheses` stays omitted because `"always"` is the default. No formatter configuration change was needed.

The accepted cross-repository task also covers Nodzimo Web, whose policy previously described the convention as
`as-needed arrow parentheses`. That repository has not been rechecked or edited in this documentation pass; its part
remains open.

## Outcome

- The Nodzimo Web policy agrees with its actual configuration and states that parameters always use parentheses.
- `arrowParentheses` remains omitted while `"always"` is the intended default.
- No contradictory arrow-parentheses guidance remains in Nodzimo Web's maintained documentation.

## Next step

When work in Nodzimo Web is authorized, inspect its current configuration and policy, correct any remaining mismatch,
and search that repository's maintained documentation for contradictory guidance. Delete this record once that remaining
scope is complete.

## References

- [Nodzimo UI Biome policy](../docs/agent-operating-charter/biome-policy.md)
- [Nodzimo UI Biome configuration](../biome.json)
- [Nodzimo Web Biome policy](../../web/docs/agent-operating-charter/biome-policy.md)
- [Nodzimo Web Biome configuration](../../web/biome.json)
