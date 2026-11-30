import { getReleaseByTag } from '@/github.ts';
import { compareVersions } from '@/helpers.ts';
import { defineShard } from '@/schema/script-shard.ts';

export default defineShard(async () => {
	const release = await getReleaseByTag({
		owner: 'shimazzz',
		repo: 'SEGASaturnEmulator-SSF',
		tag: 'PreviewVer',
	});
	const [latest] = release.assets
		.flatMap((asset) => {
			const revision = /^SSF_PreviewVer_R(\d+)\.zip$/i.exec(asset.name)?.[1];
			if (!revision || asset.state !== 'uploaded') return [];
			return [{ version: `0.${revision}`, url: asset.browser_download_url }];
		})
		.sort((a, b) => compareVersions(b.version, a.version));

	return {
		version: latest?.version,
		urls: () => [{ url: latest?.url, architecture: 'x64' }],
	};
});
