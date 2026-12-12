export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'FahrenheitResearch',
		repo: 'rustdar',
	},
	urls: [
		'https://github.com/FahrenheitResearch/rustdar/releases/download/v{version}/RustDar-Windows-x64.zip',
	],
	releaseNotes: {
		source: 'github',
		cleanup: true,
	},
});
