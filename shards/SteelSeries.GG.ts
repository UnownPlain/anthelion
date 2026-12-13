export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://steelseries.com/gg/downloads/gg/latest/windows'],
		regex: /SteelSeriesGG(\d+(?:\.\d+)+)Setup\.exe/i,
	},
	urls: [
		{
			url: 'https://engine.steelseriescdn.com/SteelSeriesGG{version}Setup.exe',
			overrides: { Architecture: 'x64' },
		},
	],
});
