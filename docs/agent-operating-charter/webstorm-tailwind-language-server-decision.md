# WebStorm Tailwind Language Server Decision

## Decision

WebStorm uses a separately installed Tailwind CSS language server through the IDE path variable
`TAILWIND_LANGUAGE_SERVER`. The shared `.idea/tailwindcss.xml` stores only that variable reference:

```xml

<option name="lspServerPackageName" value="$TAILWIND_LANGUAGE_SERVER$"/>
```

The actual package location belongs to each developer's IDE settings. Keep the existing `lspConfiguration` and keep
the XML tracked by Git. Do not commit an absolute workstation path or add the language server to this project's
dependencies or devDependencies for this workaround.

Acceptance used WebStorm 2026.2.4, Tailwind CSS 4.3.3, and `@tailwindcss/language-server` 0.16.0 on Windows 11. The
same variable can be reused by other repositories opened in that IDE instance. Each developer or separate IDE
configuration must define its own value. VS Code users do not need this WebStorm setup.

Tailwind CSS, its language server, and WebStorm have independent version numbers and update channels. Updating the
project compiler or checking for IDE/plugin updates does not by itself replace a separately selected server.

## Incident And Confirmed Cause

Updating the direct `tailwindcss` dependency from 4.3.2 to 4.3.3 caused WebStorm to report false `cssConflict`
warnings on valid component classes. For example, Tabs' line variant has both a group-qualified background and a
group-qualified active-state background. WebStorm proposed deleting one even though the selectors apply under
different conditions. Similar warnings affected other compound components. Biome did not report this problem.

[Tailwind 4.3.3](https://github.com/tailwindlabs/tailwindcss/releases/tag/v4.3.3) began handling CSS nesting itself.
Older IntelliSense conflict detection assumed the first selector node contained only the utility class and discarded
it when comparing declarations. Once that node also contained
variant conditions, discarding it lost the distinction between selectors. The correction preserves selector context
while replacing the utility class with `&`. See the explanation and regression test in
[IntelliSense PR #1601](https://github.com/tailwindlabs/tailwindcss-intellisense/pull/1601).

This was not caused by invalid component classes or by the separate selector-parser change in Tailwind PR #20303.
The maintainer explicitly corrected that attribution in
[Tailwind issue #20345](https://github.com/tailwindlabs/tailwindcss/issues/20345#issuecomment-5000831446), then
[confirmed publication of the fix](https://github.com/tailwindlabs/tailwindcss/issues/20345#issuecomment-5004955365).

The fix shipped in [IntelliSense 0.16.0](https://github.com/tailwindlabs/tailwindcss-intellisense/releases/tag/v0.16.0).
[Issue #1600](https://github.com/tailwindlabs/tailwindcss-intellisense/issues/1600) records the original backdrop
reproduction, the release confirmation, and a later Open VSX distribution question. The latter is not a new
WebStorm fix. The later
[JetBrains IDE report #20363](https://github.com/tailwindlabs/tailwindcss/issues/20363#issuecomment-5127636656) directs
users to update the language server and was closed as a duplicate.

Initially, the project kept only the direct `tailwindcss` package on 4.3.2; CLI and Vite packages remained on 4.3.3.
Restarting WebStorm and its services did not correct the warnings after aligning Tailwind versions. Inspection of
the installed IDE's bundled server still found the old comparison algorithm. An up-to-date IDE/plugin installation
therefore did not establish that its bundled language server contained the upstream fix. The reason JetBrains had
not incorporated that fix was not established.

The former `recheck-tailwind-css-conflict-diagnostics` backlog item is resolved by the verified external-server
configuration. The direct Tailwind pin is no longer necessary; do not restore it merely to silence these warnings.

## Official Guidance And Project-Specific Choice

[JetBrains' Tailwind documentation](https://www.jetbrains.com/help/webstorm/tailwind-css.html#ws_css_tailwind_language_server)
recommends keeping the language server up to date, installing it globally, and selecting its package in WebStorm.
The [server's own README](https://github.com/tailwindlabs/tailwindcss-intellisense/blob/main/packages/tailwindcss-language-server/README.md)
also documents global npm installation. Global installation provides a package for the IDE to launch; it does not
install a continuously running Windows service.

That instruction alone does not solve shared configuration portability. Selecting either a global or local package
through the tested WebStorm UI saved its absolute path in the project's XML. Moving the package into node_modules
did not change that behavior.

[JetBrains path variables](https://www.jetbrains.com/help/webstorm/absolute-path-variables.html) separate a shared
variable name from a locally configured resource path. The value is an IDE-level setting shared across projects in
that IDE instance. This is an IDE path variable, not a Windows environment variable; no PATH edit is needed.

Using that mechanism for `lspServerPackageName` is this project's integration choice. The general path-variable
documentation does not prove support in every field: acceptance verified actual server startup, diagnostics, and
preservation of the variable after the user's settings/restart round trip. This is a verified workaround for the
tested IDE, not a guarantee about every future WebStorm release.

## Why The XML Remains Shared

The XML predates this workaround and contains deliberate configuration:

- `experimental.classRegex` enables Tailwind completion in named class constants, arrays, and tables outside JSX.
  The readable recipe belongs
  to [Class Naming And WebStorm Autocomplete](tailwind-and-styles.md#class-naming-and-webstorm-autocomplete).
- `files.exclude` excludes `src/tailwind-extensions.css` from the language server's separate diagnostic stream.
  This complements the scoped IDE inspection exclusions described in
  [WebStorm Project Settings](webstorm-project-settings.md#vendored-tailwind-extensions).

Removing this file from version control would also remove automatic distribution of those useful settings. The
project deliberately shares its behavior while keeping the server's physical location private.

## Alternatives And Tradeoffs

| Alternative                                                                                | Assessment                                                                                                                                                                                                                                                |
|--------------------------------------------------------------------------------------------|-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Keep updating/restarting the bundled server                                                | Did not fix the tested installation; a restart cannot add code absent from the bundle. Reconsider Bundled only after verifying the actual diagnostics.                                                                                                    |
| Global package with its absolute path committed                                            | Corrected diagnostics but made the shared XML depend on one workstation. Rejected.                                                                                                                                                                        |
| Local devDependency and package selection in the UI                                        | Can pin an editor tool for a team, but the tested UI still saved an absolute path. It added roughly 10 MB unpacked for every development install, including VS Code users and CI, without solving serialization. The experimental dependency was removed. |
| Global package plus a personal path variable                                               | Selected. One installation and one variable per developer/IDE configuration can serve multiple projects; no extra project package and no committed physical path. Other WebStorm users must perform this setup.                                           |
| Ignore the entire XML                                                                      | Rejected because the project needs its shared completion rules and diagnostic exclusion. Adding an already tracked file to .gitignore would not stop Git tracking it anyway.                                                                              |
| Keep the path only as an uncommitted change or hide it with skip-worktree/assume-unchanged | Conceals local divergence rather than distributing a portable configuration. Rejected.                                                                                                                                                                    |
| A user-home macro plus a hardcoded npm directory suffix                                    | Removes a username but still assumes an OS-specific npm installation layout. The named variable allows different locations and platforms.                                                                                                                 |
| A project-relative reference to a local server                                             | Would still require a local installation and a verified settings round trip. Not adopted; selecting a local package did not automatically produce a portable reference.                                                                                   |
| A custom installation prefix or shared tools directory                                     | Unnecessary for the confirmed global npm installation. It does not by itself change how WebStorm serializes the path.                                                                                                                                     |
| Pin Tailwind to 4.3.2, disable cssConflict, or delete valid classes                        | The pin was a temporary diagnostic workaround. Suppressing the inspection or changing valid component recipes hides the editor defect. None is needed with the working server.                                                                            |

Neither global nor local installation is a universal architecture requirement for Tailwind projects. Here, avoiding
an editor-only dependency across independent repositories outweighs the one-time WebStorm setup. If a team later
requires a lockfile-pinned editor tool, review that as a separate tooling policy rather than assuming local
installation fixes path serialization. The official VS Code extension starts its server from its own extension
directory; see
its [server startup implementation](https://github.com/tailwindlabs/tailwindcss-intellisense/blob/main/packages/vscode-tailwindcss/src/extension.ts).

## Windows 11 Setup

### 1. Install Or Check The Global Package

Open ordinary PowerShell from the Windows Start menu. No project directory is required. These instructions assume
Node.js and npm are already available; Bun is used only for project dependency cleanup below.

```powershell
node --version
npm.cmd install -g @tailwindcss/language-server@0.16.0
npm.cmd list -g @tailwindcss/language-server
npm.cmd root -g
```

Version 0.16.0 is the tested fixed release, not a permanent claim about npm's latest tag. `npm.cmd` avoids invoking
the PowerShell npm.ps1 wrapper. Use the global root printed by your own terminal; do not assume a username, drive,
Node version-manager directory, or the IDE's internal npm runtime.

Append `@tailwindcss\language-server` to that root. To print the complete package directory:

```powershell
Join-Path (npm.cmd root -g) '@tailwindcss\language-server'
```

### 2. Define The Personal IDE Path Variable

1. In WebStorm, open **Ctrl+Alt+S → Appearance & Behavior → Path Variables**.
2. Click **+** and enter the name `TAILWIND_LANGUAGE_SERVER`, without dollar signs.
3. Set its value to the complete global package directory printed above, not its bin directory or executable.
4. Click **Apply → OK**.

The value is saved in the IDE configuration, such as its options/path.macros.xml, outside the repository. Do not
copy that personal settings file into Git. A new developer using WebStorm must define the variable before relying
on this server configuration; an unresolved-variable prompt is not successful setup. Do not add this required
variable to the IDE's Ignored Variables list.

### 3. Preserve The Repository Reference

This repository already has the variable reference. After defining the variable, reopen the project or restart the
Tailwind service. There is no need to replace the package through the directory chooser again.

When applying the solution to another repository that intentionally shares its Tailwind XML:

1. Close that project/IDE instance so it cannot overwrite an external edit.
2. Open its .idea/tailwindcss.xml in a separate text editor.
3. Replace or add only the lspServerPackageName option with the XML line in [Decision](#decision).
4. Preserve its existing lspConfiguration. Do not copy NUI-specific class regexes or stylesheet exclusions into an
   unrelated project without reviewing them.
5. Reopen the project.

The **Settings → Languages & Frameworks → Style Sheets → Tailwind CSS** page may display the expanded physical
path, including a home-directory abbreviation. That display is expected. The on-disk XML and Git diff must retain
`$TAILWIND_LANGUAGE_SERVER$`; a shortened UI display alone is not proof of portability.

### 4. Remove An Experimental Local Dependency

Only if the language server was added to this project's package.json during an attempted local setup, run this from
the project root:

```powershell
bun remove @tailwindcss/language-server
```

This removes the local dependency declaration and updates the lockfile; it does not uninstall the separate global
npm package. In a clean checkout of NUI, the dependency is already absent and this step is unnecessary.

### 5. Restart And Verify

1. In the bottom status bar's **Language Services** widget, find **Tailwind CSS** and click **Restart Service**.
   Restarting TypeScript or Biome is not required for this Tailwind server change.
2. Confirm the Tailwind settings recognize the fixed server version and that the service starts successfully.
3. Open TabsTrigger, Calendar, SelectContent, and DropdownMenuContent. The known false conflict warnings must be gone;
   hover information and class completion must still work.
4. Confirm Configuration still has validate enabled and lint.cssConflict set to warning. Do not use **Restore default
   configuration**, which would discard the project's custom settings.
5. Check a temporary ordinary JSX className containing bg-red-500 and bg-blue-500: a genuine same-selector conflict
   must still be reported. Remove the probe afterward.
6. Open the Tailwind settings and confirm with **Apply/OK**, then restart/reopen WebStorm and inspect the XML again.
   This round trip must preserve the variable reference. If it writes an absolute path, do not commit or propagate
   that configuration; investigate the behavior in that IDE version first.
7. Review git diff. No physical server path or new language-server dependency belongs in the repository.

For an independent source of truth about which server is running, inspect the node process command line or IDE LSP
logs. It must point to the global package, not the IDE's plugins/tailwindcss/server bundle or an unused local copy.

## Verified Results And Boundaries

The implementation and session checks established:

- The IDE actually launched global language-server 0.16.0. Its private path variable resolved correctly, while the
  shared XML retained the variable after the user-applied settings and restart sequence.
- Existing lspConfiguration was unchanged; validate and cssConflict remained enabled. IDE inspection calls returned
  no errors or warnings for TabsTrigger, Calendar, SelectContent, and DropdownMenuContent.
- A separate LSP check using 0.16.0 on the current TabsTrigger produced no false conflict diagnostics and still
  reported both sides of a genuine bg-red-500/bg-blue-500 conflict. This control was separate from the final IDE
  inspection of the unchanged component files.
- The language server was absent from package.json and bun.lock. No workstation paths remained in the shared XML.
- TypeScript/source and public declaration checks, Biome, dependency graph checks, package/CSS builds, static
  Storybook build, and package packing passed during the Tailwind update review.
- Isolated scanner probes confirmed documentation/story exclusions, inclusion of new component source, and scanning
  of package dist JavaScript from an isolated node_modules consumer layout. Shared compilation retained one Preflight,
  one w-auto utility, responsive utilities, NUI mappings, safelisted variants, and working mapped @apply. Browser CSS
  contained no
  unconsumed compiler directives, and ready-built package CSS remained Preflight-free.
- Recreating the previous CLI setup with Tailwind 4.3.2 CSS inputs and the already-installed 4.3.3 compiler showed
  globals.css unchanged. The only difference in styles.css was the upstream default --font-sans value. This comparison
  is against the previous mixed package setup, not an assertion that all 4.3.2 and 4.3.3 compiler output is identical.

The last two checks protect the separate [consumer compilation](tailwind-consumer-compilation-decision.md) and
[Preflight ownership](tailwind-preflight-ownership-decision.md) contracts. They do not make language-server setup part
of application compilation. A working IDE does not replace CSS artifact verification after a future Tailwind update.

## Maintenance And Returning To Bundled

The global package is not lockfile-pinned or automatically upgraded by this repository. Its owner must update it and
recheck diagnostics. To deliberately try the latest release:

```powershell
npm.cmd install -g @tailwindcss/language-server@latest
npm.cmd list -g @tailwindcss/language-server
```

Restart the Tailwind service in affected IDE sessions and repeat the diagnostic and XML round-trip checks. Reusing a
variable does not share its value automatically between separate IDE versions or configurations; configure it there
as needed. Other operating systems use the same variable name with their own package location. Windows was the
verified platform; do not assume cross-platform settings serialization without checking it.

Return to Bundled only when the bundled implementation in the team's supported IDE versions passes the same false
and genuine conflict controls. Then remove the shared server override and, if no other project needs it, the personal
variable/global package. Preserve the rest of the shared XML. This workaround does not require a permanent project
dependency or a promise that every future IDE release will behave identically.
