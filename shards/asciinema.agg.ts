export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'asciinema',
		repo: 'agg',
	},
	urls: [
		'https://github.com/asciinema/agg/releases/download/v{version}/agg-x86_64-pc-windows-msvc.exe',
	],
});
