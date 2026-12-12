export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'FahrenheitResearch',
		repo: 'cursdar2',
	},
	urls: [
		'https://github.com/FahrenheitResearch/cursdar2/releases/download/v{version}/cursdar2-v{version}-windows-x64.zip',
	],
});
