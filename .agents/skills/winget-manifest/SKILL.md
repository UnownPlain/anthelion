---
name: winget-manifest
description: Create, review, edit, rebase, amend or submit WinGet manifests / PRs for applications and fonts.
---

# WinGet manifests

Work in a dedicated temporary directory under `/tmp` for generation, editing, review,
validation and submission. Copy existing manifests there before editing.

## Repository access

- Never use the Git CLI to interact with `microsoft/winget-pkgs` or its forks,
  even for read-only operations or when a local clone exists.
- For other repositories, use the Git CLI if a local clone already exists.
- When using GitHub APIs to create commits or edit repository trees in any
  repository, use GitHub GraphQL exclusively. Never use the GitHub REST API
  for these operations.

## Prepare metadata

Research the product or typeface using its homepage, repository and other reliable
sources where possible. Write specific, sourced descriptions of its features or design.
Keep licensing and distribution details in their own fields. Report any requirements
that cannot be met without inventing data.

- Use official URLs only. Check locale links for a final 2xx response before generation.
- Look for a publisher-hosted website before setting either homepage field. Use
  the publisher's homepage for `PublisherUrl` and the official product or release-channel
  homepage for `PackageUrl`. Only fall back to GitHub when no publisher-hosted page
  exists for that field. Use the publisher's GitHub profile or organization for
  `PublisherUrl` and the official repository for `PackageUrl`.
- Keep download pages and installation guides out of `PackageUrl`. Link relevant
  documentation, tutorials, FAQs or help pages in `Documentations`. Avoid READMEs
  and omit unsuitable links.
- Use the publisher's license page for `LicenseUrl`. Prefer SPDX identifiers and
  distinguish GPL `-only` from `-or-later`. Use `HEAD` for GitHub file links in locale
  metadata. Pin downloads to a tag or commit where possible. Only ZIP archives are supported.
- Use human-readable webpages or rendered Markdown for every reader-facing URL
  in all locales, including publisher, support, product, privacy, license, copyright,
  purchase, agreements, release notes and documentation links. Verify that each
  page contains the information the field promises. For example, `CopyrightUrl`
  can reuse a license page that shows the copyright notice. Avoid metadata files
  such as `METADATA.pb`, JSON, API responses and raw data links. Omit optional
  links when no suitable page exists. Use direct URLs for installers, icon assets
  and update feeds.
- Include a `Moniker`. Hyphenate multiword monikers unless convention joins the words.
  Hyphenate multiword tags where natural in each language.
- Prefer version-specific `ReleaseNotesUrl` links. Only apps may fall back to a generic
  releases page when no versioned page exists. Omit `ReleaseNotes` from JSON for automatic
  GitHub notes. Preserve generated notes unless the user requests omission. Make minimal
  schema corrections and retain the versioned link.

### Applications

Prefer MSVC over GNU for the same architecture. Declare the matching Visual C++
Redistributable when required by the binary. Let ath download, analyze and hash
the installers.

#### Application descriptions

Write both fields for the Windows edition being packaged. Check the publisher's
documentation for a typical task and what the user can do with the result.

- `ShortDescription` should stand alone in one line (up to 256 characters). Lead
  with the main task or the kind of application and what it works with. Mention
  the service, audience or edition when it helps someone choose the right package.
- `Description` should add useful detail. For a small utility, one sentence naming
  concrete actions can be enough. For a creative or conversion tool, walk through
  an input, an operation and an output. For a larger application, use a short
  overview followed by plain-text bullets if several distinct capabilities matter.
- Distinguish variants early. If a CLI and desktop app share a name, explain which
  interface this package provides. Check that each feature applies to this edition.
- Replace marketing claims with observable behavior. For example, explain which
  files the app can preview or what works offline. Omit slogans, calls to action,
  setup steps and release history. If a sentence could describe almost any app in
  the category, make it more specific or cut it.

Use these examples as patterns. Verify details for the actual package before writing.

```yaml
ShortDescription: Manage Railway deployments from the terminal.
Description: Railway CLI lets you deploy an application, inspect its logs and change environment variables.
```

```yaml
ShortDescription: Interface design and prototyping with auto layout, components, vector networks and live collaboration.
Description: |-
  FigCraft is an interface design and prototyping app built in Rust. It works offline and stores designs as local .figcraft files.

  Design screens with frames, auto layout, components and variants, vector networks, styles and variables. Create interactive prototypes with animated transitions, and use Dev Mode for measurements, annotations and generated CSS, HTML, React, SwiftUI and Compose code.

  Host live collaboration sessions from the app or your own server. Import SVG, images, PDF and .fig files, and export layers to PNG, JPG, WebP, SVG or PDF. The command-line tool, JSON control channel and MCP server expose the same command engine as the graphical app.
```

```yaml
ShortDescription: PDF editor for reviewing construction drawings.
Description: Open PDF Studio lets you measure distances and areas to scale on a floor plan and export the measurements to a CSV file. You can overlay two revisions to see which walls moved.
```

```yaml
ShortDescription: Run mock REST and WebSocket APIs locally.
Description: |-
  Mockoon lets you test a client against a local server without deploying a backend.

  - Import routes from an OpenAPI definition.
  - Return different responses based on request headers or cookies.
  - Simulate slow connections by adding a delay to a route.
```

#### Application translations

Before translating, check that the short description identifies the package's purpose
and the full description adds information. Preserve that distinction in each language.
Rephrase long translations to fit the field limits without truncating them.

Default to `en-US` plus these 19 additional locales unless the user specifies otherwise:

```text
zh-CN es-ES ar-SA hi-IN ru-RU fr-FR pt-BR ms-MY bn-BD de-DE
ja-JP ur-PK tr-TR tl-PH fa-IR vi-VN it-IT th-TH ko-KR
```

Translate descriptions, tags and documentation labels. Preserve names, technical
identifiers, extensions, commands and URLs. Omit unchanged fields and supply localized
URLs only where available. For translated documentation, keep the complete list with
each label and its URL, even when the URL is unchanged. Keep generated headers.
Omit both release-note fields from additional locales so they inherit the default.

### Fonts

Use one verified download URL with a final 2xx response. Prefer OTF over TTF or other
formats. Use a single loose font or find an official ZIP for multiple files.
Use `OFL-<version>-RFN` when the license declares a reserved font name.
Match descriptions across the original and Nerd Font variants.

For a publisher's own Nerd Font variant, append `.NerdFont` to the identifier and
`-nf` to the moniker. Reserve `-nerd-font` for the official ryanoasis project.
For those releases, apply [the ryanoasis metadata](nerd-fonts.md).

## Generate with ath

Use `ath new` for all new manifests. Initialize the shell and write the metadata
to `$OUTPUT_DIRECTORY/metadata.json`.

```sh
export GITHUB_TOKEN="$(gh auth token)" # If no token is present and `gh` is available
export OUTPUT_DIRECTORY="$(mktemp -d /tmp/winget.XXXXXXXX)"
export SKIP_PR_CHECK=true DRY_RUN=true
```

Pass the identifier and version on the command line. Leave `PackageIdentifier`,
`PackageVersion`, `ManifestType` and `ManifestVersion` out of JSON. Use PascalCase.
Fill every applicable field in the default-locale manifest, including optional fields.
Omit a field only if it does not apply or no suitable value can be verified. Never
use guesses, empty strings or placeholders to fill gaps.

Use the following supported JSON keys as a checklist. Let ath populate generated
fields and use `Locales` for additional translations. Unknown keys are rejected.

```text
PackageLocale Publisher PublisherUrl PublisherSupportUrl PrivacyUrl PackageName
PackageUrl Moniker Author License LicenseUrl Copyright CopyrightUrl ShortDescription
Description Tags Agreements ReleaseNotes ReleaseNotesUrl PurchaseUrl InstallationNotes
Documentations Icons Locales
```

Include `Agreements` and `InstallationNotes` only when necessary. Put `Moniker` only
at the top level. Generate translations in the same operation with a `Locales` array.
Each entry needs `PackageLocale` and only the applicable localized metadata.

Run the applicable command with the real ID, version and URLs. Separate installer
arguments with spaces.

```sh
ath new Publisher.App --version 1.2.3 --urls 'https://example.com/x64.msi' 'https://example.com/arm64.msi' \
  --non-interactive "$(cat "$OUTPUT_DIRECTORY/metadata.json")"

ath new Publisher.Typeface --font --version 1.2.3 --urls 'https://example.com/typeface.otf' \
  --non-interactive "$(cat "$OUTPUT_DIRECTORY/metadata.json")"
```

## Edit and review

- Edit installer manifests directly as needed for both applications and fonts.
  Keep installer URLs, hashes and dependencies consistent with the verified builds.
- Run `ath fmt <manifest_path>` after manual edits. Verify the generated files against
  the chosen downloads and metadata. Check the final default-locale manifest for
  missing applicable fields, including those populated by ath.
- When asked to review, show the full installer and default-locale manifests for
  each package as YAML.
- In the final response, describe every manual installer manifest change, including
  fields added, modified, removed or commented out. End the response with direct
  Markdown links to the installer and default-locale YAML files for each package
  created, edited or reviewed. Use absolute paths to the final files.

## Submit or amend

Open a pull request only when the user explicitly asks you to open one or submit the
manifests. A request to create, edit, validate or review manifests does not authorize
opening a PR. Keep dry-run mode enabled until submission is requested. To submit,
run `unset DRY_RUN` and `ath submit <manifest_path>` for the requested package.

For authorized edits to an open winget-pkgs PR, amend the head through GitHub GraphQL.
Record the head SHA and parent. Create a temporary ref at the parent and build the
replacement commit there, preserving all other changes from the original head.
Recheck the PR head immediately before force-updating its branch. Stop if it changed.
Verify the new head and clean up the temporary ref.
