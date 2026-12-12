export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'iterate-ch',
		repo: 'cyberduck',
		method: 'api-latest',
		assetRegex: /^duck-\d+(?:\.\d+){3}-(?:x64|arm64)\.msi$/i,
	},
	version: ({ github }) =>
		Anthelion.match(github.urls()[0], /\/duck-(\d+(?:\.\d+){3})-/i).groups[0],
});
