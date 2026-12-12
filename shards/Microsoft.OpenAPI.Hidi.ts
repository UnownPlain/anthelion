export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'microsoft',
		repo: 'OpenAPI.NET',
		method: 'api-sort',
		assetRegex: /^Microsoft\.OpenApi\.Hidi\.exe$/i,
	},
	version: '{version}.0',
});
