export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'thonny',
		repo: 'thonny',
	},
	urls: [
		'https://github.com/thonny/thonny/releases/download/v{version}/thonny-{version}-x64.exe',
		'https://github.com/thonny/thonny/releases/download/v{version}/thonny-{version}-arm64.exe',
	],
	releaseNotes: {
		source: 'github',
		cleanup: true,
	},
});
