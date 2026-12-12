export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'microsoft',
		repo: 'SymCrypt',
		method: 'api-latest',
		assetRegex: /^symcrypt-windows-(?:amd64|arm64)-release-\d+(?:\.\d+)+-[0-9a-f]+\.zip$/i,
	},
	releaseNotes: {
		source: 'github',
		cleanup: true,
	},
});
