export default defineShard({
	strategy: 'static',
	state: {
		source: 'response-header',
		url: 'https://www.weather-display.com/downloadfiles/daviswllapp.zip',
		header: 'last-modified',
	},
	version: {
		source: 'file',
	},
	urls: [
		{
			url: 'https://www.weather-display.com/downloadfiles/daviswllapp.zip',
			nestedInstallerMatches: ['daviswllapp.exe'],
		},
	],
	replace: true,
});
