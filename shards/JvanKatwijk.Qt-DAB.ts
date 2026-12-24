const unstableTitle =
	/\b(?:alpha|beta|experimental|nightly|pre-?release|preview|rc\d*|test|unstable)\b/i;

export default defineShard({
	strategy: async () => {
		const { data: releases } = await Anthelion.github.rest.repos.listReleases({
			owner: 'JvanKatwijk',
			repo: 'qt-dab',
		});
		const stableReleases = releases.flatMap(({ draft, prerelease, name, tag_name, assets }) => {
			const version = /^(?:qt-dab-)?(\d+(?:\.\d+)+)$/i.exec(tag_name)?.[1];
			if (!version || draft || prerelease || unstableTitle.test(name ?? '')) {
				return [];
			}
			const installer = assets.find((asset) => asset.name === `setup-qt-dab-${version}.exe`);
			return installer ? [{ version, data: installer }] : [];
		});
		const [latest] = stableReleases.sort((a, b) => Anthelion.compareVersions(b.version, a.version));
		if (!latest) {
			throw new Error('No stable Qt-DAB release with a Windows installer found');
		}
		return latest;
	},
	urls: [
		{
			url: 'browser_download_url',
			overrides: { Architecture: 'x64' },
		},
	],
});
