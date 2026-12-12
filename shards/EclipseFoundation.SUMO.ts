export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://sumo.dlr.de/docs/Downloads.php#windows',
		regex: /href=.[^"' >]*?releases\/v?(\d+(?:\.\d+)+)\/sumo-win64-\1\.msi/i,
	},
	urls: ['https://sumo.dlr.de/releases/{version}/sumo-win64-{version}.msi'],
});
