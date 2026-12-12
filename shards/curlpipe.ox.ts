export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'curlpipe',
		repo: 'ox',
	},
	urls: ['https://github.com/curlpipe/ox/releases/download/{version}/ox.exe'],
});
