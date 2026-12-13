export default defineShard({
	strategy: async () => {
		const release = await Anthelion.getReleaseByTag({
			owner: 'shimazzz',
			repo: 'SEGASaturnEmulator-SSF',
			tag: 'PreviewVer',
		});
		const [latest] = release.assets
			.flatMap((asset) => {
				const revision = /^SSF_PreviewVer_R(\d+)\.zip$/i.exec(asset.name)?.[1];
				if (!revision || asset.state !== 'uploaded') {
					return [];
				}
				return [{ version: `0.${revision}`, url: asset.browser_download_url }];
			})
			.sort((a, b) => Anthelion.compareVersions(b.version, a.version));

		if (!latest) {
			throw new Error('No uploaded preview found');
		}
		return { version: latest.version, data: latest };
	},
	urls: [{ url: 'url', overrides: { Architecture: 'x64' } }],
});
