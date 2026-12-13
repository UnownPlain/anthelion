export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://sumo.dlr.de/docs/Downloads.php#windows',
		regex: /href=.[^"' >]*?releases\/v?(\d+(?:\.\d+)+)\/sumo-win64extra-\1\.msi/i,
	},
	urls: [
		{
			url: 'https://sumo.dlr.de/releases/{version}/sumo-win64extra-{version}.msi',
			overrides: { Architecture: 'x64' },
		},
	],
});
