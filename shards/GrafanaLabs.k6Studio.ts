export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'grafana',
		repo: 'k6-studio',
	},
	urls: [
		'https://github.com/grafana/k6-studio/releases/download/v{version}/k6.Studio-{version}.Setup.exe',
	],
});
