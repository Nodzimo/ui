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
    4. Import at least one core component from `@nodzimo/ui`, one affected client component from
       `@nodzimo/ui/client`, and `@nodzimo/ui/styles.css`.
    5. Treat any syntax error in `dist/ui.d.ts` or `dist/client.d.ts` as a package-blocking failure, even when the Vite
       dev server and production bundle succeed.

- Preferred Next/Turbopack consumer flow after publication:
    1. Publish a new package version from this project.
    2. Install or update the package in the consumer with `bun add "@nodzimo/ui"` or
       `bun update @nodzimo/ui`.
    3. Import React surfaces from `@nodzimo/ui` and `@nodzimo/ui/client`.
    4. Import `@nodzimo/ui/styles.css` once at the application root before application globals.
    5. In a Tailwind consumer global stylesheet, import `tailwindcss` first and `@nodzimo/ui/theme.css` second. See
       [Tailwind And Styles](tailwind-and-styles.md#consumer-tailwind-theme) for the complete CSS contract.
    6. Choose scoped foundation classes or explicitly import `@nodzimo/ui/globals.css` alongside `styles.css` for
       document-wide defaults. Neither mode is required for component-owned styling. See the
       [global stylesheet decision](global-foundation-stylesheet-decision.md) for scope and portal behavior.

### Tarball Testing

- Tarball testing remains useful before publishing a version:
    1. Run `bun run project:verify` in this project, or run `bun run lib:pack` after a fresh library build.
    2. Install the generated `ui.tgz` in the Vite or Next consumer.
    3. Reinstall the tarball in the consumer after each library rebuild.
- Keep generated `.tgz` archives out of git.
