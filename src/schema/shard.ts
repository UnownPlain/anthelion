import type { InstallerOverrides } from '@unownplain/anthelion-komac';
import { z } from 'zod';

import type { getLatestRelease, getLatestReleaseFromRedirect } from '@/github';
import type {
	json,
	xml,
	yaml,
	sourceforge,
	pageMatch,
	sortVersions,
	redirectMatch,
	appinstaller,
	electronBuilder,
	toDesktop,
	tauri,
	msDownloadCenter,
} from '@/strategies';

import type { ReleaseNotesInput } from './release-notes';

// These schemas validate results from discovery and callbacks at execution time.
// Komac validates the remaining manifest fields when it parses the installer.
const overridesSchema: z.ZodType<InstallerOverrides, InstallerOverrides> = z.looseObject({
	Architecture: z.enum(['x86', 'x64', 'arm', 'arm64', 'neutral']).optional(),
	InstallerSha256: z.never().optional(),
});

export const urlsSchema = z
	.array(
		z.union([
			z.string(),
			z.object({
				url: z.string(),
				overrides: overridesSchema.optional(),
				nestedInstallerMatches: z.array(z.string().min(1)).min(1).optional(),
			}),
		]),
	)
	.min(1);

export const versionSchema = z.union([
	z.string().min(1),
	z.object({
		source: z.enum(['display', 'product', 'file', 'fontVersion']),
	}),
]);

export const discoverySchema = z.strictObject({
	version: versionSchema,
	data: z.unknown().optional(),
});
export const resolvedNotes = z.strictObject({
	releaseNotes: z.string().trim().min(1).optional(),
	releaseNotesUrl: z.url().optional(),
});

export type Version = z.infer<typeof versionSchema>;
type Discovery = z.infer<typeof discoverySchema>;
type Result<F> = F extends (...args: Array<never>) => infer R ? Awaited<R> : never;
type Contexts = {
	'github-release': {
		github: Result<typeof getLatestRelease | typeof getLatestReleaseFromRedirect>;
	};
	'github-commit': { github: { commit: string } };
	'page-match': Result<typeof pageMatch>;
	'redirect-match': Result<typeof redirectMatch>;
	tauri: Result<typeof tauri>;
	todesktop: Result<typeof toDesktop>;
	'ms-download-center': Result<typeof msDownloadCenter>;
	xml: Result<typeof xml>;
	json: { data: unknown };
	yaml: { data: unknown };
};

type Repository = { owner: string; repo: string };
type ApiRelease = Repository &
	(
		| { method: 'api-latest' }
		| {
				method: 'api-list' | 'api-sort';
				kind?: 'stable' | 'prerelease' | 'all';
				perPage?: number;
				tagRegex?: RegExp;
		  }
	);
type AutoSource =
	| { strategy: 'github-release'; github: ApiRelease & { assetRegex: RegExp }; urls?: never }
	| { strategy: 'github-release'; github: ApiRelease & { assetRegex?: never } }
	| { strategy: 'redirect-match'; redirectMatch: Parameters<typeof redirectMatch>[0] }
	| { strategy: 'appinstaller'; appinstaller: Parameters<typeof appinstaller>[0] }
	| { strategy: 'electron-builder'; electronBuilder: Parameters<typeof electronBuilder>[0] }
	| { strategy: 'todesktop'; todesktop: Parameters<typeof toDesktop>[0] }
	| { strategy: 'tauri'; tauri: Parameters<typeof tauri>[0] }
	| { strategy: 'ms-download-center'; msDownloadCenter: Parameters<typeof msDownloadCenter>[0] };

type Source =
	| AutoSource
	| {
			strategy: 'github-release';
			github: Repository & { method?: 'redirect'; tagRegex?: RegExp; assetRegex?: never };
	  }
	| { strategy: 'github-commit'; github: Repository & { branch?: string; path: string } }
	| { strategy: 'static'; version: Version }
	| { strategy: 'json'; json: Parameters<typeof json>[0] }
	| { strategy: 'xml'; xml: Parameters<typeof xml>[0] }
	| { strategy: 'yaml'; yaml: Parameters<typeof yaml>[0] }
	| { strategy: 'sourceforge'; sourceforge: Parameters<typeof sourceforge>[0] }
	| { strategy: 'page-match'; pageMatch: Parameters<typeof pageMatch>[0] }
	| { strategy: 'sort-versions'; sortVersions: Parameters<typeof sortVersions>[0] };

type State =
	| { source: 'value'; value: string }
	| { source: 'response-header'; url: string; header: string; method?: 'head' | 'get' };
type Notes = NonNullable<ReleaseNotesInput>;
type ExplicitNotes =
	| Exclude<Notes, { source: 'github' }>
	| (Extract<Notes, { source: 'github' }> & Repository & { tag: string });
type MaybePromise<T> = T | Promise<T>;
type Callback<C, T> = (context: C) => MaybePromise<T>;
type Detected = { version: string };
type Urls<C> =
	| z.input<typeof urlsSchema>
	| Callback<C & { packageVersion: string }, z.input<typeof urlsSchema>>;
type Fields<C, N, Later = C & { packageVersion: string }> = {
	version?: Version | Callback<C, Version>;
	versionRemove?: string;
	state?: State | Callback<Later, string>;
	replace?:
		| boolean
		| 'same-version'
		| Callback<Later, boolean | { replaceLatest: boolean; versionPrefix: string }>;
	skipPrCheck?: boolean;
	ignoreOtherPrs?: boolean;
	releaseNotes?: N | Callback<Later, N | z.input<typeof resolvedNotes>>;
};
type Builtin<S = Source> = S extends Source
	? Definition<
			S,
			Detected & (S['strategy'] extends keyof Contexts ? Contexts[S['strategy']] : unknown)
		>
	: never;
type Definition<S extends Source, C> = S &
	Fields<C, S['strategy'] extends 'github-release' ? Notes : ExplicitNotes> &
	(S extends AutoSource ? { urls?: Urls<C> } : { urls: Urls<C> });
type Custom<R extends Discovery, C = Detected & Pick<R, Extract<keyof R, 'data'>>> = Fields<
	C,
	ExplicitNotes
> & { strategy: () => MaybePromise<R>; urls: Urls<C> };

// The runner supplies strategy-specific fields after discovery.
export type Shard = (Source | { strategy: () => MaybePromise<Discovery> }) &
	Fields<Detected, Notes> & { urls?: Urls<Detected> };

export function defineShard<R extends Discovery>(definition: Custom<R>): Custom<R>;
export function defineShard(definition: Builtin): Builtin;
export function defineShard(definition: unknown) {
	return definition;
}
