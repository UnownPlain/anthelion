export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'walles',
		repo: 'moor',
	},
	urls: [
		'https://github.com/walles/moor/releases/download/v{version}/moor-v{version}-windows-amd64.exe',
	],
});
