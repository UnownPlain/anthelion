export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'streamlink',
		repo: 'windows-builds',
		method: 'api-latest',
		assetRegex: /^streamlink-.*\.exe$/i,
	},
	releaseNotes: {
		source: 'github',
		cleanup: true,
	},
});
