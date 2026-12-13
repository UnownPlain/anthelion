export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://slobs-cdn.streamlabs.com/latest.yml',
	},
	urls: [
		{
			url: 'https://slobs-cdn.streamlabs.com/Streamlabs+Desktop+Setup+{version}.exe',
			overrides: { Architecture: 'x64' },
		},
	],
});
