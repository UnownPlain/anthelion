export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'duplicati',
		repo: 'duplicati',
		method: 'api-list',
		kind: 'prerelease',
		tagRegex: /_(?=[^_]*beta).*$/,
		assetRegex: /^(?=.*win)(?=.*gui).*\.msi$/i,
	},
});
