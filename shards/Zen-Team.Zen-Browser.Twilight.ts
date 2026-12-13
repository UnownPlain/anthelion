const base = 'https://github.com/zen-browser/desktop/releases/download/twilight-1';

export default defineShard({
	strategy: async () => {
		const { name } = await Anthelion.getReleaseByTag({
			owner: 'zen-browser',
			repo: 'desktop',
			tag: 'twilight-1',
		});
		return {
			version: Anthelion.match(name, /Twilight build - (\S+)/i).groups[0],
			data: Anthelion.parseString(name),
		};
	},
	state: ({ data }) => data,
	urls: [
		{ url: `${base}/zen.installer.exe`, overrides: { Architecture: 'x64' } },
		`${base}/zen.installer-arm64.exe`,
	],
	replace: true,
	skipPrCheck: true,
});
