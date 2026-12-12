export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'FahrenheitResearch',
		repo: 'hrrr-render',
	},
	urls: [
		'https://github.com/FahrenheitResearch/hrrr-render/releases/download/v{version}/hrrr-render-windows-x86_64.zip',
	],
	releaseNotes: {
		source: 'github',
		cleanup: true,
	},
});
