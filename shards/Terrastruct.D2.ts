export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'd2lang',
		repo: 'd2',
	},
	urls: [
		'https://github.com/d2lang/d2/releases/download/v{version}/d2-v{version}-windows-amd64.msi',
	],
	ignoreOtherPrs: true,
});
