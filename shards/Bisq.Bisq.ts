export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'bisq-network',
		repo: 'bisq',
	},
	urls: [
		'https://github.com/bisq-network/bisq/releases/download/v{version}/Bisq-64bit-{version}.exe',
	],
	releaseNotes: {
		source: 'github',
		cleanup: true,
	},
});
