## Overlay Layering Decision

### Default Contract

Keep the adopted `z-50` recipes for Dialog, Alert Dialog, Drawer, Popover, Select, and Dropdown Menu. Preserve their
portal structure instead of assigning a permanently higher level to each component type. Equal levels in the same
stacking context resolve by DOM paint order; nested portal contexts also affect the result. React sibling order alone
does not determine where a portal mounted later will paint.

Global Toast feedback is the deliberate exception: `ToastViewport` uses `z-100` so it remains above standard modal
surfaces and their backdrop treatment. Individual Toast items keep their existing index-based stacking inside that
viewport. Their internal `1000 - index` values cannot raise the viewport above another stacking context.

The numbers express relative priority within the standard composition. They do not reserve a browser-wide layer or
override arbitrary application stacking contexts. This decision introduces no layer manager, token scale, new public
props, or general renumbering of components.

Use `z-100`, without square brackets. Tailwind 4 supports numeric `z-<number>` utilities directly; `z-[100]` is
equivalent but unnecessary. Keep arbitrary syntax for expressions such as the existing Toast item calculation.
See [Tailwind z-index utilities](https://tailwindcss.com/docs/z-index) and the existing
[canonical utility preference](shadcn-component-adaptation.md#source-capture-and-cleanup).

### Failure Example: Toast Behind A Dialog

A request made from an open Dialog can emit an error Toast. If the global Toast viewport mounts before the Dialog
portal and both use `50`, the later Dialog paints above the notification. The Toast exists behind the blurred backdrop,
where the user cannot read it clearly or reach its controls. Giving the Toast viewport `100` keeps this feedback above
the standard Dialog.

This failure concerns visual stacking. It is separate from the
[Toast width collapse caused by independent utility compilation](tailwind-consumer-compilation-decision.md).
Changing CSS compilation does not establish the relative priority of two correctly generated `z-index` rules.

Reordering a root Toaster in JSX is not a reliable substitute: a Dialog portal can mount later regardless of the
provider's declaration position.

### Primary Evidence

-

The [legacy shadcn Toast source](https://github.com/shadcn-ui/ui/blob/59412bbb08141faa82168c97ebe76e35638ef17b/apps/www/registry/default/ui/toast.tsx#L4-L19)
imports `@radix-ui/react-toast` and gives its viewport `z-[100]`. This is the Radix implementation, not the separate
Sonner wrapper.

-

The [Base UI Toast recipe](https://github.com/shadcn-ui/ui/blob/25af02b1b467fcd53b63e0c6d6d324c57c16ef18/apps/v4/registry/bases/base/ui/toast.tsx#L17-L26)
uses `z-50`, while the matching
[Dialog recipe](https://github.com/shadcn-ui/ui/blob/25af02b1b467fcd53b63e0c6d6d324c57c16ef18/apps/v4/registry/bases/base/ui/dialog.tsx)
also uses `50` for backdrop and popup. The pinned revisions preserve the evidence if upstream changes later.

- [shadcn issue #11741](https://github.com/shadcn-ui/ui/issues/11741) reports this same composition: a persistent Toast
  viewport is covered by a later Dialog, Sheet, or Alert Dialog at the same level. Its comments confirm another
  occurrence and link a proposed correction.
- [PR #11748](https://github.com/shadcn-ui/ui/pull/11748) and
  [PR #12202](https://github.com/shadcn-ui/ui/pull/12202) propose raising the viewport to `100`. These proposals provide
  additional references for the correction; the source comparison and required feedback priority establish the NUI
  decision independently of their merge status.

The legacy value, matching reported defect, and required feedback visibility justify `100`.

### Portal Placement And Root Isolation

Base UI does not assign a universal layer hierarchy. Its
[portal setup guidance](https://base-ui.com/react/overview/quick-start#portals) recommends `isolation: isolate` on the
application layout root so page content stays in its own stacking context while popups portal outside it.

In [Base UI issue #2938](https://github.com/mui/base-ui/issues/2938#issuecomment-3381178326), a maintainer explains two
requirements: the Toast must be outside that isolated root and have a level above the Dialog. The author confirms
moving the Toast outside fixed the issue; the final maintainer reply explains why raising a child inside the isolated
root cannot escape that root. Their example value `1` applies to their unstyled composition, not NUI's Dialog at `50`.

The ready NUI `Toaster` already composes `ToastProvider`, `ToastPortal`, and `ToastViewport`. A root-level Toaster uses
the primitive's default portal destination under `body`; its visual DOM is outside the application root even when its
React declaration is inside that root. Consumers do not need to move it after an Outlet or manually create another
portal to obtain this behavior.

This is automatic portal placement, not automatic application CSS isolation: `Toaster` does not add
`isolation: isolate` to the application's layout. The two mechanisms must not be described as interchangeable.
For a low-level custom composition, inspect the actual destination: Base UI can inherit an enclosing portal or use
an explicit container. A custom destination inside an isolated ancestor can constrain the result again. See the
[Base UI Toast Portal contract](https://base-ui.com/react/components/toast#portal) and the local
[Toaster composition](../../src/client/components/toast/toast.tsx).

Expected root-level DOM arrangement:

```text
body
├── application root (optionally isolated)
├── Toast portal → viewport at 100
└── Dialog portal → backdrop and popup at 50
```

The Toast remains above the standard Dialog even when the Dialog portal is appended later.

### Application Priorities And Public Customization

An application can legitimately require a particular Drawer to stay above a full-view Dialog regardless of opening
order. That is a feature priority, not a reason to raise every library Drawer. A scoped application override must be
preserved until the same behavior has a supported replacement. A Toast correction alone does not replace it.

Apply customization to the element owning the stacking context: Drawer uses its viewport; Popover, Select, and
Dropdown Menu use positioners. A higher popup value cannot escape its lower parent. A scoped override for an
application-selected priority is compatible with these defaults and does not require a new library API.

Independent third-party overlays may have their own priorities. Their application integration is outside this default
contract and is not changed by the Toast fix.

### Verification Boundary

For overlay changes, check a Toast emitted after opening a Dialog, its close/action controls, screen-reader access,
the Dialog's dismissal behavior, and nested Select/Menu/Popover compositions. Inspect the actual viewport or positioner
and its ancestors rather than only the popup's computed value. Preserve application-specific overlay behavior when
checking a consumer upgrade.
