export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'hledgerorg',
		repo: 'hledger',
	},
	urls: [
		'https://github.com/hledgerorg/hledger/releases/download/{version}/hledger-windows-x64.zip',
	],
	releaseNotes: {
		source: 'github',
		cleanup: true,
	},
});
