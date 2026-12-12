export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'FahrenheitResearch',
		repo: 'ffw-bot',
	},
	urls: [
		'https://github.com/FahrenheitResearch/ffw-bot/releases/download/v{version}/FireWeatherBot.exe',
	],
});
