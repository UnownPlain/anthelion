export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'flameshot-org',
		repo: 'flameshot',
	},
	urls: [
		'https://github.com/flameshot-org/flameshot/releases/download/v{version}/Flameshot-{version}-win64.msi',
	],
});
