export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://proton.me/download/pass-cli/versions.json',
		path: 'passCliVersions.version',
	},
	urls: ['passCliVersions.urls.windows.x86_64.url'],
});
