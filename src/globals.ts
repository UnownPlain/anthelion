import ky from 'ky';
import { z } from 'zod';

import { config, getGithubClient, getKomac } from '@/config';
import { getLatestRelease, getReleaseByTag } from '@/github';
import { compareVersions, getPath, htmlRegex, match, parseString } from '@/helpers';
import { defineShard } from '@/schema/shard';
import type { pageMatch } from '@/strategies';

const helpers = Object.freeze({
	ky,
	z,
	compareVersions,
	getPath,
	htmlRegex,
	match,
	parseString,
	getGithubClient,
	getLatestRelease,
	getReleaseByTag,
	getKomac,
	targetRepository: config.github.targetRepository,
	async pageMatch(options: Parameters<typeof pageMatch>[0]) {
		return (await import('@/strategies')).pageMatch(options);
	},
	async releaseNotesToPlainText(content: string, format: 'markdown' | 'html') {
		return (await import('@unownplain/anthelion-komac')).releaseNotesToPlainText(content, format);
	},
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
