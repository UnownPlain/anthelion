export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ShareX',
		repo: 'XerahS',
	},
	urls: [
		'https://github.com/ShareX/XerahS/releases/download/v{version}/XerahS-{version}-win-x64.exe',
		'https://github.com/ShareX/XerahS/releases/download/v{version}/XerahS-{version}-win-arm64.exe',
	],
	releaseNotes: {
		source: 'markdown',
		sourceUrl:
			'https://raw.githubusercontent.com/ShareX/XerahS/refs/heads/develop/docs/CHANGELOG.md',
		releaseNotesUrl:
			'https://github.com/ShareX/XerahS/blob/v{version}/docs/CHANGELOG.md#v{version}',
		characterLimit: 10_000,
	},
});
