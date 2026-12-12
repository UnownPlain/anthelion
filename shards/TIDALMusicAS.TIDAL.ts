export default defineShard({
	strategy: 'static',
	state: {
		source: 'response-header',
		url: 'https://download.tidal.com/desktop/TIDALSetup.exe',
		header: 'etag',
	},
	version: {
		source: 'product',
	},
	urls: ['https://download.tidal.com/desktop/TIDALSetup.exe'],
	replace: true,
});
