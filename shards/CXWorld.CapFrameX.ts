export default defineShard({
	strategy: async () => {
		const release = await Anthelion.getLatestRelease({
			owner: 'CXWorld',
			repo: 'CapFrameX',
			useLatestEndpoint: true,
		});
		const assets = ['installer', 'portable'].map((kind) => {
			const name = `release_${release.version}_${kind}.zip`;
			const asset = release.assets.find((asset) => asset.name === name);
			if (!asset || asset.state !== 'uploaded') {
				throw new Error(`No uploaded ${name} asset found`);
			}
			return asset;
		});

		return { version: { source: 'display' }, data: { release, assets } };
	},
	urls: ({ data }) =>
		data.assets.map((asset) => ({
			url: asset.browser_download_url,
			overrides: { Architecture: 'x64' },
		})),
	state: ({ data: { release, assets } }) =>
		JSON.stringify([
			release.rawTag,
			...assets.map((asset) => asset.digest || `${asset.id}:${asset.updated_at}`),
		]),
	replace: async ({ data: { release } }) => {
		const { owner, repo, branch } = Anthelion.targetRepository;
		const { data: versions } = await Anthelion.github.rest.repos.getContent({
			owner,
			repo,
			ref: branch,
			path: 'manifests/c/CXWorld/CapFrameX',
		});
		if (!Array.isArray(versions)) {
			throw new Error('CapFrameX manifest directory was not found');
		}
		const latestVersion = versions
			.filter((entry) => entry.type === 'dir' && /^\d+(?:\.\d+)*$/.test(entry.name))
			.map((entry) => entry.name)
			.sort(Anthelion.compareVersions)
			.at(-1);

		// GitHub reuses the asset URLs across four-part builds of this release.
		const versionPrefix = `${release.version}.`;
		return { replaceLatest: latestVersion?.startsWith(versionPrefix) ?? false, versionPrefix };
	},
});
