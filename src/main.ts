import fs from '@rcompat/fs';
import ansis from 'ansis';
import { limitAsync } from 'es-toolkit/promise/limitAsync';

import { config, komac } from '@/config';
import { installFetchCache } from '@/fetch-cache';
import { closeOlderPRs } from '@/github';
import {
	checkVersionInRepo,
	getShardTarget,
	isStateMatching,
	Logger,
	updateVersionState,
} from '@/helpers';
import { packageJobs } from '@/packages';
import type { PackageJob } from '@/packages';
import { resolveShard } from '@/shard';

installFetchCache();

async function executePackage({ name, load }: PackageJob) {
	const logger = new Logger();
	const start = performance.now();

	logger.run(name);

	try {
		const target = getShardTarget(name);
		const { packageIdentifier, font } = target;

		const definition = await load();
		const shard = await resolveShard(definition);
		if (
			shard.state &&
			(await isStateMatching({
				packageIdentifier,
				state: shard.state.value,
				ignoreQuotes: shard.state.ignoreQuotes,
			}))
		) {
			logger.stateMatches();
			return;
		}

		if (
			shard.versionToCheck !== undefined &&
			(await checkVersionInRepo({
				version: shard.versionToCheck,
				...target,
				logger,
				ignoreOtherPrs: definition.ignoreOtherPrs,
			}))
		) {
			return;
		}

		const resolvedInstallers = await shard.installers();
		const installerUrls = resolvedInstallers.map((installer) =>
			typeof installer === 'string' ? installer : installer.url,
		);
		logger.details(shard.packageVersion, installerUrls);
		const [releaseNotes, replace] = await Promise.all([
			shard.releaseNotes(packageIdentifier, installerUrls),
			shard.replace(),
		]);
		const replaceLatest = typeof replace === 'object' ? replace.replaceLatest : replace;
		const updateResult = await komac.updatePackage({
			packageIdentifier,
			version: shard.version,
			installers: resolvedInstallers,
			replace: replaceLatest === true ? { target: 'latest' } : undefined,
			releaseNotes,
			packageKind: font ? 'font' : 'auto',
			mode: config.dryRun ? 'generate' : 'submit',
		});

		logger.logUpdateResult(updateResult);

		if (replace && updateResult.pullRequest) {
			await closeOlderPRs(
				packageIdentifier,
				updateResult.pullRequest.url,
				replace === 'same-version' ? updateResult.package.version : undefined,
				typeof replace === 'object' ? replace.versionPrefix : undefined,
			);
		}

		if (shard.state) {
			await updateVersionState({ packageIdentifier, state: shard.state.value });
		}

		return updateResult;
	} catch (error) {
		logger.error(name, error);
		throw error;
	} finally {
		logger.duration(name, performance.now() - start);
		logger.blankLine();
		logger.flush();
	}
}

export async function runAllShards(testShards?: Array<string>) {
	const jobs = await packageJobs(config.shardsDirectory, testShards);
	if (jobs.length === 0) {
		console.log(ansis.red`Error: No packages found`);
		process.exit(1);
	}

	console.log(`Found ${jobs.length} packages to run\n`);

	const results = await Promise.allSettled(
		jobs.map(limitAsync(executePackage, config.concurrency)),
	);

	const failures = results.filter((result) => result.status === 'rejected').length;
	const completed = `Run completed: ${results.length - failures}/${results.length} packages successful`;
	console.log(failures ? ansis.red(`❌ ${completed}`) : ansis.green(`✅ ${completed}`));
	if (config.stepSummary) {
		const updates: Array<string> = [];
		const errors: Array<string> = [];
		for (const [i, result] of results.entries()) {
			if (result.status === 'rejected') {
				const reason: unknown = result.reason;
				errors.push(
					`### ❌ Error in ${jobs[i]?.name}\n\`\`\`\n${ansis.strip(reason instanceof Error ? reason.message : String(reason))}\n\`\`\`\n`,
				);
				continue;
			}
			const update = result.value;
			if (!update?.manifests.length) {
				continue;
			}
			updates.push(
				`### ${update.package.identifier}`,
				`Version: ${update.package.version}`,
				`Pull Request: ${update.pullRequest?.url ?? 'Dry Run'}`,
				`Diff View: ${update.pullRequest?.diffUrl ?? 'Dry Run'}`,
				'',
				'<details>',
				'<summary>Manifests</summary>',
				'',
			);
			for (const manifest of update.manifests) {
				updates.push(`#### ${manifest.path}`, '', '```yaml', manifest.yaml.trimEnd(), '```', '');
			}
			updates.push('</details>', '');
		}
		const lines = ['# Summary', '', completed];
		if (updates.length) {
			lines.push('', '## Generated Manifests', '', ...updates);
		}
		if (errors.length) {
			lines.push('', '## Run Errors', '', ...errors);
		}
		await fs.ref(config.stepSummary).write(lines.join('\n'));
	}
	return failures;
}

if (import.meta.main) {
	await runAllShards();
}
