export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Orinks',
		repo: 'AccessiWeather',
	},
	urls: [
		'https://github.com/Orinks/AccessiWeather/releases/download/v{version}/AccessiWeather-{version}-windows-setup.exe',
	],
});
