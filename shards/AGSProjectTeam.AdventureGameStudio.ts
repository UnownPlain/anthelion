export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'adventuregamestudio',
		repo: 'ags',
		method: 'api-latest',
		assetRegex: /^AGS-\d+(?:\.\d+)+-P\d+\.exe$/i,
	},
});
