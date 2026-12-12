# Agent Instructions

Agents must read [CONTRIBUTING.md](CONTRIBUTING.md) before adding or changing shards. It is the
source of truth for shard selection, version detection, installer URLs, regexes, testing, and
release notes.

Anthelion is a TypeScript project that uses Bun to update packages in the WinGet Community
Repository. Source code is in `src`, and package shards are in `shards/*.ts`.
Prefer a built-in strategy whenever the update can be expressed declaratively.

## Commands

- Test one shard: `bun test:shard {SHARD_NAME} --dry-run`
- Lint and type-check: `bun lint`
- Format: `bun fmt`
- Run unit tests: `bun test:unit`
- Fetch a package's latest WinGet manifest: `komac show {PACKAGE_IDENTIFIER}`
- Fetch it from WSL: `GITHUB_TOKEN=$(gh auth token) komac show {PACKAGE_IDENTIFIER}`

## Misc

Run `bun start` only when a full shard run is necessary.

Changes to GitHub Actions must pass `jactionlint` and `zizmor` as configured in
`.github/workflows/lint-actions.yml`.
