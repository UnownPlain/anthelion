export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'grafana',
		repo: 'flint',
	},
	urls: [
		'https://github.com/grafana/flint/releases/download/v{version}/flint-x86_64-pc-windows-msvc.zip',
	],
});
