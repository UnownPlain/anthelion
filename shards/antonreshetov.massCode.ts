export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'massCodeIO',
		repo: 'massCode',
	},
	urls: [
		'https://github.com/massCodeIO/massCode/releases/download/v{version}/massCode-{version}-x64.exe',
	],
});
