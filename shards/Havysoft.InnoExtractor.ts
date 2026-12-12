export default defineShard({
	strategy: 'static',
	state: {
		source: 'response-header',
		url: 'https://www.havysoft.cl/download/IE-Install.zip',
		header: 'etag',
	},
	version: {
		source: 'display',
	},
	urls: ['https://www.havysoft.cl/download/IE-Install.zip'],
	replace: true,
});
