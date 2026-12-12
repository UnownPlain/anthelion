export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'feather-wallet',
		repo: 'feather',
	},
	urls: [
		'https://github.com/feather-wallet/feather/releases/download/{version}/FeatherWalletSetup-{version}.exe',
	],
	releaseNotes: {
		source: 'github',
		cleanup: true,
	},
});
