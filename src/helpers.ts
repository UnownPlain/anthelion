import fs from '@rcompat/fs';
import type { PullRequest, UpdatePackageResult } from '@unownplain/anthelion-komac';
import { bgRed, blue, green, magenta, redBright, yellow } from 'ansis';
import get from 'es-toolkit/compat/get';
import { limitAsync } from 'es-toolkit/promise/limitAsync';
import ky from 'ky';
import { z } from 'zod';

import { config, getGithubClient, getKomac } from '@/config';
import { getRepositoryHeadSha } from '@/github.ts';

export class Logger {
	private logs: Array<string> = [];

	log(line: string) {
		this.logs.push(line);
	}

	blankLine() {
		if (this.logs.at(-1) !== '') {
			this.logs.push('');
		}
	}

	logUpdateResult(result: UpdatePackageResult) {
		for (const file of result.manifests) {
			this.logs.push(file.yaml);
		}
		this.logs.push(`Pull request URL: ${result.pullRequest?.url ?? 'Dry Run'}`);
	}

	stateMatches() {
		this.logs.push(green`Stored state matches latest state.`);
	}

	flush() {
		console.log(this.logs.join('\n'));
		this.logs = [];
	}

	run(shard: string) {
		this.log(`${blue('==>')} Running ${shard}`);
	}

	duration(shard: string, milliseconds: number) {
		this.log(`${magenta('==>')} Completed ${shard} in ${formatDuration(milliseconds)}`);
	}

	present(version: string) {
		this.log(green`Package is up-to-date! (${version})`);
	}

	prExists(pr: PullRequest) {
		if (pr.authoredByCurrentUser) {
			this.log(green`PR with state ${pr.state} was created at ${pr.createdAt}.`);
		} else {
			this.log(
				yellow`PR created by ${pr.author} with state ${pr.state} created at ${pr.createdAt}.`,
			);
		}
		this.log(pr.url);
	}

	error(shard: string, error: unknown) {
		this.log(bgRed`❌ Error running ${shard}`);
		this.log(redBright(formatError(error)));
	}

	details(version: string, urls: Array<string>) {
		this.log(`Version: ${version}`);
		this.log(`URLs: ${urls.join(' ')}\n`);
	}
}

function formatDuration(milliseconds: number) {
	if (milliseconds < 1000) {
		return `${milliseconds.toFixed(0)}ms`;
	}

	const seconds = milliseconds / 1000;
	if (seconds < 60) {
		return `${seconds.toFixed(2)}s`;
	}

	const minutes = Math.floor(seconds / 60);
	const remainingSeconds = seconds % 60;
	return `${minutes}m ${remainingSeconds.toFixed(2)}s`;
}

function formatError(error: unknown) {
	if (error instanceof Error) {
		return error.stack ?? error.message;
	}

	return String(error);
}

export function compareVersions(a: string, b: string) {
	const partsA = a.split('.').map(Number);
	const partsB = b.split('.').map(Number);
	const maxLength = Math.max(partsA.length, partsB.length);

	for (let i = 0; i < maxLength; i++) {
		const numA = partsA[i] ?? 0;
		const numB = partsB[i] ?? 0;
		if (numA !== numB) {
			return numA - numB;
		}
	}

	return 0;
}

const trimmedString = z.string().trim();
export function parseString(value: unknown) {
	return trimmedString.parse(value);
}

export function getShardTarget(shardName: string) {
	const font = shardName.endsWith('.Font');

	return {
		packageIdentifier: font ? shardName.slice(0, -'.Font'.length) : shardName,
		font,
	};
}

export function getPath(value: unknown, path: string): string;
export function getPath<T>(value: unknown, path: string, schema: z.ZodType<T>): T;
export function getPath(value: unknown, path: string, schema: z.ZodType = trimmedString) {
	return schema.parse(get(value, path.split('.')));
}

const scalar = z.union([z.string(), z.number()]).optional();
export type TemplateValues = { version: string; packageVersion?: string };

export function isHttpUrl(value: string) {
	return URL.canParse(value);
}

export function resolveValuePlaceholders(template: string, values: TemplateValues) {
	if (!template.includes('{')) {
		return template;
	}
	const VALUE_PLACEHOLDER_REGEX =
		/\{([A-Za-z_]\w*(?:\.(?:[A-Za-z_]\w*|\d+))*)(?:\|([^|{}]*)\|([^{}]*))?\}/g;

	return template.replaceAll(
		VALUE_PLACEHOLDER_REGEX,
		(placeholder, path: string, from?: string, to?: string) => {
			const value =
				path === 'version' || path === 'packageVersion'
					? values[path]
					: getPath(values, path, scalar);
			if (value === undefined) {
				throw new Error(`Unable to resolve placeholder ${placeholder}`);
			}
			return from ? String(value).replaceAll(from, to ?? '') : String(value);
		},
	);
}

// Interpolated versions and captures must match literally, including dots and plus signs.
export function htmlRegex(parts: TemplateStringsArray, ...values: Array<string>) {
	return new RegExp(String.raw(parts, ...values.map((value) => RegExp.escape(value))), 'i');
}

const capturesSchema = z.tuple([z.string()], z.string());
export function match(value: unknown, regex: RegExp, errorMessage = 'Regex match not found') {
	const globalRegex = regex.global ? regex : new RegExp(regex.source, `${regex.flags}g`);
	const matches = Array.from(parseString(value).matchAll(globalRegex));
	const groups = matches.flatMap((match) => match.slice(1));

	if (!groups.length) {
		throw new Error(errorMessage);
	}

	return {
		groups: capturesSchema.parse(groups),
		captures: matches[0]?.groups ?? {},
	};
}

export async function isStateMatching(options: {
	packageIdentifier: string;
	state: string;
	ignoreQuotes?: boolean;
}) {
	if (config.dryRun) {
		return;
	}
	const versionStatePath = `version-state/${options.packageIdentifier}`;
	const file = fs.ref(versionStatePath);
	if (!(await file.exists())) {
		return false;
	}
	const storedVersion = (await file.text()).trim();
	if (options.ignoreQuotes) {
		return options.state.replaceAll(/["']/g, '') === storedVersion.replaceAll(/["']/g, '');
	}

	return options.state === storedVersion;
}

export async function checkVersionInRepo(options: {
	version: string;
	packageIdentifier: string;
	logger?: Logger;
	font?: boolean;
	ignoreOtherPrs?: boolean;
}) {
	if (config.dryRun) {
		return false;
	}
	const logger = options.logger ?? new Logger();

	const { owner, repo, branch } = config.github.targetRepository;

	const manifestDirectory = options.font ? 'fonts' : 'manifests';
	const JSDELIVR_MANIFEST_ROOT = `https://cdn.jsdelivr.net/gh/${owner}/${repo}@${branch}/${manifestDirectory}`;
	const GITHUB_MANIFEST_ROOT = `https://raw.githubusercontent.com/${owner}/${repo}/${branch}/${manifestDirectory}`;
	const MANIFEST_PATH = `${options.packageIdentifier.charAt(0).toLowerCase()}/${options.packageIdentifier
		.split('.')
		.join('/')}/${options.version}/${options.packageIdentifier}.yaml`;
	const jsdelivrUrl = `${JSDELIVR_MANIFEST_ROOT}/${MANIFEST_PATH}`;
	const githubUrl = `${GITHUB_MANIFEST_ROOT}/${MANIFEST_PATH}`;

	const response = options.ignoreOtherPrs
		? await ky.get(githubUrl, {
				cache: 'no-store',
				throwHttpErrors: false,
			})
		: await ky
				.head(jsdelivrUrl, {
					cache: 'no-store',
					timeout: 500,
					retry: 0,
				})
				.catch(() =>
					ky.head(githubUrl, {
						cache: 'no-store',
						throwHttpErrors: false,
					}),
				);

	if (response.ok && !options.ignoreOtherPrs) {
		logger.present(options.version);
		return true;
	}

	if (
		response.ok &&
		options.ignoreOtherPrs &&
		(await response.text()).includes('# Created by Anthelion')
	) {
		logger.present(options.version);
		return true;
	}

	const komac = await getKomac();
	const existingPR = await komac.findPullRequest({
		packageIdentifier: options.packageIdentifier,
		version: options.version,
		authoredByCurrentUserOnly: options.ignoreOtherPrs,
	});

	if (options.ignoreOtherPrs && existingPR && existingPR.state === 'closed') {
		return false;
	}
	if (existingPR) {
		logger.prExists(existingPR);
		return true;
	}

	return false;
}

const updateStateMutation = `
	mutation UpdateFile($input: CreateCommitOnBranchInput!) {
		createCommitOnBranch(input: $input) { commit { url } }
	}
`;

const staleHead = z.object({
	errors: z
		.array(
			z.union([
				z.object({ type: z.literal('STALE_DATA') }),
				z.object({ message: z.string().regex(/^Expected branch to point to /i) }),
			]),
		)
		.min(1),
});

// Serialize the head read and commit together. Other processes can still advance the branch.
export const updateVersionState = limitAsync(commitVersionState, 1);

async function commitVersionState(options: { packageIdentifier: string; state: string }) {
	if (config.dryRun) {
		return;
	}
	const repository = config.github.repository;
	if (!repository) {
		throw new Error('Set github.repository in anthelion.config.ts');
	}
	const { owner, repo, branch } = repository;

	const githubClient = await getGithubClient();
	const input = {
		branch: { repositoryNameWithOwner: `${owner}/${repo}`, branchName: branch },
		message: { headline: `[ci skip] ${options.packageIdentifier}: update version state` },
		fileChanges: {
			additions: [
				{ path: `version-state/${options.packageIdentifier}`, contents: btoa(options.state) },
			],
		},
	};

	for (let attempt = 1; ; attempt++) {
		const expectedHeadOid = await getRepositoryHeadSha();
		try {
			await githubClient.graphql(updateStateMutation, { input: { ...input, expectedHeadOid } });
			return;
		} catch (error) {
			if (attempt >= 3 || !staleHead.safeParse(error).success) {
				throw error;
			}
		}
	}
}

export function normalizeVersion(version: string, remove?: string) {
	const normalized = version.startsWith('v') ? version.slice(1) : version;
	return remove ? normalized.replaceAll(remove, '') : normalized;
}

type TemplateValue = string | number | bigint | boolean | null | undefined;

export function dedent(strings: TemplateStringsArray, ...values: Array<TemplateValue>) {
	let text = strings[0] ?? '';

	for (let i = 0; i < values.length; i++) {
		text += `${values[i] ?? ''}${strings[i + 1] ?? ''}`;
	}

	const lines = text
		.replace(/^\r?\n/, '')
		.replace(/\r?\n[\t ]*$/, '')
		.split(/\r?\n/);
	const indentation = lines
		.filter((line) => line.trim().length > 0)
		.map((line) => line.match(/^[\t ]*/)?.[0].length ?? 0);
	const minIndentation = Math.min(...indentation);

	if (!Number.isFinite(minIndentation) || minIndentation === 0) {
		return lines.join('\n');
	}

	return lines.map((line) => (line.trim().length > 0 ? line.slice(minIndentation) : '')).join('\n');
}
