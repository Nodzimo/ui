## Local Consumer Testing

### Avoided Local Flows

- `bun link` works in simple Vite/React consumers, but it is not reliable with Next 16 Turbopack.
- Next 16 Turbopack can fail to resolve linked/junction packages even when Node, Bun, and IDE resolution work.
- Avoid using `turbopack.root` as a workaround unless the parent folder is a real monorepo root with its own
  `package.json` and `node_modules`. Setting the root to the sibling parent can break Tailwind/PostCSS dependency
  resolution in the Next app.
- Avoid `file:../ui` as a folder dependency with Bun on Windows. Bun can try to copy the whole working directory,
  including `.git`, and fail with `EPERM`.

### Preferred Consumer Flow

- Preferred Vite SPA consumer flow before publication:
  1. Build the library with `bun run build:all` and pack it with `bun run lib:pack`.
  2. Install the fresh tarball in the Vite TypeScript consumer and reinstall it after each library rebuild.
  3. Run the consumer's typecheck, not only its Vite build; Vite does not parse package `.d.ts` files as a type
     consumer during a normal JavaScript build.
  4. Import at least one core component from `@nodzimo/ui` and one affected client component from
     its canonical entry: general components use `@nodzimo/ui/client`, charts use `@nodzimo/ui/charts`.
     Test the intended style mode: Tailwind plus `@nodzimo/ui/tailwind.css` in one compiler input, or ready-built
     `@nodzimo/ui/styles.css` without another component utility set. Test both when changing delivery contracts.
  5. Treat any syntax error in a public declaration entry as a package-blocking failure, even when the Vite
     dev server and production bundle succeed.

- Preferred Next/Turbopack consumer flow after publication:
  1. Publish a new package version from this project.
  2. Install or update the package in the consumer with `bun add "@nodzimo/ui"` or
     `bun update @nodzimo/ui`.
  3. Import React surfaces from `@nodzimo/ui`, `@nodzimo/ui/client`, and the affected specialized entry such as
     `@nodzimo/ui/charts`. Validate chart use without adding a direct Recharts dependency.
  4. In a compatible Tailwind consumer, import `tailwindcss` followed by `@nodzimo/ui/tailwind.css` in one global
     input.
     Remove the separate package `styles.css` and `theme.css` imports; retain the application's Tailwind processor.
  5. For ready-built delivery instead, import `@nodzimo/ui/styles.css` once before application overrides. See
     [Tailwind And Styles](tailwind-and-styles.md#consumer-tailwind-theme) for the complete CSS contract and limits.
  6. Choose scoped foundation classes or explicitly import `@nodzimo/ui/globals.css` with the selected style mode for
     document-wide defaults. Neither mode is required for component-owned styling. See the
     [global stylesheet decision](global-foundation-stylesheet-decision.md) for scope and portal behavior.

### Tarball Testing

- Tarball testing remains useful before publishing a version:
  1. Run `bun run project:verify` in this project, or run `bun run lib:pack` after a fresh library build.
  2. Install the generated `ui.tgz` in the Vite or Next consumer.
  3. Reinstall the tarball in the consumer after each library rebuild.
- Keep generated `.tgz` archives out of git.
- After migrating a Tailwind connection, inspect same-component responsive/state overrides as well as the original
  failing component. A base `max-w-none` does not replace a library's `sm:max-w-sm`; see
  [Migrating Intentional Component Overrides](tailwind-consumer-compilation-decision.md#migrating-intentional-component-overrides).
