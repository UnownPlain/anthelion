export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'pwsafe',
		repo: 'pwsafe',
		method: 'api-sort',
		assetRegex: /^pwsafe64-\d+(?:\.\d+)+\.msi$/i,
	},
});
