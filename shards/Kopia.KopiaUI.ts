export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://github.com/kopia/kopia/releases/latest/download/latest.yml',
	},
	urls: [
		{
			url: 'https://github.com/kopia/kopia/releases/download/v{version}/KopiaUI-Setup-{version}.exe',
			overrides: { Architecture: 'x64' },
		},
	],
});
