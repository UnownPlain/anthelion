# Shard Guide

A shard tells Anthelion how to find the latest version of a package and where to download its
Windows installers/binaries. Anthelion uses that information to generate and submit an update to the
[WinGet Community Repository](https://github.com/microsoft/winget-pkgs).

This guide walks through writing, testing, and submitting a shard.

## Before you start

A Unix-like development environment is recommended. On Windows,
[Windows Subsystem for Linux (WSL)](https://learn.microsoft.com/windows/wsl/install) is highly recommended.

The Bun JavaScript toolkit is required. See https://bun.sh/docs/installation for installation.

Alternatively, use [mise](https://mise.jdx.dev/getting-started.html) to install the pinned development tools.
After installing mise and activating it for your shell, run `mise install`.

Install project dependencies:

```sh
bun ci
```

Copy the environment template and fill in the values before running a shard:

```sh
cp .env.example .env
```

At minimum, a `GITHUB_TOKEN` with zero permissions is required. Bun loads `.env` automatically,
and the file is ignored by Git. Never commit tokens.

Edit `anthelion.config.ts` to override runtime settings. GitHub, Cloudflare, and CI settings
default to environment variables, including secret tokens. Shard paths and all concurrency
settings are configured only in this file. See [Runtime configuration](EXTERNAL.md#runtime-configuration)
and [Provider configuration](EXTERNAL.md#provider-configuration).

The GitHub token used for a real run must have permission to update the configured Anthelion
repository, push to the komac fork, and open pull requests against the target repository. A focused
`--dry-run` does not update state or open a pull request.

Find the package identifier in the WinGet repository or with:

```sh
winget search {PACKAGE_NAME}
```

Before adding a shard, check that:

- The package already exists in the WinGet Community Repository.
- A shard with the same package identifier does not already exist in `shards/`.
- Upstream publishes a stable way to discover the latest version and download the Windows
  installer.

## Researching how a package updates

Check how other package repositories update the package before building version detection from scratch:

- [Homebrew](https://brew.sh)'s Livecheck
- [Scoop](https://scoop.sh)'s checkver
- [Chocolatey](https://community.chocolatey.org)'s chocolatey-au

Their package definitions may reveal an official release API, update feed, version pattern, or
stable installer URL. Treat these definitions as research rather than authoritative sources:
verify the behavior against the publisher's official endpoints.

For an application with a built-in auto-updater, run it in a disposable Windows virtual machine
and capture its update check with [Fiddler](https://www.telerik.com/download/fiddler)
(`Telerik.Fiddler.Classic`) or [Proxyman](https://proxyman.com/windows)
(`Proxyman.Proxyman`). The request or response often exposes the update feed that should drive the
shard. Keep the capture isolated from personal accounts and unrelated traffic, especially when
installing a proxy certificate for HTTPS inspection.

## Writing your first shard

Every shard is a TypeScript module with one default export. Start with a built-in strategy.
For a single package, name the file after the exact WinGet package identifier. For related
packages, see [Updating multiple packages](#updating-multiple-packages).

```text
shards/{PACKAGE_IDENTIFIER}.ts
```

For a package in the WinGet font repository, append `.Font` to the package identifier:

```text
shards/{PACKAGE_IDENTIFIER}.Font.ts
```

The `.Font` suffix marks the shard as a font and is not part of the package identifier.

Export the definition with `defineShard`. The runner provides `defineShard` and the
`Anthelion` helpers to every shard, including groups. No imports are required. TypeScript
provides completion. Files ending in `.ts.disabled` are skipped.

Run `bun lint` to type-check shard definitions, including callback inputs and incompatible
options. Bun loads the TypeScript files directly and skips type checking at execution time.
The runner validates computed fields as it uses them. Edits take effect on the next run.

```ts
export default defineShard({
	strategy: 'github-release',
	github: { owner: 'example', repo: 'project' },
	urls: ['https://github.com/example/project/releases/download/v{version}/setup.exe'],
});
```

`{version}` is replaced with the detected, normalized version.

Test the shard without opening a pull request:

```sh
bun test:shard {PACKAGE_IDENTIFIER} --dry-run
```

For a font shard, either the package identifier or the shard name with its `.Font` suffix is
accepted:

```sh
bun test:shard {PACKAGE_IDENTIFIER} --dry-run
bun test:shard {PACKAGE_IDENTIFIER}.Font --dry-run
```

Inspect the generated manifests and confirm:

- The detected version matches the latest stable upstream release.
- Every URL resolves to the intended Windows installer.
- All architectures and installer types already represented by the WinGet package are included.

Omitting `--dry-run` while developing a shard can submit a pull request to the configured WinGet repository.

## Updating multiple packages

When packages share release channels, installer variants, or discovery logic, keep them in
one `shards/{PREFIX}.Group.ts` file. Export a map from exact package IDs to ordinary
`defineShard` definitions. Each ID must equal the prefix or start with the prefix followed
by a dot. This lets the CLI find a single member without loading unrelated groups.

For example, `shards/Example.Editor.Group.ts` could share the updater feed layout:

```ts
function editor(channel: 'stable' | 'beta') {
	return defineShard({
		strategy: 'electron-builder',
		electronBuilder: { url: `https://example.com/${channel}/latest.yml` },
	});
}

export default {
	'Example.Editor': editor('stable'),
	'Example.Editor.Beta': editor('beta'),
};
```

Keep requests inside strategies or callbacks. Identical cacheable GET and HEAD requests
share a response. Each package still has its own version, state, installer checks, and PR.
Use the `.Font` suffix on a member key for a font. Define each package once, and keep shared
functions local to the group. Use `src/helpers.ts` for general utilities used across families.

Select an individual package by ID or the whole group by its filename without `.ts`:

```sh
bun test:shard Google.AndroidStudio.Beta --dry-run
bun test:shard Google.AndroidStudio.Group --dry-run
```

The first command tests only Beta. The second tests stable, Beta, and Canary. CI uses the
second form when a group file changes.

## Choosing a strategy

Choose the most specific strategy that fits the upstream source. Use callbacks only for fields
that need code. If discovery needs custom requests or parsing, use a function for `strategy`. When multiple approaches can work, prefer them in this order:

1. `appinstaller`, `electron-builder`, `tauri`, `todesktop`, `ms-download-center`, `json`, `yaml`, or `xml`
2. `github-release`
3. `github-commit`
4. `redirect-match`
5. `sourceforge`
6. `page-match` or `sort-versions`
7. Custom `strategy` function
8. `static`

| Strategy             | Use it when                                                                        |
| -------------------- | ---------------------------------------------------------------------------------- |
| `appinstaller`       | The app publishes an App Installer XML feed containing a main package or bundle.   |
| `electron-builder`   | The app publishes an Electron Builder `latest.yml` or equivalent channel file.     |
| `tauri`              | The app publishes a static Tauri updater JSON file.                                |
| `todesktop`          | The app publishes installers through ToDesktop.                                    |
| `ms-download-center` | The installers are published on a Microsoft Download Center details page.          |
| `json`               | An API or metadata file contains the version.                                      |
| `xml`                | An XML document contains the version.                                              |
| `yaml`               | A YAML document contains the version.                                              |
| `github-release`     | The package publishes versioned GitHub releases.                                   |
| `github-commit`      | A file's latest commit on a public GitHub repository identifies the current build. |
| `sourceforge`        | Releases are hosted in a SourceForge project.                                      |
| `redirect-match`     | A stable URL redirects to a versioned installer URL.                               |
| `page-match`         | One contextual regular-expression match on a page contains the version.            |
| `sort-versions`      | A page lists several versions and the greatest version must be selected.           |
| `static`             | The version is fixed or available only from installer metadata analyzed by komac.  |

### GitHub Releases

The optional `github.method` defaults to `redirect`. For the latest stable release,
it reads the public release redirect without using the GitHub API and applies `urls` as templates:

```ts
export default defineShard({
	strategy: 'github-release',
	github: { owner: 'example', repo: 'example' },
	urls: [
		'https://github.com/example/example/releases/download/v{version}/example_{version}_x64.msi',
		'https://github.com/example/example/releases/download/v{version}/example_{version}_arm64.msi',
	],
});
```

| `github.method` | Backing helper and request                                                                        | Options                                                                                  |
| --------------- | ------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| `redirect`      | `getLatestReleaseFromRedirect`: HEAD `https://github.com/{owner}/{repo}/releases/latest`          | Default when omitted; requires `urls` templates; accepts `tagRegex` for version cleanup. |
| `api-latest`    | `getLatestRelease({ useLatestEndpoint: true })`: REST `GET /repos/{owner}/{repo}/releases/latest` | Uses GitHub's designated latest release.                                                 |
| `api-list`      | `getLatestRelease`: REST `GET /repos/{owner}/{repo}/releases`                                     | Selects the first matching release from one response page.                               |
| `api-sort`      | `getLatestRelease({ sortByVersion: true })`: REST `GET /repos/{owner}/{repo}/releases`            | Selects the greatest numeric version from one response page.                             |

For `redirect`, `tagRegex` removes its match from the detected version; it does not select a
different release. The redirect tag may be URL-encoded, so account for that in the regex. For
example, `tagRegex: /(?:\+|%2B)\d+$/` removes a build suffix such as `+45` or `%2B45`.
`{github.rawTag}` retains the original tag for installer URL templates.

`api-list` and `api-sort` accept these release-selection filters:

- `kind`: `stable` (default), `prerelease`, or `all`.
- `tagRegex`: only consider tags matching this regex; also remove the match from the detected version.
- `perPage`: number of releases to inspect, from 1 to 100 (default 25).

Use `api-sort` when GitHub's designated latest release or release-list order does not identify
the greatest package version. It sorts numeric versions component by component after removing
the leading `v` and any `tagRegex` match, so `4.10.0` sorts above `4.9.0`. Drafts and tags that
do not normalize to numeric, dot-separated versions are excluded. Use `tagRegex` to remove
fixed prefixes or suffixes when necessary. Only the configured response page is inspected;
`api-sort` does not paginate through the full release history.

For example, to select a prerelease:

```ts
github: {
	owner: 'example',
	repo: 'example',
	method: 'api-list',
	kind: 'prerelease',
	perPage: 50,
},
```

For any API method, omit `urls` to use release assets with supported installer/archive extensions
(`.exe`, `.msi`, `.msix`, `.msixbundle`, `.appx`, `.zip`). Supply `urls` to use templates instead.
Use `assetRegex` to filter the discovered assets by filename. Use `i` for case-insensitive matching.
Anthelion applies the regex after the supported-extension filter, so it can select architectures
or exclude unrelated ZIPs:

```ts
github: {
	owner: 'example',
	repo: 'example',
	method: 'api-latest',
	assetRegex: /^example-.*-(?:x64|arm64)\.msi$/i,
},
```

`assetRegex` requires `urls` to be omitted; the filtered assets become the installer URLs.
With `api-sort`, it also excludes releases without a matching supported asset before sorting.
This can separate Windows releases from other platforms without restricting version numbers:

```ts
github: {
	owner: 'pwsafe',
	repo: 'pwsafe',
	method: 'api-sort',
	assetRegex: /^pwsafe64-\d+(?:\.\d+)+\.msi$/i,
},
```

For `api-list` and `api-latest`, `assetRegex` only filters assets after selecting the release.

GitHub templates can use `{github.version}`, `{github.tag}`, and `{github.rawTag}`.
`{github.title}` is available only with API methods.

### GitHub file commits

Use `github-commit` when the latest commit that changed a file identifies a rolling build. It reads
the file's public Atom feed without using the GitHub API. `branch` defaults to `HEAD`.

```ts
export default defineShard({
	strategy: 'github-commit',
	github: {
		owner: 'example',
		repo: 'example',
		branch: 'main',
		path: 'path/to/version-file',
	},
	urls: ['https://example.com/builds/{github.commit}/example.exe'],
});
```

The full commit hash is available as both `{version}` and `{github.commit}`. If the package version
comes from installer metadata, override `version` and use the commit as update state:

```ts
version: { source: 'product' },
state: { source: 'value', value: '{github.commit}' },
```

### App Installer

Use `appinstaller` for an `.appinstaller` XML feed. Anthelion reads `Version` and `Uri` from its
`MainPackage` or `MainBundle`, ignoring the root feed version, dependencies, and optional packages:

```ts
export default defineShard({
	strategy: 'appinstaller',
	appinstaller: { url: 'https://example.com/App.appinstaller' },
});
```

For separate architecture feeds, set `appinstaller.url` to a non-empty array of URLs. Every feed
must report the same package version; duplicate package URLs are removed. Each feed must contain
exactly one `MainPackage` or `MainBundle` with a four-part `Version` and an absolute `Uri`.

The strategy uses `txml`, with XML entity decoding and support for namespace-prefixed elements. Add top-level `urls` only to override the discovered installer URLs
or supply installer metadata overrides. URL templates can use `{version}` as usual.

### Electron Builder

Point the strategy at the channel YAML file. Anthelion resolves the installer URLs from
`files[].url`, or from the legacy `path` field when `files` is absent:

```ts
export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://example.com/releases/latest.yml',
	},
});
```

Add top-level `urls` only when the feed's updater artifacts are not the installers represented by
the WinGet package, or when architecture or nested-installer overrides are required.

### Tauri

Point the strategy at a static Tauri updater JSON file or a platform-specific updater endpoint.
For a platform-specific response, Anthelion reads its `version` and `url` fields.
For a static feed, Anthelion uses the URL from
every platform key beginning with `windows-` and removes duplicate URLs:

```ts
export default defineShard({
	strategy: 'tauri',
	tauri: {
		url: 'https://example.com/releases/latest.json',
	},
});
```

Use `platforms` when the feed contains multiple Windows installer types and the package should only
use specific entries:

```ts
tauri: {
	url: 'https://example.com/releases/latest.json',
	platforms: ['windows-x86_64-msi', 'windows-aarch64-msi'],
},
```

Alternatively, add top-level `urls` containing paths such as
`platforms.windows-x86_64-msi.url`. This has the same data-backed URL behavior as the `json`
strategy.

### ToDesktop

Provide the application ID from the ToDesktop download URL. Anthelion reads `td-latest.json` and,
when `urls` is omitted, uses every available artifact URL:

```ts
export default defineShard({
	strategy: 'todesktop',
	todesktop: { appId: '190911i1k98bqno' },
});
```

When the WinGet package represents only a particular artifact, select it with a data path instead:

```ts
urls: ['artifacts.nsis.x64.url'],
```

### Microsoft Download Center

Use the numeric ID from a Microsoft Download Center details URL. Anthelion reads the version and
installer URLs from the page's download metadata:

```ts
export default defineShard({
	strategy: 'ms-download-center',
	msDownloadCenter: { id: 12345 },
});
```

All selected files must report the same version. If a page also contains non-Windows downloads or
unrelated files, filter their names with a case-insensitive regex:

```ts
msDownloadCenter: {
	id: 12345,
	regex: /^Example-Windows-\d+(?:\.\d+)+-(?:x64|arm64)\.exe$/i,
},
```

### JSON and YAML data

Use a dot-separated `path` to select the version. JSON versions may be strings or numbers; numbers
are converted to strings. Numeric path components address array indexes.
Installer entries may be paths into the same response instead of literal URLs:

```ts
export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://example.com/releases.json',
		path: 'releases.0.version',
	},
	urls: ['releases.0.downloads.windows_x64'],
});
```

String and numeric fields in the parsed JSON or YAML response are also available to templates under `{data.*}`. This can be used
in the `version` override, installer URLs, state, and release-note templates:

```ts
export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://example.com/latest.json',
		path: 'version',
	},
	version: '{version}+{data.build}',
	urls: ['https://example.com/{version}-{data.build}/example.exe'],
});
```

The `yaml` strategy has the same shape and template support, using a `yaml` object instead of
`json`.

The `json` strategy defaults to GET. For APIs that require POST, set `method` and supply a
JSON value in `body`. Anthelion serializes the body and sets `Content-Type: application/json`:

```ts
json: {
	url: 'https://get.namespace.so/nsl.versions.VersionsService/GetLatest',
	method: 'post',
	body: { nsc: {} },
	path: 'version',
},
```

`body` requires `method: "post"`; POST without a body is also supported. These request options
apply to the `json` strategy.

### XML data

Use `xml` with a dot-separated path that includes the root element. Installer paths and
`{data.*}` templates work as they do for JSON and YAML:

```ts
export default defineShard({
	strategy: 'xml',
	xml: {
		url: 'https://example.com/releases.xml',
		path: 'releases.0.release.0._attributes.version',
	},
	urls: ['releases.0.release.0.download.0'],
});
```

For example, this selects version `1.2.3` and the first download from:

```xml
<releases>
  <release version="1.2.3"><download>https://example.com/1.2.3.exe</download></release>
  <release version="1.2.2"><download>https://example.com/1.2.2.exe</download></release>
</releases>
```

The strategy uses `txml`'s `simplifyLostLess` representation. Every element name maps to an array,
including the root and single elements; use `.0` to select the first occurrence. Attributes are
under `_attributes`. Text-only elements are strings; text on an element with attributes is under `value`. Namespace prefixes
are preserved (for example, `rss.0.channel.0.item.0.enclosure.0._attributes.sparkle:version`). XML
entities are decoded and CDATA text is preserved. Use `appinstaller` for App Installer feeds.

### Matching a web page

Use `page-match` when one match identifies the current version:

```ts
export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://example.com/downloads',
		regex: /href=["'][^"']*example[._-]v?(\d+(?:\.\d+)+)-x64\.exe["']/i,
	},
	urls: ['https://example.com/downloads/example-{version}-x64.exe'],
});
```

The first capture group is the version. A named `version` group also works. Other named groups are
available in templates as `{captures.name}`.

Use `sort-versions` when a page lists multiple releases:

```ts
export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://example.com/releases/',
		regex: /href=["']v?(\d+(?:\.\d+)+)\/["']/i,
	},
	urls: ['https://example.com/releases/{version}/example-{version}.exe'],
});
```

Use the `i` flag to match page text case-insensitively. If a server rejects
the default HTTP Accept header, set `pageMatch.accept` to the media type it requires.

### Redirecting download URLs

Use `redirect-match` when a stable download link redirects to a URL containing the version:

```ts
export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://example.com/download/windows'],
		regex: /releases\/(\d+(?:\.\d+)+)\/example\.msi/i,
	},
});
```

`redirectMatch.url` must be a non-empty array, and every link must resolve to the same version.
By default, Anthelion checks one redirect per link. Set `redirectMatch.maxRedirects` to a higher
integer when a link has intermediate redirects. Anthelion tests each `Location` header and stops
at the first match. If the top-level `urls` field is omitted, Anthelion passes the matched
destinations to komac as absolute URLs.
As with `page-match`, the first capture group or named `version` group supplies the version. Other
named groups from the matched redirect for the first link are available in templates as
`{captures.name}`.

For packages with multiple stable download links, such as separate architecture installers, list
each link in `redirectMatch.url`:

```ts
redirectMatch: {
	url: ['https://example.com/download/windows-x64', 'https://example.com/download/windows-arm64'],
	regex: /releases\/(\d+(?:\.\d+)+)\/example-[^.]+\.msi/i,
},
```

### SourceForge

```ts
export default defineShard({
	strategy: 'sourceforge',
	sourceforge: {
		project: 'example',
		regex: /\/example-(\d+(?:\.\d+)+)-setup\.exe(?:[?#]|$)/i,
	},
	urls: ['https://prdownloads.sourceforge.net/example/example-{version}-setup.exe'],
});
```

The default `json` method reads the platform's default download from `best_release.json`. Set
`platform` to `mac` or `linux` to select a different entry. The required `regex` extracts the version
from the download URL using the first capture group or a named `version` group.

Set `method` to `rss` to select the greatest matching version in the project's RSS feed. The
optional `file` pattern uses a `{version}` placeholder to match a particular filename.

### Installer-derived versions and update state

An unversioned download URL can still expose the current package version in a response header or
other metadata. Use a custom strategy to read that version and return the installer URLs. This lets
Anthelion compare versions before downloading the installer and avoids a separate state file.

Use `static` when no lightweight upstream lookup exposes the version and komac must derive it from
the installer. `static` does not fetch or extract a version; it passes the required `version` value
directly to komac:

```ts
export default defineShard({
	strategy: 'static',
	version: { source: 'product' },
	urls: ['https://example.com/download/latest.exe'],
	replace: true,
});
```

The installer metadata sources are `{ "source": "display" }`, `{ "source": "product" }`,
`{ "source": "file" }`, and `{ "source": "fontVersion" }`. A concrete version may also be supplied,
although another strategy should normally discover versions that upstream publishes. If a metadata-
derived version comes from an archive containing multiple executables, use `nestedInstallerMatches`
only when komac would otherwise analyze the wrong executable.

Because an installer-derived version is unknown until komac downloads and analyzes the file,
Anthelion cannot perform its normal version check first. In this case, add `state` as a cheap
upstream change token to avoid analyzing the same file on every scheduled run:

```ts
state: {
	source: 'response-header',
	url: 'https://example.com/download/latest.exe',
	header: 'etag',
},
```

Anthelion compares the header with `version-state/{PACKAGE_IDENTIFIER}`. A match skips the update.
After a successful update, Anthelion writes the new value to that file. Dry runs intentionally
ignore stored state so the shard can still be tested.

When adding a shard that declares `state`, also add its initial
`version-state/{PACKAGE_IDENTIFIER}` file if the current upstream installer is already represented
by the latest WinGet manifest. Store the state value resolved during testing: use the configured
response header exactly as returned for `response-header`, or the resolved token for `value`. Do not
initialize the file when upstream is newer than WinGet, because matching state would suppress the
update that the shard needs to submit. An absent state file is expected in that case and will be
created after the successful update.

Use an `etag`, content hash, or `last-modified` value that changes whenever the installer changes.
The state URL may differ from the installer URL, as with a metadata or CDN endpoint. Use
`"method": "get"` only when the server does not support `HEAD`.

State is available to every strategy. Use `source: "value"` when the strategy already
resolved a suitable token:

```ts
state: {
	source: 'value',
	value: '{github.rawTag}',
},
```

This is useful when `version` is a komac metadata selector but the release tag can identify whether
that installer has already been processed.

Set `replace` to `true` when the previous latest package version should not remain in the WinGet
repository. Instead of adding a new version directory alongside it, komac replaces the latest
version: the manifest directory moves to the new version and its version fields, installer hashes,
and other changed metadata are updated. This is commonly needed for rolling releases and
installers that reuse the same URL across versions.

Do not enable `replace` merely because a shard is `static`. Historical versions should normally be
preserved when their installer URLs remain valid. `replace` and `state` solve separate problems and
neither implies the other.

## URL and version templates

Literal URLs and templates can be mixed. Available placeholders depend on the strategy, but
`{version}` is always available after version resolution.

A placeholder can replace text within its value:

```text
https://example.com/{version|.|-}/example.exe
```

This replaces every `.` in the version with `-`.

Use WinGet manifest field names in `overrides`. Komac calculates `InstallerSha256` and does not allow overriding it. For example, to correct architecture detection:

```ts
urls: [
	{ url: 'https://example.com/download/windows-32.zip', overrides: { Architecture: 'x86' } },
	{ url: 'https://example.com/download/windows-64.zip', overrides: { Architecture: 'x64' } },
],
```

Supported values are `x86`, `x64`, `arm`, `arm64`, and `neutral`. komac normally infers the
architecture from the installer and common filename markers such as `x86`, `x64`, `amd64`, and
`arm64`. Use an override only when a dry run shows that this inference is missing or incorrect,
such as when upstream uses ambiguous filenames like `windows-32` and `windows-64`.

Do not add architecture overrides preemptively, even when multiple architectures are listed. Leave
URLs unannotated when the dry run detects each installer architecture correctly.

Use `versionRemove` when upstream decorates a version with a fixed prefix or suffix:

```ts
versionRemove: '-stable',
```

Anthelion already removes a leading `v`; do not use `versionRemove` solely for that.

Set `version` only when the strategy's detected value must be overridden. For a normal versioned
release, fixing the source or regex is preferable to hard-coding a version.

The `version` field supports templates. Within this field, `{version}` is the normalized version
detected by the strategy:

```ts
version: '{version}.0',
```

For example, if the strategy detects `1.2`, the package version becomes `1.2.0`. In subsequent
templates, `{version}` remains the detected version and `{packageVersion}` is the final overridden
package version.

## Selecting installer metadata inside archives

Use `nestedInstallerMatches` only when the package version is derived from `display`, `product`,
`file`, or `fontVersion` metadata inside an archive and komac needs help choosing the executable that
supplies that version. It belongs to an individual installer source, so archives in the same shard
can use different match rules:

```ts
urls: [
	{
		url: 'https://example.com/download/latest.zip',
		nestedInstallerMatches: ['example.exe'],
	},
],
```

Plain values are case-insensitive substring matches. Values containing glob metacharacters are
treated as glob patterns. Match as narrowly as necessary to select the intended installer.

`nestedInstallerMatches` does not control which executables appear in the generated WinGet manifest;
komac discovers nested installer files separately. Do not use it with ordinary version-discovery
strategies such as `github-release` or `page-match`, or with a concrete version, merely because the
download is an archive.

## Adding release notes

Release notes are optional but preferred when upstream publishes useful per-release information.
Omit `releaseNotes` when the installers come from the same GitHub release; komac resolves those
release notes automatically from the GitHub URLs.

Add a GitHub release-notes configuration only when cleanup is required:

```ts
releaseNotes: {
	source: 'github',
	cleanup: true,
},
```

It is also needed when the release notes come from another GitHub repository. Specify that
repository and the tag template:

```ts
releaseNotes: {
	source: 'github',
	owner: 'example',
	repo: 'release-notes',
	tag: 'v{version}',
},
```

For a non-GitHub changelog or release page, choose its source format:

```ts
releaseNotes: {
	source: 'markdown',
	sourceUrl: 'https://example.com/CHANGELOG.md',
	releaseNotesUrl: 'https://example.com/releases/{version}',
	characterLimit: 5000,
},
```

Supported sources are `github`, `html`, `markdown`, `plain-text`, `json`, `yaml`, and
`browser-rendering`. If only a link is useful, provide just `releaseNotesUrl`.

For an HTML changelog with multiple releases, capture the relevant HTML in the first
capture group of `regex`. Use a regex literal for a fixed pattern. When the pattern depends
on the release, use a callback with `Anthelion.htmlRegex`. This template tag
builds a case-insensitive `RegExp` and escapes interpolated values so they match literally.

```ts
releaseNotes: ({ packageVersion }) => ({
	source: 'html',
	sourceUrl: 'https://example.com/changelog',
	regex: Anthelion.htmlRegex`<h2>${packageVersion}</h2>([\s\S]*?)(?=<h2>|$)`,
	cleanup: false,
}),
```

URL fields still accept placeholders such as `{version}` and `{captures.releaseDate}`.

AI cleanup is enabled by default for `html`, `markdown`, `plain-text`, `json`, `yaml`, and
`browser-rendering` sources. Set `cleanup` to `false` when formatting the source as plain text is
sufficient. GitHub release notes are the exception: cleanup is disabled by default because GitHub
already provides per-release content. Set `cleanup` to `true` only when those notes need further
cleanup.

`characterLimit` truncates the formatted release notes before they are sent to AI cleanup. It does
not directly truncate the cleanup result and has no effect when cleanup is disabled. Use it for
large changelogs so the cleanup request contains only the relevant leading content.

When cleanup is enabled, configure an AI SDK model and its authentication. If fetching or cleanup produces no
release notes, Anthelion omits both `ReleaseNotes` and `ReleaseNotesUrl`. A configuration containing
only `releaseNotesUrl` is not fetched or cleaned and always supplies that manifest field.

Avoid browser rendering if a direct HTML, Markdown, JSON, or YAML source exists.

## Regular expressions

Use native `RegExp` values for `regex`, `tagRegex`, and `assetRegex`. Write fixed patterns as
regex literals. For dynamic patterns, use `new RegExp()` and escape literal values with
`RegExp.escape()`. The runner respects the flags you supply.

Keep patterns narrow enough that an unrelated link or historical version cannot become the latest
version:

1. Capture only the version. Use exactly one capture group unless named captures are needed for
   templates; make all structural groups non-capturing.
2. Anchor the match to a product name, file name, directory, or HTML attribute.
3. Avoid generic `.*` and `.+`. Within an attribute, prefer a bounded class such as `[^"' >]+`.
4. Use `[._-]` when upstream may separate a product name and version with `.`, `_`, or `-`.
5. Use `i` for case-insensitive matching. Omit it when case distinguishes release channels or tags.

For example:

```ts
regex: /href=["'][^"']*example[._-]v?(\d+(?:\.\d+)+)(?:-setup)?\.exe["']/i,
```

Test the expression against both the current page and older entries on the page. A successful match
is insufficient if it can select the wrong product, architecture, channel, or prerelease.

## Adding callbacks

Replace a field with a callback when a template cannot express the calculation.
The rest of the definition can keep using built-in strategies and templates.

For example, Git for Windows tags its first build as `2.50.1.windows.1`. MinGit uses `2.50.1`
for that build and `2.50.1.2` for the second. Only the version calculation needs code.

```ts
export default defineShard({
	strategy: 'github-release',
	github: { owner: 'git-for-windows', repo: 'git' },
	version: ({ github }) => {
		const {
			groups: [base, build],
		} = Anthelion.match(github.tag, /^(\d+(?:\.\d+)+)\.windows\.(\d+)$/i);
		return build === '1' ? base : `${base}.${build}`;
	},
	urls: ['32-bit', '64-bit', 'arm64'].map(
		(arch) =>
			`https://github.com/git-for-windows/git/releases/download/{github.rawTag}/MinGit-{packageVersion}-${arch}.zip`,
	),
	releaseNotes: { source: 'github', cleanup: true },
});
```

### Computing fields

Callbacks can return a value or a promise. They receive the normalized `version` and the
strategy's results. GitHub releases provide `github` with the original tag and asset helpers.
Page matches provide `groups` and `captures`. Data feeds provide `data`. After the version
override runs, other callbacks also receive `packageVersion`.

| Field          | Callback result                                                                                   | When it runs                                                          |
| -------------- | ------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------- |
| `version`      | Version string or installer metadata selector                                                     | After discovery. For `static`, provide a literal version or selector. |
| `state`        | Non-empty string                                                                                  | Before comparing state and checking for an existing version or PR     |
| `urls`         | Non-empty array of strings or installer objects                                                   | After both checks pass                                                |
| `releaseNotes` | Source configuration or an object with optional `releaseNotes` (plain text) and `releaseNotesUrl` | After URLs resolve                                                    |
| `replace`      | Boolean                                                                                           | Alongside release notes                                               |

Use ordinary arrays when URLs only need templates. Defer additional requests and installer
analysis to a callback when the version and state checks can skip them.
`skipPrCheck: true` bypasses the version and pull request check. Use it only when that check
cannot represent an update. `ignoreOtherPrs` ignores matching PRs from other users.

### Custom discovery

When a built-in strategy cannot select the right release, provide a `strategy` function.
Return a version and, optionally, data for later callbacks and templates. TypeScript infers
the data type. Keep requests inside the function so importing a definition has no network
side effects.

```ts
export default defineShard({
	strategy: async () => {
		const releases = await Anthelion.ky('https://example.com/releases').json<
			Array<{ stable: boolean; version: string; installers: Array<string> }>
		>();
		const release = releases.find((item) => item.stable);
		if (!release) {
			throw new Error('No stable release');
		}
		return { version: release.version, data: release };
	},
	urls: ({ data }) => data.installers,
});
```

Use `Anthelion.match` to extract captures, `Anthelion.pageMatch` to match a remote page,
and `Anthelion.compareVersions` to sort versions. Type `Anthelion.` in your editor to see
the full list of helpers.

## Testing and submitting

Format and validate the repository:

```sh
bun fmt
bun lint
```

Then run the focused shard test again:

```sh
bun test:shard {PACKAGE_IDENTIFIER} --dry-run
```

Do not run `bun start` merely to validate one contribution; it runs every shard.

Before submitting:

- Keep the change limited to the shard and directly related documentation or state.
- Explain any non-obvious regex, state value, `replace`, or custom strategy.
- Confirm that upstream URLs are official and use HTTPS where available.

## Troubleshooting

### No shard was found

Check capitalization and punctuation. Pass the exact package ID or the group filename
without `.ts` to `bun test:shard`. For grouped packages, verify the ID matches the group prefix.

### The wrong version was detected

Make the regex or data path more specific. Check for prereleases, unrelated products, old releases,
and tags with fixed prefixes or suffixes. Use `tagRegex` or `versionRemove` only for stable,
well-defined upstream conventions.

### A URL placeholder cannot be resolved

Check that the placeholder is available for the chosen strategy. Data-backed URL paths apply
to `json`, `yaml`, and `xml`; named captures apply only to `page-match` and `redirect-match`; GitHub
metadata applies only to `github-release`.

### komac derived the version from the wrong executable

For a `static` shard using an installer metadata source, add `nestedInstallerMatches` to that
installer object to select the intended executable inside the archive.

### An unversioned installer is analyzed repeatedly

If a response header or other lightweight source provides the version, use a custom strategy to read
it. Otherwise, add state based on an `etag`, content hash, `last-modified`, release tag, or another
token that changes with the installer. Set `replace` separately only when the previous latest
manifest version must be removed.

### A built-in strategy cannot express the update

First check whether another strategy or a named capture can remove the need for code. If the
workflow genuinely needs multiple requests, custom parsing, or conditional URL construction, add a
callback for the field that needs it or write a custom strategy.

## AI policy

AI tools, including LLMs, may be used for coding. Contributors remain
responsible for any code they publish, and maintainers remain responsible for
any code they merge and release. All contributions are held to a high standard.

**AI should not be used to generate comments or PR descriptions when communicating with
maintainers**. Comments must be written by humans. Comments believed to be AI generated
may be hidden.

When opening an issue, describe the problem in your own words.

When opening a pull request, be prepared to explain the proposed changes in your
own words. This includes the pull request body and responses to questions. **Do
not copy responses from AI when replying to questions from maintainers.**

A human who understands any AI-produced work must remain in the loop.
**Autonomous agents may not be used to contribute to this project**. Pull
requests believed to have been created autonomously will be closed.

If you wish to include context from an interaction with AI in your comments, it
must be in a quote block (e.g., using `>`) and disclosed as such. It must be
accompanied by human commentary explaining the relevance and implications of the
context. Do not share long snippets.

AI may help non-native English speakers communicate. If using AI to edit
comments for this purpose, ensure the result reflects your own voice and ideas.
For translation, consider writing in your native language and including the AI
translation in a quote block.

This policy was adapted from [Astral's AI policy](https://github.com/astral-sh/.github/blob/HEAD/AI_POLICY.md).
