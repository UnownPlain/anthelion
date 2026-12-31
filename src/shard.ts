import ky from 'ky';
import { z } from 'zod';

import { getLatestFileCommit, getLatestRelease, getLatestReleaseFromRedirect } from '@/github';
import { getPath, normalizeVersion, resolveValuePlaceholders } from '@/helpers';
import { discoverySchema, urlsSchema, versionSchema, resolvedNotes } from '@/schema/shard';
import type { Shard, Version } from '@/schema/shard';

type Discovery = {
	version: Version;
	urls?: Array<string>;
	data?: unknown;
	github?:
		| { commit: string }
		| Awaited<ReturnType<typeof getLatestRelease | typeof getLatestReleaseFromRedirect>>;
};

async function discover(shard: Exclude<Shard, { strategy: 'static' }>): Promise<Discovery> {
	if (typeof shard.strategy === 'function') {
		return discoverySchema.parse(await shard.strategy());
	}

	if (shard.strategy === 'github-release') {
		const options = shard.github;
		const github =
			options.method === undefined || options.method === 'redirect'
				? await getLatestReleaseFromRedirect(options)
				: await getLatestRelease({
						...options,
						useLatestEndpoint: options.method === 'api-latest',
						sortByVersion: options.method === 'api-sort',
					});
		return { version: github.version, github };
	}
	if (shard.strategy === 'github-commit') {
		const commit = await getLatestFileCommit(shard.github);
		return { version: commit, github: { commit } };
	}
	const strategies = await import('@/strategies');
	switch (shard.strategy) {
		case 'appinstaller':
			return strategies.appinstaller(shard.appinstaller);
		case 'electron-builder':
			return strategies.electronBuilder(shard.electronBuilder);
		case 'tauri':
			return strategies.tauri(shard.tauri);
		case 'todesktop':
			return strategies.toDesktop(shard.todesktop);
		case 'ms-download-center':
			return strategies.msDownloadCenter(shard.msDownloadCenter);
		case 'page-match':
			return strategies.pageMatch(shard.pageMatch);
		case 'sort-versions':
			return strategies.sortVersions(shard.sortVersions);
		case 'redirect-match':
			return strategies.redirectMatch(shard.redirectMatch);
		case 'sourceforge':
			return strategies.sourceforge(shard.sourceforge);
		case 'json':
			return strategies.json(shard.json);
		case 'xml':
			return strategies.xml(shard.xml);
		case 'yaml':
			return strategies.yaml(shard.yaml);
	}
}

const stateToken = z.string().min(1);
const replaceSchema = z.union([
	z.boolean(),
	z.object({ replaceLatest: z.boolean(), versionPrefix: z.string().min(1) }),
]);

async function resolveState(
	state: NonNullable<Shard['state']>,
	values: { version: string; packageVersion: string },
) {
	if (typeof state === 'function') {
		return { value: stateToken.parse(await state(values)) };
	}
	if (state.source === 'value') {
		return { value: stateToken.parse(resolveValuePlaceholders(state.value, values)) };
	}
	const response = await ky(resolveValuePlaceholders(state.url, values), {
		method: state.method ?? 'head',
	});
	const value = response.headers.get(state.header);
	if (!value) {
		throw new Error(`No ${state.header} header found`);
	}
	return { value, ignoreQuotes: state.header.toLowerCase() === 'etag' };
}

export async function resolveShard(shard: Shard) {
	const result: Discovery =
		shard.strategy === 'static' ? { version: shard.version } : await discover(shard);
	const normalize = (value: string) => normalizeVersion(value, shard.versionRemove);
	const version =
		typeof result.version === 'string' ? normalize(result.version) : result.version.source;
	const detected = { ...result, version };
	let selection = typeof result.version === 'string' ? version : result.version;
	if (typeof shard.version === 'function') {
		selection = versionSchema.parse(await shard.version(detected));
	} else if (typeof shard.version === 'string') {
		selection = normalize(resolveValuePlaceholders(shard.version, detected));
	} else if (shard.version) {
		selection = shard.version;
	}
	const packageVersion = typeof selection === 'string' ? selection : version;
	if (!packageVersion) {
		throw new Error('Empty package version');
	}
	const values = { ...detected, packageVersion };
	const github = result.github && 'rawTag' in result.github ? result.github : undefined;
	return {
		version: typeof selection === 'string' ? selection : selection.source,
		packageVersion,
		versionToCheck:
			!shard.skipPrCheck && shard.replace !== 'same-version' && typeof selection === 'string'
				? selection
				: undefined,
		state: shard.state ? await resolveState(shard.state, values) : undefined,
		async installers() {
			const sources =
				typeof shard.urls === 'function'
					? urlsSchema.parse(await shard.urls(values))
					: (shard.urls ?? result.urls ?? github?.urls());
			if (!sources?.length) {
				throw new Error('No installer URLs found');
			}
			function resolveUrl(url: string) {
				if (result.data !== undefined && !url.includes('{') && !URL.canParse(url)) {
					url = getPath(result.data, url);
				}
				return resolveValuePlaceholders(url, values);
			}
			return sources.map((source) =>
				typeof source === 'string'
					? resolveUrl(source)
					: { ...source, url: resolveUrl(source.url) },
			);
		},
		async releaseNotes(id: string, urls: Array<string>) {
			if (!shard.releaseNotes) {
				return;
			}
			const notes =
				typeof shard.releaseNotes === 'function'
					? await shard.releaseNotes(values)
					: shard.releaseNotes;
			if (
				typeof shard.releaseNotes === 'function' &&
				!(notes && typeof notes === 'object' && 'source' in notes)
			) {
				const parsed = resolvedNotes.parse(notes);
				return { text: parsed.releaseNotes, url: parsed.releaseNotesUrl };
			}
			const { resolveReleaseNotes } = await import('@/release-notes');
			return resolveReleaseNotes(
				notes,
				id,
				packageVersion,
				urls,
				github?.rawTag,
				shard.strategy === 'github-release' ? shard.github : undefined,
				values,
			);
		},
		async replace() {
			if (typeof shard.replace !== 'function') {
				return shard.replace;
			}
			return replaceSchema.parse(await shard.replace(values));
		},
	};
}
