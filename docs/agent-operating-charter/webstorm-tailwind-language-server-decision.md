# WebStorm Tailwind Language Server Decision

## Decision

WebStorm uses a globally installed Tailwind CSS language server through the personal IDE path variable
`TAILWIND_LANGUAGE_SERVER`. The tracked `.idea/tailwindcss.xml` contains only its portable reference:

```xml

<option name="lspServerPackageName" value="$TAILWIND_LANGUAGE_SERVER$"/>
```

Keep the XML and its existing `lspConfiguration` in Git. Keep the physical package path in personal IDE settings.
No language-server dependency is required in this project. Each WebStorm developer defines the variable once per
IDE configuration and can reuse it across repositories. VS Code users need no additional setup.

This configuration was verified on Windows 11 with WebStorm 2026.2.4, Tailwind CSS 4.3.3, and language-server 0.16.0.

## Cause And Supporting Sources

Tailwind CSS 4.3.3 exposed false `cssConflict` warnings in WebStorm: valid utilities with different variant selectors
were reported as conflicting, with suggestions to delete them. The older language service discarded the first
selector node when comparing declarations. Tailwind's new native nesting handling put variant conditions in that
node, so the comparison lost the distinction between selectors. Biome and the package compiler were not the cause.

[IntelliSense PR #1601](https://github.com/tailwindlabs/tailwindcss-intellisense/pull/1601) preserves selector context;
the fix shipped in [0.16.0](https://github.com/tailwindlabs/tailwindcss-intellisense/releases/tag/v0.16.0). The
maintainer corrected an unrelated selector-parser explanation in
[Tailwind issue #20345](https://github.com/tailwindlabs/tailwindcss/issues/20345#issuecomment-5000831446).
[Issue #1600](https://github.com/tailwindlabs/tailwindcss-intellisense/issues/1600) confirms publication of the fix;
the
later [JetBrains IDE report #20363](https://github.com/tailwindlabs/tailwindcss/issues/20363#issuecomment-5127636656)
directs users to update the language server.

The tested IDE still bundled the old comparison algorithm. Updating Tailwind and restarting IDE services could not
replace that
implementation. [JetBrains recommends an up-to-date external language server](https://www.jetbrains.com/help/webstorm/tailwind-css.html#ws_css_tailwind_language_server),
and
the [server README](https://github.com/tailwindlabs/tailwindcss-intellisense/blob/main/packages/tailwindcss-language-server/README.md)
documents global npm installation. Compiler, server, and IDE versions are independent.

Selecting either a global or local package through WebStorm's UI saved an absolute path in the shared XML.
Local installation alone therefore did not solve portability.
[IDE path variables](https://www.jetbrains.com/help/webstorm/absolute-path-variables.html) separate the shared name
from its personal value. Their use in this particular Tailwind setting was verified through server startup,
diagnostics, and a settings/restart round trip.

## Shared Configuration And Alternatives

The XML contains two deliberate project customizations:

- `experimental.classRegex` enables completion in class constants, arrays, and tables outside JSX. See the
  [readable recipe](tailwind-and-styles.md#class-naming-and-webstorm-autocomplete).
- `files.exclude` excludes `src/tailwind-extensions.css` from language-server diagnostics, complementing the
  [scoped IDE inspection exclusions](webstorm-project-settings.md#vendored-tailwind-extensions).

| Option                                                                         | Decision                                                                                                                                                                                                                                                 |
| ------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Global server with a personal path variable                                    | Selected: one installation serves multiple projects, with no physical path in Git or extra project dependency. Each WebStorm developer must configure the variable.                                                                                      |
| Global server with its absolute path in XML                                    | Works locally but makes the shared configuration workstation-specific. Rejected.                                                                                                                                                                         |
| Local devDependency                                                            | Can pin team tooling, but UI selection still saved an absolute path. It added roughly 10 MB per development install, including VS Code and CI, without solving serialization. Removed. A project-relative reference would require separate verification. |
| Ignore the XML or hide local changes with Git flags                            | Loses shared customizations or conceals divergence. Rejected.                                                                                                                                                                                            |
| User-home macro or a custom installation directory                             | A home-relative npm suffix assumes an installation layout; a custom directory does not fix serialization. The named variable supports different package locations.                                                                                       |
| Keep Bundled, pin Tailwind to 4.3.2, disable warnings, or delete valid classes | The tested bundle lacked the fix. The old Tailwind pin is unnecessary with the working server; suppression or class deletion would hide the editor defect.                                                                                               |

This is a project-specific workaround, not a requirement for all Tailwind projects. It avoids an editor-only
dependency at the cost of one-time WebStorm setup. The official VS Code extension
[starts its own server](https://github.com/tailwindlabs/tailwindcss-intellisense/blob/main/packages/vscode-tailwindcss/src/extension.ts).

## Windows 11 Setup

### 1. Install The Global Server

Open ordinary PowerShell from Start. Node.js and npm must be available; no project directory is required.

```powershell
node --version
npm.cmd install -g @tailwindcss/language-server@0.16.0
npm.cmd list -g @tailwindcss/language-server
Join-Path (npm.cmd root -g) '@tailwindcss\language-server'
```

The last command prints the package directory to use below. Version 0.16.0 is the verified release, not a permanent
claim about npm's latest tag. `npm.cmd` avoids PowerShell's npm.ps1 wrapper. Global installation provides the package
for the IDE to launch; it does not create a continuously running Windows service.

### 2. Define The Personal Variable

1. Open **Ctrl+Alt+S → Appearance & Behavior → Path Variables → +**.
2. Enter `TAILWIND_LANGUAGE_SERVER` as the name, without dollar signs.
3. Use the printed package directory as the value, not its bin directory or executable.
4. Click **Apply → OK**.

This value belongs to personal IDE settings outside the repository. It is not a Windows environment variable and
needs no PATH edit. Define it separately for other IDE configurations; do not add it to Ignored Variables.

### 3. Preserve The Shared Reference

NUI already contains the XML reference shown in [Decision](#decision). Reopen the project after defining the variable.
Do not select a physical package directory again merely because the UI displays an expanded path.

To adopt this setup in another repository that shares its Tailwind XML:

1. Close that project/IDE instance and open its .idea/tailwindcss.xml in a separate text editor.
2. Add or replace only lspServerPackageName with the variable reference above; preserve lspConfiguration.
3. Reopen the project. Do not copy NUI-specific completion rules or exclusions into unrelated projects.

If a local language-server dependency was added during an earlier attempt, remove it from that project's root with
`bun remove @tailwindcss/language-server`. This does not uninstall the global npm package. NUI no longer has that
dependency, so a clean checkout needs no removal step.

### 4. Restart And Check

1. In the bottom status bar's **Language Services** widget, click **Restart Service** beside **Tailwind CSS**.
   Restarting TypeScript or Biome is unnecessary for this change.
2. Open **Settings → Languages & Frameworks → Style Sheets → Tailwind CSS**. Confirm the fixed server version is
   recognized. The UI may show the expanded physical path; the XML must retain the variable.
3. In Configuration, confirm that `validate` is `true` and `lint.cssConflict` is `"warning"`. Preserve the custom
   configuration; do not click **Restore default configuration**.
4. Check TabsTrigger, Calendar, SelectContent, and DropdownMenuContent: known false warnings must be gone, while hover
   information and completion still work. A temporary ordinary JSX className with bg-red-500 and bg-blue-500 must
   still produce a genuine conflict warning; remove the probe afterward.
5. Confirm the settings with **Apply/OK**, reopen WebStorm, and inspect git diff. The XML must still contain
   `$TAILWIND_LANGUAGE_SERVER$`, without an absolute path. Do not propagate the setup if this round trip fails.

If diagnostics remain wrong, inspect the running node process command line or IDE LSP logs. Confirm the IDE launches
the global package rather than its bundled server. An unresolved variable must be configured before this setup works.

## Verification And Maintenance

Acceptance confirmed that the IDE launched global server 0.16.0 and retained the XML variable after the settings and
restart sequence. The existing lspConfiguration was unchanged, including `validate` and `cssConflict`. IDE inspections
returned no errors or warnings in the four components listed above. A separate LSP control on TabsTrigger confirmed
that false warnings disappeared while genuine conflicting colors were still reported. The project manifest and
lockfile contained no language-server dependency, and the shared XML contained no personal paths.

Package/CSS and static Storybook builds also passed during the Tailwind update. Editor diagnostics and compiler
verification remain separate: future compiler updates still require
the [CSS artifact checks](verification.md#css-artifacts).

To update the global server deliberately:

```powershell
npm.cmd install -g @tailwindcss/language-server@latest
npm.cmd list -g @tailwindcss/language-server
```

Restart the service and repeat the diagnostic and XML round-trip checks. The repository neither pins nor
automatically updates this global installation. Windows was verified; test other platforms and future IDE versions
before assuming identical serialization behavior.

Return to Bundled when the team's supported IDE versions pass the same false/genuine conflict controls. Remove only
the shared server override; preserve the rest of the XML. Remove the personal variable and global package only if
other projects no longer use them.
