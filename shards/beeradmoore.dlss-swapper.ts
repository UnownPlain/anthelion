export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'beeradmoore',
		repo: 'dlss-swapper',
	},
	urls: [
		'https://github.com/beeradmoore/dlss-swapper/releases/download/v{version}/DLSS.Swapper-{version}-installer.exe',
	],
});
