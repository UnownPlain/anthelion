import fs from '@rcompat/fs';
import type { LanguageModel } from 'ai';
import { once } from 'es-toolkit/function/once';
import { z } from 'zod';

const concurrencySchema = z.int().positive();
const repositorySchema = z.object({ owner: z.string(), repo: z.string(), branch: z.string() });
const modelSchema = z.custom<LanguageModel | (() => LanguageModel | Promise<LanguageModel>)>(
	(model) =>
		typeof model === 'function' ||
		typeof model === 'string' ||
		(typeof model === 'object' && model !== null && 'doGenerate' in model),
);
const configSchema = z.strictObject({
	shardsDirectory: z.string().default('shards'),
	concurrency: concurrencySchema.default(256),
	dryRunConcurrency: concurrencySchema.default(16),
	downloadConcurrency: concurrencySchema.optional(),
	dryRun: z.boolean().optional(),
	stepSummary: z.string().optional(),
	github: z
		.object({
			token: z.string().optional(),
			forkRepository: z.string().optional(),
			repository: repositorySchema.optional(),
			targetRepository: repositorySchema.optional(),
		})
		.optional(),
	browserRendering: z
		.object({
			accountId: z.string(),
			apiToken: z.string().optional(),
		})
		.optional(),
	releaseNotes: z
		.object({
			model: modelSchema,
			concurrency: concurrencySchema.default(1),
		})
		.optional(),
});

export type AnthelionConfig = z.input<typeof configSchema>;

const configFile = fs.ref('anthelion.config.ts');
const userConfig = configSchema.parse(
	(await configFile.exists()) ? await configFile.import('default') : {},
	{ jitless: true },
);
const [owner, repo] = process.env.GITHUB_REPOSITORY?.split('/') ?? [];
const repository =
	owner && repo ? { owner, repo, branch: process.env.GITHUB_REF_NAME || 'main' } : undefined;
const [targetOwner, targetRepo] = process.env.KOMAC_REPOSITORY?.split('/') ?? [];
const accountId = userConfig.browserRendering?.accountId ?? process.env.CLOUDFLARE_ACCOUNT_ID;

export const config = {
	...userConfig,
	dryRun: userConfig.dryRun ?? ['true', '1'].includes(process.env.DRY_RUN || ''),
	stepSummary: userConfig.stepSummary ?? process.env.GITHUB_STEP_SUMMARY,
	github: {
		token: userConfig.github?.token ?? process.env.GITHUB_TOKEN,
		forkRepository: userConfig.github?.forkRepository ?? process.env.KOMAC_FORK_REPOSITORY,
		repository: userConfig.github?.repository ?? repository,
		targetRepository: userConfig.github?.targetRepository ?? {
			owner: targetOwner || 'microsoft',
			repo: targetRepo || 'winget-pkgs',
			branch: process.env.KOMAC_GITHUB_REF || 'master',
		},
	},
	browserRendering: accountId
		? {
				accountId,
				apiToken: userConfig.browserRendering?.apiToken ?? process.env.CLOUDFLARE_API_TOKEN,
			}
		: undefined,
};

export type ResolvedAnthelionConfig = typeof config;

const target = config.github.targetRepository;
const komacOptions = {
	repository: `${target.owner}/${target.repo}`,
	githubRef: target.branch,
	forkRepository: config.github.forkRepository,
	githubToken: config.github.token,
	downloadConcurrency: config.downloadConcurrency,
};

export const getGithubClient = once(async () => {
	const { Octokit } = await import('octokit');
	return new Octokit({ auth: config.github.token });
});
export const getKomac = once(async () => {
	const { Komac } = await import('@unownplain/anthelion-komac');
	return new Komac(komacOptions);
});
