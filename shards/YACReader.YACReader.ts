export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'YACReader',
		repo: 'yacreader',
		method: 'api-list',
		assetRegex: /qt/i,
	},
});
