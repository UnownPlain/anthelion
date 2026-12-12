import { parseYaml } from '@unownplain/anthelion-komac';
import ky from 'ky';
import { parse as parseXml, simplifyLostLess } from 'txml/txml';
import type { TNode } from 'txml/txml';
import { z } from 'zod';

import { compareVersions, getPath, match, parseString } from '@/helpers.ts';

export type MatchStrategyOptions = {
	url: string;
	regex: RegExp;
};

const jsonVersion = z.union([z.string(), z.number()]);
type Feed = { url: string; path: string };
type JsonOptions = Feed &
	({ method?: 'get'; body?: never } | { method: 'post'; body?: z.JSONType });
export async function json(options: JsonOptions) {
	const data = await ky(options.url, {
		method: options.method ?? 'get',
		json: options.body,
	}).json();
	const version = getPath(data, options.path, jsonVersion);
	return { version: parseString(String(version)), data };
}

export async function yaml(options: Feed) {
	const data = parseYaml(await ky(options.url).text(), 'failsafe');
	return { data, version: getPath(data, options.path) };
}

export async function xml(options: Feed) {
	const response = await ky(options.url).text();
	const nodes = parseXml(response, {
		decodeEntities: true,
		skipXmlDeclaration: true,
		selfClosingTags: [],
	});
	const roots = nodes.filter((node): node is TNode => typeof node === 'object');
	if (roots.length !== 1) {
		throw new Error(`Expected exactly one XML root element in ${options.url}`);
	}
	const data = simplifyLostLess(roots);
	const version = getPath(data, options.path);
	if (!version) {
		throw new Error(`No XML version found at ${options.path}`);
	}
	return { version, data };
}

const appInstallerPackageSchema = z.object({
	Version: z.string().regex(/^\d+\.\d+\.\d+\.\d+$/),
	Uri: z.url(),
});

export async function appinstaller(options: { url: string | Array<string> }) {
	const feedUrls = typeof options.url === 'string' ? [options.url] : options.url;
	const packages = await Promise.all(
		feedUrls.map(async (url) => {
			const response = await ky(url);
			const nodes = parseXml(await response.text(), {
				decodeEntities: true,
				skipXmlDeclaration: true,
				selfClosingTags: [],
			});
			const roots = nodes.filter((node): node is TNode => typeof node === 'object');
			const root = roots[0];
			if (roots.length !== 1 || root?.tagName.split(':').at(-1) !== 'AppInstaller') {
				throw new Error(`No AppInstaller root element found in ${url}`);
			}

			const mainPackages = root.children.filter(
				(child): child is TNode =>
					typeof child === 'object' &&
					['MainPackage', 'MainBundle'].includes(child.tagName.split(':').at(-1) ?? ''),
			);
			if (mainPackages.length !== 1) {
				throw new Error(`Expected exactly one MainPackage or MainBundle in ${url}`);
			}

			return appInstallerPackageSchema.parse(mainPackages[0]?.attributes);
		}),
	);
	const firstPackage = packages[0];
	if (!firstPackage) {
		throw new Error('At least one App Installer feed URL is required');
	}
	if (packages.some((entry) => entry.Version !== firstPackage.Version)) {
		throw new Error('App Installer feeds have different package versions');
	}

	return {
		version: firstPackage.Version,
		urls: Array.from(new Set(packages.map((entry) => entry.Uri))),
	};
}

const electronBuilderUpdateSchema = z.object({
	version: z.string().min(1),
	files: z.array(z.object({ url: z.string().min(1) })).optional(),
	path: z.string().min(1).optional(),
});

export async function electronBuilder(options: { url: string }) {
	const initialResponse = await ky(options.url, {
		redirect: 'manual',
		throwHttpErrors: false,
	});
	const location = initialResponse.headers.get('location');
	const feedUrl = location ? new URL(location, options.url).href : options.url;
	const response = location ? await ky(feedUrl) : initialResponse;
	// This is set to failsafe so incorrectly quoted values aren't parsed as numbers
	const data = electronBuilderUpdateSchema.parse(parseYaml(await response.text(), 'failsafe'));
	const paths = data.files?.length
		? data.files.map((file) => file.url)
		: data.path
			? [data.path]
			: [];

	if (paths.length === 0) {
		throw new Error('No URLs found in Electron Builder update');
	}

	const urls = Array.from(new Set(paths.map((path) => new URL(path, feedUrl).href)));

	return { version: parseString(data.version), urls };
}

const tauriUpdateSchema = z.union([
	z.object({
		version: z.string().min(1),
		platforms: z.record(z.string(), z.object({ url: z.url() })),
	}),
	z.object({
		version: z.string().min(1),
		url: z.url(),
	}),
]);

export async function tauri(options: { url: string; platforms?: Array<string> }) {
	const data = tauriUpdateSchema.parse(await ky(options.url).json());
	if (!('platforms' in data)) {
		if (options.platforms) {
			throw new Error('Platform selection requires a static Tauri update feed');
		}
		return { version: data.version, urls: [data.url], data };
	}
	const platforms = options.platforms
		? options.platforms.map((platform) => {
				const update = data.platforms[platform];
				if (!update) {
					throw new Error(`Tauri update does not contain platform ${platform}`);
				}
				return update;
			})
		: Object.entries(data.platforms)
				.filter(([platform]) => platform.toLowerCase().startsWith('windows-'))
				.map(([, update]) => update);
	const urls = Array.from(new Set(platforms.map((platform) => platform.url)));

	if (urls.length === 0) {
		throw new Error('No Windows URLs found in Tauri update');
	}

	return { version: parseString(data.version), urls, data };
}

const toDesktopUpdateSchema = z.object({
	version: z.string().min(1),
	artifacts: z.record(z.string(), z.unknown()),
});

function collectUrls(value: unknown): Array<string> {
	if (!value || typeof value !== 'object') {
		return [];
	}

	if ('url' in value && typeof value.url === 'string' && URL.canParse(value.url)) {
		return [value.url];
	}
	return Object.values(value).flatMap(collectUrls);
}

export async function toDesktop(options: { appId: string }) {
	const data = toDesktopUpdateSchema.parse(
		await ky(
			`https://download.todesktop.com/${encodeURIComponent(options.appId)}/td-latest.json`,
		).json(),
	);
	const urls = Array.from(new Set(collectUrls(data.artifacts)));

	if (urls.length === 0) {
		throw new Error('No URLs found in ToDesktop update');
	}

	return { version: parseString(data.version), urls, data };
}

const msDownloadCenterDetailsSchema = z.object({
	dlcDetailsView: z.object({
		downloadFile: z.array(
			z.object({
				name: z.string(),
				url: z.url(),
				version: z.string().min(1),
			}),
		),
	}),
});

export async function msDownloadCenter(options: { id: number; regex?: RegExp }) {
	const page = await ky(`https://www.microsoft.com/download/details.aspx?id=${options.id}`).text();
	const detailsMatch = page.match(/<script>window\.__DLCDetails__=(\{.+?\})<\/script>/is);
	if (!detailsMatch?.[1]) {
		throw new Error('Failed to extract Microsoft Download Center details');
	}

	const data = msDownloadCenterDetailsSchema.parse(JSON.parse(detailsMatch[1]));
	const regex = options.regex;
	const files = regex
		? data.dlcDetailsView.downloadFile.filter((file) => file.name.search(regex) !== -1)
		: data.dlcDetailsView.downloadFile;

	if (files.length === 0) {
		throw new Error('No matching files found in Microsoft Download Center details');
	}

	const versions = new Set(files.map((file) => parseString(file.version)));
	if (versions.size !== 1) {
		throw new Error('Microsoft Download Center files have different versions');
	}

	return {
		version: parseString(files[0]?.version),
		urls: files.map((file) => file.url),
		data,
	};
}

export async function pageMatch(options: MatchStrategyOptions & { accept?: string }) {
	const headers = options.accept ? { accept: options.accept } : undefined;
	const page = await ky(options.url, { headers }).text();
	const { groups, captures } = match(page, options.regex, 'Failed to extract version from page');
	const version = captures.version ?? groups[0];

	return {
		version: parseString(version),
		groups,
		captures,
	};
}

export async function redirectMatch(
	options: Omit<MatchStrategyOptions, 'url'> & {
		url: Array<string>;
		method?: 'head' | 'get';
		maxRedirects?: number;
	},
) {
	const maxRedirects = options.maxRedirects ?? 1;
	const results = await Promise.all(
		options.url.map(async (url) => {
			let requestUrl = url;
			for (let redirectCount = 0; redirectCount < maxRedirects; redirectCount++) {
				const response = await ky(requestUrl, {
					method: options.method ?? 'get',
					redirect: 'manual',
					throwHttpErrors: false,
				});

				const location = response.headers.get('location');
				if (!location) {
					throw new Error(`No redirect location found for ${requestUrl}`);
				}

				const redirectUrl = URL.canParse(location) ? location : new URL(location, requestUrl).href;
				if (location.search(options.regex) !== -1) {
					const { groups, captures } = match(location, options.regex);
					const version = captures.version ?? groups[0];
					return { version: parseString(version), url: redirectUrl, captures };
				}
				requestUrl = redirectUrl;
			}
			throw new Error(
				`Failed to extract version from URL within ${maxRedirects} redirect(s) from ${url}`,
			);
		}),
	);
	const firstResult = results[0];
	if (!firstResult) {
		throw new Error('At least one redirect URL is required');
	}

	if (results.some((result) => result.version !== firstResult.version)) {
		throw new Error('Redirect URLs resolved to different versions');
	}

	return {
		version: firstResult.version,
		urls: results.map((result) => result.url),
		captures: firstResult.captures,
	};
}

function findLatestVersion(value: string, regex: RegExp) {
	const globalRegex = regex.global ? regex : new RegExp(regex.source, `${regex.flags}g`);
	let latest: string | undefined;
	for (const match of value.matchAll(globalRegex)) {
		const version = parseString(match[1]);
		if (latest === undefined || compareVersions(version, latest) > 0) {
			latest = version;
		}
	}
	return latest;
}

export async function sortVersions(options: MatchStrategyOptions) {
	const page = await ky(options.url).text();
	const version = findLatestVersion(page, options.regex);
	if (!version) {
		throw new Error('Failed to extract version from page');
	}
	return { version };
}

export type SourceForgeOptions =
	| { method?: 'json'; project: string; platform?: 'windows' | 'mac' | 'linux'; regex: RegExp }
	| { method: 'rss'; project: string; file?: string };

export async function sourceforge(options: SourceForgeOptions) {
	const projectUrl = `https://sourceforge.net/projects/${options.project}`;

	if (options.method !== 'rss') {
		const platform = options.platform ?? 'windows';
		const { version: downloadUrl } = await json({
			url: `${projectUrl}/best_release.json`,
			path: `platform_releases.${platform}.url`,
		});
		const { groups, captures } = match(
			downloadUrl,
			options.regex,
			`Failed to extract version from SourceForge ${options.project} ${platform} download URL`,
		);
		return { version: captures.version ?? groups[0] };
	}

	const SOURCEFORGE_VERSION_REGEX = /(\d+(?:[-.]\d+)+)/.source;
	const filePattern = options.file
		?.split('{version}')
		.map((part) => RegExp.escape(part))
		.join(SOURCEFORGE_VERSION_REGEX);
	const path = filePattern
		? `(?:[^"'/<>]+/)*${filePattern}`
		: `[^"'<>]*?[-_/]${SOURCEFORGE_VERSION_REGEX}[-_/%.]`;
	const regex = new RegExp(`url=["'][^"'<>]*/${RegExp.escape(options.project)}/files/${path}`, 'i');

	const page = await ky(`${projectUrl}/rss`).text();
	const version = findLatestVersion(page, regex);
	if (!version) {
		throw new Error('Failed to extract version from SourceForge feed');
	}
	return { version };
}
