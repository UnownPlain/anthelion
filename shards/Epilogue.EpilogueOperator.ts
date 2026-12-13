export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.epilogue.co/downloads',
		regex: /href=.*?\/v?(\d+(?:\.\d+)+)\/release\/windows/i,
	},
	urls: [
		{
			url: 'https://releases.epilogue.co/desktop/playback/{version}/release/windows/playback-setup.exe',
			overrides: { Architecture: 'x64' },
		},
	],
});
