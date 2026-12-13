export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://github.com/ppy/osu/releases/latest/download/releases.win.json',
		path: 'Assets.0.Version',
	},
	urls: [
		{
			url: 'https://github.com/ppy/osu/releases/download/{version}/install.exe',
			overrides: { Architecture: 'x64' },
		},
	],
});
