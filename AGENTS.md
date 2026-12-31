# Agent Instructions

Anthelion is a TypeScript project that uses Bun to update packages in the WinGet Community
Repository. Source code is in `src`, and package shards are in `shards/*.ts`.

## Commands

- Test one shard: `bun test:shard {SHARD_NAME} --dry-run`
- Lint and type-check: `bun lint`
- Format: `bun fmt`
- Run unit tests: `bun test:unit`
- Fetch a package's latest WinGet manifest: `komac show {PACKAGE_IDENTIFIER}`
- Fetch it from WSL: `GITHUB_TOKEN=$(gh auth token) komac show {PACKAGE_IDENTIFIER}`

## Commit conventions

Use `<scope>: <action>` with a short, imperative action and no trailing period.

- For a single shard, use the exact WinGet package ID. Use `init` for a new shard
  (`Railway.CLI: init`), `remove` for a deletion, and describe other changes
  (`OleguerLlopart.OpenComic: add arm64` or `Bitwarden.CLI: update URLs`).
- For a whole shard group, use `<Prefix>.*` (`Bitwarden.Bitwarden.*: group + add OSS edition`).
  Use the individual ID when only one member changes.
- For other changes, use `core` for Anthelion code, `test` for tests, `ci` for workflows,
  and `repo` for repository configuration and agent instructions.

## Misc

Run `bun start` only when a full shard run is necessary.

Changes to GitHub Actions must pass `arbitre` and `zizmor` as configured in
`.github/workflows/lint-actions.yml`.
