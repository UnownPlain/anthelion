---
name: anthelion-shard
description: Create, update, or fix Anthelion shards in shards/ for existing WinGet packages and fonts. Use for version detection, installer URLs, release notes, and shard dry runs.
---

# Anthelion shards

## Identify the package

1. Confirm the exact WinGet ID with `komac show <ID>`. In WSL, use
   `GITHUB_TOKEN=$(gh auth token) komac show <ID>` if needed. Record the release
   channel, version format, architectures, installer types, scopes and any nested files.
   A shard updates an existing package. If the package is missing, report that prerequisite.
2. Check filenames and group members with `rg --files shards` and `rg -F '<ID>' shards`.
   Update an existing definition in place. Check for disabled shards before adding a duplicate.
3. Verify the latest release for that channel and its Windows downloads against the
   publisher's own endpoints. Homebrew Livecheck, Scoop checkver and Chocolatey can
   help locate a feed. Confirm that the source distinguishes the intended channel
   from previews, older releases and unrelated products.

## Define the shard

For one package, create `shards/<ID>.ts` with `export default defineShard({ ... })`.
For fonts, use `shards/<ID>.Font.ts`. Prefer the [runner's globals](../../../src/globals.ts)
over imports. Use `defineShard` directly and check `Anthelion` for existing helpers
such as `Anthelion.ky`, `Anthelion.z` and `Anthelion.compareVersions` before importing
a library or writing a helper. Keep network requests inside strategies or callbacks.

For related packages sharing discovery or installer logic, use
`shards/<Prefix>.Group.ts`. Default-export a map of IDs to `defineShard` definitions.
Each ID must equal the prefix or start with the prefix followed by a dot. Append
`.Font` to font keys. See [Bitwarden](../../../shards/Bitwarden.Bitwarden.Group.ts).

### Choose the version source

Evaluate each strategy below in order against the publisher's available sources.
Move on only when the current strategy cannot reliably identify the intended release
and support the required Windows installers. Stop at the first match. For example,
check for an updater feed before choosing GitHub Releases, even if GitHub hosts the binaries.

1. `appinstaller` — an App Installer XML feed identifies the package or bundle.
2. `electron-builder` — a channel file such as `latest.yml` lists the release.
3. `tauri` — a Tauri updater feed or platform endpoint provides the release.
4. `todesktop` — the app publishes ToDesktop update metadata.
5. `ms-download-center` — a Microsoft Download Center page lists the installers.
6. `json` — a JSON response exposes the version at a stable path.
7. `yaml` — a YAML document exposes the version at a stable path.
8. `xml` — an XML feed exposes the version at a stable path.
9. `github-release` — a GitHub release tag identifies the version.
10. `github-commit` — the latest commit to a specific file identifies a rolling build.
11. `redirect-match` — a stable download link redirects to a versioned URL.
12. `sourceforge` — SourceForge release metadata identifies the download.
13. `page-match` — one contextual match identifies the current version.
14. `sort-versions` — a page lists releases and the greatest matching version wins.
15. Custom `strategy` — discovery requires custom requests or parsing. Return
    `{ version, data? }`. If only one field needs code, keep the built-in strategy
    and use a callback for that field.
16. `static` — the version is fixed or must come from installer metadata.

### Implement the selected strategy

Inspect the publisher's actual response before writing the shard. Find a comparable
shard with `rg -l "strategy: '<strategy>'" shards`. Check the [shard types](../../../src/schema/shard.ts)
for allowed fields and the [strategy implementation](../../../src/strategies.ts)
for the returned data. Verify the selected version and URLs against the response.

For `json`, `yaml` and `xml`, set `path` to the version field. If the feed also
contains installer URLs, select them directly with paths such as
`urls: ['downloads.x64.url', 'downloads.arm64.url']`. For XML, include the root,
index each element with `.0` for its first occurrence and use `_attributes` for attributes.

For `github-release`, use the default latest-release redirect for predictable filenames.
Use `api-latest` to discover assets, `api-list` for the first matching release, or
`api-sort` for the greatest numeric version on the fetched page. With API methods,
use `assetRegex` only when omitting `urls`.

For `redirect-match`, inspect the redirect chain for each download. Supply an array
of starting URLs and confirm they resolve to the same version. Increase `maxRedirects`
only if the version appears after the first redirect.

For page and redirect matches, anchor the regex to the product or link. Capture
the version in the first group or a named `version` group. Test against historical
and unrelated entries to catch false matches.

### Resolve installers

- Preserve all WinGet variants. Prefer official HTTPS URLs. Omit `urls` when the
  strategy already supplies the correct installers.
- When specifying `urls`, prefer one complete string literal per installer, as in
  [Railway.CLI](../../../shards/Railway.CLI.ts). Use Anthelion placeholders for
  changing values. Avoid building predictable URLs with `.map()`, concatenation,
  JavaScript interpolation or callbacks.
- A leading `v` is removed automatically. Use `{version}` for the detected version,
  `{github.rawTag}` for the original tag and `{packageVersion}` for an overridden version.
- Let komac infer architectures and calculate hashes. Add architecture overrides
  only for demonstrated detection errors. Use `nestedInstallerMatches` only to
  select the file that supplies an installer-derived version.
- For installer-derived versions, use a reliable change token in `state` to avoid
  repeated downloads. Seed `version-state/<ID>` with the exact resolved token only
  when WinGet already has that build. Seeding a newer build would suppress its update.
  Set `replace: true` only when the previous version should be removed.

### Select release notes

- If the installers come from the same GitHub release, let komac fetch the notes
  by omitting `releaseNotes`. For notes from another GitHub repository, set
  `source: 'github'`, `owner`, `repo` and a versioned `tag` template.
- For a publisher changelog, inspect the entry for the detected version. Choose
  the matching [source format](../../../src/schema/release-notes.ts) and set
  `sourceUrl`. For a multi-release HTML page, capture only the relevant entry in
  the first regex group. Use `Anthelion.htmlRegex` when interpolating the version.
- If only a versioned link is useful, set `releaseNotes: { releaseNotesUrl: '...' }`
  with the publisher's URL template. Omit the field if no reliable source exists.
- Check the default-locale manifest in the dry run. Verify that the notes and
  link refer to the detected release and exclude adjacent changelog entries.

## Verify the result

Run from the repository root with a configured `GITHUB_TOKEN`. Use the filename
without `.ts` for the shard name. Test the entire group after editing shared logic.

```sh
bun fmt
bun lint
bun test:shard <SHARD_NAME> --dry-run
```

Keep `--dry-run` during development. Omitting it can open a WinGet PR. Do not
run `bun start` for a focused test or submit a PR as part of creating a shard.

Inspect the generated manifests. Compare the detected version, resolved installer
URLs, architectures, installer types, nested files and release notes with upstream
and the previous WinGet manifests. Report the tested version, variant coverage,
any non-obvious choices and any checks that could not be completed.
