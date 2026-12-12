export default defineShard({
	strategy: 'static',
	state: {
		source: 'response-header',
		url: 'https://www.weather-display.com/downloadfiles/tidesetup.zip',
		header: 'last-modified',
	},
	version: {
		source: 'file',
	},
	urls: [
		{
			url: 'https://www.weather-display.com/downloadfiles/tidesetup.zip',
			nestedInstallerMatches: ['wxtide32.exe'],
		},
	],
	replace: true,
});
