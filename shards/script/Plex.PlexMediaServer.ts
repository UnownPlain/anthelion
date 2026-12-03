import ky from 'ky';

import { defineShard } from '@/schema/script-shard.ts';

export default defineShard(async () => {
	const releases = await ky('https://plex.tv/pms/downloads/5.json').json<{
		computer: {
			Windows: {
				version: string;
				releases: Array<{ build: string; url: string }>;
			};
		};
	}>();

	const windows = releases.computer.Windows;
	const installer = windows.releases.find((release) => release.build === 'windows-x86_64');

	const version = windows.version.split('-')[0];
	const urls = () => [installer?.url];

	return {
		version,
		urls,
	};
});
