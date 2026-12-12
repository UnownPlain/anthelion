export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	state: {
		source: 'response-header',
		url: 'https://files.oscium.com/Installers/inSSIDerLitePlus/inSSIDerSetup.exe',
		header: 'etag',
	},
	urls: ['https://files.oscium.com/Installers/inSSIDerLitePlus/inSSIDerSetup.exe'],
	replace: true,
});
