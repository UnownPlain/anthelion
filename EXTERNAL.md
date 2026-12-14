# Using Anthelion from another repository

Anthelion can be installed as a pinned Git dependency. Keep the consuming repository's shards in
`shards/{PACKAGE_IDENTIFIER}.ts` relative to the current working directory.

```json
{
	"private": true,
	"type": "module",
	"scripts": {
		"update": "anthelion",
		"test:shard": "anthelion-test"
	},
	"dependencies": {
		"anthelion": "github:UnownPlain/anthelion-external#{COMMIT}"
	}
}
```

Install dependencies and test one or more shards:

```sh
bun install
bun test:shard {PACKAGE_IDENTIFIER} # Simulates a real run
bun test:shard {PACKAGE_IDENTIFIER_ONE} {PACKAGE_IDENTIFIER_TWO} --dry-run # Generates manifests without opening PRs
```

## Runtime configuration

Anthelion loads `anthelion.config.ts` from the current working directory. Runtime settings are:

| Setting                   | Purpose                                                  | Default                                                                                            |
| ------------------------- | -------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| `shardsDirectory`         | Directory containing TypeScript shards                   | `shards`; config only                                                                              |
| `concurrency`             | Maximum concurrent shard runs                            | `256`; config only                                                                                 |
| `dryRunConcurrency`       | Shard concurrency cap for full dry runs                  | `16`; config only                                                                                  |
| `downloadConcurrency`     | Maximum concurrent installer downloads/analysis in komac | Available CPUs; config only                                                                        |
| `dryRun`                  | Generate manifests without submissions or state changes  | `DRY_RUN=true` or `DRY_RUN=1`, otherwise `false`                                                   |
| `stepSummary`             | Optional GitHub Actions Markdown summary path            | `GITHUB_STEP_SUMMARY`                                                                              |
| `github.token`            | Token passed to Octokit and komac                        | `GITHUB_TOKEN`                                                                                     |
| `github.forkRepository`   | Submission fork in `owner/repo` format                   | `KOMAC_FORK_REPOSITORY`, otherwise the authenticated user's fork with the target repo name         |
| `github.repository`       | `{ owner, repo, branch }` for version-state commits      | `GITHUB_REPOSITORY` and `GITHUB_REF_NAME` (branch defaults to `main`)                              |
| `github.targetRepository` | `{ owner, repo, branch }` for package manifests          | `KOMAC_REPOSITORY` (`owner/repo`), `KOMAC_GITHUB_REF`, otherwise `microsoft/winget-pkgs`, `master` |
| `browserRendering`        | `{ accountId, apiToken }` for Cloudflare rendering       | `CLOUDFLARE_ACCOUNT_ID` and `CLOUDFLARE_API_TOKEN`; disabled without an account ID                 |
| `releaseNotes`            | AI SDK model and cleanup concurrency                     | Disabled; concurrency defaults to 1 and is config only                                             |

Example settings for a consuming repository:

```ts
import type { AnthelionConfig } from 'anthelion/config';

export default {
	shardsDirectory: 'shards',
	concurrency: 32,
	dryRunConcurrency: 16,
	github: {
		forkRepository: 'example/my-winget-fork',
		repository: { owner: 'example', repo: 'my-shards', branch: 'main' },
		targetRepository: { owner: 'microsoft', repo: 'winget-pkgs', branch: 'master' },
	},
} satisfies AnthelionConfig;
```

Explicit config values override the environment defaults, including `dryRun: false` and an empty
`stepSummary`. Settings omitted from a `github` object still receive their environment defaults.
The Cloudflare token defaults to `CLOUDFLARE_API_TOKEN` even when its account ID is configured
explicitly. `ANTHELION_SHARDS_DIR` and concurrency environment variables are ignored.
The `--dry-run` CLI flag overrides `dryRun` in the loaded config. Testing `all` in dry-run mode
caps shard concurrency at `dryRunConcurrency` (default 16), preserving lower `concurrency` values.
Anthelion passes the resolved token, target repository, ref, fork repository, and download
concurrency to the komac constructor without modifying the process environment.

## Provider configuration

Anthelion loads `anthelion.config.ts` from the current working directory. Use your provider's
package and authentication to supply an AI SDK language model that supports JSON Schema output.
For example, a consuming repository can install `@ai-sdk/groq` and configure:

```ts
import { groq } from '@ai-sdk/groq';
import type { AnthelionConfig } from 'anthelion/config';

export default {
	releaseNotes: {
		model: groq('openai/gpt-oss-120b'),
		concurrency: 4,
	},
} satisfies AnthelionConfig;
```

`releaseNotes.concurrency` must be a positive integer and defaults to 1. Provider configuration
is loaded once per process. Without a config file or `releaseNotes.model`, cleanup is skipped
and cleaned release notes are omitted. Anthelion does not select a provider from API-key
environment variables; provider-specific settings belong in the consuming repository's config.

For stateful providers, `releaseNotes.model` can be a sync or async function returning a new model for each
cleanup. Follow-up requests reuse that model and append messages to the same conversation history,
so concurrent packages keep separate conversations.

## Writing shards

Repository tools can import `loadGroup(path)` and `packageJobs(directory, ids?)` from
`anthelion/packages` to load a validated group or discover packages with the CLI's selection rules.

Use `Anthelion.isStateMatching({ packageIdentifier, state })` before expensive discovery work.
It respects dry runs and accepts `ignoreQuotes: true` for ETags. The GitHub helpers include
`Anthelion.getLatestFileCommit` and `Anthelion.getLatestReleaseFromRedirect`.

The CLI provides `defineShard` and the `Anthelion` helpers before loading any shard.
Bun loads the files directly. Type-check definitions before running the CLI.
For editor completion and type checking, add `anthelion/globals` to the existing
`compilerOptions.types` list in your `tsconfig.json`. For example,

```json
{
	"compilerOptions": {
		"module": "preserve",
		"types": ["node", "anthelion/globals"]
	}
}
```

Standalone scripts and tests that load shard files directly can initialize the same
globals once with `import 'anthelion/globals';` before importing any shards.

A single package exports a `defineShard` object. To share logic across related packages,
export a map of package IDs to definitions in `shards/{PREFIX}.Group.ts`. See
[Updating multiple packages](CONTRIBUTING.md#updating-multiple-packages).

To migrate an old JSON shard, remove `$schema` and wrap its fields in `export default defineShard({...})`.
Convert `regex` and `assetRegex` strings to regex literals with the `i` flag and
`tagRegex` strings to case-sensitive literals. For dynamic HTML patterns, use
`Anthelion.htmlRegex` in a release-notes callback.
Move script discovery into `strategy` and keep computed fields as callbacks. Move both kinds
of file directly into the shards directory and use the `.ts` extension.

For example, this shard strips a conditional
build suffix while retaining the upstream tag for the installer URLs.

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

See the [Shard Guide](CONTRIBUTING.md#adding-callbacks) for callback timing, custom
strategies, release notes, and testing guidance.
