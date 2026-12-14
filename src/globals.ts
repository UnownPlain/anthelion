import { releaseNotesToPlainText } from '@unownplain/anthelion-komac';
import ky from 'ky';
import { z } from 'zod';

import { config, github, komac } from '@/config';
import {
	getLatestFileCommit,
	getLatestRelease,
	getLatestReleaseFromRedirect,
	getReleaseByTag,
} from '@/github';
import {
	compareVersions,
	getPath,
	htmlRegex,
	isStateMatching,
	match,
	parseString,
} from '@/helpers';
import { defineShard } from '@/schema/shard';
import type { pageMatch } from '@/strategies';

const helpers = Object.freeze({
	ky,
	z,
	compareVersions,
	getPath,
	htmlRegex,
	isStateMatching,
	match,
	parseString,
	github,
	getLatestFileCommit,
	getLatestRelease,
	getLatestReleaseFromRedirect,
	getReleaseByTag,
	komac,
	targetRepository: config.github.targetRepository,
	async pageMatch(options: Parameters<typeof pageMatch>[0]) {
		return (await import('@/strategies')).pageMatch(options);
	},
	releaseNotesToPlainText,
});

type DefineShard = typeof defineShard;

declare global {
	const defineShard: DefineShard;
	const Anthelion: typeof helpers;
}

Object.defineProperties(globalThis, {
	defineShard: { value: defineShard, configurable: true },
	Anthelion: { value: helpers, configurable: true },
});
