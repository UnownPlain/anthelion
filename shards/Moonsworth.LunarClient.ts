export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'http://launcherupdates.lunarclientcdn.com/latest.yml',
	},
	urls: [
		{
			url: 'https://launcherupdates.lunarclientcdn.com/Lunar%20Client%20v{version}.exe',
			overrides: { Architecture: 'neutral' },
		},
	],
});
