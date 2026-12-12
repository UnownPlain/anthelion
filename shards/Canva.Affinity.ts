export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://things.seriflabs.com/affinity-update-windows-retail-studiopro-x64-packaged',
		path: 'version',
	},
	urls: ['uri', '{data.uri|x64|arm64}'],
});
