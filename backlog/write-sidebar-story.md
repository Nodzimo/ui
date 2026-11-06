---

## status: ready

# Add the representative Sidebar Storybook story

## Context

Sidebar has an adapted client API and semantic modules. Storybook and browser interaction work were deferred. The
story should demonstrate the adopted contract rather than copy an application shell with unrelated routing or data.

## Outcome

- A colocated `sidebar.stories.tsx` imports the component through `.` and composes Provider, Sidebar, Trigger, Inset,
  Header/Content/Footer, Group, Menu, and a nested menu in one representative layout.
- Controls use the public sides, variants, collapsible modes, and menu button sizes/variants. State and callbacks
  retain their real owners; API defaults are distinguished from the initial demo configuration.
- Story persistence uses `cookieName={null}` so interacting with documentation does not write an application cookie.
  Independent providers use distinct shortcuts or disable them; configured and disabled shortcuts are exercised.
- Cover desktop expanded/collapsed layout, mobile Sheet opening and dismissal, tooltip behavior for collapsed items,
  active presence attributes, menu actions, and varied Skeleton placeholders. Native and replacement controls remain
  usable without optional foundation scopes.
- Verify keyboard activation, editing-field exclusion, focus return from the mobile Sheet, light/dark appearance, and
  LTR/RTL rendering with both physical panel sides. These are browser checks, not conclusions from the package build.
- Apply the existing Storybook skill and relevant accessibility checks without multiplying stories for every part.

## Next step

Read the Sidebar decision and Storybook story-writing skill, then implement the smallest representative story and its
meaningful controls when this record is selected.

## References

- [Sidebar decision](../docs/agent-operating-charter/sidebar-component-adaptation-decision.md)
- [Public surface](../src/client/components/sidebar/index.ts)
- [Storybook skill](../.agents/skills/storybook-story-writer/SKILL.md)
- [shadcn Sidebar examples](https://ui.shadcn.com/docs/components/base/sidebar)
