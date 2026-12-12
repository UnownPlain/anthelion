import { parseYaml, releaseNotesToPlainText } from '@unownplain/anthelion-komac';
import type { ReleaseNotesInput } from '@unownplain/anthelion-komac';
import { generateText, Output } from 'ai';
import type { ModelMessage, ToolSet } from 'ai';
import { limitAsync } from 'es-toolkit/promise/limitAsync';
import ky from 'ky';
import { z } from 'zod';

import { config, getKomac } from '@/config';
import type { TemplateValues } from '@/helpers';
import { dedent, getPath, isHttpUrl, parseString, resolveValuePlaceholders } from '@/helpers.ts';
import {
	browserRenderingOptionsSchema,
	browserRenderingResponseSchema,
} from '@/schema/browser-rendering';
import type { BrowserRenderingOptions } from '@/schema/browser-rendering';
import { releaseNotesSchema, ReleaseNotesSource } from '@/schema/release-notes';
import type { NestedReleaseNotesSource, ReleaseNotesConfig } from '@/schema/release-notes';

const CLEANUP_SYSTEM_PROMPT = dedent`
	Your goal is to format release notes from HTML, markdown, XML, or unclean text into plain text suitable for viewing in terminals.

	The input is for {packageIdentifier} version {version}. If no release version is stated, assume the changes are for {version}.
	If releases are labeled by version, keep only the section for exactly {version}. A partial match or a mention in another release's notes is insufficient.

	Put only the cleaned release notes in the releaseNotes field, as plain text without Markdown fences. Set releaseNotes to null if no relevant changes remain, including when the input only lists downloads or checksums.

	Preserve the wording, bullet markers, and nested indentation of retained notes. Put each bullet on its own line, with blank lines between sections only.

	Keep prose that describes release highlights, explains why changes were made, or gives context for their impact. Preserve benchmark and performance comparisons, including the test setup, table headings, rows, values, units, and conclusions stated in the source. Keep existing plain-text tables intact, and render Markdown or HTML tables as readable plain-text tables.

	Remove incidental content outside the release notes and boilerplate that adds no information about this release. Examples include:
	- Headers such as "Release Notes", "<app_name> Release Notes", "<app_name> Release", "<version>", "<app_name> version", etc.
	- Any checksum (SHA256, etc.) sections/tables
	- Download links, file inventories, and instructions
	- Released on dates
	- Time to read (X min read)
	- Site navigation, related posts, ads, and generic product promotion
	- Requests to donate, subscribe, or follow on social media
`;

const MAX_RELEASE_NOTES_LENGTH = 10_000;
const cleanupOutput = Output.object({ schema: z.object({ releaseNotes: z.string().nullable() }) });

type SourceConfig = Extract<NonNullable<ReleaseNotesConfig>, { source: ReleaseNotesSource }>;
type DataSourceConfig = Extract<SourceConfig, { source: 'json' | 'yaml' }>;

type Cleanup = typeof generateText<ToolSet, Record<string, never>, typeof cleanupOutput>;
let cleanup: Cleanup | undefined;

export async function cleanupReleaseNotes(
	releaseNotes: string,
	version: string,
	packageIdentifier: string,
	characterLimit?: number,
	githubReleaseUrl?: string,
) {
	const cleanupConfig = config.releaseNotes;
	if (!cleanupConfig?.model) {
		return;
	}
	cleanup ??= limitAsync<Cleanup>(generateText, cleanupConfig.concurrency);
	const model =
		typeof cleanupConfig.model === 'function' ? await cleanupConfig.model() : cleanupConfig.model;

	const prompt = CLEANUP_SYSTEM_PROMPT.replaceAll('{version}', version).replaceAll(
		'{packageIdentifier}',
		packageIdentifier,
	);
	const system = githubReleaseUrl
		? `${prompt}\nThe input is the body of the exact GitHub release at ${githubReleaseUrl}. Keep its changes even if the body omits the version.`
		: prompt;
	const options = { model, system, output: cleanupOutput };
	const messages: Array<ModelMessage> = [
		{ role: 'user', content: limitLength(releaseNotes, characterLimit) },
	];
	let result = await cleanup({ ...options, messages: [...messages] });
	let text = result.output.releaseNotes?.trim() ?? '';

	if (text.length > MAX_RELEASE_NOTES_LENGTH && /\bfull\s+change\s*log\b/i.test(text)) {
		messages.push(...result.responseMessages, {
			role: 'user',
			content:
				'Remove the full changelog section, including its heading and contents. Preserve the rest of the release notes verbatim.',
		});
		result = await cleanup({ ...options, messages: [...messages] });
		text = result.output.releaseNotes?.trim() ?? '';
	}

	if (text.length > MAX_RELEASE_NOTES_LENGTH) {
		messages.push(...result.responseMessages, {
			role: 'user',
			content: `Summarize these release notes to under ${MAX_RELEASE_NOTES_LENGTH} characters. Prioritize the main changes, fixes, and breaking changes. Put the plain-text summary in releaseNotes.`,
		});
		result = await cleanup({ ...options, messages: [...messages] });
		text = result.output.releaseNotes?.trim() ?? '';
	}

	return limitLength(text, MAX_RELEASE_NOTES_LENGTH) || undefined;
}

function limitLength(releaseNotes: string, characterLimit?: number) {
	return characterLimit && releaseNotes.length > characterLimit
		? releaseNotes.slice(0, characterLimit).trim()
		: releaseNotes;
}

async function formatReleaseNotes(content: string, source: NestedReleaseNotesSource) {
	switch (source) {
		case ReleaseNotesSource.Markdown:
			return (await releaseNotesToPlainText(content, 'markdown')) ?? content;
		case ReleaseNotesSource.Html:
			return (await releaseNotesToPlainText(content, 'html')) ?? content;
		case ReleaseNotesSource.PlainText:
			return content;
	}
}

async function fetchBrowserRenderedMarkdown(options: BrowserRenderingOptions) {
	const parsedOptions = browserRenderingOptionsSchema.parse(options);
	const credentials = config.browserRendering;

	if (!credentials?.apiToken) {
		return;
	}

	const endpoint = `https://api.cloudflare.com/client/v4/accounts/${credentials.accountId}/browser-rendering/markdown`;
	const requestBody = {
		url: parsedOptions.url,
		...(parsedOptions.waitUntil && {
			gotoOptions: { waitUntil: parsedOptions.waitUntil },
		}),
		...(parsedOptions.waitForSelector && {
			waitForSelector: parsedOptions.waitForSelector,
		}),
	};

	const response = await ky.post(endpoint, {
		headers: {
			authorization: `Bearer ${credentials.apiToken}`,
		},
		json: requestBody,
		throwHttpErrors: false,
	});

	const data = browserRenderingResponseSchema.safeParse(await response.json()).data;
	if (!response.ok || !data?.success || typeof data.result !== 'string') {
		const errorMessage =
			data?.errors?.[0]?.message ?? 'Unknown error from Cloudflare Browser Rendering';
		throw new Error(`Cloudflare Browser Rendering failed: ${errorMessage}`);
	}

	return data.result;
}

async function resolveNestedReleaseNotes(
	sourceUrl: string,
	config: Pick<DataSourceConfig, 'path' | 'nestedSource' | 'source'>,
) {
	const response =
		config.source === ReleaseNotesSource.Json
			? await ky(sourceUrl).json()
			: parseYaml(await ky(sourceUrl).text());
	let rawReleaseNotes = getPath(response, config.path);
	let url: string | undefined;

	if (isHttpUrl(rawReleaseNotes)) {
		url = rawReleaseNotes;
		rawReleaseNotes = parseString(await ky(url).text());
	}

	return {
		text: await formatReleaseNotes(rawReleaseNotes, config.nestedSource),
		url,
	};
}

function resolveSourceUrls(
	config: { sourceUrl: string; releaseNotesUrl?: string },
	values: TemplateValues,
) {
	const sourceUrl = resolveValuePlaceholders(config.sourceUrl, values);
	const url = config.releaseNotesUrl
		? resolveValuePlaceholders(config.releaseNotesUrl, values)
		: sourceUrl;

	return { sourceUrl, url };
}

async function resolveFromSource(
	config: SourceConfig,
	values: TemplateValues,
	githubTag?: string,
	github?: { owner: string; repo: string },
): Promise<ReleaseNotesInput> {
	switch (config.source) {
		case ReleaseNotesSource.Html:
		case ReleaseNotesSource.Markdown:
		case ReleaseNotesSource.PlainText: {
			const { sourceUrl, url } = resolveSourceUrls(config, values);
			const response = await ky(sourceUrl).text();
			const regex = 'regex' in config && config.regex;
			if (regex) {
				regex.lastIndex = 0;
			}
			const content = regex ? regex.exec(response)?.[1] : response;
			const text = content ? await formatReleaseNotes(content, config.source) : undefined;

			return { text, url };
		}
		case ReleaseNotesSource.Github: {
			const owner = config.owner || github?.owner;
			const repo = config.repo || github?.repo;
			const tag = config.tag ? resolveValuePlaceholders(config.tag, values) : githubTag;

			if (!owner || !repo) {
				throw new Error(
					'releaseNotes.github owner and repo are required unless strategy is github-release',
				);
			}
			if (!tag) {
				throw new Error(
					'releaseNotes.tag is required unless strategy is github-release and a GitHub release tag was resolved',
				);
			}

			const komac = await getKomac();
			return {
				text: (await komac.getGithubReleaseNotes({ owner, repository: repo, tag })) ?? undefined,
				url: `https://github.com/${owner}/${repo}/releases/tag/${tag}`,
			};
		}
		case ReleaseNotesSource.Json:
		case ReleaseNotesSource.Yaml: {
			const { sourceUrl, url } = resolveSourceUrls(config, values);
			const nested = await resolveNestedReleaseNotes(sourceUrl, config);

			return {
				text: nested.text,
				url: nested.url ?? url,
			};
		}
		case ReleaseNotesSource.BrowserRendering: {
			const { sourceUrl, url } = resolveSourceUrls(config, values);
			const renderedMarkdown = await fetchBrowserRenderedMarkdown({
				url: sourceUrl,
				waitUntil: config.waitUntil,
				waitForSelector: config.waitForSelector,
			});

			return {
				text:
					renderedMarkdown === undefined
						? undefined
						: await formatReleaseNotes(renderedMarkdown, ReleaseNotesSource.Markdown),
				url,
			};
		}
	}
}

export async function resolveReleaseNotes(
	releaseNotes: unknown,
	packageIdentifier: string,
	version: string,
	installerUrls: Array<string>,
	githubTag?: string,
	github?: {
		owner: string;
		repo: string;
	},
	templateValues: TemplateValues = { version },
): Promise<ReleaseNotesInput | undefined> {
	const releaseNotesConfig = releaseNotesSchema.parse(releaseNotes);

	if (!releaseNotesConfig) {
		return;
	}

	const values = templateValues;

	if (!('source' in releaseNotesConfig)) {
		return {
			url: resolveValuePlaceholders(releaseNotesConfig.releaseNotesUrl, values),
		};
	}

	// Check installers before spending tokens on release-note cleanup.
	const urlsToValidate = new Set(installerUrls);
	if (urlsToValidate.size === 0) {
		throw new Error('No installer URLs were resolved');
	}

	await Promise.all(
		urlsToValidate.values().map(async (url) => {
			const response = await ky.head(url, { throwHttpErrors: false });
			if (!response.ok) {
				throw new Error(`Installer URL returned HTTP ${response.status}: ${url}`);
			}
		}),
	);

	const notes = await resolveFromSource(releaseNotesConfig, values, githubTag, github);
	let text = notes.text || undefined;

	if (text && (releaseNotesConfig.cleanup ?? true)) {
		text = await cleanupReleaseNotes(
			text,
			version,
			packageIdentifier,
			'characterLimit' in releaseNotesConfig ? releaseNotesConfig.characterLimit : undefined,
			releaseNotesConfig.source === ReleaseNotesSource.Github ? notes.url : undefined,
		);
	}

	// Both fields must be unset to suppress komac's automatic GitHub release notes.
	return { text, url: text ? notes.url : undefined };
}
