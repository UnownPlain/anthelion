export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://releases.fontba.se/win/latest.yml',
	},
	urls: [
		{
			url: 'https://releases.fontba.se/win/FontBase-{version}.exe',
			overrides: { Architecture: 'x64' },
		},
	],
});
